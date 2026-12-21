import {
  Container,
  Graphics,
  Rectangle,
  Sprite,
  Text,
  TextStyle,
  Texture,
} from '../gl-ui/index.ts';
import {
  defaultDoorId,
  defaultFloorId,
  defaultWallId,
  doorCatalog,
  floorCatalog,
  furnitureById,
  furnitureCatalog,
  furnitureSubcategories,
  houseLayouts,
  layoutDoorKeys,
  wallCatalog,
  type FurnitureCategory,
  type FurnitureDef,
  type HouseKind,
  type HouseLayoutDef,
} from '../game/house-catalog.ts';
import {
  canPlaceFurniture,
  defaultHouseInterior,
  furnitureQuote,
  furnitureSpan,
  getHouseInterior,
  isSurfaceUnlocked,
  isWallBackingValid,
  nearestValidFurnitureSpot,
  roomAtCell,
  surfaceUnitPrice,
  type HouseInterior,
} from '../game/house-interior.ts';
import {
  HouseInteriorScene,
  type InteriorEditPreview,
  type InteriorHit,
  type InteriorSurfaceDraft,
} from '../harbor/interior/scene.ts';
import {
  furnitureCards,
  surfaceCard,
  type FurnitureCardsHandle,
} from '../harbor/interior/furniture.ts';
import type { SharedThreeHost } from '../harbor/shared-renderer.ts';
import houseLoadingScenes from '../content/house-loading-scenes.json' with { type: 'json' };
import { localeTypography, onLocaleChange, t } from '../i18n/index.ts';
import { compact } from './numbers.ts';

export type HouseInteriorMountOptions = {
  host: SharedThreeHost;
  instanceId: number;
  kind: HouseKind;
  houseTurn: number;
  getWorld: () => any;
  action: (name: string, ...args: any[]) => Promise<boolean>;
  toast: (message: string) => void;
  float?: (message: string, opts?: { tone?: string }) => void;
  markDirty: () => void;
  onExit: () => void;
  onOpenDecorate: () => void;
  onCloseDecorate: () => void;
  isDialogOpen: () => boolean;
  estateClock: { sample: () => any };
  weatherSession: { readonly rain: number };
  shellIcon?: () => Texture | undefined;
  uiIcon?: (id: string) => Texture | undefined;
  cachedTexture?: (path: string) => Texture | undefined;
  loadTexture?: (path: string) => Promise<Texture | undefined>;
  initialViewport?: {
    width: number;
    height: number;
    inset: { top: number; bottom: number; left: number; right: number };
  };
  suppressLoadingOverlay?: boolean;
  onFirstFrameReady?: () => void;
};

export type HouseInteriorController = {
  readonly openingReady: boolean;
  resize(layout: {
    width: number;
    height: number;
    inset: { top: number; bottom: number; left: number; right: number };
  }): void;
  sync(world: any, houseTurn: number): void;
  update(now: number, active: boolean): boolean;
  handleBack(): boolean;
  drawDecorateDialog(dlg: any): void;
  onDialogStateChange(): void;
  onIconsLoaded?: () => void;
  dispose(): void;
};

type LayoutBox = {
  width: number;
  height: number;
  inset: { top: number; bottom: number; left: number; right: number };
};

type DrawerTabKey = 'floors' | 'walls' | 'doors' | FurnitureCategory;

type SurfaceKind = 'floor' | 'wall' | 'door';

type EditState = {
  id: string;
  x: number;
  z: number;
  turn: number;
  moveUid: number | null;
  valid: boolean;
};

type PaintState = {
  kind: SurfaceKind;
  styleId: string;
  targets: Set<string>;
};

type WallModeKey = 'half' | 'full' | 'low';

const DRAWER_TABS: readonly DrawerTabKey[] = [
  'floors',
  'walls',
  'doors',
  'kitchen',
  'bedroom',
  'living',
  'bathroom',
  'toilet',
  'study',
  'hobby',
];

const palette = {
  card: 0xfff9ee,
  ink: 0x172f1b,
  muted: 0x625d4c,
  border: 0xc8aa7e,
  green: 0x297b34,
  greenBorder: 0x226328,
  greenShadow: 0x205e28,
  gold: 0xffce45,
  goldBorder: 0xd69a24,
  goldShadow: 0xb77919,
  pale: 0xf6e9d0,
  cream: 0xfffdf7,
  red: 0xa03221,
  dangerBg: 0xf5ddce,
  dangerBorder: 0xc87d63,
  gray: 0xede5d7,
  line: 0xe3d0b3,
  buttonShadow: 0xe2c9a6,
  loadingBg: 0x172b20,
  loadingCard: 0x203828,
  loadingTrack: 0x263f29,
  loadingAccent: 0xf6dfa2,
  loadingFill: 0xeacb64,
  badgeFloor: 0x5f7b4e,
  badgeWall: 0x7d5d44,
  badgeCeiling: 0x3b6e8c,
  badgeSize: 0x2a402e,
};

const MIN_TEXT_SCALE = 0.25;
const DRAG_THRESHOLD = 6;
const LOADING_ART_WAIT_CAP_MS = 600;
const LOADING_ART_MIN_HOLD_MS = 500;
const LOADING_FADE_MS = 280;

const clamp = (value: number, low: number, high: number): number =>
  Math.max(low, Math.min(high, value));

function inkGraphics(): Graphics {
  const g = new Graphics();
  g.eventMode = 'none';
  return g;
}

function paintPanel(
  g: Graphics,
  x: number,
  y: number,
  width: number,
  height: number,
  fill: number | { color: number; alpha: number },
  outline?: number | null,
  radius = 9,
  strokeWidth = 1.2,
): Graphics {
  if (width <= 0 || height <= 0) return g;
  if (radius > 0) g.roundRect(x, y, width, height, Math.min(radius, width / 2, height / 2));
  else g.rect(x, y, width, height);
  g.fill(fill);
  if (outline != null) g.stroke({ color: outline, width: strokeWidth });
  return g;
}

function addPanel(
  parent: Container,
  x: number,
  y: number,
  width: number,
  height: number,
  fill: number | { color: number; alpha: number },
  outline?: number | null,
  radius = 9,
  strokeWidth = 1.2,
): Graphics {
  const g = paintPanel(inkGraphics(), x, y, width, height, fill, outline, radius, strokeWidth);
  parent.addChild(g);
  return g;
}

function makeTextStyle(
  size: number,
  color: number,
  weight: '500' | '600' | '700' | '750' | '800' | '900' = '700',
  align: 'left' | 'center' | 'right' = 'left',
): TextStyle {
  const { fontFamily } = localeTypography();
  return new TextStyle({
    fontFamily,
    fontSize: size,
    fontWeight: weight,
    fill: color,
    align,
    wordWrap: false,
    lineHeight: Math.ceil(size * 1.32),
  });
}

function fitSingleLine(label: Text, baseSize: number, maxWidth: number): Text {
  label.style.fontSize = baseSize;
  label.style.lineHeight = Math.ceil(baseSize * 1.32);
  if (!(maxWidth > 0) || label.width <= maxWidth) return label;
  const minimum = baseSize * MIN_TEXT_SCALE;
  for (let step = 0; step < 4 && label.width > maxWidth && label.style.fontSize > minimum; step += 1) {
    const next = Math.max(minimum, (label.style.fontSize * maxWidth) / label.width);
    label.style.fontSize = next;
    label.style.lineHeight = Math.ceil(next * 1.32);
  }
  return label;
}

function singleLineText(
  parent: Container,
  value: string,
  x: number,
  y: number,
  maxWidth: number,
  opts: {
    size?: number;
    color?: number;
    weight?: '500' | '600' | '700' | '750' | '800' | '900';
    align?: 'left' | 'center' | 'right';
    centerY?: number;
  } = {},
): Text {
  const size = opts.size ?? 14;
  const label = new Text({
    text: value,
    style: makeTextStyle(size, opts.color ?? palette.ink, opts.weight ?? '700', opts.align ?? 'left'),
  });
  label.eventMode = 'none';
  fitSingleLine(label, size, Math.max(8, maxWidth));
  const align = opts.align ?? 'left';
  const dx =
    align === 'center'
      ? Math.max(0, (maxWidth - label.width) / 2)
      : align === 'right'
        ? Math.max(0, maxWidth - label.width)
        : 0;
  const py = opts.centerY !== undefined ? opts.centerY - label.height / 2 : y;
  label.position.set(x + dx, py);
  parent.addChild(label);
  return label;
}

function stopPointerPropagation(node: Container): void {
  const stop = (e: any) => e.stopPropagation();
  node.on('pointerdown', stop);
  node.on('pointerup', stop);
  node.on('pointertap', stop);
  node.on('wheel', stop);
}

function drawUiIcon(
  parent: Container,
  cx: number,
  cy: number,
  size: number,
  iconId: string,
  resolveIcon?: (id: string) => Texture | undefined,
  alpha = 1,
): void {
  const tex = resolveIcon?.(iconId);
  if (!tex || tex.destroyed) return;
  const sprite = new Sprite({ texture: tex, roundPixels: true });
  sprite.eventMode = 'none';
  sprite.alpha = alpha;
  const scale = Math.min(size / Math.max(1, tex.width), size / Math.max(1, tex.height));
  sprite.scale.set(scale);
  sprite.position.set(cx - (tex.width * scale) / 2, cy - (tex.height * scale) / 2);
  parent.addChild(sprite);
}

type ButtonTone = 'plain' | 'gold' | 'green' | 'danger';

