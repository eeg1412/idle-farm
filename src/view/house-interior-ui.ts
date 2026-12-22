import {
  Container,
  Graphics,
  GraphicsContext,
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
  type HouseRobotChatContext,
  type InteriorEditPreview,
  type InteriorHit,
  type InteriorSurfaceDraft,
} from '../harbor/interior/scene.ts';
import {
  furnitureCards,
  releaseIdleSurfacePreviews,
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
  onRobotTap?: (context: HouseRobotChatContext) => void;
  getRobotWishes?: () => readonly string[] | undefined;
  getItemIcon?: (itemId: string) => Texture | undefined;
  loadItemIcon?: (itemId: string) => Promise<Texture | undefined>;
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
  setRobotTalking(active: boolean): void;
  releaseBackgroundResources(): void;
  dispose(): void;
};

type LayoutBox = {
  width: number;
  height: number;
  inset: { top: number; bottom: number; left: number; right: number };
};

type DrawerTabKey = 'floors' | 'walls' | 'doors' | FurnitureCategory;

type SurfaceKind = 'floor' | 'wall' | 'door';

type LightMode = 'white' | 'color';

type EditState = {
  id: string;
  x: number;
  z: number;
  turn: number;
  moveUid: number | null;
  valid: boolean;
  lightMode?: LightMode;
  lightColor?: number;
  lightBrightness?: number;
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
const WISH_FILL_COLOR = 0xfff6df;
const WISH_BORDER_COLOR = 0x5a3a22;
const WISH_MAX_ITEMS = 3;
const WISH_ICON_SIZE = 18;
const WISH_GAP = 3;
const WISH_PAD_X = 4;
const WISH_PAD_Y = 3;
const WISH_STROKE_WIDTH = 1.5;
const WISH_BORDER = WISH_STROKE_WIDTH / 2;
const WISH_BOX_BOTTOM = -6;
const WISH_BOX_HEIGHT = WISH_ICON_SIZE + WISH_PAD_Y * 2;
const WISH_MIN_TARGET = 44;

const clamp = (value: number, low: number, high: number): number =>
  Math.max(low, Math.min(high, value));

const WHITE_TEMP_STOPS: ReadonlyArray<{ t: number; hex: number }> = [
  { t: 0.0, hex: 0xffb464 },
  { t: 0.35, hex: 0xffdfa8 },
  { t: 0.68, hex: 0xfff6e6 },
  { t: 1.0, hex: 0xe4f3ff },
];
const COLOR_SLIDER_SATURATION = 0.78;
const WHITE_MODE_MAX_SATURATION = 0.42;
const COLOR_GRADIENT_SEGMENTS = 28;
const BRIGHTNESS_MIN = 0;
const BRIGHTNESS_MAX = 200;
const BRIGHTNESS_STEP = 5;
const BRIGHTNESS_DEFAULT = 100;

function sampleWhiteTempHex(t: number): number {
  const u = clamp(t, 0, 1);
  for (let i = 0; i < WHITE_TEMP_STOPS.length - 1; i += 1) {
    const a = WHITE_TEMP_STOPS[i];
    const b = WHITE_TEMP_STOPS[i + 1];
    if (u <= b.t || i === WHITE_TEMP_STOPS.length - 2) {
      const k = b.t > a.t ? clamp((u - a.t) / (b.t - a.t), 0, 1) : 0;
      const ar = (a.hex >> 16) & 0xff;
      const ag = (a.hex >> 8) & 0xff;
      const ab = a.hex & 0xff;
      const br = (b.hex >> 16) & 0xff;
      const bg = (b.hex >> 8) & 0xff;
      const bb = b.hex & 0xff;
      const r = clamp(Math.round(ar + (br - ar) * k), 0, 255);
      const g = clamp(Math.round(ag + (bg - ag) * k), 0, 255);
      const bl = clamp(Math.round(ab + (bb - ab) * k), 0, 255);
      return (r << 16) | (g << 8) | bl;
    }
  }
  return WHITE_TEMP_STOPS[WHITE_TEMP_STOPS.length - 1].hex;
}

function hsvToHex(h: number, s: number, v: number): number {
  const hh = ((h % 360) + 360) % 360;
  const c = v * s;
  const x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
  const m = v - c;
  let r = 0;
  let g = 0;
  let b = 0;
  if (hh < 60) {
    r = c;
    g = x;
  } else if (hh < 120) {
    r = x;
    g = c;
  } else if (hh < 180) {
    g = c;
    b = x;
  } else if (hh < 240) {
    g = x;
    b = c;
  } else if (hh < 300) {
    r = x;
    b = c;
  } else {
    r = c;
    b = x;
  }
  const R = clamp(Math.round((r + m) * 255), 0, 255);
  const G = clamp(Math.round((g + m) * 255), 0, 255);
  const B = clamp(Math.round((b + m) * 255), 0, 255);
  return (R << 16) | (G << 8) | B;
}

function sampleColorHueHex(t: number): number {
  return hsvToHex(clamp(t, 0, 1) * 360, COLOR_SLIDER_SATURATION, 1.0);
}

function hexToHsv(hex: number): { h: number; s: number; v: number } {
  const clean = (hex >>> 0) & 0xffffff;
  const r = ((clean >> 16) & 0xff) / 255;
  const g = ((clean >> 8) & 0xff) / 255;
  const b = (clean & 0xff) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d > 1e-6) {
    if (max === r) h = 60 * (((g - b) / d) % 6);
    else if (max === g) h = 60 * ((b - r) / d + 2);
    else h = 60 * ((r - g) / d + 4);
  }
  if (h < 0) h += 360;
  const s = max <= 1e-6 ? 0 : d / max;
  return { h, s, v: max };
}

function closestWhiteTempT(hex: number): number {
  const clean = (hex >>> 0) & 0xffffff;
  const tr = (clean >> 16) & 0xff;
  const tg = (clean >> 8) & 0xff;
  const tb = clean & 0xff;
  const steps = 200;
  let bestT = 0.5;
  let bestDist = Infinity;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const sample = sampleWhiteTempHex(t);
    const dr = ((sample >> 16) & 0xff) - tr;
    const dg = ((sample >> 8) & 0xff) - tg;
    const db = (sample & 0xff) - tb;
    const dist = dr * dr + dg * dg + db * db;
    if (dist < bestDist) {
      bestDist = dist;
      bestT = t;
    }
  }
  return bestT;
}

