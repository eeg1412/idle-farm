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
  roomRects,
  wallCatalog,
  type FurnitureCategory,
  type FurnitureDef,
  type HouseKind,
  type HouseLayoutDef,
  type RoomDef,
} from '../game/house-catalog.ts';
import {
  canPlaceFurniture,
  defaultHouseInterior,
  evaluateHouseQualification,
  furnitureQuote,
  furnitureSpan,
  getHouseInterior,
  isSurfaceUnlocked,
  isWallBackingValid,
  nearestValidFurnitureSpot,
  roomAtCell,
  surfaceUnitPrice,
  type HouseInterior,
  type HouseQualification,
} from '../game/house-interior.ts';
import { houseRoomProgress } from '../game/house-capsules.ts';
import type { HouseCourseStep } from '../game/house-course.ts';
import { managerIds } from '../game/manager-roster.ts';
import { defaultManorAppearance, type ManorOwnerAppearance } from '../game/manor-profile.ts';
import {
  HouseInteriorScene,
  type HouseMealCallBubbleState,
  type HouseRobotChatContext,
  type InteriorEditPreview,
  type InteriorHit,
  type InteriorSurfaceDraft,
} from '../harbor/interior/scene.ts';
import { mountEstateManagerWish, mountHeadTextBubble } from './estate-manager-wish.ts';
import {
  furnitureCards,
  releaseIdleSurfacePreviews,
  surfaceCard,
  type FurnitureCardsHandle,
} from '../harbor/interior/furniture.ts';
import type { SharedThreeHost } from '../harbor/shared-renderer.ts';
import houseLoadingScenes from '../content/house-loading-scenes.json' with { type: 'json' };
import { localeTypography, onLocaleChange, t, tList } from '../i18n/index.ts';
import type { OccupiedRect } from './cloud-save-indicator.ts';
import { mountHelpMark } from './help-mark.ts';
import { compact } from './numbers.ts';

import type { HouseDevelopmentPanel } from './house-development-panel.ts';

declare const __DEV_TEST_MODE__: boolean;
const developmentToolsEnabled = typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__;

export type HouseInteriorMountOptions = {
  host: SharedThreeHost;
  instanceId: number;
  kind: HouseKind;
  houseTurn: number;
  getWorld: () => any;
  action: (name: string, ...args: any[]) => Promise<boolean>;
  toast: (message: string) => void;
  float?: (message: string, opts?: { tone?: string }) => void;
  sceneFloat?: (message: string, at?: { x: number; y: number }) => void;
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
  onExplainMoveIn?: (context: { gender: 'female' | 'male'; qualification: HouseQualification }) => void;
  onExplainFurnishing?: (context: { gender: 'female' | 'male'; bareRoomIds: readonly string[] }) => void;
  getRobotWishes?: () => readonly string[] | undefined;
  getItemIcon?: (itemId: string) => Texture | undefined;
  loadItemIcon?: (itemId: string) => Promise<Texture | undefined>;
  isHouseCourseLocked?: () => boolean;
  getHouseCourseStep?: () => HouseCourseStep | null;
  onHouseCourseAction?: (kind: 'surface' | 'furniture', stepId: string) => void;
};