function createButton(
  parent: Container,
  x: number,
  y: number,
  width: number,
  height: number,
  opts: {
    label: string;
    text?: string;
    tone?: ButtonTone;
    disabled?: boolean;
    fontSize?: number;
    radius?: number;
    onTap?: () => void;
    onDisabledTap?: () => void;
    iconId?: string;
    iconSize?: number;
    resolveIcon?: (id: string) => Texture | undefined;
  },
): Container {
  const container = new Container({ label: opts.label });
  container.position.set(x, y);
  const disabled = Boolean(opts.disabled || !opts.onTap);
  const tone: ButtonTone = opts.tone ?? 'plain';
  const radius = opts.radius ?? 11;

  const shadowColor =
    disabled
      ? palette.line
      : tone === 'gold'
        ? palette.goldShadow
        : tone === 'green'
          ? palette.greenShadow
          : tone === 'danger'
            ? 0xc89a84
            : palette.buttonShadow;
  const fillColor =
    disabled
      ? palette.gray
      : tone === 'gold'
        ? palette.gold
        : tone === 'green'
          ? palette.green
          : tone === 'danger'
            ? palette.dangerBg
            : palette.pale;
  const strokeColor =
    disabled
      ? palette.line
      : tone === 'gold'
        ? palette.goldBorder
        : tone === 'green'
          ? palette.greenBorder
          : tone === 'danger'
            ? palette.dangerBorder
            : palette.border;
  const textColor =
    disabled
      ? palette.muted
      : tone === 'green'
        ? palette.cream
        : tone === 'danger'
          ? palette.red
          : palette.ink;

  const faceH = Math.max(12, height - 3);
  addPanel(container, 0, 2, width, height - 2, shadowColor, null, radius);
  addPanel(container, 0, 0, width, faceH, fillColor, strokeColor, radius, 1.2);
  if (!disabled && tone !== 'green') {
    addPanel(
      container,
      1.5,
      1,
      Math.max(2, width - 3),
      Math.max(2, faceH - 2),
      { color: palette.cream, alpha: 0 },
      0xfff6e0,
      Math.max(2, radius - 1),
      0.9,
    );
  }

  const hasIcon = Boolean(opts.iconId);
  const hasText = Boolean(opts.text);
  const iconSize = opts.iconSize ?? Math.min(18, faceH - 8);
  const iconAlpha = disabled ? 0.48 : 1;

  if (hasIcon && !hasText) {
    drawUiIcon(container, width / 2, faceH / 2, iconSize, opts.iconId!, opts.resolveIcon, iconAlpha);
  } else if (hasIcon && hasText) {
    const gap = width < 92 ? 3 : 5;
    const padX = width < 92 ? 5 : 8;
    const textAvail = Math.max(10, width - padX * 2 - iconSize - gap);
    const fontSize = opts.fontSize ?? 14;
    const labelNode = new Text({
      text: opts.text!,
      style: makeTextStyle(fontSize, textColor, '750', 'left'),
    });
    labelNode.eventMode = 'none';
    fitSingleLine(labelNode, fontSize, textAvail);
    const totalW = iconSize + gap + labelNode.width;
    const startX = (width - totalW) / 2;
    drawUiIcon(
      container,
      startX + iconSize / 2,
      faceH / 2,
      iconSize,
      opts.iconId!,
      opts.resolveIcon,
      iconAlpha,
    );
    labelNode.position.set(startX + iconSize + gap, (faceH - labelNode.height) / 2);
    container.addChild(labelNode);
  } else if (hasText) {
    singleLineText(container, opts.text!, 6, 0, Math.max(8, width - 12), {
      size: opts.fontSize ?? 14,
      color: textColor,
      weight: '750',
      align: 'center',
      centerY: faceH / 2,
    });
  }

  const tapHandler = !disabled ? opts.onTap : opts.onDisabledTap;
  container.eventMode = 'static';
  container.hitArea = new Rectangle(0, 0, width, height);
  container.cursor = tapHandler ? 'pointer' : 'default';
  stopPointerPropagation(container);
  if (tapHandler) {
    container.on('pointertap', (e: any) => {
      if (e.isPrimary === false || (typeof e.button === 'number' && e.button !== 0)) return;
      tapHandler();
    });
  }
  parent.addChild(container);
  return container;
}

function extractFurnitureUid(hit: any): number | null {
  if (!hit) return null;
  if (hit.type === 'furniture') {
    const uid = hit.uid ?? hit.furniture?.uid ?? hit.item?.uid;
    return typeof uid === 'number' && Number.isSafeInteger(uid) ? uid : null;
  }
  const direct = hit.furnitureUid ?? hit.furniture?.uid;
  return typeof direct === 'number' && Number.isSafeInteger(direct) ? direct : null;
}

function extractCell(hit: any): { x: number; z: number } | null {
  if (!hit) return null;
  if (hit.cell && typeof hit.cell.x === 'number' && typeof hit.cell.z === 'number') {
    return { x: hit.cell.x, z: hit.cell.z };
  }
  if (typeof hit.x === 'number' && typeof hit.z === 'number') {
    return { x: hit.x, z: hit.z };
  }
  return null;
}

function extractRoomId(hit: any, layout: HouseLayoutDef): string | null {
  if (!hit) return null;
  if (typeof hit.roomId === 'string' && hit.roomId) return hit.roomId;
  if (typeof hit.room?.id === 'string' && hit.room.id) return hit.room.id;
  const cell = extractCell(hit);
  if (!cell) return null;
  return roomAtCell(layout, cell.x, cell.z)?.id ?? null;
}

function readWallMode(scene: any): WallModeKey {
  const mode = scene?.wallMode;
  return mode === 'full' || mode === 'low' ? mode : 'half';
}

function wallModeLabel(mode: WallModeKey): string {
  if (mode === 'full') return t('house.wallModeFull');
  if (mode === 'low') return t('house.wallModeLow');
  return t('house.wallModeHalf');
}

function surfaceNameKey(kind: SurfaceKind, styleId: string): string {
  if (kind === 'floor') return 'house.floors.' + styleId;
  if (kind === 'wall') return 'house.walls.' + styleId;
  return 'house.doors.' + styleId;
}

function findWallSpotAtCell(
  layout: HouseLayoutDef,
  interior: HouseInterior,
  def: FurnitureDef,
  cx: number,
  cz: number,
  preferredTurn: number,
  ignoreUid?: number,
): { x: number; z: number; turn: number } | null {
  const base = ((preferredTurn % 4) + 4) % 4;
  const turns = [base, (base + 1) % 4, (base + 2) % 4, (base + 3) % 4];
  const room = roomAtCell(layout, cx, cz);
  if (!room) return null;

  for (const turn of turns) {
    const span = furnitureSpan(def, turn);
    const candidates: Array<{ x: number; z: number }> = [{ x: cx, z: cz }];
    const clampedX = clamp(cx, room.x, room.x + room.w - span.w);
    const clampedZ = clamp(cz, room.z, room.z + room.d - span.d);
    if (clampedX !== cx || clampedZ !== cz) {
      candidates.push({ x: clampedX, z: clampedZ });
    }
    for (const pos of candidates) {
      if (canPlaceFurniture(layout, interior, def, pos.x, pos.z, turn, ignoreUid)) {
        return { x: pos.x, z: pos.z, turn };
      }
    }
  }
  return null;
}

function hasAnyWallBackingAtCell(
  layout: HouseLayoutDef,
  def: FurnitureDef,
  cx: number,
  cz: number,
): boolean {
  const room = roomAtCell(layout, cx, cz);
  if (!room) return false;
  for (let turn = 0; turn < 4; turn += 1) {
    const span = furnitureSpan(def, turn);
    const clampedX = clamp(cx, room.x, room.x + room.w - span.w);
    const clampedZ = clamp(cz, room.z, room.z + room.d - span.d);
    if (isWallBackingValid(layout, room, cx, cz, span.w, span.d, turn)) return true;
    if (
      (clampedX !== cx || clampedZ !== cz) &&
      isWallBackingValid(layout, room, clampedX, clampedZ, span.w, span.d, turn)
    ) {
      return true;
    }
  }
  return false;
}

function resolveNonWallSpotAtCell(
  layout: HouseLayoutDef,
  interior: HouseInterior,
  def: FurnitureDef,
  cx: number,
  cz: number,
  turn: number,
  ignoreUid?: number,
): { x: number; z: number } | null {
  if (canPlaceFurniture(layout, interior, def, cx, cz, turn, ignoreUid)) {
    return { x: cx, z: cz };
  }
  const room = roomAtCell(layout, cx, cz);
  if (!room) return null;
  const span = furnitureSpan(def, turn);
  const clampedX = clamp(cx, room.x, room.x + room.w - span.w);
  const clampedZ = clamp(cz, room.z, room.z + room.d - span.d);
  if (
    (clampedX !== cx || clampedZ !== cz) &&
    canPlaceFurniture(layout, interior, def, clampedX, clampedZ, turn, ignoreUid)
  ) {
    return { x: clampedX, z: clampedZ };
  }
  return null;
}

function isEditableKeyboardTarget(target: EventTarget | null): boolean {
  if (!target || typeof target !== 'object') return false;
  const tag = String((target as { tagName?: string }).tagName ?? '').toUpperCase();
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return Boolean((target as { isContentEditable?: boolean }).isContentEditable);
}

let sharedCardsHost: SharedThreeHost | null = null;
let sharedCards: FurnitureCardsHandle | null = null;
let sharedCardsUnsub: (() => void) | null = null;

function obtainFurnitureCards(host: SharedThreeHost): FurnitureCardsHandle {
  if (sharedCards && sharedCardsHost === host) {
    return sharedCards;
  }
  sharedCardsUnsub?.();
  sharedCardsUnsub = null;
  sharedCards?.dispose();
  sharedCards = furnitureCards(() => host.renderer);
  sharedCardsHost = host;
  sharedCardsUnsub = host.subscribe({
    onBeforeRendererReplace: () => sharedCards?.reset(),
    onContextRestored: () => sharedCards?.reset(),
  });
  return sharedCards;
}