function detectLightMode(hex: number): { mode: LightMode; t: number } {
  const { h, s } = hexToHsv(hex);
  if (s <= WHITE_MODE_MAX_SATURATION) {
    return { mode: 'white', t: closestWhiteTempT(hex) };
  }
  return { mode: 'color', t: clamp(h / 360, 0, 1) };
}

function colorSliderTForMode(mode: LightMode, hex: number): number {
  if (mode === 'white') return closestWhiteTempT(hex);
  return clamp(hexToHsv(hex).h / 360, 0, 1);
}

function normalizeLightColor(hex: number, defaultHex: number): number | undefined {
  const clean = (hex >>> 0) & 0xffffff;
  return clean === ((defaultHex >>> 0) & 0xffffff) ? undefined : clean;
}

function normalizeLightBrightness(value: number | undefined): number | undefined {
  if (value === undefined || !Number.isFinite(value)) return undefined;
  const snapped = clamp(
    Math.round(value / BRIGHTNESS_STEP) * BRIGHTNESS_STEP,
    BRIGHTNESS_MIN,
    BRIGHTNESS_MAX,
  );
  return snapped === BRIGHTNESS_DEFAULT ? undefined : snapped;
}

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

export function releaseIdleHousePreviews(): void {
  sharedCards?.releaseBackgroundResources();
  releaseIdleSurfacePreviews();
}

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
  let doorPaintPrevWallMode: WallModeKey | null = null;
  let lastHoverRoomId: string | null = null;
  let lastHoverDoorKey: string | null = null;
  let activeSliderCleanup: (() => void) | null = null;

  function stopActiveSliderDrag(): void {
    activeSliderCleanup?.();
    activeSliderCleanup = null;
  }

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

  const readRobotGender = (world = opts.getWorld()): 'female' | 'male' =>
    world?.managers?.roles?.robot?.gender === 'male' ? 'male' : 'female';

  const resolveHouseName = (world = opts.getWorld()): string =>
    getHouseInterior(world, opts.instanceId)?.name || t('harbor.' + opts.kind);

  const resolveIcon = (id: string): Texture | undefined =>
    opts.uiIcon?.(id) ?? (id === 'decoration-shell' ? opts.shellIcon?.() : undefined);

  const scene = new HouseInteriorScene(
    opts.host,
    opts.kind,
    currentHouseTurn,
    readInterior(),
    readRobotGender(),
    opts.instanceId,
  );
  const requestFurnitureThumb = obtainFurnitureCards(opts.host);

  // Layer stack in gl-ui draw order (back -> front; no zIndex)
  const root = parent.addChild(new Container({ label: 'house-interior-root' }));
  const surface = root.addChild(new Container({ label: 'house-interior-surface' }));
  surface.eventMode = 'static';
  surface.cursor = 'grab';

  const wishLayer = root.addChild(new Container({ label: 'house-interior-robot-wish' }));
  wishLayer.eventMode = 'none';
  wishLayer.interactiveChildren = false;

  const hudLayer = root.addChild(new Container({ label: 'house-interior-hud' }));
  const actionBarLayer = root.addChild(new Container({ label: 'house-interior-action-bar' }));
  const loadingLayer = root.addChild(new Container({ label: 'house-interior-loading' }));

  // Overhead robot wish bubble (mirrors estate-manager-wish.ts style and 44x44 minimum hit target)
  type WishBubbleLayout = {
    count: number;
    left: number;
    top: number;
    width: number;
    icons: number[];
    extentTop: number;
    extentLeft: number;
    extentRight: number;
    extentBottom: number;
    context: GraphicsContext;
  };
  const wishLayouts: WishBubbleLayout[] = [];
  for (let count = 1; count <= WISH_MAX_ITEMS; count += 1) {
    const boxWidth = count * WISH_ICON_SIZE + (count - 1) * WISH_GAP + WISH_PAD_X * 2;
    const left = Math.round(-boxWidth / 2);
    const top = WISH_BOX_BOTTOM - WISH_BOX_HEIGHT;
    const icons = Array.from(
      { length: count },
      (_, index) => left + WISH_PAD_X + index * (WISH_ICON_SIZE + WISH_GAP) + WISH_ICON_SIZE / 2,
    );
    const extentTop = top - WISH_BORDER;
    const extentLeft = left - WISH_BORDER;
    const extentRight = left + boxWidth + WISH_BORDER;
    const extentBottom = WISH_BOX_BOTTOM + WISH_BORDER;
    const context = new GraphicsContext();
    context
      .roundRect(left, top, boxWidth, WISH_BOX_HEIGHT, WISH_BOX_HEIGHT * 0.3)
      .fill(WISH_FILL_COLOR)
      .stroke({ color: WISH_BORDER_COLOR, width: WISH_STROKE_WIDTH });
    wishLayouts.push({
      count,
      left,
      top,
      width: boxWidth,
      icons,
      extentTop,
      extentLeft,
      extentRight,
      extentBottom,
      context,
    });
  }
  wishLayer.once('destroyed', () => {
    for (const { context } of wishLayouts) context.destroy();
  });

  const wishNode = wishLayer.addChild(new Container({ label: 'house-robot-wish-bubble' }));
  wishNode.visible = false;
  const wishShape = wishNode.addChild(new Graphics());
  const wishIcons: Sprite[] = [];
  for (let index = 0; index < WISH_MAX_ITEMS; index += 1) {
    const icon = wishNode.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: true }));
    icon.anchor.set(0.5);
    icon.visible = false;
    wishIcons.push(icon);
  }

  let robotTalking = false;
  let wishVisible = false;
  let activeWishLayout: WishBubbleLayout | null = null;
  const shownWishItems: string[] = [];
  const wishIconsLoading = new Set<string>();
  const wishIconsFailed = new Set<string>();

  function wishIconFor(itemId: string): Texture | undefined {
    if (wishIconsFailed.has(itemId)) return undefined;
    const texture = opts.getItemIcon?.(itemId);
    if (texture && !texture.destroyed) return texture;
    if (opts.loadItemIcon && !wishIconsLoading.has(itemId)) {
      wishIconsLoading.add(itemId);
      Promise.resolve(opts.loadItemIcon(itemId))
        .then(
          (loaded) => {
            if (!loaded) wishIconsFailed.add(itemId);
            else if (!disposed) opts.markDirty();
          },
          () => {
            wishIconsFailed.add(itemId);
          },
        )
        .finally(() => {
          wishIconsLoading.delete(itemId);
        });
    }
    return undefined;
  }

  function hideWishBubble(): boolean {
    if (!wishVisible && !wishNode.visible) {
      shownWishItems.length = 0;
      return false;
    }
    wishNode.visible = false;
    wishVisible = false;
    shownWishItems.length = 0;
    return true;
  }

  function updateWishBubble(): boolean {
    if (disposed || wishLayer.destroyed) return false;
    const wants = opts.getRobotWishes?.();
    const canShowBase =
      loadingDone &&
      !editState &&
      !paintState &&
      !opts.isDialogOpen() &&
      !robotTalking &&
      Boolean(wants?.length);
    if (!canShowBase || !wants?.length) {
      return hideWishBubble();
    }

    const loadedItems: Array<{ id: string; texture: Texture }> = [];
    for (const itemId of wants) {
      if (loadedItems.length >= WISH_MAX_ITEMS) break;
      const texture = wishIconFor(itemId);
      if (texture) loadedItems.push({ id: itemId, texture });
    }
    if (!loadedItems.length) {
      return hideWishBubble();
    }

    const headPos = scene.getRobotHeadScreenPosition();
    const topSafeY = viewport.inset.top + 56;
    if (!headPos || !headPos.visible || headPos.y < topSafeY) {
      return hideWishBubble();
    }

    let changed = false;
    const count = loadedItems.length;
    const layout = wishLayouts[count - 1];
    if (activeWishLayout !== layout) {
      activeWishLayout = layout;
      wishShape.context = layout.context;
      changed = true;
    }

    for (let slot = 0; slot < count; slot += 1) {
      const { id, texture } = loadedItems[slot];
      const icon = wishIcons[slot];
      if (icon.texture !== texture) {
        icon.texture = texture;
        const dim = Math.max(1, texture.width, texture.height);
        icon.scale.set(WISH_ICON_SIZE / dim);
        changed = true;
      }
      const targetX = layout.icons[slot];
      const targetY = layout.top + WISH_BOX_HEIGHT / 2;
      if (!icon.visible || icon.x !== targetX || icon.y !== targetY) {
        icon.position.set(targetX, targetY);
        icon.visible = true;
        changed = true;
      }
      shownWishItems[slot] = id;
    }
    shownWishItems.length = count;
    for (let index = count; index < WISH_MAX_ITEMS; index += 1) {
      if (wishIcons[index].visible) {
        wishIcons[index].visible = false;
        changed = true;
      }
    }

    const px = Math.round(headPos.x);
    const py = Math.round(headPos.y);
    if (wishNode.x !== px || wishNode.y !== py) {
      wishNode.position.set(px, py);
      changed = true;
    }
    const size = Number.isFinite(headPos.scale) && headPos.scale > 0 ? headPos.scale : 1;
    if (wishNode.scale.x !== size || wishNode.scale.y !== size) {
      wishNode.scale.set(size);
      changed = true;
    }
    if (!wishNode.visible || !wishVisible) {
      wishNode.visible = true;
      wishVisible = true;
      changed = true;
    }
    return changed;
  }

  function hitWishBubble(lx: number, ly: number): boolean {
    if (!wishVisible || !wishNode.visible || !activeWishLayout || !shownWishItems.length) {
      return false;
    }
    const size = wishNode.scale.x;
    let left = wishNode.x + activeWishLayout.extentLeft * size;
    let right = wishNode.x + activeWishLayout.extentRight * size;
    let top = wishNode.y + activeWishLayout.extentTop * size;
    let bottom = wishNode.y + activeWishLayout.extentBottom * size;
    if (right - left < WISH_MIN_TARGET) {
      const middle = (left + right) / 2;
      left = middle - WISH_MIN_TARGET / 2;
      right = middle + WISH_MIN_TARGET / 2;
    }
    if (bottom - top < WISH_MIN_TARGET) {
      top = bottom - WISH_MIN_TARGET;
    }
    return lx >= left && lx <= right && ly >= top && ly <= bottom;
  }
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
      text: resolveHouseName(),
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

  function syncRobotLayoutMode(): void {
    const active = Boolean(editState || paintState);
    if (active) hideWishBubble();
    scene.setLayoutEditMode(active);
    forceSceneFrame = true;
    opts.markDirty();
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
        lightColor: editState.lightColor,
        lightBrightness: editState.lightBrightness,
      };
      scene.setEditPreview(payload);
      scene.setGridVisible(true);
    }
    forceSceneFrame = true;
    opts.markDirty();
  }

  function cancelEdit(): void {
    stopActiveSliderDrag();
    if (!editState) return;
    editState = null;
    pushEditPreviewToScene();
    syncRobotLayoutMode();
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
    if (doorPaintPrevWallMode !== null) {
      scene.setWallMode(doorPaintPrevWallMode);
      doorPaintPrevWallMode = null;
    }
  }

  function cancelPaint(): void {
    if (!paintState) return;
    clearPaintState();
    syncRobotLayoutMode();
    forceSceneFrame = true;
    rebuildUi();
  }

  function startSurfacePaint(kind: SurfaceKind, styleId: string): void {
    paintState = { kind, styleId, targets: new Set() };
    if (editState) {
      stopActiveSliderDrag();
      editState = null;
      pushEditPreviewToScene();
    }
    syncRobotLayoutMode();
    if (kind === 'door') {
      if (doorPaintPrevWallMode === null) {
        const currentMode = readWallMode(scene);
        if (currentMode !== 'full') {
          doorPaintPrevWallMode = currentMode;
          scene.setWallMode('full');
        }
      }
    } else if (doorPaintPrevWallMode !== null) {
      scene.setWallMode(doorPaintPrevWallMode);
      doorPaintPrevWallMode = null;
    }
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
        const latestWorld = opts.getWorld();
        scene.sync(currentHouseTurn, readInterior(latestWorld), readRobotGender(latestWorld));
        syncRobotLayoutMode();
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

    stopActiveSliderDrag();
    editState = {
      id: def.id,
      x: spot.x,
      z: spot.z,
      turn: spot.turn,
      moveUid: null,
      valid: true,
      ...(def.light
        ? {
            lightMode: detectLightMode(def.light.color).mode,
            lightColor: undefined,
            lightBrightness: undefined,
          }
        : {}),
    };
    if (paintState) clearPaintState();
    syncRobotLayoutMode();
    pushEditPreviewToScene();
    rebuildUi();
    return true;
  }

  function startEditExistingFurniture(uid: number): void {
    const interior = readInterior();
    const placed = interior.furniture.find((item) => item.uid === uid);
    if (!placed || !Object.hasOwn(furnitureById, placed.id)) return;
    stopActiveSliderDrag();
    const def = furnitureById[placed.id];
    const lightInit = def?.light
      ? (() => {
          const rawColor = typeof placed.lightColor === 'number' ? placed.lightColor : undefined;
          const normColor =
            rawColor !== undefined ? normalizeLightColor(rawColor, def.light.color) : undefined;
          const rawBrightness =
            typeof placed.lightBrightness === 'number' && Number.isFinite(placed.lightBrightness)
              ? clamp(Math.round(placed.lightBrightness), BRIGHTNESS_MIN, BRIGHTNESS_MAX)
              : undefined;
          const normBrightness =
            rawBrightness !== undefined && rawBrightness !== BRIGHTNESS_DEFAULT
              ? rawBrightness
              : undefined;
          const activeHex = normColor ?? def.light.color;
          return {
            lightMode: detectLightMode(activeHex).mode,
            lightColor: normColor,
            lightBrightness: normBrightness,
          };
        })()
      : {};
    editState = {
      id: placed.id,
      x: placed.x,
      z: placed.z,
      turn: placed.turn,
      moveUid: placed.uid,
      valid: true,
      ...lightInit,
    };
    if (paintState) clearPaintState();
    syncRobotLayoutMode();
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
      const posChanged =
        existing.x !== editState.x ||
        existing.z !== editState.z ||
        existing.turn !== editState.turn;
      const existingLightColor =
        def.light != null && typeof existing.lightColor === 'number'
          ? normalizeLightColor(existing.lightColor, def.light.color)
          : undefined;
      const existingLightBrightness =
        typeof existing.lightBrightness === 'number' && Number.isFinite(existing.lightBrightness)
          ? clamp(Math.round(existing.lightBrightness), BRIGHTNESS_MIN, BRIGHTNESS_MAX)
          : BRIGHTNESS_DEFAULT;
      const nextLightColor = editState.lightColor ?? undefined;
      const nextLightBrightness = editState.lightBrightness ?? BRIGHTNESS_DEFAULT;
      const lightChanged =
        def.light != null &&
        (existingLightColor !== nextLightColor || existingLightBrightness !== nextLightBrightness);
      if (!posChanged && !lightChanged) {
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
      const lightOpts = def.light
        ? {
            lightColor: editState.lightColor ?? null,
            lightBrightness: editState.lightBrightness ?? null,
          }
        : undefined;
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
          lightOpts,
        );
        if (disposed) return;
        if (ok) {
          opts.toast(!posChanged && lightChanged ? t('house.lightUpdated') : t('house.moved'));
          stopActiveSliderDrag();
          editState = null;
          const latestWorld = opts.getWorld();
          scene.sync(currentHouseTurn, readInterior(latestWorld), readRobotGender(latestWorld));
          pushEditPreviewToScene();
          syncRobotLayoutMode();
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

    const lightOpts = def.light
      ? {
          lightColor: editState.lightColor ?? null,
          lightBrightness: editState.lightBrightness ?? null,
        }
      : undefined;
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
        lightOpts,
      );
      if (disposed) return;
      if (ok) {
        opts.toast(t('house.placed'));
        stopActiveSliderDrag();
        editState = null;
        const latestWorld = opts.getWorld();
        scene.sync(currentHouseTurn, readInterior(latestWorld), readRobotGender(latestWorld));
        pushEditPreviewToScene();
        syncRobotLayoutMode();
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
        stopActiveSliderDrag();
        editState = null;
        const latestWorld = opts.getWorld();
        scene.sync(currentHouseTurn, readInterior(latestWorld), readRobotGender(latestWorld));
        pushEditPreviewToScene();
        syncRobotLayoutMode();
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

    if (paintState) {
      const hit: InteriorHit = scene.pick(sx, sy, true);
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
      const hit: InteriorHit = scene.pick(sx, sy, true);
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

    // Idle mode: check overhead wish bubble first, then pick furniture or robot (5th param includeRobot = true)
    if (hitWishBubble(sx, sy)) {
      const context = scene.getRobotChatContext();
      if (context) {
        opts.onRobotTap?.({ ...context, wish: shownWishItems[0] });
      }
      return;
    }

    const hit: InteriorHit = scene.pick(sx, sy, false, false, true);
    if (hit.type === 'robot') {
      opts.onRobotTap?.({
        ...hit.context,
        wish: wishVisible ? shownWishItems[0] : undefined,
      });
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

    loadingTitle.text = resolveHouseName();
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

    // Top-right Decoration Shell balance pill & Top-left House name pill
    const gap = 6;
    const shellW = clamp(Math.round(availW * 0.34), 78, 118);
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

    const maxTitleW = Math.max(88, Math.min(220, shellX - gap - leftEdge));
    const titleLabel = new Text({
      text: resolveHouseName(world),
      style: makeTextStyle(14, palette.ink, '800', 'center'),
    });
    titleLabel.eventMode = 'none';
    fitSingleLine(titleLabel, 14, Math.max(40, maxTitleW - 24));
    const titleW = clamp(Math.ceil(titleLabel.width) + 24, Math.min(96, maxTitleW), maxTitleW);
    const titlePill = hudLayer.addChild(new Container({ label: 'house-title-pill' }));
    titlePill.position.set(leftEdge, topY);
    titlePill.eventMode = 'static';
    titlePill.hitArea = new Rectangle(0, 0, titleW, barH);
    stopPointerPropagation(titlePill);
    addPanel(titlePill, 0, 0, titleW, barH, palette.card, palette.border, 19, 1.3);
    titleLabel.position.set((titleW - titleLabel.width) / 2, (barH - titleLabel.height) / 2);
    titlePill.addChild(titleLabel);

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
        if (paintState?.kind === 'door') {
          doorPaintPrevWallMode = null;
        }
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

    // Bottom-left circular icon-only "返回庄园" button & Bottom-right "装修" entry button
    const hideBottomActions = Boolean(editState || paintState || opts.isDialogOpen());
    if (!hideBottomActions) {
      const exitD = 48;
      const r = exitD / 2;
      const exitBtn = hudLayer.addChild(new Container({ label: 'house-exit-btn' }));
      exitBtn.position.set(leftEdge, height - inset.bottom - exitD - 12);
      exitBtn.eventMode = 'static';
      exitBtn.hitArea = new Rectangle(0, 0, exitD, exitD);
      exitBtn.cursor = 'pointer';
      stopPointerPropagation(exitBtn);
      const exitBg = exitBtn.addChild(inkGraphics());
      exitBg.circle(r, r + 2, r).fill(palette.buttonShadow);
      exitBg.circle(r, r, r).fill(palette.pale).stroke({ color: palette.border, width: 1.4 });
      exitBg.circle(r, r, r - 1.5).stroke({ color: 0xfff6e0, width: 0.9 });
      drawUiIcon(exitBtn, r, r, 32, 'house-exit', resolveIcon);
      exitBtn.on('pointertap', (e: any) => {
        if (e.isPrimary === false || (typeof e.button === 'number' && e.button !== 0)) return;
        if (committing) return;
        opts.onExit();
      });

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
    stopActiveSliderDrag();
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
      const def = furnitureById[editState.id];
      const lightSpec = def?.light;
      const hasLight = Boolean(lightSpec);
      const barH = hasLight ? 154 : 82;
      const { x, y, w } = computeActionBarBounds(barH);
      const bar = actionBarLayer.addChild(new Container({ label: 'house-edit-bar' }));
      bar.position.set(x, y);
      bar.eventMode = 'static';
      bar.hitArea = new Rectangle(0, 0, w, barH);
      stopPointerPropagation(bar);

      addPanel(bar, 0, 0, w, barH, palette.card, palette.border, 12, 1.4);

      const isExisting = editState.moveUid != null;
      const nameStr = t('house.furniture.' + editState.id);
      const titleCenterY = hasLight ? 19 : 17;
      const resetW = 52;
      const resetH = 24;
      const resetX = w - 10 - resetW;
      const titleLeftPad = 10;
      const titleRightLimit = hasLight ? resetX - 8 : w - 10;
      const titleMaxW = Math.max(72, titleRightLimit - titleLeftPad);

      const alignTitleX = (contentW: number): number =>
        hasLight
          ? clamp((w - contentW) / 2, titleLeftPad, Math.max(titleLeftPad, titleRightLimit - contentW))
          : (w - contentW) / 2;

      if (!isExisting) {
        const { stock, cost } = furnitureQuote(world, editState.id, false);
        if (typeof cost === 'bigint' && cost > 0n) {
          const short = shells < cost;
          const iconS = hasLight ? 16 : 18;
          const amountLabel = new Text({
            text: compact(cost),
            style: makeTextStyle(15, short ? palette.red : palette.green, '800', 'left'),
          });
          amountLabel.eventMode = 'none';
          fitSingleLine(amountLabel, 15, Math.max(36, titleMaxW * 0.34));
          const nameLabel = new Text({
            text: nameStr,
            style: makeTextStyle(15, palette.ink, '800', 'left'),
          });
          nameLabel.eventMode = 'none';
          fitSingleLine(nameLabel, 15, Math.max(48, titleMaxW - iconS - 4 - amountLabel.width - 10));
          const totalW = nameLabel.width + 10 + iconS + 3 + amountLabel.width;
          const startX = alignTitleX(totalW);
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
          fitSingleLine(stockLabel, 13, Math.max(40, titleMaxW * 0.36));
          const nameLabel = new Text({
            text: nameStr,
            style: makeTextStyle(15, palette.ink, '800', 'left'),
          });
          nameLabel.eventMode = 'none';
          fitSingleLine(nameLabel, 15, Math.max(48, titleMaxW - stockLabel.width - 10));
          const totalW = nameLabel.width + 10 + stockLabel.width;
          const startX = alignTitleX(totalW);
          nameLabel.position.set(startX, titleCenterY - nameLabel.height / 2);
          stockLabel.position.set(startX + nameLabel.width + 10, titleCenterY - stockLabel.height / 2);
          bar.addChild(nameLabel, stockLabel);
        } else {
          const nameLabel = new Text({
            text: nameStr,
            style: makeTextStyle(15, palette.ink, '800', 'left'),
          });
          nameLabel.eventMode = 'none';
          fitSingleLine(nameLabel, 15, titleMaxW);
          nameLabel.position.set(alignTitleX(nameLabel.width), titleCenterY - nameLabel.height / 2);
          bar.addChild(nameLabel);
        }
      } else {
        const nameLabel = new Text({
          text: nameStr,
          style: makeTextStyle(15, palette.ink, '800', 'left'),
        });
        nameLabel.eventMode = 'none';
        fitSingleLine(nameLabel, 15, titleMaxW);
        nameLabel.position.set(alignTitleX(nameLabel.width), titleCenterY - nameLabel.height / 2);
        bar.addChild(nameLabel);
      }

      if (hasLight && lightSpec) {
        const defaultHex = lightSpec.color;
        const defaultInfo = detectLightMode(defaultHex);
        const currentMode: LightMode = editState.lightMode ?? defaultInfo.mode;
        editState.lightMode = currentMode;

        // Row 1 right: compact "Default" reset button (in-place state update during drag)
        const resetBtn = bar.addChild(new Container({ label: 'house-light-reset' }));
        resetBtn.position.set(resetX, 7);
        resetBtn.eventMode = 'static';
        resetBtn.hitArea = new Rectangle(0, 0, resetW, resetH);
        stopPointerPropagation(resetBtn);
        const resetBg = resetBtn.addChild(inkGraphics());
        const resetLabel = singleLineText(resetBtn, t('house.lightReset'), 4, 0, resetW - 8, {
          size: 12,
          color: palette.ink,
          weight: '750',
          align: 'center',
          centerY: (resetH - 2) / 2,
        });

        const isLampModified = (): boolean =>
          Boolean(editState) &&
          (editState!.lightColor !== undefined ||
            (editState!.lightBrightness ?? BRIGHTNESS_DEFAULT) !== BRIGHTNESS_DEFAULT);

        const refreshResetButton = () => {
          const modified = isLampModified();
          const faceH = resetH - 2;
          resetBg.clear();
          paintPanel(
            resetBg,
            0,
            2,
            resetW,
            resetH - 2,
            modified ? palette.goldShadow : palette.line,
            null,
            8,
          );
          paintPanel(
            resetBg,
            0,
            0,
            resetW,
            faceH,
            modified ? palette.gold : palette.gray,
            modified ? palette.goldBorder : palette.line,
            8,
            1.1,
          );
          resetLabel.style.fill = modified ? palette.ink : palette.muted;
          resetBtn.cursor = modified ? 'pointer' : 'default';
        };
        refreshResetButton();

        resetBtn.on('pointertap', (e: any) => {
          if (e.isPrimary === false || (typeof e.button === 'number' && e.button !== 0)) return;
          if (!editState || committing || !isLampModified()) return;
          editState.lightMode = defaultInfo.mode;
          editState.lightColor = undefined;
          editState.lightBrightness = undefined;
          pushEditPreviewToScene();
          rebuildActionBar();
        });

        // Shared slider drag helper (in-place visual updates, no actionBarLayer rebuild during drag)
        const attachSliderDrag = (
          hitNode: Container,
          applyGlobalPoint: (globalPoint: any) => void,
        ) => {
          hitNode.on('pointerdown', (e: any) => {
            if (disposed || !editState || committing) return;
            if (
              e.isPrimary === false ||
              (e.pointerType === 'mouse' && typeof e.button === 'number' && e.button !== 0)
            ) {
              return;
            }
            e.stopPropagation();
            stopActiveSliderDrag();

            const pointerId = e.pointerId;
            applyGlobalPoint(e.global);

            const onGlobalMove = (ev: any) => {
              if (disposed || !editState || ev.pointerId !== pointerId) return;
              ev.stopPropagation();
              applyGlobalPoint(ev.global);
            };
            const onNodeEnd = (ev: any) => {
              if (ev.pointerId !== pointerId) return;
              ev.stopPropagation();
              stopActiveSliderDrag();
            };
            const onWindowEnd = (ev: PointerEvent) => {
              if (ev.pointerId !== pointerId) return;
              stopActiveSliderDrag();
            };
            const onWindowBlur = () => {
              stopActiveSliderDrag();
            };

            hitNode.on('globalpointermove', onGlobalMove);
            hitNode.on('pointerup', onNodeEnd);
            hitNode.on('pointerupoutside', onNodeEnd);
            hitNode.on('pointercancel', onNodeEnd);
            window.addEventListener('pointerup', onWindowEnd, false);
            window.addEventListener('pointercancel', onWindowEnd, false);
            window.addEventListener('blur', onWindowBlur);

            activeSliderCleanup = () => {
              if (!hitNode.destroyed) {
                hitNode.off('globalpointermove', onGlobalMove);
                hitNode.off('pointerup', onNodeEnd);
                hitNode.off('pointerupoutside', onNodeEnd);
                hitNode.off('pointercancel', onNodeEnd);
              }
              window.removeEventListener('pointerup', onWindowEnd, false);
              window.removeEventListener('pointercancel', onWindowEnd, false);
              window.removeEventListener('blur', onWindowBlur);
            };
          });
          hitNode.on('pointerup', (e: any) => e.stopPropagation());
          hitNode.on('pointerupoutside', (e: any) => e.stopPropagation());
          hitNode.on('pointercancel', (e: any) => e.stopPropagation());
          hitNode.on('pointertap', (e: any) => e.stopPropagation());
          hitNode.on('wheel', (e: any) => e.stopPropagation());
        };

        // Row 2: [White | Color] segmented pill + color gradient slider
        const segW = 92;
        const segH = 26;
        const segHalfW = segW / 2;
        const modePill = bar.addChild(new Container({ label: 'house-light-mode-toggle' }));
        modePill.position.set(10, 37);
        modePill.eventMode = 'static';
        modePill.hitArea = new Rectangle(0, 0, segW, segH);
        stopPointerPropagation(modePill);
        addPanel(modePill, 0, 0, segW, segH, palette.pale, palette.border, 13, 1.1);
        addPanel(
          modePill,
          currentMode === 'white' ? 2 : segHalfW,
          2,
          segHalfW - 2,
          segH - 4,
          palette.gold,
          palette.goldBorder,
          11,
          1,
        );

        const switchLightMode = (nextMode: LightMode) => {
          if (!editState || committing || editState.lightMode === nextMode) return;
          editState.lightMode = nextMode;
          if (nextMode === 'white') {
            editState.lightColor =
              defaultInfo.mode === 'white'
                ? undefined
                : normalizeLightColor(sampleWhiteTempHex(0.5), defaultHex);
          } else {
            editState.lightColor =
              defaultInfo.mode === 'color'
                ? undefined
                : normalizeLightColor(sampleColorHueHex(0.55), defaultHex);
          }
          pushEditPreviewToScene();
          rebuildActionBar();
        };

        const addModeHalf = (mode: LightMode, hx: number, textKey: string, label: string) => {
          const active = currentMode === mode;
          const half = modePill.addChild(new Container({ label }));
          half.position.set(hx, 0);
          half.eventMode = 'static';
          half.hitArea = new Rectangle(0, 0, segHalfW, segH);
          half.cursor = active ? 'default' : 'pointer';
          stopPointerPropagation(half);
          singleLineText(half, t(textKey), 3, 0, segHalfW - 6, {
            size: 12,
            color: active ? palette.ink : palette.muted,
            weight: active ? '800' : '700',
            align: 'center',
            centerY: segH / 2,
          });
          half.on('pointertap', (e: any) => {
            if (e.isPrimary === false || (typeof e.button === 'number' && e.button !== 0)) return;
            switchLightMode(mode);
          });
        };
        addModeHalf('white', 0, 'house.lightWhite', 'house-light-mode-white');
        addModeHalf('color', segHalfW, 'house.lightColor', 'house-light-mode-color');

        const colorTrackX = 10 + segW + 8;
        const colorTrackW = Math.max(80, w - colorTrackX - 12);
        const colorHitH = 28;
        const colorTrackH = 14;
        const colorTrackY = (colorHitH - colorTrackH) / 2;
        const colorR = colorTrackH / 2;
        const colorInnerW = Math.max(2, colorTrackW - colorR * 2);
        const sampleModeHex = currentMode === 'white' ? sampleWhiteTempHex : sampleColorHueHex;

        const colorSlider = bar.addChild(new Container({ label: 'house-light-color-slider' }));
        colorSlider.position.set(colorTrackX, 36);
        colorSlider.eventMode = 'static';
        colorSlider.hitArea = new Rectangle(-6, 0, colorTrackW + 12, colorHitH);
        colorSlider.cursor = 'pointer';

        const colorTrackG = colorSlider.addChild(inkGraphics());
        colorTrackG.circle(colorR, colorTrackY + colorR, colorR).fill(sampleModeHex(0));
        colorTrackG.circle(colorTrackW - colorR, colorTrackY + colorR, colorR).fill(sampleModeHex(1));
        for (let i = 0; i < COLOR_GRADIENT_SEGMENTS; i += 1) {
          const sx = colorR + (i / COLOR_GRADIENT_SEGMENTS) * colorInnerW;
          const sw = colorInnerW / COLOR_GRADIENT_SEGMENTS + (i < COLOR_GRADIENT_SEGMENTS - 1 ? 0.6 : 0);
          colorTrackG
            .rect(sx, colorTrackY, sw, colorTrackH)
            .fill(sampleModeHex((i + 0.5) / COLOR_GRADIENT_SEGMENTS));
        }
        colorTrackG
          .roundRect(0, colorTrackY, colorTrackW, colorTrackH, colorR)
          .stroke({ color: palette.border, width: 1.2 });

        if (defaultInfo.mode === currentMode) {
          const tickX = colorR + defaultInfo.t * colorInnerW;
          colorTrackG
            .rect(tickX - 1.4, colorTrackY + 2, 2.8, colorTrackH - 4)
            .fill({ color: palette.ink, alpha: 0.45 });
          colorTrackG
            .rect(tickX - 0.7, colorTrackY + 3, 1.4, colorTrackH - 6)
            .fill({ color: 0xffffff, alpha: 0.92 });
        }

        const colorThumb = colorSlider.addChild(inkGraphics());
        const drawColorThumb = (tVal: number, hexVal: number) => {
          const tx = colorR + clamp(tVal, 0, 1) * colorInnerW;
          colorThumb.position.set(tx, colorTrackY + colorR);
          colorThumb.clear();
          colorThumb.circle(0, 1.2, 9.5).fill({ color: palette.ink, alpha: 0.22 });
          colorThumb.circle(0, 0, 9.5).fill(0xffffff).stroke({ color: palette.border, width: 1.4 });
          colorThumb.circle(0, 0, 6.2).fill(hexVal);
        };

        const activeColorHex = editState.lightColor ?? defaultHex;
        drawColorThumb(colorSliderTForMode(currentMode, activeColorHex), activeColorHex);

        attachSliderDrag(colorSlider, (globalPoint) => {
          if (!editState) return;
          const local = colorSlider.toLocal(globalPoint);
          const nextT = clamp((local.x - colorR) / colorInnerW, 0, 1);
          const sampledHex = sampleModeHex(nextT);
          const prevHex = editState.lightColor ?? defaultHex;
          editState.lightColor = normalizeLightColor(sampledHex, defaultHex);
          drawColorThumb(nextT, sampledHex);
          refreshResetButton();
          if (sampledHex !== prevHex) {
            pushEditPreviewToScene();
          } else {
            opts.markDirty();
          }
        });

        // Row 3: Brightness label + slider (0..200%, 5% step) + percentage readout
        const brightRowY = 68;
        const brightHitH = 28;
        const brightCenterY = brightRowY + brightHitH / 2;
        const labelW = 44;
        const pctW = 46;
        const pctX = w - 10 - pctW;
        singleLineText(bar, t('house.lightBrightness'), 10, 0, labelW, {
          size: 12,
          color: palette.muted,
          weight: '750',
          align: 'left',
          centerY: brightCenterY,
        });

        const initialBrightness = editState.lightBrightness ?? BRIGHTNESS_DEFAULT;
        const brightPctText = new Text({
          text: `${initialBrightness}%`,
          style: makeTextStyle(12, palette.ink, '800', 'right'),
        });
        brightPctText.eventMode = 'none';
        const alignBrightPct = (pct: number) => {
          brightPctText.text = `${pct}%`;
          fitSingleLine(brightPctText, 12, pctW);
          brightPctText.position.set(pctX + Math.max(0, pctW - brightPctText.width), brightCenterY - brightPctText.height / 2);
        };
        alignBrightPct(initialBrightness);
        bar.addChild(brightPctText);

        const brightTrackX = 10 + labelW + 6;
        const brightTrackW = Math.max(80, pctX - 6 - brightTrackX);
        const brightTrackH = 12;
        const brightTrackY = (brightHitH - brightTrackH) / 2;
        const brightR = brightTrackH / 2;
        const brightInnerW = Math.max(2, brightTrackW - brightR * 2);

        const brightSlider = bar.addChild(new Container({ label: 'house-light-brightness-slider' }));
        brightSlider.position.set(brightTrackX, brightRowY);
        brightSlider.eventMode = 'static';
        brightSlider.hitArea = new Rectangle(-6, 0, brightTrackW + 12, brightHitH);
        brightSlider.cursor = 'pointer';

        const brightRail = brightSlider.addChild(inkGraphics());
        brightRail
          .roundRect(0, brightTrackY, brightTrackW, brightTrackH, brightR)
          .fill(palette.line)
          .stroke({ color: palette.border, width: 1 });

        const brightFill = brightSlider.addChild(inkGraphics());

        const brightDefaultTick = brightSlider.addChild(inkGraphics());
        const defaultBrightX = brightR + 0.5 * brightInnerW;
        brightDefaultTick
          .rect(defaultBrightX - 0.8, brightTrackY + 1.5, 1.6, brightTrackH - 3)
          .fill({ color: palette.ink, alpha: 0.38 });

        const brightThumb = brightSlider.addChild(inkGraphics());

        const drawBrightnessVisuals = (pct: number) => {
          const frac = clamp(pct / BRIGHTNESS_MAX, 0, 1);
          const thumbX = brightR + frac * brightInnerW;
          brightFill.clear();
          if (pct > 0) {
            brightFill
              .roundRect(0, brightTrackY, Math.max(brightTrackH, thumbX + brightR), brightTrackH, brightR)
              .fill(palette.gold);
          }
          brightThumb.position.set(thumbX, brightTrackY + brightR);
          brightThumb.clear();
          brightThumb.circle(0, 1.2, 8.8).fill({ color: palette.ink, alpha: 0.22 });
          brightThumb
            .circle(0, 0, 8.8)
            .fill(0xffffff)
            .stroke({ color: pct > 0 ? palette.goldBorder : palette.border, width: 1.5 });
          brightThumb.circle(0, 0, 4.2).fill(pct > 0 ? palette.gold : palette.muted);
          alignBrightPct(pct);
        };
        drawBrightnessVisuals(initialBrightness);

        attachSliderDrag(brightSlider, (globalPoint) => {
          if (!editState) return;
          const local = brightSlider.toLocal(globalPoint);
          const rawT = clamp((local.x - brightR) / brightInnerW, 0, 1);
          const nextPct = clamp(
            Math.round((rawT * BRIGHTNESS_MAX) / BRIGHTNESS_STEP) * BRIGHTNESS_STEP,
            BRIGHTNESS_MIN,
            BRIGHTNESS_MAX,
          );
          const prevPct = editState.lightBrightness ?? BRIGHTNESS_DEFAULT;
          editState.lightBrightness = normalizeLightBrightness(nextPct);
          if (nextPct !== prevPct) {
            drawBrightnessVisuals(nextPct);
            refreshResetButton();
            pushEditPreviewToScene();
          }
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
      const btnY = hasLight ? 104 : 33;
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
    const houseName = interior.name ?? '';
    const shells = String(world?.decorationShells ?? 0n);
    const floors = Array.isArray(world?.houseFloorsUnlocked) ? world.houseFloorsUnlocked.join(',') : '';
    const walls = Array.isArray(world?.houseWallsUnlocked) ? world.houseWallsUnlocked.join(',') : '';
    const doorsUnlocked = Array.isArray(world?.houseDoorsUnlocked) ? world.houseDoorsUnlocked.join(',') : '';
    const owned = world?.furnitureOwned
      ? Object.entries(world.furnitureOwned)
          .map(([k, v]) => `${k}:${String(v)}`)
          .join(',')
      : '';
    const placed = interior.furniture
      .map((f) => `${f.uid}:${f.id}:${f.x},${f.z},${f.turn}:${f.lightColor ?? ''}:${f.lightBrightness ?? ''}`)
      .join(';');
    const rooms = Object.entries(interior.rooms)
      .map(([r, s]) => `${r}:${s.floor}/${s.wall}`)
      .join(';');
    const doors = interior.doors
      ? Object.entries(interior.doors)
          .map(([k, v]) => `${k}:${v}`)
          .join(';')
      : '';
    return `${houseName}|${shells}|${floors}|${walls}|${doorsUnlocked}|${owned}|${placed}|${rooms}|${doors}`;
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
    scene.sync(currentHouseTurn, interior, readRobotGender(world));

    if (editState?.moveUid != null) {
      const stillThere = interior.furniture.some((item) => item.uid === editState!.moveUid);
      if (!stillThere) {
        stopActiveSliderDrag();
        editState = null;
        pushEditPreviewToScene();
        syncRobotLayoutMode();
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

    if (!active) {
      if (hideWishBubble()) opts.markDirty();
      return animating;
    }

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

    const wishChanged = updateWishBubble();
    if (wishChanged) opts.markDirty();

    return rendered || animating || wishChanged;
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
    if (opts.isDialogOpen()) hideWishBubble();
    rebuildHud();
    opts.markDirty();
  }

  function onIconsLoaded(): void {
    if (disposed) return;
    rebuildUi();
  }

  function setRobotTalking(active: boolean): void {
    if (disposed) return;
    const next = Boolean(active);
    if (robotTalking !== next) {
      robotTalking = next;
      if (robotTalking) hideWishBubble();
      opts.markDirty();
    }
    scene.setRobotTalking(next);
    forceSceneFrame = true;
  }

  function dispose(): void {
    if (disposed) return;
    disposed = true;
    stopActiveSliderDrag();
    editState = null;
    paintState = null;
    doorPaintPrevWallMode = null;
    lastHoverRoomId = null;
    lastHoverDoorKey = null;
    window.removeEventListener('keydown', onKeyDown, true);
    stopLocaleWatch();
    pointers.clear();
    try {
      scene.setRobotTalking(false);
      scene.setEditPreview(null);
      scene.setSurfaceDraft(null);
      scene.setSurfaceHighlight(null);
      scene.setDoorHighlight(null);
      scene.setGridVisible(false);
      scene.setLayoutEditMode(false);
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
    setRobotTalking,
    releaseBackgroundResources: () => scene.releaseBackgroundResources(),
    dispose,
  };
}