export type HouseInteriorController = {
  readonly openingReady: boolean;
  readonly loadingFinished: boolean;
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
  /** Lights the floors of the rooms the robot is talking about; null, or the end of its talk, clears them. */
  setTalkRooms(roomIds: readonly string[] | null): void;
  getCourseSpot(
    key: string,
  ): { rect: { left: number; top: number; right: number; bottom: number }; run: () => void } | null;
  getEditPreviewBounds(): { left: number; top: number; right: number; bottom: number } | null;
  isInEditOrPaint(): 'edit' | 'paint' | null;
  /** Bottom controls shown now, in screen coordinates; the cloud save capsule keeps clear of them. */
  bottomControls(): OccupiedRect[];
  isCommitting(): boolean;
  getActivePaintState(): { kind: 'floor' | 'wall' | 'door'; styleId: string } | null;
  getActiveEditState(): { furnitureId: string; moveUid: number | null; turn: number } | null;
  getActiveEditTurn(): number | null;
  hasPaintTargetSelected(targetId: string): boolean;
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

// Everyone who may drop by. The robot lives here.
const visitRoles = managerIds.filter((role) => role !== 'robot');
const MIN_TEXT_SCALE = 0.25;
const DRAG_THRESHOLD = 6;
const LOADING_ART_WAIT_CAP_MS = 600;
const LOADING_ART_MIN_HOLD_MS = 500;
const LOADING_FADE_MS = 280;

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

function roomSubRectAt(
  room: RoomDef,
  cx: number,
  cz: number,
): { readonly x: number; readonly z: number; readonly w: number; readonly d: number } {
  return (
    roomRects(room).find(
      (r) => cx >= r.x && cx < r.x + r.w && cz >= r.z && cz < r.z + r.d,
    ) ?? room
  );
}

function spotCandidatesAtCell(
  room: RoomDef,
  cx: number,
  cz: number,
  spanW: number,
  spanD: number,
): Array<{ x: number; z: number }> {
  const candidates: Array<{ x: number; z: number }> = [{ x: cx, z: cz }];
  const pushUnique = (x: number, z: number) => {
    if (!candidates.some((pos) => pos.x === x && pos.z === z)) {
      candidates.push({ x, z });
    }
  };

  const rects = roomRects(room);
  const sub = roomSubRectAt(room, cx, cz);
  if (sub.w >= spanW && sub.d >= spanD) {
    pushUnique(
      clamp(cx, sub.x, sub.x + sub.w - spanW),
      clamp(cz, sub.z, sub.z + sub.d - spanD),
    );
    return candidates;
  }

  for (const r of rects) {
    if (
      r !== sub &&
      cx >= r.x &&
      cx < r.x + r.w &&
      cz >= r.z &&
      cz < r.z + r.d &&
      r.w >= spanW &&
      r.d >= spanD
    ) {
      pushUnique(
        clamp(cx, r.x, r.x + r.w - spanW),
        clamp(cz, r.z, r.z + r.d - spanD),
      );
    }
  }

  let minX = sub.x;
  let minZ = sub.z;
  let maxX = sub.x + sub.w;
  let maxZ = sub.z + sub.d;
  for (const r of rects) {
    if (r.x < minX) minX = r.x;
    if (r.z < minZ) minZ = r.z;
    if (r.x + r.w > maxX) maxX = r.x + r.w;
    if (r.z + r.d > maxZ) maxZ = r.z + r.d;
  }
  const boundW = maxX - minX;
  const boundD = maxZ - minZ;
  if (boundW >= spanW && boundD >= spanD) {
    const clampedX =
      sub.w >= spanW
        ? clamp(cx, sub.x, sub.x + sub.w - spanW)
        : clamp(cx, minX, maxX - spanW);
    const clampedZ =
      sub.d >= spanD
        ? clamp(cz, sub.z, sub.z + sub.d - spanD)
        : clamp(cz, minZ, maxZ - spanD);
    pushUnique(clampedX, clampedZ);
    pushUnique(clamp(cx, minX, maxX - spanW), clamp(cz, minZ, maxZ - spanD));
  }
  return candidates;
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
    const candidates = spotCandidatesAtCell(room, cx, cz, span.w, span.d);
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
    const candidates = spotCandidatesAtCell(room, cx, cz, span.w, span.d);
    for (const pos of candidates) {
      if (isWallBackingValid(layout, room, pos.x, pos.z, span.w, span.d, turn)) {
        return true;
      }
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
  const candidates = spotCandidatesAtCell(room, cx, cz, span.w, span.d);
  for (const pos of candidates) {
    if (pos.x === cx && pos.z === cz) continue;
    if (canPlaceFurniture(layout, interior, def, pos.x, pos.z, turn, ignoreUid)) {
      return pos;
    }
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

  type CourseRect = { left: number; top: number; right: number; bottom: number };
  let decorateBtnRect: CourseRect | null = null;
  let exitBtnRect: OccupiedRect | null = null;
  let actionBarRect: OccupiedRect | null = null;
  let paintConfirmBtnRect: CourseRect | null = null;
  let editRotateBtnRect: CourseRect | null = null;
  let editConfirmBtnRect: CourseRect | null = null;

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

  const readOwnerAppearance = (world = opts.getWorld()): ManorOwnerAppearance =>
    world?.manorProfile?.appearance ?? defaultManorAppearance();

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
    readOwnerAppearance(),
  );
  scene.setVisitSource({
    candidates: () => {
      const roles = opts.getWorld()?.managers?.roles;
      if (!roles || opts.isHouseCourseLocked?.()) return [];
      return visitRoles
        .filter((role) => Object.hasOwn(roles, role))
        .map((role) => ({ role, gender: roles[role].gender === 'male' ? 'male' : 'female' }));
    },
  });
  let lastEntranceReady: boolean | null = null;
  function syncEntranceReady(): void {
    const ready = Boolean(loadingDone && !opts.isHouseCourseLocked?.());
    if (ready === lastEntranceReady) return;
    lastEntranceReady = ready;
    scene.setEntranceReady(ready);
    forceSceneFrame = true;
  }
  syncEntranceReady();
  const requestFurnitureThumb = obtainFurnitureCards(opts.host);

  // =========================================================================
  // Development Test Panel
  // =========================================================================

  let developmentPanel: HouseDevelopmentPanel | undefined;
  let developmentPanelLoading = false;

  const canUseDevelopmentPanel = (): boolean =>
    !disposed && isInteractive() && !editState && !paintState && !opts.isDialogOpen() && !opts.isHouseCourseLocked?.();

  async function toggleDevelopmentPanel(): Promise<void> {
    if (typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__) {
      if (developmentPanel?.isOpen) {
        developmentPanel.close();
        return;
      }
      if (developmentPanelLoading || !canUseDevelopmentPanel()) return;
      developmentPanelLoading = true;
      try {
        const { mountHouseDevelopmentPanel } = await import('./house-development-panel.ts');
        if (!canUseDevelopmentPanel() || !scene.test) return;
        developmentPanel ??= mountHouseDevelopmentPanel({
          document: window.document,
          test: scene.test,
          guests: () => {
            const roles = opts.getWorld()?.managers?.roles ?? {};
            return visitRoles.filter((role) => Object.hasOwn(roles, role)).map((role) => {
              const gender = roles[role].gender === 'male' ? 'male' : 'female';
              return {
                role,
                label: `${t(`managers.roles.${role}.title`)} ${t(`managers.roles.${role}.${gender}.name`)}`,
              };
            });
          },
          furnitureName: (id) => t('house.furniture.' + id),
          onToggle: () => {
            if (!disposed) rebuildHud();
          },
        });
        developmentPanel.open();
      } catch (error) {
        console.error('[house-interior] test panel failed:', error);
      } finally {
        developmentPanelLoading = false;
      }
    }
  }

  function updateDevelopmentPanel(): void {
    if (!developmentPanel?.isOpen) return;
    if (canUseDevelopmentPanel()) developmentPanel.refresh();
    else developmentPanel.close();
  }

  function emitSceneFloat(message: string, at?: { x: number; y: number }): void {
    if (opts.sceneFloat) {
      opts.sceneFloat(message, at);
    } else {
      opts.toast(message);
    }
  }

  function editPreviewCenter(): { x: number; y: number } | undefined {
    const b = scene.projectEditPreviewBounds();
    if (!b) return undefined;
    return { x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 };
  }

  function surfaceTargetsCenter(
    kind: SurfaceKind,
    targetIds: readonly string[],
  ): { x: number; y: number } | undefined {
    let minLeft = Infinity;
    let minTop = Infinity;
    let maxRight = -Infinity;
    let maxBottom = -Infinity;
    for (const id of targetIds) {
      const b = kind === 'door' ? scene.projectDoorBounds(id) : scene.projectRoomBounds(id);
      if (!b) continue;
      if (b.left < minLeft) minLeft = b.left;
      if (b.top < minTop) minTop = b.top;
      if (b.right > maxRight) maxRight = b.right;
      if (b.bottom > maxBottom) maxBottom = b.bottom;
    }
    if (!Number.isFinite(minLeft)) return undefined;
    return { x: (minLeft + maxRight) / 2, y: (minTop + maxBottom) / 2 };
  }

  // Layer stack in gl-ui draw order (back -> front; no zIndex)
  const root = parent.addChild(new Container({ label: 'house-interior-root' }));
  const surface = root.addChild(new Container({ label: 'house-interior-surface' }));
  surface.eventMode = 'static';
  surface.cursor = 'grab';

  const wishes = mountEstateManagerWish(root, {
    width: viewport.width,
    getWishes: () => opts.getRobotWishes?.(),
    getIcon: opts.getItemIcon,
    loadIcon: opts.loadItemIcon,
    markDirty: opts.markDirty,
  });
  const welcomeBubble = mountHeadTextBubble(root, {
    width: viewport.width,
  });

  const hudLayer = root.addChild(new Container({ label: 'house-interior-hud' }));
  const actionBarLayer = root.addChild(new Container({ label: 'house-interior-action-bar' }));
  const loadingLayer = root.addChild(new Container({ label: 'house-interior-loading' }));

  let robotTalking = false;
  let talkRoomsShown = false;

  function resolveWelcomeText(
    welcome: { readonly active: boolean; readonly gender: 'female' | 'male'; readonly lineIndex: number } | null,
  ): string | null {
    if (!welcome?.active) return null;
    const lines = tList(`dialogue.robot.${welcome.gender}.houseWelcome`);
    if (!lines.length) return null;
    const index = Math.abs(Math.trunc(welcome.lineIndex)) % lines.length;
    return lines[index] ?? lines[0] ?? null;
  }

  function resolveMealCallText(call: HouseMealCallBubbleState | null): string | null {
    if (!call?.active) return null;
    const lines = tList(`dialogue.robot.${call.gender}.houseMeal.${call.kind}`);
    if (!lines.length) return null;
    const index = Math.abs(Math.trunc(call.lineIndex)) % lines.length;
    return lines[index] ?? lines[0] ?? null;
  }

  function hideRobotBubbles(): boolean {
    const wishChanged = wishes.updateSingle('robot', null);
    const welcomeChanged = welcomeBubble.update(null, null);
    return wishChanged || welcomeChanged;
  }

  function projectRobotHead() {
    const head = scene.getRobotHeadScreenPosition();
    return head && head.y >= viewport.inset.top + 56 ? head : null;
  }

  function updateRobotBubbles(): boolean {
    if (!loadingDone || !isActive || editState || paintState || opts.isDialogOpen() || robotTalking) {
      return hideRobotBubbles();
    }
    const welcome = scene.getWelcomeBubbleState();
    if (welcome?.active) {
      const wishChanged = wishes.updateSingle('robot', null);
      const head = projectRobotHead();
      const text = head ? resolveWelcomeText(welcome) : null;
      const welcomeChanged = welcomeBubble.update(text, head, { tail: false, alpha: 1 });
      return wishChanged || welcomeChanged;
    }
    const mealCall = scene.getMealCallBubbleState();
    if (mealCall?.active) {
      const wishChanged = wishes.updateSingle('robot', null);
      const head = projectRobotHead();
      const text = head ? resolveMealCallText(mealCall) : null;
      const mealChanged = welcomeBubble.update(text, head, { tail: true, alpha: mealCall.alpha });
      return wishChanged || mealChanged;
    }
    const welcomeChanged = welcomeBubble.update(null, null);
    const wishChanged = wishes.updateSingle('robot', projectRobotHead);
    return welcomeChanged || wishChanged;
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
    if (active) hideRobotBubbles();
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

    const courseStepBefore = opts.getHouseCourseStep?.() ?? null;
    const matchedCourseStepId =
      courseStepBefore &&
      courseStepBefore.kind === 'surface' &&
      courseStepBefore.surfaceKind === kind &&
      courseStepBefore.styleId === styleId &&
      targetIds.includes(courseStepBefore.targetId)
        ? courseStepBefore.id
        : null;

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
        const unlockedKey =
          kind === 'floor'
            ? 'house.unlockedFloor'
            : kind === 'wall'
              ? 'house.unlockedWall'
              : 'house.unlockedDoor';
        emitSceneFloat(
          unlocked ? t('house.applied') : t(unlockedKey),
          surfaceTargetsCenter(kind, targetIds),
        );
        rebuildUi();
        if (matchedCourseStepId) {
          opts.onHouseCourseAction?.('surface', matchedCourseStepId);
        }
      }
    } finally {
      committing = false;
      if (!disposed) opts.markDirty();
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
    const courseStep = opts.getHouseCourseStep?.() ?? null;
    let spot: { x: number; z: number; turn: number } | null = null;
    if (courseStep && courseStep.kind === 'furniture' && courseStep.furnitureId === def.id) {
      const initTurn = (((courseStep.initialTurn ?? courseStep.turn) % 4) + 4) % 4;
      if (canPlaceFurniture(houseLayout, interior, def, courseStep.x, courseStep.z, initTurn)) {
        spot = { x: courseStep.x, z: courseStep.z, turn: initTurn };
      }
    }
    if (!spot) {
      const rawCenter: any = scene.pickCellAtCenter();
      const centerCell =
        extractCell(rawCenter) ?? {
          x: Math.floor(houseLayout.width / 2),
          z: Math.floor(houseLayout.depth / 2),
        };
      const preferredTurn = (((scene.viewQuarter ?? 0) % 4) + 4) % 4;
      spot = nearestValidFurnitureSpot(
        houseLayout,
        interior,
        def,
        centerCell.x,
        centerCell.z,
        preferredTurn,
      );
    }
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
          const at = editPreviewCenter();
          emitSceneFloat(
            !posChanged && lightChanged ? t('house.lightUpdated') : t('house.moved'),
            at,
          );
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
        if (!disposed) opts.markDirty();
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
    const courseStepBefore = opts.getHouseCourseStep?.() ?? null;
    const matchedCourseStepId =
      courseStepBefore &&
      courseStepBefore.kind === 'furniture' &&
      courseStepBefore.furnitureId === editState.id
        ? courseStepBefore.id
        : null;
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
        const at = editPreviewCenter();
        emitSceneFloat(t('house.placed'), at);
        stopActiveSliderDrag();
        editState = null;
        const latestWorld = opts.getWorld();
        scene.sync(currentHouseTurn, readInterior(latestWorld), readRobotGender(latestWorld));
        pushEditPreviewToScene();
        syncRobotLayoutMode();
        rebuildUi();
        if (matchedCourseStepId) {
          opts.onHouseCourseAction?.('furniture', matchedCourseStepId);
        }
      }
    } finally {
      committing = false;
      if (!disposed) opts.markDirty();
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
        const at = editPreviewCenter();
        emitSceneFloat(t('house.retrieved'), at);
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

  function toggleDoorPaintTarget(doorKey: string): void {
    if (!paintState || paintState.kind !== 'door' || committing || disposed) return;
    if (!layoutDoorKeys(houseLayout).includes(doorKey)) return;
    const world = opts.getWorld();
    const interior = readInterior(world);
    const unlocked = isSurfaceUnlocked(world, 'door', paintState.styleId);
    const actualStyle =
      (interior.doors && Object.hasOwn(interior.doors, doorKey)
        ? interior.doors[doorKey]
        : undefined) ?? defaultDoorId;
    if (paintState.targets.has(doorKey)) {
      paintState.targets.delete(doorKey);
    } else if (actualStyle !== paintState.styleId || !unlocked) {
      paintState.targets.add(doorKey);
    }
    lastHoverDoorKey = doorKey;
    scene.setDoorHighlight(doorKey);
    pushSurfaceDraftToScene();
    forceSceneFrame = true;
    rebuildActionBar();
    opts.markDirty();
  }

  function toggleRoomPaintTarget(roomId: string): void {
    if (!paintState || paintState.kind === 'door' || committing || disposed) return;
    if (!houseLayout.rooms.some((r) => r.id === roomId)) return;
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
  }

  function handleSceneTap(sx: number, sy: number): void {
    if (disposed || !isInteractive() || committing || opts.isDialogOpen()) return;
    if (paintState?.kind === 'door') {
      const hit: InteriorHit = scene.pick(sx, sy, true, true);
      if (hit && hit.type === 'door') {
        toggleDoorPaintTarget(hit.doorKey);
      }
      return;
    }

    if (paintState) {
      const hit: InteriorHit = scene.pick(sx, sy, true);
      const roomId = extractRoomId(hit, houseLayout);
      if (roomId) {
        toggleRoomPaintTarget(roomId);
      }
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
    if (wishes.hasBubbleAt(sx, sy)) {
      const context = scene.getRobotChatContext();
      if (context) {
        opts.onRobotTap?.({ ...context, wish: wishes.shownItem('robot') });
      }
      return;
    }

    const hit: InteriorHit = scene.pick(sx, sy, false, false, true);
    if (hit.type === 'robot') {
      opts.onRobotTap?.({
        ...hit.context,
        wish: wishes.shownItem('robot'),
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

  function explainMoveIn(): void {
    if (disposed || committing || !isInteractive() || opts.isDialogOpen()) return;
    const world = opts.getWorld();
    if (!world) return;
    const qualification = evaluateHouseQualification(houseLayout, readInterior(world));
    if (qualification.qualified) return;
    opts.onExplainMoveIn?.({ gender: readRobotGender(world), qualification });
  }

  function explainFurnishing(): void {
    if (disposed || committing || !isInteractive() || opts.isDialogOpen()) return;
    const world = opts.getWorld();
    if (!world) return;
    const bareRoomIds = houseRoomProgress(houseLayout, readInterior(world)).filter((room) => !room.furnished).map((room) => room.roomId);
    if (bareRoomIds.length) opts.onExplainFurnishing?.({ gender: readRobotGender(world), bareRoomIds });
  }

  // A pill under the house name. The whole pill answers the tap, so the 「？」 needs no tap area of its own.
  function drawHouseNotice(x: number, y: number, maxWidth: number, { name, text, color, fill, border, onTap }: {
    name: string; text: string; color: number; fill: number; border: number; onTap: () => void;
  }): void {
    const noticeH = 34;
    const helpSize = 21;
    const padLeft = 12;
    const padRight = 7;
    const textGap = 7;
    const notice = hudLayer.addChild(new Container({ label: name }));
    notice.position.set(x, y);
    const label = new Text({
      text,
      style: makeTextStyle(14, color, '800', 'left'),
    });
    label.eventMode = 'none';
    fitSingleLine(label, 14, Math.max(24, maxWidth - padLeft - textGap - helpSize - padRight));
    const noticeW = Math.ceil(padLeft + label.width + textGap + helpSize + padRight);
    addPanel(notice, 0, 0, noticeW, noticeH, fill, border, noticeH / 2, 1.3);
    label.position.set(padLeft, (noticeH - label.height) / 2);
    notice.addChild(label);
    const { holder } = mountHelpMark(notice, helpSize, {
      palette,
      drawLabel: (target, text, width, style) => singleLineText(target, text, 0, 0, width, style),
    });
    holder.position.set(noticeW - padRight - helpSize / 2, noticeH / 2);
    notice.eventMode = 'static';
    notice.hitArea = new Rectangle(0, -3, noticeW, noticeH + 6);
    notice.cursor = 'pointer';
    stopPointerPropagation(notice);
    notice.on('pointertap', (e: any) => {
      if (e.isPrimary === false || (typeof e.button === 'number' && e.button !== 0)) return;
      onTap();
    });
  }

  function rebuildHud(): void {
    clearContainer(hudLayer);
    decorateBtnRect = null;
    exitBtnRect = null;
    opts.markDirty();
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

    // Under the house name, with the shared 「？」: why the manor owner has not moved in, then how many rooms
    // are furnished. Furnishing raises the capsule limit only once the house is livable.
    if (world && !editState && !paintState && !opts.isHouseCourseLocked?.()) {
      const interior = readInterior(world);
      const noticeWidth = toolX - gap - leftEdge;
      const noticeY = topY + barH + 8;
      if (!evaluateHouseQualification(houseLayout, interior).qualified) {
        drawHouseNotice(leftEdge, noticeY, noticeWidth, {
          name: 'house-move-in-notice', text: t('house.moveIn.hint'),
          color: palette.red, fill: palette.dangerBg, border: palette.dangerBorder, onTap: explainMoveIn,
        });
      } else {
        const rooms = houseRoomProgress(houseLayout, interior);
        const done = rooms.filter((room) => room.furnished).length;
        if (done < rooms.length) {
          drawHouseNotice(leftEdge, noticeY, noticeWidth, {
            name: 'house-furnishing-notice', text: t('house.furnishing.hint', { done: compact(done), total: compact(rooms.length) }),
            color: palette.ink, fill: palette.card, border: palette.border, onTap: explainFurnishing,
          });
        }
      }
    }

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

    if (developmentToolsEnabled && !opts.isHouseCourseLocked?.()) {
      toolY += btnH + rowGap;
      createButton(hudLayer, toolX, toolY, toolW, btnH, {
        label: 'house-development-test-button',
        tone: developmentPanel?.isOpen ? 'gold' : 'plain',
        radius: 10,
        iconId: 'harbor-test',
        iconSize: 26,
        resolveIcon,
        onTap: () => void toggleDevelopmentPanel(),
      });
    }

    // Bottom-left circular icon-only "返回庄园" button & Bottom-right "装修" entry button
    // The test panel lies over them.
    const hideBottomActions = Boolean(
      editState || paintState || opts.isDialogOpen() || (developmentToolsEnabled && developmentPanel?.isOpen),
    );
    if (!hideBottomActions) {
      const courseLocked = Boolean(opts.isHouseCourseLocked?.());
      const exitD = 96;
      const decW = 114;
      const decH = 48;
      const bottom = height - inset.bottom - 12;
      if (!courseLocked) {
        const stackActions = rightEdge - leftEdge < exitD + gap + decW;
        const r = exitD / 2;
        const exitBtn = hudLayer.addChild(new Container({ label: 'house-exit-btn' }));
        exitBtn.position.set(leftEdge, bottom - exitD - (stackActions ? decH + gap : 0));
        exitBtn.eventMode = 'static';
        exitBtn.hitArea = new Rectangle(0, 0, exitD, exitD);
        exitBtnRect = { x: exitBtn.x, y: exitBtn.y, width: exitD, height: exitD };
        exitBtn.cursor = 'pointer';
        stopPointerPropagation(exitBtn);
        const exitBg = exitBtn.addChild(inkGraphics());
        exitBg.circle(r, r + 2, r).fill(palette.goldShadow);
        exitBg.circle(r, r, r).fill(palette.gold).stroke({ color: palette.goldBorder, width: 1.4 });
        exitBg.circle(r, r, r - 1.5).stroke({ color: 0xfff6e0, width: 0.9 });
        drawUiIcon(exitBtn, r, r, 64, 'house-exit', resolveIcon);
        exitBtn.on('pointertap', (e: any) => {
          if (e.isPrimary === false || (typeof e.button === 'number' && e.button !== 0)) return;
          if (committing) return;
          opts.onExit();
        });
      }

      const decX = rightEdge - decW;
      const decY = bottom - decH;
      createButton(hudLayer, decX, decY, decW, decH, {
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
      decorateBtnRect = { left: decX, top: decY, right: decX + decW, bottom: decY + decH };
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
      {
        style: 'filter',
        compact: true,
        sticky: true,
        size: 'touch',
        guides: Object.fromEntries(DRAWER_TABS.map((k) => [k, 'house.tab.' + k])),
      },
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
          guide: 'house.surface.' + kind + '.' + entry.id,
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
          guide: 'house.furniture.' + def.id,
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
    paintConfirmBtnRect = null;
    editRotateBtnRect = null;
    editConfirmBtnRect = null;
    actionBarRect = null;
    opts.markDirty();
    const world = opts.getWorld();
    const shells: bigint = world?.decorationShells ?? 0n;

    if (paintState) {
      const { kind, styleId } = paintState;
      const barH = 84;
      const { x, y, w } = computeActionBarBounds(barH);
      actionBarRect = { x, y, width: w, height: barH };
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

      const confirmLocalX = gap * 3 + btnW * 2;
      createButton(bar, confirmLocalX, btnY, btnW, btnH, {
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
      paintConfirmBtnRect = {
        left: x + confirmLocalX,
        top: y + btnY,
        right: x + confirmLocalX + btnW,
        bottom: y + btnY + btnH,
      };
      return;
    }

    if (editState) {
      const def = furnitureById[editState.id];
      const lightSpec = def?.light;
      const hasLight = Boolean(lightSpec);
      const barH = hasLight ? 154 : 82;
      const { x, y, w } = computeActionBarBounds(barH);
      actionBarRect = { x, y, width: w, height: barH };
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
        const bx = gap + (btnW + gap) * idx;
        createButton(bar, bx, btnY, btnW, btnH, {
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
        const rect: CourseRect = {
          left: x + bx,
          top: y + btnY,
          right: x + bx + btnW,
          bottom: y + btnY + btnH,
        };
        if (act.id === 'house-edit-rotate') editRotateBtnRect = rect;
        else if (act.id === 'house-edit-confirm') editConfirmBtnRect = rect;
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

    if (pointers.size > 1) {
      const [first, second] = pointers.values();
      const other = activePtr === first ? second : activePtr === second ? first : undefined;
      if (other) {
        const beforeDist = Math.max(2, Math.hypot(activePtr.lastX - other.lastX, activePtr.lastY - other.lastY));
        const nowDist = Math.max(2, Math.hypot(pos.x - other.lastX, pos.y - other.lastY));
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
  const onWindowPointerEnd = (e: PointerEvent) => endSurfacePointer(e, true);
  const onWindowBlur = () => {
    if (!pointers.size) return;
    pointers.clear();
    surface.cursor = 'grab';
  };
  window.addEventListener('pointercancel', onWindowPointerEnd);
  window.addEventListener('pointerup', onWindowPointerEnd);
  window.addEventListener('blur', onWindowBlur);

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
    if (developmentToolsEnabled && developmentPanel?.isOpen) {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        developmentPanel.close();
        return;
      }
      if (developmentPanel.contains(e.target)) return;
    }
    if (opts.isDialogOpen()) return;
    if (isEditableKeyboardTarget(e.target)) return;

    const key = e.key.toLowerCase();
    if (!isInteractive()) {
      if (key === 'escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (!opts.isHouseCourseLocked?.()) opts.onExit();
      }
      return;
    }

    if (key === 'escape') {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!handleBack() && !opts.isHouseCourseLocked?.()) opts.onExit();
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
    updateRobotBubbles();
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
    const locked = opts.isHouseCourseLocked?.() ? '1' : '0';
    return `${houseName}|${shells}|${floors}|${walls}|${doorsUnlocked}|${owned}|${placed}|${rooms}|${doors}|${locked}`;
  }

  function resize(nextLayout: LayoutBox): void {
    if (disposed) return;
    viewport = {
      width: Math.max(1, nextLayout.width),
      height: Math.max(1, nextLayout.height),
      inset: { ...nextLayout.inset },
    };
    surface.hitArea = new Rectangle(0, 0, viewport.width, viewport.height);
    wishes.resize(viewport.width);
    welcomeBubble.resize(viewport.width);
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
    scene.sync(currentHouseTurn, interior, readRobotGender(world), readOwnerAppearance(world));
    syncEntranceReady();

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
    if (developmentToolsEnabled) updateDevelopmentPanel();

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
      if (hideRobotBubbles()) opts.markDirty();
      return animating;
    }

    syncEntranceReady();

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

    const bubbleChanged = updateRobotBubbles();
    if (bubbleChanged) opts.markDirty();

    // The house has its own canvas. A 3D frame alone leaves the interface canvas unchanged.
    return animating || bubbleChanged;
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
    if (opts.isHouseCourseLocked?.()) {
      return true;
    }
    return false;
  }

  function getCourseSpot(
    key: string,
  ): { rect: { left: number; top: number; right: number; bottom: number }; run: () => void } | null {
    if (disposed) return null;
    if (key === 'house.openDecorate') {
      if (!decorateBtnRect || editState || paintState || opts.isDialogOpen()) return null;
      return {
        rect: { ...decorateBtnRect },
        run: () => {
          if (committing || disposed) return;
          opts.onOpenDecorate();
        },
      };
    }
    if (key.startsWith('house.paint.room:')) {
      const roomId = key.slice('house.paint.room:'.length);
      if (!paintState || paintState.kind === 'door' || paintState.targets.has(roomId)) return null;
      if (!houseLayout.rooms.some((r) => r.id === roomId)) return null;
      const rect = scene.projectRoomBounds(roomId);
      if (!rect) return null;
      return {
        rect,
        run: () => {
          toggleRoomPaintTarget(roomId);
        },
      };
    }
    if (key.startsWith('house.paint.door:')) {
      const doorKey = key.slice('house.paint.door:'.length);
      if (paintState?.kind !== 'door' || paintState.targets.has(doorKey)) return null;
      if (!layoutDoorKeys(houseLayout).includes(doorKey)) return null;
      const rect = scene.projectDoorBounds(doorKey);
      if (!rect) return null;
      return {
        rect,
        run: () => {
          toggleDoorPaintTarget(doorKey);
        },
      };
    }
    if (key === 'house.paint.confirm') {
      if (!paintState || paintState.targets.size === 0 || !paintConfirmBtnRect) return null;
      return {
        rect: { ...paintConfirmBtnRect },
        run: () => {
          void confirmSurfacePaint();
        },
      };
    }
    if (key === 'house.edit.rotate') {
      if (!editState || !editRotateBtnRect) return null;
      return {
        rect: { ...editRotateBtnRect },
        run: () => {
          rotateEditingFurniture();
        },
      };
    }
    if (key === 'house.edit.confirm') {
      if (!editState || !editState.valid || !editConfirmBtnRect) return null;
      return {
        rect: { ...editConfirmBtnRect },
        run: () => {
          void confirmEditingFurniture();
        },
      };
    }
    return null;
  }

  function bottomControls(): OccupiedRect[] {
    const rects: OccupiedRect[] = [];
    if (exitBtnRect) rects.push(exitBtnRect);
    if (decorateBtnRect) {
      const { left, top, right, bottom } = decorateBtnRect;
      rects.push({ x: left, y: top, width: right - left, height: bottom - top });
    }
    if (actionBarRect) rects.push(actionBarRect);
    return rects;
  }

  function getEditPreviewBounds(): { left: number; top: number; right: number; bottom: number } | null {
    if (disposed || !editState) return null;
    return scene.projectEditPreviewBounds();
  }

  function isInEditOrPaint(): 'edit' | 'paint' | null {
    if (editState) return 'edit';
    if (paintState) return 'paint';
    return null;
  }

  function isCommitting(): boolean {
    return committing;
  }

  function getActivePaintState(): { kind: 'floor' | 'wall' | 'door'; styleId: string } | null {
    return paintState ? { kind: paintState.kind, styleId: paintState.styleId } : null;
  }

  function getActiveEditState(): { furnitureId: string; moveUid: number | null; turn: number } | null {
    return editState
      ? { furnitureId: editState.id, moveUid: editState.moveUid, turn: editState.turn }
      : null;
  }

  function getActiveEditTurn(): number | null {
    return editState ? editState.turn : null;
  }

  function hasPaintTargetSelected(targetId: string): boolean {
    return Boolean(paintState?.targets.has(targetId));
  }

  function onDialogStateChange(): void {
    if (disposed) return;
    if (opts.isDialogOpen()) hideRobotBubbles();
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
      if (robotTalking) hideRobotBubbles();
      opts.markDirty();
    }
    if (!next) setTalkRooms(null);
    scene.setRobotTalking(next);
    forceSceneFrame = true;
  }

  function setTalkRooms(roomIds: readonly string[] | null): void {
    // Furnishing and painting own the highlight while they are open.
    if (disposed || (roomIds ? talkRoomsShown || editState || paintState : !talkRoomsShown)) return;
    talkRoomsShown = roomIds !== null;
    scene.setSurfaceHighlight(roomIds);
    forceSceneFrame = true;
    opts.markDirty();
  }

  function dispose(): void {
    if (disposed) return;
    disposed = true;
    if (developmentToolsEnabled) {
      developmentPanel?.destroy();
      developmentPanel = undefined;
    }
    stopActiveSliderDrag();
    editState = null;
    paintState = null;
    decorateBtnRect = null;
    paintConfirmBtnRect = null;
    editRotateBtnRect = null;
    editConfirmBtnRect = null;
    doorPaintPrevWallMode = null;
    lastHoverRoomId = null;
    lastHoverDoorKey = null;
    window.removeEventListener('keydown', onKeyDown, true);
    window.removeEventListener('pointercancel', onWindowPointerEnd);
    window.removeEventListener('pointerup', onWindowPointerEnd);
    window.removeEventListener('blur', onWindowBlur);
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
    get loadingFinished() {
      return loadingDone;
    },
    resize,
    sync,
    update,
    handleBack,
    drawDecorateDialog,
    onDialogStateChange,
    onIconsLoaded,
    setRobotTalking,
    setTalkRooms,
    getCourseSpot,
    getEditPreviewBounds,
    isInEditOrPaint,
    bottomControls,
    isCommitting,
    getActivePaintState,
    getActiveEditState,
    getActiveEditTurn,
    hasPaintTargetSelected,
    releaseBackgroundResources: () => scene.releaseBackgroundResources(),
    dispose,
  };
}