export function mountHouseInterior(
  parent: Container,
  opts: HouseInteriorMountOptions,
): HouseInteriorController {
  const houseLayout = houseLayouts[opts.kind];
  let currentHouseTurn = opts.houseTurn;
  let disposed = false;
  let isActive = true;
  let committing = false;
  let forceSceneFrame = true;

  let viewport: LayoutBox = opts.initialViewport
    ? {
        width: Math.max(1, opts.initialViewport.width),
        height: Math.max(1, opts.initialViewport.height),
        inset: { ...opts.initialViewport.inset },
      }
    : {
        width: 360,
        height: 640,
        inset: { top: 0, bottom: 0, left: 0, right: 0 },
      };

  let activeTab: DrawerTabKey = 'kitchen';

  let editState: EditState | null = null;
  let paintState: PaintState | null = null;
  let lastHoverRoomId: string | null = null;
  let lastHoverDoorKey: string | null = null;

  // Loading state
  const suppressLoadingOverlay = Boolean(opts.suppressLoadingOverlay);
  type LoadingOrientation = 'portrait' | 'landscape';
  const loadingHouseEntry = Object.hasOwn(houseLoadingScenes.houses, opts.kind)
    ? houseLoadingScenes.houses[opts.kind as keyof typeof houseLoadingScenes.houses]
    : undefined;
  const loadingSceneTextures: Partial<Record<LoadingOrientation, Texture>> = {};
  const loadingScenePending = new Set<LoadingOrientation>();
  const loadingSceneFailed = new Set<LoadingOrientation>();
  let loadingTargetProgress = 0.08;
  let loadingDisplayedProgress = 0.04;
  let loadingPrepared = false;
  let firstSceneRendered = false;
  let loadingOverlayStart: number | null = null;
  let loadingArtShownAt: number | null = null;
  let loadingFadeStart: number | null = null;
  let loadingDone = suppressLoadingOverlay;
  const isInteractive = () =>
    loadingPrepared &&
    firstSceneRendered &&
    (suppressLoadingOverlay || loadingDone || loadingFadeStart !== null);

  // Sync signature to avoid needless UI rebuilds on clock-only syncs
  let lastUiWorldKey = '';

  const readInterior = (world = opts.getWorld()): HouseInterior =>
    getHouseInterior(world, opts.instanceId) ?? defaultHouseInterior(opts.kind);

  const resolveIcon = (id: string): Texture | undefined =>
    opts.uiIcon?.(id) ?? (id === 'decoration-shell' ? opts.shellIcon?.() : undefined);

  const scene = new HouseInteriorScene(
    opts.host,
    opts.kind,
    currentHouseTurn,
    readInterior(),
  );
  const requestFurnitureThumb = obtainFurnitureCards(opts.host);

  // Layer stack in gl-ui draw order (back -> front; no zIndex)
  const root = parent.addChild(new Container({ label: 'house-interior-root' }));
  const surface = root.addChild(new Container({ label: 'house-interior-surface' }));
  surface.eventMode = 'static';
  surface.cursor = 'grab';

  const hudLayer = root.addChild(new Container({ label: 'house-interior-hud' }));
  const actionBarLayer = root.addChild(new Container({ label: 'house-interior-action-bar' }));
  const loadingLayer = root.addChild(new Container({ label: 'house-interior-loading' }));
  if (suppressLoadingOverlay) {
    loadingLayer.visible = false;
    loadingLayer.eventMode = 'none';
    loadingLayer.interactiveChildren = false;
    loadingLayer.hitArea = null;
  } else {
    loadingLayer.eventMode = 'static';
    stopPointerPropagation(loadingLayer);
  }

  // Persistent loading overlay nodes (fullscreen villa background + bottom HUD card; no game Logo)
  const loadingBg = loadingLayer.addChild(inkGraphics());
  const loadingSceneSprite = loadingLayer.addChild(new Sprite({ label: 'house-loading-scene', roundPixels: true }));
  loadingSceneSprite.eventMode = 'none';
  loadingSceneSprite.visible = false;
  const loadingSceneMask = loadingLayer.addChild(inkGraphics());
  loadingSceneSprite.mask = loadingSceneMask;
  const loadingCard = loadingLayer.addChild(inkGraphics());
  const loadingTitle = loadingLayer.addChild(
    new Text({
      text: t('house.loadingTitle', { name: t('harbor.' + opts.kind), id: opts.instanceId }),
      style: makeTextStyle(22, palette.loadingAccent, '800', 'center'),
    }),
  );
  loadingTitle.eventMode = 'none';
  const loadingTrack = loadingLayer.addChild(inkGraphics());
  const loadingFill = loadingLayer.addChild(inkGraphics());
  const loadingCaption = loadingLayer.addChild(
    new Text({
      text: t('house.loading'),
      style: makeTextStyle(14, palette.cream, '700', 'center'),
    }),
  );
  loadingCaption.eventMode = 'none';
  let loadingBarW = 220;

  const orientationOfViewport = (): LoadingOrientation =>
    viewport.width >= viewport.height ? 'landscape' : 'portrait';

  function activeLoadingTexture(): Texture | undefined {
    const current = orientationOfViewport();
    const curTex = loadingSceneTextures[current];
    if (curTex && !curTex.destroyed) return curTex;
    const other: LoadingOrientation = current === 'landscape' ? 'portrait' : 'landscape';
    const otherTex = loadingSceneTextures[other];
    return otherTex && !otherTex.destroyed ? otherTex : undefined;
  }

  function requestLoadingArt(orientation: LoadingOrientation): void {
    if (suppressLoadingOverlay || loadingDone || disposed || !loadingHouseEntry) return;
    const existing = loadingSceneTextures[orientation];
    if (existing && !existing.destroyed) return;
    if (loadingScenePending.has(orientation) || loadingSceneFailed.has(orientation)) return;
    const variant = loadingHouseEntry[orientation];
    const cached = opts.cachedTexture?.(variant.path);
    if (cached && !cached.destroyed) {
      loadingSceneTextures[orientation] = cached;
      layoutLoadingOverlay();
      opts.markDirty();
      return;
    }
    if (!opts.loadTexture) return;
    loadingScenePending.add(orientation);
    void opts.loadTexture(variant.path).then((tex) => {
      loadingScenePending.delete(orientation);
      if (disposed || loadingDone) return;
      if (tex && !tex.destroyed) {
        loadingSceneTextures[orientation] = tex;
        layoutLoadingOverlay();
        opts.markDirty();
      } else {
        loadingSceneFailed.add(orientation);
        opts.markDirty();
      }
    }).catch(() => {
      loadingScenePending.delete(orientation);
      if (disposed || loadingDone) return;
      loadingSceneFailed.add(orientation);
      opts.markDirty();
    });
  }

  function clearContainer(layer: Container): void {
    const removed = layer.removeChildren();
    for (const child of removed) {
      if (!child.destroyed) child.destroy({ children: true });
    }
  }

  function pushEditPreviewToScene(): void {
    if (!editState) {
      scene.setEditPreview(null);
      scene.setGridVisible(false);
    } else {
      const payload: InteriorEditPreview = {
        furnitureId: editState.id,
        x: editState.x,
        z: editState.z,
        turn: editState.turn,
        valid: editState.valid,
        moveUid: editState.moveUid,
      };
      scene.setEditPreview(payload);
      scene.setGridVisible(true);
    }
    forceSceneFrame = true;
    opts.markDirty();
  }

  function cancelEdit(): void {
    if (!editState) return;
    editState = null;
    pushEditPreviewToScene();
    rebuildUi();
  }

  function pushSurfaceDraftToScene(): void {
    if (!paintState || paintState.targets.size === 0) {
      scene.setSurfaceDraft(null);
      return;
    }
    const interior = readInterior();
    if (paintState.kind === 'door') {
      const draftDoors: Record<string, string> = {};
      for (const key of layoutDoorKeys(houseLayout)) {
        draftDoors[key] =
          (interior.doors && Object.hasOwn(interior.doors, key) ? interior.doors[key] : undefined) ??
          defaultDoorId;
      }
      for (const doorKey of paintState.targets) {
        draftDoors[doorKey] = paintState.styleId;
      }
      const draft: InteriorSurfaceDraft = { doors: draftDoors };
      scene.setSurfaceDraft(draft);
      return;
    }
    const draftRooms: Record<string, { floor: string; wall: string }> = {};
    for (const room of houseLayout.rooms) {
      const src = interior.rooms[room.id];
      draftRooms[room.id] = {
        floor: src?.floor ?? defaultFloorId,
        wall: src?.wall ?? defaultWallId,
      };
    }
    for (const roomId of paintState.targets) {
      const entry = draftRooms[roomId];
      if (entry) entry[paintState.kind] = paintState.styleId;
    }
    const draft: InteriorSurfaceDraft = { rooms: draftRooms };
    scene.setSurfaceDraft(draft);
  }

  function clearPaintState(): void {
    if (!paintState) return;
    paintState = null;
    lastHoverRoomId = null;
    lastHoverDoorKey = null;
    scene.setSurfaceDraft(null);
    scene.setSurfaceHighlight(null);
    scene.setDoorHighlight(null);
  }

  function cancelPaint(): void {
    if (!paintState) return;
    clearPaintState();
    forceSceneFrame = true;
    rebuildUi();
  }

  function startSurfacePaint(kind: SurfaceKind, styleId: string): void {
    if (editState) {
      editState = null;
      pushEditPreviewToScene();
    }
    paintState = { kind, styleId, targets: new Set() };
    lastHoverRoomId = null;
    lastHoverDoorKey = null;
    pushSurfaceDraftToScene();
    if (kind === 'door') {
      scene.setSurfaceHighlight(null);
      scene.setDoorHighlight('all');
    } else {
      scene.setDoorHighlight(null);
      scene.setSurfaceHighlight('all');
    }
    forceSceneFrame = true;
    rebuildUi();
  }

  function previewApplyAll(): void {
    if (!paintState || committing || disposed) return;
    const world = opts.getWorld();
    if (!world) return;
    const interior = readInterior(world);
    const { kind, styleId } = paintState;
    const unlocked = isSurfaceUnlocked(world, kind, styleId);

    if (kind === 'door') {
      const allKeys = layoutDoorKeys(houseLayout);
      const diffKeys = allKeys.filter((key) => {
        const actual =
          (interior.doors && Object.hasOwn(interior.doors, key) ? interior.doors[key] : undefined) ??
          defaultDoorId;
        return actual !== styleId;
      });
      const nextTargets = diffKeys.length > 0 ? diffKeys : !unlocked ? allKeys : [];
      for (const key of nextTargets) paintState.targets.add(key);
      lastHoverDoorKey = null;
      scene.setDoorHighlight('all');
    } else {
      const allRooms = houseLayout.rooms.map((r) => r.id);
      const diffRooms = allRooms.filter((roomId) => {
        const actual =
          interior.rooms[roomId]?.[kind] ?? (kind === 'floor' ? defaultFloorId : defaultWallId);
        return actual !== styleId;
      });
      const nextTargets = diffRooms.length > 0 ? diffRooms : !unlocked ? allRooms : [];
      for (const roomId of nextTargets) paintState.targets.add(roomId);
      lastHoverRoomId = null;
      scene.setSurfaceHighlight('all');
    }

    pushSurfaceDraftToScene();
    forceSceneFrame = true;
    rebuildActionBar();
    opts.markDirty();
  }

  async function confirmSurfacePaint(): Promise<void> {
    if (!paintState || committing || disposed) return;
    const world = opts.getWorld();
    if (!world) return;
    const { kind, styleId, targets } = paintState;
    if (targets.size === 0) {
      opts.toast(t('house.noSurfaceChanges'));
      return;
    }

    const unlocked = isSurfaceUnlocked(world, kind, styleId);
    const interior = readInterior(world);
    const validPool =
      kind === 'door' ? layoutDoorKeys(houseLayout) : houseLayout.rooms.map((r) => r.id);
    const targetIds = [...targets].filter((id) => {
      if (!validPool.includes(id)) return false;
      if (!unlocked) return true;
      if (kind === 'door') {
        const actual =
          (interior.doors && Object.hasOwn(interior.doors, id) ? interior.doors[id] : undefined) ??
          defaultDoorId;
        return actual !== styleId;
      }
      const actual =
        interior.rooms[id]?.[kind] ?? (kind === 'floor' ? defaultFloorId : defaultWallId);
      return actual !== styleId;
    });

    if (targetIds.length === 0) {
      paintState.targets.clear();
      pushSurfaceDraftToScene();
      forceSceneFrame = true;
      rebuildActionBar();
      opts.toast(t('house.noSurfaceChanges'));
      return;
    }

    const cost = unlocked ? 0n : surfaceUnitPrice(world, kind, styleId);
    const shells: bigint = world.decorationShells ?? 0n;
    if (typeof cost !== 'bigint') return;
    if (!unlocked && cost > shells) {
      opts.toast(t('house.shellShort'));
      rebuildActionBar();
      return;
    }

    committing = true;
    try {
      const ok = await opts.action(
        'applyHouseSurface',
        opts.instanceId,
        kind,
        styleId,
        targetIds,
        cost,
      );
      if (disposed) return;
      if (ok) {
        clearPaintState();
        scene.sync(currentHouseTurn, readInterior(opts.getWorld()));
        forceSceneFrame = true;
        opts.toast(unlocked ? t('house.applied') : t('house.unlocked'));
        rebuildUi();
      }
    } finally {
      committing = false;
    }
  }

  function startNewFurniturePlacement(
    def: FurnitureDef,
    world = opts.getWorld(),
    floatFn?: (message: string, opts?: { tone?: string }) => void,
  ): boolean {
    if (!world) return false;
    const notifyDanger = (msg: string) => {
      if (floatFn) floatFn(msg, { tone: 'danger' });
      else if (opts.float) opts.float(msg, { tone: 'danger' });
      else opts.toast(msg);
    };
    const { stock, cost } = furnitureQuote(world, def.id, false);
    const shells: bigint = world.decorationShells ?? 0n;
    if (stock <= 0n && (typeof cost !== 'bigint' || (cost > 0n && shells < cost))) {
      if (typeof cost === 'bigint') notifyDanger(t('house.shellShort'));
      return false;
    }

    const interior = readInterior(world);
    const rawCenter: any = scene.pickCellAtCenter();
    const centerCell =
      extractCell(rawCenter) ?? {
        x: Math.floor(houseLayout.width / 2),
        z: Math.floor(houseLayout.depth / 2),
      };
    const preferredTurn = (((scene.viewQuarter ?? 0) % 4) + 4) % 4;
    const spot = nearestValidFurnitureSpot(
      houseLayout,
      interior,
      def,
      centerCell.x,
      centerCell.z,
      preferredTurn,
    );
    if (!spot) {
      notifyDanger(t('house.noValidSpot'));
      return false;
    }

    if (paintState) clearPaintState();
    editState = {
      id: def.id,
      x: spot.x,
      z: spot.z,
      turn: spot.turn,
      moveUid: null,
      valid: true,
    };
    pushEditPreviewToScene();
    rebuildUi();
    return true;
  }

  function startEditExistingFurniture(uid: number): void {
    const interior = readInterior();
    const placed = interior.furniture.find((item) => item.uid === uid);
    if (!placed || !Object.hasOwn(furnitureById, placed.id)) return;
    if (paintState) clearPaintState();
    editState = {
      id: placed.id,
      x: placed.x,
      z: placed.z,
      turn: placed.turn,
      moveUid: placed.uid,
      valid: true,
    };
    pushEditPreviewToScene();
    rebuildUi();
  }

  function rotateEditingFurniture(): void {
    if (!editState || committing) return;
    const def = furnitureById[editState.id];
    if (!def) return;
    const interior = readInterior();
    const ignoreUid = editState.moveUid ?? undefined;

    if (def.layer === 'wall') {
      const next = findWallSpotAtCell(
        houseLayout,
        interior,
        def,
        editState.x,
        editState.z,
        (editState.turn + 1) % 4,
        ignoreUid,
      );
      if (next && (next.turn !== editState.turn || next.x !== editState.x || next.z !== editState.z)) {
        editState = { ...editState, x: next.x, z: next.z, turn: next.turn, valid: true };
        pushEditPreviewToScene();
      } else {
        opts.toast(t('house.wallRequired'));
      }
      return;
    }

    const nextTurn = (editState.turn + 1) % 4;
    const resolved = resolveNonWallSpotAtCell(
      houseLayout,
      interior,
      def,
      editState.x,
      editState.z,
      nextTurn,
      ignoreUid,
    );
    if (resolved) {
      editState = { ...editState, x: resolved.x, z: resolved.z, turn: nextTurn, valid: true };
    } else {
      editState = { ...editState, turn: nextTurn, valid: false };
    }
    pushEditPreviewToScene();
  }

  async function confirmEditingFurniture(): Promise<void> {
    if (!editState || committing || disposed) return;
    const world = opts.getWorld();
    if (!world) return;
    const interior = readInterior(world);
    const def = furnitureById[editState.id];
    if (!def) {
      cancelEdit();
      return;
    }

    if (editState.moveUid != null) {
      const existing = interior.furniture.find((item) => item.uid === editState!.moveUid);
      if (!existing) {
        cancelEdit();
        return;
      }
      if (
        existing.x === editState.x &&
        existing.z === editState.z &&
        existing.turn === editState.turn
      ) {
        cancelEdit();
        return;
      }
      const valid = canPlaceFurniture(
        houseLayout,
        interior,
        def,
        editState.x,
        editState.z,
        editState.turn,
        editState.moveUid,
      );
      if (!valid) {
        editState = { ...editState, valid: false };
        pushEditPreviewToScene();
        opts.toast(def.layer === 'wall' ? t('house.wallRequired') : t('house.cannotPlace'));
        return;
      }
      committing = true;
      try {
        const ok = await opts.action(
          'placeHouseFurniture',
          opts.instanceId,
          editState.id,
          editState.x,
          editState.z,
          editState.turn,
          editState.moveUid,
          0n,
        );
        if (disposed) return;
        if (ok) {
          opts.toast(t('house.moved'));
          editState = null;
          scene.sync(currentHouseTurn, readInterior(opts.getWorld()));
          pushEditPreviewToScene();
          rebuildUi();
        }
      } finally {
        committing = false;
      }
      return;
    }

    // New placement
    const valid = canPlaceFurniture(
      houseLayout,
      interior,
      def,
      editState.x,
      editState.z,
      editState.turn,
    );
    if (!valid) {
      editState = { ...editState, valid: false };
      pushEditPreviewToScene();
      opts.toast(def.layer === 'wall' ? t('house.wallRequired') : t('house.cannotPlace'));
      return;
    }

    const { cost } = furnitureQuote(world, editState.id, false);
    const shells: bigint = world.decorationShells ?? 0n;
    if (typeof cost !== 'bigint') return;
    if (cost > 0n && shells < cost) {
      opts.toast(t('house.shellShort'));
      rebuildActionBar();
      return;
    }

    committing = true;
    try {
      const ok = await opts.action(
        'placeHouseFurniture',
        opts.instanceId,
        editState.id,
        editState.x,
        editState.z,
        editState.turn,
        null,
        cost,
      );
      if (disposed) return;
      if (ok) {
        opts.toast(t('house.placed'));
        editState = null;
        scene.sync(currentHouseTurn, readInterior(opts.getWorld()));
        pushEditPreviewToScene();
        rebuildUi();
      }
    } finally {
      committing = false;
    }
  }

  async function retrieveEditingFurniture(): Promise<void> {
    if (!editState || editState.moveUid == null || committing || disposed) return;
    const uid = editState.moveUid;
    committing = true;
    try {
      const ok = await opts.action('removeHouseFurniture', opts.instanceId, uid);
      if (disposed) return;
      if (ok) {
        opts.toast(t('house.retrieved'));
        editState = null;
        scene.sync(currentHouseTurn, readInterior(opts.getWorld()));
        pushEditPreviewToScene();
        rebuildUi();
      }
    } finally {
      committing = false;
    }
  }

  function handleSceneTap(sx: number, sy: number): void {
    if (disposed || !isInteractive() || committing || opts.isDialogOpen()) return;
    if (paintState?.kind === 'door') {
      const hit: InteriorHit = scene.pick(sx, sy, true, true);
      if (hit && hit.type === 'door' && layoutDoorKeys(houseLayout).includes(hit.doorKey)) {
        const world = opts.getWorld();
        const interior = readInterior(world);
        const unlocked = isSurfaceUnlocked(world, 'door', paintState.styleId);
        const actualStyle =
          (interior.doors && Object.hasOwn(interior.doors, hit.doorKey)
            ? interior.doors[hit.doorKey]
            : undefined) ?? defaultDoorId;
        if (paintState.targets.has(hit.doorKey)) {
          paintState.targets.delete(hit.doorKey);
        } else if (actualStyle !== paintState.styleId || !unlocked) {
          paintState.targets.add(hit.doorKey);
        }
        lastHoverDoorKey = hit.doorKey;
        scene.setDoorHighlight(hit.doorKey);
        pushSurfaceDraftToScene();
        forceSceneFrame = true;
        rebuildActionBar();
        opts.markDirty();
      }
      return;
    }
    const ignoreFurniture = Boolean(editState || paintState);
    const hit: InteriorHit = scene.pick(sx, sy, ignoreFurniture);

    if (paintState) {
      const roomId = extractRoomId(hit, houseLayout);
      if (!roomId || !houseLayout.rooms.some((r) => r.id === roomId)) return;
      const world = opts.getWorld();
      const interior = readInterior(world);
      const unlocked = isSurfaceUnlocked(world, paintState.kind, paintState.styleId);
      const actualStyle =
        interior.rooms[roomId]?.[paintState.kind] ??
        (paintState.kind === 'floor' ? defaultFloorId : defaultWallId);
      if (paintState.targets.has(roomId)) {
        paintState.targets.delete(roomId);
      } else if (actualStyle !== paintState.styleId || !unlocked) {
        paintState.targets.add(roomId);
      }
      lastHoverRoomId = roomId;
      scene.setSurfaceHighlight(roomId);
      pushSurfaceDraftToScene();
      forceSceneFrame = true;
      rebuildActionBar();
      opts.markDirty();
      return;
    }

    if (editState) {
      const cell = extractCell(hit);
      if (!cell) return;
      const def = furnitureById[editState.id];
      if (!def) return;
      const interior = readInterior();
      const ignoreUid = editState.moveUid ?? undefined;

      if (def.layer === 'wall') {
        const spot = findWallSpotAtCell(
          houseLayout,
          interior,
          def,
          cell.x,
          cell.z,
          editState.turn,
          ignoreUid,
        );
        if (spot) {
          editState = { ...editState, x: spot.x, z: spot.z, turn: spot.turn, valid: true };
          pushEditPreviewToScene();
        } else {
          const backed = hasAnyWallBackingAtCell(houseLayout, def, cell.x, cell.z);
          opts.toast(backed ? t('house.cannotPlace') : t('house.wallRequired'));
        }
        return;
      }

      const resolved = resolveNonWallSpotAtCell(
        houseLayout,
        interior,
        def,
        cell.x,
        cell.z,
        editState.turn,
        ignoreUid,
      );
      if (resolved) {
        editState = { ...editState, x: resolved.x, z: resolved.z, valid: true };
        pushEditPreviewToScene();
      } else {
        opts.toast(t('house.cannotPlace'));
      }
      return;
    }

    // Idle mode: single short tap on placed furniture enters edit mode immediately
    const uid = extractFurnitureUid(hit);
    if (uid != null) {
      startEditExistingFurniture(uid);
    }
  }

  // =========================================================================
  // Loading Overlay Layout & Progress
  // =========================================================================

  function layoutLoadingOverlay(): void {
    if (loadingDone) {
      loadingLayer.visible = false;
      loadingLayer.eventMode = 'none';
      loadingLayer.interactiveChildren = false;
      loadingLayer.hitArea = null;
      return;
    }
    const { width, height, inset } = viewport;
    loadingLayer.visible = true;
    const blocking = loadingFadeStart === null;
    loadingLayer.eventMode = blocking ? 'static' : 'none';
    loadingLayer.interactiveChildren = blocking;
    loadingLayer.hitArea = blocking ? new Rectangle(0, 0, width, height) : null;

    loadingBg.clear().rect(0, 0, width, height).fill(palette.loadingBg);
    loadingSceneMask.clear().rect(0, 0, width, height).fill(0xffffff);

    const sceneTex = activeLoadingTexture();
    if (sceneTex && !sceneTex.destroyed && sceneTex.width > 0 && sceneTex.height > 0) {
      if (loadingSceneSprite.texture !== sceneTex) {
        loadingSceneSprite.texture = sceneTex;
      }
      const scale = Math.max(width / sceneTex.width, height / sceneTex.height);
      loadingSceneSprite.scale.set(scale);
      loadingSceneSprite.position.set(
        (width - sceneTex.width * scale) / 2,
        (height - sceneTex.height * scale) / 2,
      );
      loadingSceneSprite.visible = true;
    } else {
      loadingSceneSprite.visible = false;
    }

    const cardW = Math.max(200, Math.min(width - 32, 420));
    const cardH = 122;
    const bottomMargin = Math.max(18, Math.round(height * 0.035));
    const cardX = Math.round((width - cardW) / 2);
    const cardY = Math.max(inset.top + 12, Math.round(height - inset.bottom - bottomMargin - cardH));

    loadingCard.clear();
    paintPanel(
      loadingCard,
      cardX,
      cardY,
      cardW,
      cardH,
      { color: palette.loadingBg, alpha: 0.86 },
      palette.loadingAccent,
      14,
      1.5,
    );

    loadingTitle.text = t('house.loadingTitle', { name: t('harbor.' + opts.kind), id: opts.instanceId });
    loadingTitle.style.fontFamily = localeTypography().fontFamily;
    fitSingleLine(loadingTitle, 22, cardW - 32);
    loadingTitle.position.set(cardX + (cardW - loadingTitle.width) / 2, cardY + 16);

    loadingBarW = Math.max(120, cardW - 44);
    const barX = cardX + Math.round((cardW - loadingBarW) / 2);
    const barY = cardY + 58;
    loadingTrack
      .clear()
      .roundRect(barX - 2, barY - 2, loadingBarW + 4, 16, 8)
      .fill(palette.loadingTrack)
      .stroke({ color: palette.loadingAccent, width: 1.4 });
    loadingFill.clear().roundRect(0, 0, loadingBarW, 12, 6).fill(palette.loadingFill);
    loadingFill.position.set(barX, barY);
    loadingFill.scale.x = clamp(loadingDisplayedProgress, 0.02, 1);

    loadingCaption.text = t('house.loading');
    loadingCaption.style.fontFamily = localeTypography().fontFamily;
    fitSingleLine(loadingCaption, 14, cardW - 32);
    loadingCaption.position.set(cardX + (cardW - loadingCaption.width) / 2, cardY + 86);
  }

  // =========================================================================
  // HUD (Top Bar + Right Quick Action Buttons + Bottom-Right Decorate Button)
  // =========================================================================

  function rebuildHud(): void {
    clearContainer(hudLayer);
    const { width, height, inset } = viewport;
    const world = opts.getWorld();
    const shells: bigint = world?.decorationShells ?? 0n;
    const topY = inset.top + 10;
    const leftEdge = inset.left + 10;
    const rightEdge = width - inset.right - 10;
    const barH = 38;
    const availW = Math.max(200, rightEdge - leftEdge);

    // Top-left Exit button
    const exitW = availW < 340 ? 100 : 114;
    createButton(hudLayer, leftEdge, topY, exitW, barH, {
      label: 'house-exit-btn',
      text: t('house.exit'),
      tone: 'plain',
      fontSize: 14,
      radius: 12,
      iconId: 'house-exit',
      iconSize: 20,
      resolveIcon,
      onTap: () => {
        if (committing) return;
        opts.onExit();
      },
    });

    // Top-right Decoration Shell balance pill + House name pill
    const gap = 6;
    const rightRoom = Math.max(110, rightEdge - (leftEdge + exitW + 8));
    const shellW = clamp(Math.round(rightRoom * 0.46), 78, 118);
    const shellX = rightEdge - shellW;

    const shellPill = hudLayer.addChild(new Container({ label: 'house-shell-balance' }));
    shellPill.position.set(shellX, topY);
    shellPill.eventMode = 'static';
    shellPill.hitArea = new Rectangle(0, 0, shellW, barH);
    stopPointerPropagation(shellPill);
    addPanel(shellPill, 0, 0, shellW, barH, palette.pale, palette.border, 19, 1.3);
    drawUiIcon(shellPill, 8 + 11, barH / 2, 22, 'decoration-shell', resolveIcon);
    singleLineText(shellPill, compact(shells), 34, 0, Math.max(24, shellW - 42), {
      size: 17,
      color: palette.ink,
      weight: '800',
      align: 'right',
      centerY: barH / 2,
    });

    const titleAvail = shellX - gap - (leftEdge + exitW + 8);
    if (titleAvail >= 58) {
      const titleW = Math.min(148, titleAvail);
      const titleX = shellX - gap - titleW;
      const titlePill = hudLayer.addChild(new Container({ label: 'house-title-pill' }));
      titlePill.position.set(titleX, topY);
      titlePill.eventMode = 'static';
      titlePill.hitArea = new Rectangle(0, 0, titleW, barH);
      stopPointerPropagation(titlePill);
      addPanel(titlePill, 0, 0, titleW, barH, palette.card, palette.border, 19, 1.3);
      singleLineText(titlePill, t('harbor.' + opts.kind), 10, 0, Math.max(24, titleW - 20), {
        size: 14,
        color: palette.ink,
        weight: '800',
        align: 'center',
        centerY: barH / 2,
      });
    }

    // Right-side Quick Action Toolbar:
    // Row 1: Rotate Left 90° (Q) | Rotate Right 90° (E)
    // Row 2: Inner Wall Mode (Half / Full / Low)
    // Row 3: Interior Lights (On / Off)
    // Row 4: Reset View (Home)
    const toolW = 96;
    const toolX = rightEdge - toolW;
    let toolY = topY + barH + 10;
    const rowGap = 6;
    const shortViewport = height < 560;
    const rotH = shortViewport ? 36 : 38;
    const btnH = shortViewport ? 34 : 36;
    const halfW = (toolW - 6) / 2;

    createButton(hudLayer, toolX, toolY, halfW, rotH, {
      label: 'house-rotate-left',
      tone: 'plain',
      radius: 10,
      iconId: 'house-rotate-left',
      iconSize: 24,
      resolveIcon,
      onTap: () => {
        scene.rotateView(-1);
        forceSceneFrame = true;
        opts.markDirty();
      },
    });

    createButton(hudLayer, toolX + halfW + 6, toolY, halfW, rotH, {
      label: 'house-rotate-right',
      tone: 'plain',
      radius: 10,
      iconId: 'house-rotate-right',
      iconSize: 24,
      resolveIcon,
      onTap: () => {
        scene.rotateView(1);
        forceSceneFrame = true;
        opts.markDirty();
      },
    });
    toolY += rotH + rowGap;

    const currentWallMode = readWallMode(scene);
    const wallIconId =
      currentWallMode === 'full'
        ? 'house-wall-full'
        : currentWallMode === 'low'
          ? 'house-wall-low'
          : 'house-wall-half';
    createButton(hudLayer, toolX, toolY, toolW, btnH, {
      label: 'house-wall-mode',
      text: wallModeLabel(currentWallMode),
      tone: 'plain',
      fontSize: 13,
      radius: 10,
      iconId: wallIconId,
      iconSize: 20,
      resolveIcon,
      onTap: () => {
        scene.cycleWallMode();
        forceSceneFrame = true;
        rebuildHud();
        opts.markDirty();
      },
    });
    toolY += btnH + rowGap;

    const lightsOn = Boolean(scene.lightsOn);
    createButton(hudLayer, toolX, toolY, toolW, btnH, {
      label: 'house-light-toggle',
      text: lightsOn ? t('house.lightOn') : t('house.lightOff'),
      tone: lightsOn ? 'gold' : 'plain',
      fontSize: 13,
      radius: 10,
      iconId: lightsOn ? 'house-light-on' : 'house-light-off',
      iconSize: 20,
      resolveIcon,
      onTap: () => {
        scene.toggleLights();
        forceSceneFrame = true;
        rebuildHud();
        opts.markDirty();
      },
    });
    toolY += btnH + rowGap;

    createButton(hudLayer, toolX, toolY, toolW, btnH, {
      label: 'house-reset-view',
      text: t('house.resetView'),
      tone: 'plain',
      fontSize: 12,
      radius: 10,
      iconId: 'house-reset-view',
      iconSize: 20,
      resolveIcon,
      onTap: () => {
        scene.resetView();
        forceSceneFrame = true;
        opts.markDirty();
      },
    });

    // Bottom-right "装修" entry button
    const hideDecorateBtn = Boolean(editState || paintState || opts.isDialogOpen());
    if (!hideDecorateBtn) {
      const decW = 114;
      const decH = 48;
      createButton(hudLayer, rightEdge - decW, height - inset.bottom - decH - 12, decW, decH, {
        label: 'house-decorate-btn',
        text: t('house.decorate'),
        tone: 'gold',
        fontSize: 16,
        radius: 14,
        iconId: 'house-decorate',
        iconSize: 28,
        resolveIcon,
        onTap: () => {
          if (committing) return;
          opts.onOpenDecorate();
        },
      });
    }
  }

  // =========================================================================
  // Decoration Dialog (Reuses canvas-ui setDialog drawer)
  // =========================================================================

  function drawDecorateDialog(dlg: any): void {
    if (disposed) return;
    const world = dlg.w ?? opts.getWorld();
    if (!world) return;

    dlg.tabs(
      DRAWER_TABS.map((key) => ({ key, label: t('house.tabs.' + key) })),
      activeTab,
      (key: DrawerTabKey) => {
        activeTab = key;
        dlg.local.scroll = 0;
        dlg.local.indexKeyboard = 0;
        dlg.refresh();
      },
      { style: 'filter', compact: true, sticky: true, size: 'touch' },
    );

    if (activeTab === 'floors' || activeTab === 'walls' || activeTab === 'doors') {
      const kind: SurfaceKind =
        activeTab === 'floors' ? 'floor' : activeTab === 'walls' ? 'wall' : 'door';
      const catalog = kind === 'floor' ? floorCatalog : kind === 'wall' ? wallCatalog : doorCatalog;
      const items = catalog.map((entry) => {
        const unlocked = isSurfaceUnlocked(world, kind, entry.id);
        const price = unlocked ? 0n : surfaceUnitPrice(world, kind, entry.id);
        const nameKey = surfaceNameKey(kind, entry.id);
        return {
          entry,
          label: t(nameKey),
          preview: (receive: (texture: Texture) => void) =>
            disposed ? undefined : surfaceCard(kind, entry.id, receive),
          price: unlocked ? { text: t('house.owned') } : { shells: price },
          selected: paintState?.kind === kind && paintState.styleId === entry.id,
        };
      });
      dlg.buildCards(items, (item: (typeof items)[number]) => {
        const liveWorld = dlg.currentWorld?.() ?? dlg.w ?? opts.getWorld();
        if (!liveWorld) return;
        startSurfacePaint(kind, item.entry.id);
        opts.onCloseDecorate();
      });
      return;
    }

    const category: FurnitureCategory = activeTab;
    const subs = furnitureSubcategories[category] ?? [];
    for (const subId of subs) {
      dlg.heading(t('house.subs.' + subId), { size: 17 });
      const entries = furnitureCatalog.filter((f) => f.category === category && f.sub === subId);
      const items = entries.map((def) => {
        const { stock, cost } = furnitureQuote(world, def.id, false);
        const badges: Array<{ label: string; color: number; align?: 'left' | 'right' }> = [
          { label: t('house.sizeTag', { w: def.w, d: def.d }), color: palette.badgeSize, align: 'left' },
        ];
        if (def.layer === 'floor') {
          badges.push({ label: t('house.layerFloor'), color: palette.badgeFloor, align: 'right' });
        } else if (def.layer === 'wall') {
          badges.push({ label: t('house.layerWall'), color: palette.badgeWall, align: 'right' });
        } else if (def.layer === 'ceiling') {
          badges.push({ label: t('house.layerCeiling'), color: palette.badgeCeiling, align: 'right' });
        }
        return {
          def,
          label: t('house.furniture.' + def.id),
          preview: (receive: (texture: Texture) => void) =>
            disposed ? undefined : requestFurnitureThumb(def.id, receive),
          price:
            stock > 0n
              ? { text: t('house.stock', { count: compact(stock) }) }
              : { shells: cost },
          selected: editState?.id === def.id && editState.moveUid == null,
          badges,
        };
      });
      dlg.buildCards(items, (item: (typeof items)[number]) => {
        const liveWorld = dlg.currentWorld?.() ?? dlg.w ?? opts.getWorld();
        if (!liveWorld) return;
        const { stock, cost } = furnitureQuote(liveWorld, item.def.id, false);
        const shells: bigint = liveWorld.decorationShells ?? 0n;
        if (stock <= 0n && typeof cost === 'bigint' && cost > shells) {
          dlg.float(t('house.shellShort'), { tone: 'danger' });
          return;
        }
        if (!startNewFurniturePlacement(item.def, liveWorld, dlg.float)) return;
        opts.onCloseDecorate();
      });
    }
  }

  // =========================================================================
  // Bottom Action Bar (Furniture Edit/Place OR Surface Paint)
  // =========================================================================

  function computeActionBarBounds(barH: number): { x: number; y: number; w: number } {
    const { width, height, inset } = viewport;
    const areaLeft = inset.left + 8;
    const areaRight = width - inset.right - 8;
    const availW = Math.max(220, areaRight - areaLeft);
    const w = Math.min(512, availW);
    const x = Math.round(areaLeft + (availW - w) / 2);
    const y = height - inset.bottom - barH - 8;
    return { x, y, w };
  }

  function rebuildActionBar(): void {
    clearContainer(actionBarLayer);
    const world = opts.getWorld();
    const shells: bigint = world?.decorationShells ?? 0n;

    if (paintState) {
      const { kind, styleId } = paintState;
      const barH = 84;
      const { x, y, w } = computeActionBarBounds(barH);
      const bar = actionBarLayer.addChild(new Container({ label: 'house-paint-bar' }));
      bar.position.set(x, y);
      bar.eventMode = 'static';
      bar.hitArea = new Rectangle(0, 0, w, barH);
      stopPointerPropagation(bar);

      addPanel(bar, 0, 0, w, barH, palette.card, palette.border, 12, 1.4);

      const unlocked = isSurfaceUnlocked(world, kind, styleId);
      const price = unlocked ? 0n : surfaceUnitPrice(world, kind, styleId);
      const short = !unlocked && typeof price === 'bigint' && shells < price;
      const styleName = t(surfaceNameKey(kind, styleId));
      const hintStr = kind === 'door' ? t('house.tapDoorHint') : t('house.tapRoomHint');

      // Title + hint (+ price if locked)
      const infoY = 17;
      if (!unlocked && typeof price === 'bigint' && price > 0n) {
        const iconS = 16;
        const priceLabel = new Text({
          text: compact(price),
          style: makeTextStyle(14, short ? palette.red : palette.green, '800', 'left'),
        });
        priceLabel.eventMode = 'none';
        fitSingleLine(priceLabel, 14, Math.max(32, w * 0.28));
        const priceW = iconS + 3 + priceLabel.width;

        const textRoom = Math.max(80, w - 24 - priceW - 10);
        const titleLabel = singleLineText(bar, `${styleName} · ${hintStr}`, 12, 0, textRoom, {
          size: 14,
          color: palette.ink,
          weight: '750',
          align: 'left',
          centerY: infoY,
        });
        const px = Math.min(w - 12 - priceW, 12 + titleLabel.width + 10);
        drawUiIcon(bar, px + iconS / 2, infoY, iconS, 'decoration-shell', resolveIcon);
        priceLabel.position.set(px + iconS + 3, infoY - priceLabel.height / 2);
        bar.addChild(priceLabel);
      } else {
        singleLineText(bar, `${styleName} · ${hintStr}`, 10, 0, w - 20, {
          size: 14,
          color: palette.ink,
          weight: '750',
          align: 'center',
          centerY: infoY,
        });
      }

      const gap = 6;
      const btnY = 34;
      const btnH = 42;
      const btnW = (w - gap * 4) / 3;
      const hasTargets = paintState.targets.size > 0;

      createButton(bar, gap, btnY, btnW, btnH, {
        label: 'house-paint-cancel',
        text: t('common.cancel'),
        tone: 'plain',
        fontSize: 14,
        radius: 11,
        iconId: 'harbor-cancel',
        iconSize: 18,
        resolveIcon,
        onTap: cancelPaint,
      });

      createButton(bar, gap * 2 + btnW, btnY, btnW, btnH, {
        label: 'house-paint-all',
        text: t('house.applyAll'),
        tone: 'plain',
        fontSize: 14,
        radius: 11,
        iconId: 'house-apply-all',
        iconSize: 18,
        resolveIcon,
        onTap: previewApplyAll,
      });

      createButton(bar, gap * 3 + btnW * 2, btnY, btnW, btnH, {
        label: 'house-paint-confirm',
        text: t('common.confirm'),
        tone: 'gold',
        disabled: !hasTargets,
        fontSize: 14,
        radius: 11,
        iconId: 'harbor-confirm',
        iconSize: 18,
        resolveIcon,
        onTap: () => {
          void confirmSurfacePaint();
        },
        onDisabledTap: () => {
          opts.toast(t('house.noSurfaceChanges'));
        },
      });
      return;
    }

    if (editState) {
      const barH = 82;
      const { x, y, w } = computeActionBarBounds(barH);
      const bar = actionBarLayer.addChild(new Container({ label: 'house-edit-bar' }));
      bar.position.set(x, y);
      bar.eventMode = 'static';
      bar.hitArea = new Rectangle(0, 0, w, barH);
      stopPointerPropagation(bar);

      addPanel(bar, 0, 0, w, barH, palette.card, palette.border, 12, 1.4);

      const isExisting = editState.moveUid != null;
      const nameStr = t('house.furniture.' + editState.id);
      const titleCenterY = 17;

      if (!isExisting) {
        const { stock, cost } = furnitureQuote(world, editState.id, false);
        if (typeof cost === 'bigint' && cost > 0n) {
          const short = shells < cost;
          const iconS = 18;
          const amountLabel = new Text({
            text: compact(cost),
            style: makeTextStyle(15, short ? palette.red : palette.green, '800', 'left'),
          });
          amountLabel.eventMode = 'none';
          fitSingleLine(amountLabel, 15, Math.max(36, w * 0.34));
          const nameLabel = new Text({
            text: nameStr,
            style: makeTextStyle(15, palette.ink, '800', 'left'),
          });
          nameLabel.eventMode = 'none';
          fitSingleLine(nameLabel, 15, Math.max(60, w - 24 - iconS - 4 - amountLabel.width - 10));
          const totalW = nameLabel.width + 10 + iconS + 3 + amountLabel.width;
          const startX = (w - totalW) / 2;
          nameLabel.position.set(startX, titleCenterY - nameLabel.height / 2);
          bar.addChild(nameLabel);
          const iconX = startX + nameLabel.width + 10;
          drawUiIcon(bar, iconX + iconS / 2, titleCenterY, iconS, 'decoration-shell', resolveIcon);
          amountLabel.position.set(iconX + iconS + 3, titleCenterY - amountLabel.height / 2);
          bar.addChild(amountLabel);
        } else if (stock > 0n) {
          const stockStr = t('house.stock', { count: compact(stock) });
          const stockLabel = new Text({
            text: stockStr,
            style: makeTextStyle(13, palette.green, '750', 'left'),
          });
          stockLabel.eventMode = 'none';
          fitSingleLine(stockLabel, 13, Math.max(40, w * 0.36));
          const nameLabel = new Text({
            text: nameStr,
            style: makeTextStyle(15, palette.ink, '800', 'left'),
          });
          nameLabel.eventMode = 'none';
          fitSingleLine(nameLabel, 15, Math.max(60, w - 24 - stockLabel.width - 10));
          const totalW = nameLabel.width + 10 + stockLabel.width;
          const startX = (w - totalW) / 2;
          nameLabel.position.set(startX, titleCenterY - nameLabel.height / 2);
          stockLabel.position.set(startX + nameLabel.width + 10, titleCenterY - stockLabel.height / 2);
          bar.addChild(nameLabel, stockLabel);
        } else {
          singleLineText(bar, nameStr, 10, 0, w - 20, {
            size: 15,
            color: palette.ink,
            weight: '800',
            align: 'center',
            centerY: titleCenterY,
          });
        }
      } else {
        singleLineText(bar, nameStr, 10, 0, w - 20, {
          size: 15,
          color: palette.ink,
          weight: '800',
          align: 'center',
          centerY: titleCenterY,
        });
      }

      const actions: Array<{
        id: string;
        text: string;
        tone: ButtonTone;
        iconId: string;
        onTap: () => void;
      }> = [
        {
          id: 'house-edit-cancel',
          text: t('common.cancel'),
          tone: 'plain',
          iconId: 'harbor-cancel',
          onTap: cancelEdit,
        },
        ...(isExisting
          ? [
              {
                id: 'house-edit-retrieve',
                text: t('harbor.retrieve'),
                tone: 'danger' as ButtonTone,
                iconId: 'harbor-retrieve',
                onTap: () => {
                  void retrieveEditingFurniture();
                },
              },
            ]
          : []),
        {
          id: 'house-edit-rotate',
          text: t('harbor.rotate'),
          tone: 'plain',
          iconId: 'harbor-rotate',
          onTap: rotateEditingFurniture,
        },
        {
          id: 'house-edit-confirm',
          text: t('common.confirm'),
          tone: 'gold',
          iconId: 'harbor-confirm',
          onTap: () => {
            void confirmEditingFurniture();
          },
        },
      ];

      const gap = 6;
      const btnY = 33;
      const btnH = 42;
      const btnW = (w - gap * (actions.length + 1)) / actions.length;
      actions.forEach((act, idx) => {
        createButton(bar, gap + (btnW + gap) * idx, btnY, btnW, btnH, {
          label: act.id,
          text: act.text,
          tone: act.tone,
          fontSize: 14,
          radius: 11,
          iconId: act.iconId,
          iconSize: 18,
          resolveIcon,
          onTap: act.onTap,
        });
      });
    }
  }

  function rebuildUi(): void {
    if (disposed) return;
    rebuildHud();
    rebuildActionBar();
    opts.markDirty();
  }

  // =========================================================================
  // 3D Surface Pointer Gestures (Pan, Pinch Zoom, Wheel Zoom, Tap, Paint Hover)
  // =========================================================================

  const pointers = new Map<number, { startX: number; startY: number; lastX: number; lastY: number }>();
  let gestureMoved = false;

  const toLocal = (e: any) => root.toLocal(e.global);

  surface.on('pointerdown', (e: any) => {
    if (disposed || !isInteractive()) return;
    if (e.pointerType === 'mouse' && typeof e.button === 'number' && e.button !== 0) return;
    const pos = toLocal(e);
    if (!pointers.size) gestureMoved = false;
    pointers.set(e.pointerId, { startX: pos.x, startY: pos.y, lastX: pos.x, lastY: pos.y });
    surface.cursor = 'grabbing';
    if (pointers.size > 1) gestureMoved = true;
  });

  surface.on('pointermove', (e: any) => {
    if (disposed || !isInteractive() || !paintState || committing || pointers.size > 0 || opts.isDialogOpen()) return;
    if (e.pointerType !== 'mouse') return;
    const pos = toLocal(e);
    if (paintState.kind === 'door') {
      const hit: InteriorHit = scene.pick(pos.x, pos.y, true, true);
      const doorKey =
        hit && hit.type === 'door' && layoutDoorKeys(houseLayout).includes(hit.doorKey)
          ? hit.doorKey
          : null;
      if (doorKey !== lastHoverDoorKey) {
        lastHoverDoorKey = doorKey;
        scene.setDoorHighlight(doorKey ?? 'all');
        forceSceneFrame = true;
        opts.markDirty();
      }
      return;
    }
    const hit: InteriorHit = scene.pick(pos.x, pos.y, true);
    const roomId = extractRoomId(hit, houseLayout);
    if (roomId !== lastHoverRoomId) {
      lastHoverRoomId = roomId;
      scene.setSurfaceHighlight(roomId ?? 'all');
      forceSceneFrame = true;
      opts.markDirty();
    }
  });

  surface.on('globalpointermove', (e: any) => {
    if (disposed || !isInteractive()) return;
    const activePtr = pointers.get(e.pointerId);
    if (!activePtr) return;
    const pos = toLocal(e);

    if (Math.hypot(pos.x - activePtr.startX, pos.y - activePtr.startY) > DRAG_THRESHOLD) {
      gestureMoved = true;
    }

    if (pointers.size === 2) {
      const other = [...pointers.values()].find((p) => p !== activePtr);
      if (other) {
        const beforeDist = Math.max(2, Math.hypot(activePtr.lastX - other.lastX, activePtr.lastY - other.lastY));
        const nowDist = Math.hypot(pos.x - other.lastX, pos.y - other.lastY);
        scene.magnify(nowDist / beforeDist, (pos.x + other.lastX) / 2, (pos.y + other.lastY) / 2);
        forceSceneFrame = true;
        opts.markDirty();
      }
    } else if (gestureMoved) {
      scene.pan(pos.x - activePtr.lastX, pos.y - activePtr.lastY);
      forceSceneFrame = true;
      opts.markDirty();
    }

    activePtr.lastX = pos.x;
    activePtr.lastY = pos.y;
  });

  const endSurfacePointer = (e: any, cancelled = false) => {
    const ptr = pointers.get(e.pointerId);
    if (!ptr) return;
    pointers.delete(e.pointerId);
    if (!pointers.size) {
      surface.cursor = 'grab';
      if (!gestureMoved && !cancelled && !disposed && isInteractive()) {
        const pos = toLocal(e);
        handleSceneTap(pos.x, pos.y);
      }
    }
  };

  surface.on('pointerup', (e: any) => endSurfacePointer(e, false));
  surface.on('pointerupoutside', (e: any) => endSurfacePointer(e, true));
  surface.on('pointercancel', (e: any) => endSurfacePointer(e, true));

  surface.on('wheel', (e: any) => {
    if (disposed || !isInteractive()) return;
    const pos = toLocal(e);
    const delta = clamp(e.deltaY, -160, 160);
    scene.magnify(Math.exp(-delta * 0.0018), pos.x, pos.y);
    forceSceneFrame = true;
    opts.markDirty();
  });

  // =========================================================================
  // Keyboard Controls
  // =========================================================================

  function onKeyDown(e: KeyboardEvent): void {
    if (disposed || !isActive || e.ctrlKey || e.metaKey || e.altKey) return;
    if (opts.isDialogOpen()) return;
    if (isEditableKeyboardTarget(e.target)) return;

    const key = e.key.toLowerCase();
    if (!isInteractive()) {
      if (key === 'escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        opts.onExit();
      }
      return;
    }

    if (key === 'escape') {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!handleBack()) opts.onExit();
      return;
    }

    let handled = true;
    if (key === 'w') scene.pan(0, 50);
    else if (key === 's') scene.pan(0, -50);
    else if (key === 'a') scene.pan(50, 0);
    else if (key === 'd') scene.pan(-50, 0);
    else if (key === '+' || key === '=') scene.magnify(1.24);
    else if (key === '-') scene.magnify(1 / 1.24);
    else if (key === 'q') scene.rotateView(-1);
    else if (key === 'e') scene.rotateView(1);
    else if (key === 'home') scene.resetView();
    else if (key === 'r' && editState) rotateEditingFurniture();
    else handled = false;

    if (handled) {
      e.preventDefault();
      e.stopImmediatePropagation();
      forceSceneFrame = true;
      opts.markDirty();
    }
  }

  window.addEventListener('keydown', onKeyDown, true);

  const stopLocaleWatch = onLocaleChange(() => {
    if (disposed) return;
    layoutLoadingOverlay();
    rebuildUi();
  });

  // =========================================================================
  // Scene Prepare Boot
  // =========================================================================

  Promise.resolve(
    scene.prepare((progress: number) => {
      if (disposed) return;
      if (typeof progress === 'number' && Number.isFinite(progress)) {
        loadingTargetProgress = Math.max(loadingTargetProgress, clamp(progress, 0, 1));
        opts.markDirty();
      }
    }),
  )
    .catch((err) => {
      console.error('[house-interior] scene.prepare failed:', err);
    })
    .finally(() => {
      if (disposed) return;
      loadingTargetProgress = 1;
      loadingPrepared = true;
      forceSceneFrame = true;
      opts.markDirty();
    });

  // =========================================================================
  // Controller API
  // =========================================================================

  function computeUiWorldKey(world: any, interior: HouseInterior): string {
    const shells = String(world?.decorationShells ?? 0n);
    const floors = Array.isArray(world?.houseFloorsUnlocked) ? world.houseFloorsUnlocked.join(',') : '';
    const walls = Array.isArray(world?.houseWallsUnlocked) ? world.houseWallsUnlocked.join(',') : '';
    const doorsUnlocked = Array.isArray(world?.houseDoorsUnlocked) ? world.houseDoorsUnlocked.join(',') : '';
    const owned = world?.furnitureOwned
      ? Object.entries(world.furnitureOwned)
          .map(([k, v]) => `${k}:${String(v)}`)
          .join(',')
      : '';
    const placed = interior.furniture.map((f) => `${f.uid}:${f.id}:${f.x},${f.z},${f.turn}`).join(';');
    const rooms = Object.entries(interior.rooms)
      .map(([r, s]) => `${r}:${s.floor}/${s.wall}`)
      .join(';');
    const doors = interior.doors
      ? Object.entries(interior.doors)
          .map(([k, v]) => `${k}:${v}`)
          .join(';')
      : '';
    return `${shells}|${floors}|${walls}|${doorsUnlocked}|${owned}|${placed}|${rooms}|${doors}`;
  }

  function resize(nextLayout: LayoutBox): void {
    if (disposed) return;
    viewport = {
      width: Math.max(1, nextLayout.width),
      height: Math.max(1, nextLayout.height),
      inset: { ...nextLayout.inset },
    };
    surface.hitArea = new Rectangle(0, 0, viewport.width, viewport.height);
    scene.resize(viewport.width, viewport.height);
    forceSceneFrame = true;
    if (!suppressLoadingOverlay && !loadingDone) {
      requestLoadingArt(orientationOfViewport());
    }
    layoutLoadingOverlay();
    rebuildUi();
  }

  function sync(world: any, houseTurn: number): void {
    if (disposed || !world) return;
    currentHouseTurn = houseTurn;
    const interior = readInterior(world);
    scene.sync(currentHouseTurn, interior);

    if (editState?.moveUid != null) {
      const stillThere = interior.furniture.some((item) => item.uid === editState!.moveUid);
      if (!stillThere) {
        editState = null;
        pushEditPreviewToScene();
      }
    }

    const nextKey = computeUiWorldKey(world, interior);
    if (nextKey !== lastUiWorldKey) {
      lastUiWorldKey = nextKey;
      if (paintState) pushSurfaceDraftToScene();
      forceSceneFrame = true;
      rebuildUi();
    }
  }

  function update(now: number, active: boolean): boolean {
    if (disposed) return false;
    isActive = active;

    let animating = false;

    if (!loadingDone) {
      loadingOverlayStart ??= now;
      if (loadingSceneSprite.visible && loadingArtShownAt === null) {
        loadingArtShownAt = now;
      }
      const target = loadingPrepared ? 1 : loadingTargetProgress;
      if (loadingDisplayedProgress < target) {
        loadingDisplayedProgress = Math.min(target, loadingDisplayedProgress + Math.max(0.03, (target - loadingDisplayedProgress) * 0.25));
        loadingFill.scale.x = clamp(loadingDisplayedProgress, 0.02, 1);
        animating = true;
        opts.markDirty();
      }
      const hasArt = loadingSceneSprite.visible;
      const artPending =
        !hasArt &&
        Boolean(loadingHouseEntry && opts.loadTexture) &&
        loadingScenePending.has(orientationOfViewport()) &&
        now - loadingOverlayStart < LOADING_ART_WAIT_CAP_MS;
      const artHoldDone = !hasArt || (loadingArtShownAt !== null && now - loadingArtShownAt >= LOADING_ART_MIN_HOLD_MS);
      if (loadingPrepared && firstSceneRendered && loadingDisplayedProgress >= 0.99 && !artPending && artHoldDone) {
        if (loadingFadeStart === null) {
          loadingFadeStart = now;
          loadingLayer.eventMode = 'none';
          loadingLayer.interactiveChildren = false;
          loadingLayer.hitArea = null;
        }
        const tFade = clamp((now - loadingFadeStart) / LOADING_FADE_MS, 0, 1);
        loadingLayer.alpha = 1 - tFade;
        animating = true;
        opts.markDirty();
        if (tFade >= 1) {
          loadingDone = true;
          loadingLayer.alpha = 0;
          loadingLayer.visible = false;
          loadingLayer.eventMode = 'none';
          loadingLayer.interactiveChildren = false;
          loadingLayer.hitArea = null;
        }
      }
    }

    if (!active) return animating;

    const rendered = Boolean(
      scene.frame(now, opts.estateClock, opts.weatherSession.rain, forceSceneFrame),
    );
    forceSceneFrame = false;
    if (rendered && loadingPrepared && !firstSceneRendered) {
      firstSceneRendered = true;
      animating = true;
      opts.onFirstFrameReady?.();
      opts.markDirty();
    }

    return rendered || animating;
  }

  function handleBack(): boolean {
    if (editState) {
      cancelEdit();
      return true;
    }
    if (paintState) {
      cancelPaint();
      return true;
    }
    return false;
  }

  function onDialogStateChange(): void {
    if (disposed) return;
    rebuildHud();
    opts.markDirty();
  }

  function onIconsLoaded(): void {
    if (disposed) return;
    rebuildUi();
  }

  function dispose(): void {
    if (disposed) return;
    disposed = true;
    lastHoverRoomId = null;
    lastHoverDoorKey = null;
    window.removeEventListener('keydown', onKeyDown, true);
    stopLocaleWatch();
    pointers.clear();
    try {
      scene.setEditPreview(null);
      scene.setSurfaceDraft(null);
      scene.setSurfaceHighlight(null);
      scene.setDoorHighlight(null);
      scene.setGridVisible(false);
    } catch {
      // Ignore cleanup errors if scene failed during prepare
    }
    scene.dispose();
    if (!root.destroyed) root.destroy({ children: true });
    opts.markDirty();
  }

  // Initial draw
  lastUiWorldKey = computeUiWorldKey(opts.getWorld(), readInterior());
  if (!suppressLoadingOverlay) {
    requestLoadingArt(orientationOfViewport());
  }
  layoutLoadingOverlay();
  rebuildUi();

  return {
    get openingReady() {
      return loadingPrepared && firstSceneRendered;
    },
    resize,
    sync,
    update,
    handleBack,
    drawDecorateDialog,
    onDialogStateChange,
    onIconsLoaded,
    dispose,
  };
}
