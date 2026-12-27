import {
  CanvasSource,
  Container,
  Graphics,
  Rectangle,
  Sprite,
  Text,
  TextStyle,
  Texture,
  type FederatedPointerEvent,
} from '../gl-ui/index.ts';
import {
  LudoMatch,
  boardGameActiveMatch,
  createLudoMatch,
  getActiveLudoCharacters,
  seatColorIndexFor,
  type LudoCharacterProfile,
  type LudoColor,
  type LudoColorIndex,
  type LudoEvent,
  type LudoExpression,
  type LudoMatchSnapshot,
  type LudoMovePreview,
  type LudoPlayerCount,
  type LudoRankingEntry,
  type LudoSeatState,
  type LudoSpeechEvent,
  type LudoTakeoffRule,
} from '../game/boardgame/index.ts';
import {
  sanitizeManorAppearance,
  type ManorExpressionId,
  type ManorOwnerAppearance,
} from '../game/manor-profile.ts';
import { onLocaleChange, t } from '../i18n/index.ts';
import { graphicsProfile, mahjongPulseSlot, onGraphicsChange } from '../platform/graphics.ts';
import type { BoardGameSfxKind } from '../platform/farm-audio.ts';
import { LudoBoard3DScene, type LudoBoard3DAnchor } from '../harbor/ludo-board-3d.ts';
import type { SharedThreeHost } from '../harbor/shared-renderer.ts';
import { drawPixelIcon, drawnIcons, type DrawnIcon } from './drawn-icons.ts';
import {
  createManorOwnerAvatarTexture,
  createManorOwnerFullTexture,
  manorAppearanceKey,
} from './manor-owner-2d.ts';
import {
  characterName,
  createPill,
  createPlayerAvatarFrame,
  createPortraitFrame,
  createScrollContainer,
  makeText,
  mjFontFamily,
  type ScrollContainerHandle,
} from './mahjong-overlays.ts';

export type { BoardGameSfxKind } from '../platform/farm-audio.ts';

export type BoardGameClubViewport = {
  width: number;
  height: number;
  inset: { top: number; bottom: number; left: number; right: number };
};

export type BoardGameClubOptions = {
  host?: SharedThreeHost;
  uiCanvas?: HTMLCanvasElement;
  getWorld: () => any;
  dispatchAction?: (name: string, ...args: any[]) => Promise<any>;
  markDirty: () => void;
  onExit: () => void;
  onOverlayChange?: (open: boolean) => void;
  playSfx?: (kind: BoardGameSfxKind) => void;
  uiIcon: (id: string) => Texture | undefined;
  cachedTexture: (path: string) => Texture | undefined;
  loadTexture: (path: string) => Promise<Texture | undefined>;
  portraitTexture: (role: string, gender: string, expression: string) => Texture | undefined;
  fullPortraitTexture?: (role: string, gender: string) => Texture | undefined;
  fullPortraitFailed?: (role: string, gender: string) => boolean;
  prewarmPortraits?: (opponents: readonly { role: string; gender: string }[]) => void;
  initialViewport: BoardGameClubViewport;
};

export type BoardGameClubController = {
  resize(viewport: BoardGameClubViewport): void;
  update(now: number, active: boolean): boolean;
  sync(world: any): void;
  handleBack(): boolean;
  hasOverlay(): boolean;
  isOverlayBusy(): boolean;
  closeOverlayFromBack(): void;
  onIconsLoaded?(): void;
  releaseBackgroundResources?(): void;
  dispose(): void;
};

// ── Curated focal artwork (illustrated images ONLY for focal scenes/controls) ─

const CLUB_BG_PATH = 'art/boardgame/club-bg.webp';
const ART_DICE_PAD = 'art/boardgame/dice-pad.webp';

const BOARDGAME_ART_PATHS = [CLUB_BG_PATH, ART_DICE_PAD] as const;

type TeamVisualStyle = {
  readonly main: number;
  readonly light: number;
  readonly dark: number;
  readonly labelKey: string;
};

const TEAM_STYLES: readonly TeamVisualStyle[] = [
  { main: 0xd94038, light: 0xff7b73, dark: 0x871d18, labelKey: 'boardgame.lobby.seatRed' },
  { main: 0xd99b18, light: 0xffd764, dark: 0x8a5e08, labelKey: 'boardgame.lobby.seatYellow' },
  { main: 0x2f80d8, light: 0x70b4ff, dark: 0x194b87, labelKey: 'boardgame.lobby.seatBlue' },
  { main: 0x2a944e, light: 0x62d688, dark: 0x16592d, labelKey: 'boardgame.lobby.seatGreen' },
];

const COLOR_TO_INDEX: Record<LudoColor, LudoColorIndex> = {
  red: 0,
  yellow: 1,
  blue: 2,
  green: 3,
};

const BG_PALETTE = {
  goldBright: 0xffe48f,
  goldWarm: 0xf2c65a,
  goldMuted: 0x8c6c3c,
  bronzeLine: 0xc4a166,
  inkGoldBtn: 0x1e1308,
  ivory: 0xf7ebd6,
  ivoryBright: 0xfff8ec,
  ivorySoft: 0xdfd0b8,
  mutedText: 0xa6947c,
  plateBg: 0x2b221a,
  nameplateBg: 0x120b06,
  bubbleBg: 0xfff8ea,
  bubbleBorder: 0xb08746,
  bubbleInk: 0x291c0e,
} as const;

// ── Internal state types ─────────────────────────────────────────────────────

type OverlayState =
  | null
  | { kind: 'opponentPicker'; slotIndex: number }
  | { kind: 'rules' }
  | { kind: 'quitConfirm' }
  | { kind: 'finalResult' };

type AnimPhase = 'idle' | 'dice_rolling' | 'piece_moving';

type SpeechBubbleState = {
  seat: number;
  text: string;
  expiresAt: number;
  lastTickAt?: number;
  alpha: number;
};

type ButtonState = 'normal' | 'hover' | 'pressed' | 'disabled';

// ── Small pure helpers ───────────────────────────────────────────────────────

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function ludoToManorExpression(expr: LudoExpression): ManorExpressionId {
  return expr === 'sad' ? 'unhappy' : expr;
}

function coverSprite(sprite: Sprite, tex: Texture, w: number, h: number): void {
  const tw = Math.max(1, tex.width || 1);
  const th = Math.max(1, tex.height || 1);
  const scale = Math.max(w / tw, h / th);
  sprite.width = Math.ceil(tw * scale);
  sprite.height = Math.ceil(th * scale);
  sprite.x = Math.round((w - sprite.width) * 0.5);
  sprite.y = Math.round((h - sprite.height) * 0.5);
}

function pickRandomDistinct<T>(list: readonly T[], count: number): T[] {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy.slice(0, Math.min(count, copy.length));
}

function teamStyleOf(colorIndex: LudoColorIndex): TeamVisualStyle {
  return TEAM_STYLES[colorIndex] ?? TEAM_STYLES[0];
}

function teamStyleByColor(color: LudoColor): TeamVisualStyle {
  return TEAM_STYLES[COLOR_TO_INDEX[color]] ?? TEAM_STYLES[0];
}

function clearContainer(container: Container): void {
  const removed = container.removeChildren();
  for (let i = 0; i < removed.length; i++) {
    removed[i].destroy({ children: true });
  }
}

function roundedRect2d(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rad = Math.max(0, Math.min(r, w * 0.5, h * 0.5));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.arcTo(x + w, y, x + w, y + rad, rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.arcTo(x + w, y + h, x + w - rad, y + h, rad);
  ctx.lineTo(x + rad, y + h);
  ctx.arcTo(x, y + h, x, y + h - rad, rad);
  ctx.lineTo(x, y + rad);
  ctx.arcTo(x, y, x + rad, y, rad);
  ctx.closePath();
}

function easeOutCubic(t: number): number {
  const k = clamp(t, 0, 1);
  const inv = 1 - k;
  return 1 - inv * inv * inv;
}

function easeInCubic(t: number): number {
  const k = clamp(t, 0, 1);
  return k * k * k;
}

function easeOutQuad(t: number): number {
  const k = clamp(t, 0, 1);
  const inv = 1 - k;
  return 1 - inv * inv;
}

function easeOutBack(t: number, overshoot = 1.70158): number {
  const k = clamp(t, 0, 1);
  const c3 = overshoot + 1;
  const x = k - 1;
  return 1 + c3 * x * x * x + overshoot * x * x;
}

// ── Main entry point ─────────────────────────────────────────────────────────

export function mountBoardGameClub(
  parent: Container,
  opts: BoardGameClubOptions,
): BoardGameClubController {
  let disposed = false;
  let viewport: BoardGameClubViewport = {
    width: opts.initialViewport.width,
    height: opts.initialViewport.height,
    inset: { ...opts.initialViewport.inset },
  };

  const table3d: LudoBoard3DScene | null =
    opts.host && opts.uiCanvas ? new LudoBoard3DScene(opts.host, opts.uiCanvas) : null;

  // Root layer stack
  const root = new Container();
  root.label = 'boardgame-club-root';
  parent.addChild(root);

  const screenLayer = new Container();
  screenLayer.label = 'boardgame-screen-layer';
  root.addChild(screenLayer);

  const presentationLayer = new Container();
  presentationLayer.label = 'boardgame-presentation-layer';
  presentationLayer.eventMode = 'none';
  root.addChild(presentationLayer);

  const tableControlsLayer = new Container();
  tableControlsLayer.label = 'boardgame-table-controls-layer';
  tableControlsLayer.visible = false;
  root.addChild(tableControlsLayer);

  const overlayLayer = new Container();
  overlayLayer.label = 'boardgame-overlay-layer';
  root.addChild(overlayLayer);

  // ── 2× HD Canvas2D Procedural Textures (tracked & released on rebuild/dispose) ─

  const lobbyDynamicTextures: Texture[] = [];
  const presentationDynamicTextures: Texture[] = [];
  const overlayDynamicTextures: Texture[] = [];

  function clearPresentationLayer(): void {
    clearContainer(presentationLayer);
    clearDynamicTextures(presentationDynamicTextures);
    presentationLayer.eventMode = 'none';
  }

  function clearDynamicTextures(bucket: Texture[]): void {
    if (bucket.length === 0) return;
    for (let i = 0; i < bucket.length; i++) {
      const tex = bucket[i];
      if (!tex || tex.destroyed) continue;
      const res = tex.source?.resource as HTMLCanvasElement | null | undefined;
      tex.destroy(true);
      if (res && 'width' in res) {
        res.width = 0;
        res.height = 0;
      }
    }
    bucket.length = 0;
  }

  function createDynamicCanvasTex(
    bucket: Texture[],
    width: number,
    height: number,
    label: string,
    draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  ): Texture {
    const w = Math.max(2, Math.ceil(width));
    const h = Math.max(2, Math.ceil(height));
    const source = new CanvasSource({
      width: w,
      height: h,
      resolution: 2,
      transparent: true,
      scaleMode: 'linear',
      label,
    });
    const ctx = source.context2D;
    ctx.save();
    ctx.scale(2, 2);
    ctx.clearRect(0, 0, w, h);
    draw(ctx, w, h);
    ctx.restore();
    source.update();
    const tex = new Texture({ source, label });
    bucket.push(tex);
    return tex;
  }

  function makeChampagneSheenTex(
    bucket: Texture[],
    width: number,
    height: number,
    peakAlpha = 0.44,
    label = 'bg-champagne-sheen',
  ): Texture {
    const w = Math.max(24, Math.ceil(width));
    const h = Math.max(16, Math.ceil(height));
    const slant = Math.round(Math.min(w * 0.32, h * 0.36));
    return createDynamicCanvasTex(bucket, w, h, label, (ctx, cw, ch) => {
      const grad = ctx.createLinearGradient(0, 0, cw, 0);
      grad.addColorStop(0, 'rgba(255, 236, 178, 0)');
      grad.addColorStop(0.28, `rgba(255, 228, 148, ${(peakAlpha * 0.48).toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(255, 248, 220, ${peakAlpha.toFixed(3)})`);
      grad.addColorStop(0.72, `rgba(255, 228, 148, ${(peakAlpha * 0.48).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(255, 236, 178, 0)');

      ctx.beginPath();
      ctx.moveTo(slant, 0);
      ctx.lineTo(cw, 0);
      ctx.lineTo(cw - slant, ch);
      ctx.lineTo(0, ch);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    });
  }

  const PANEL_PAD = 10;

  // Deep walnut beveled panel / subcard with 1.8px antique-bronze border + fine inner line
  function makePanelTex(
    bucket: Texture[],
    w: number,
    h: number,
    pOpts?: { radius?: number; subCard?: boolean; pad?: number; warmHighlight?: boolean },
  ): { tex: Texture; pad: number } {
    const pad = pOpts?.pad ?? PANEL_PAD;
    const r = pOpts?.radius ?? 14;
    const subCard = Boolean(pOpts?.subCard);
    const warmHighlight = Boolean(pOpts?.warmHighlight);

    const tex = createDynamicCanvasTex(
      bucket,
      w + pad * 2,
      h + pad * 2,
      subCard ? 'bg-walnut-subcard' : 'bg-walnut-panel',
      (ctx) => {
        // Soft drop shadow
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.52)';
        ctx.shadowBlur = subCard ? 9 : 13;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = subCard ? 3 : 4.5;
        roundedRect2d(ctx, pad, pad, w, h, r);
        ctx.fillStyle = subCard ? '#261c15' : '#1e1610';
        ctx.fill();
        ctx.restore();

        // Warm dark walnut gradient surface + gentle top illumination
        ctx.save();
        roundedRect2d(ctx, pad, pad, w, h, r);
        ctx.clip();

        const bodyGrad = ctx.createLinearGradient(0, pad, 0, pad + h);
        if (warmHighlight) {
          bodyGrad.addColorStop(0, '#41301d');
          bodyGrad.addColorStop(0.55, '#312316');
          bodyGrad.addColorStop(1, '#261b12');
        } else if (subCard) {
          bodyGrad.addColorStop(0, '#36291f');
          bodyGrad.addColorStop(0.5, '#2e2219');
          bodyGrad.addColorStop(1, '#261c15');
        } else {
          bodyGrad.addColorStop(0, '#2b2119');
          bodyGrad.addColorStop(0.5, '#241b14');
          bodyGrad.addColorStop(1, '#1e1610');
        }
        ctx.fillStyle = bodyGrad;
        ctx.fillRect(pad, pad, w, h);

        const warmTopH = Math.min(h * 0.42, 68);
        const warmTop = ctx.createLinearGradient(0, pad, 0, pad + warmTopH);
        warmTop.addColorStop(0, warmHighlight ? 'rgba(255, 224, 148, 0.12)' : 'rgba(255, 228, 175, 0.06)');
        warmTop.addColorStop(1, 'rgba(255, 228, 175, 0)');
        ctx.fillStyle = warmTop;
        ctx.fillRect(pad, pad, w, warmTopH);

        const btmShade = ctx.createLinearGradient(0, pad + h * 0.82, 0, pad + h);
        btmShade.addColorStop(0, 'rgba(0, 0, 0, 0)');
        btmShade.addColorStop(1, 'rgba(0, 0, 0, 0.14)');
        ctx.fillStyle = btmShade;
        ctx.fillRect(pad, pad + h * 0.82, w, h * 0.18);
        ctx.restore();

        // 1.8px antique-bronze gradient outer border
        const borderGrad = ctx.createLinearGradient(0, pad, 0, pad + h);
        if (warmHighlight) {
          borderGrad.addColorStop(0, '#e8c474');
          borderGrad.addColorStop(0.55, '#b88b3d');
          borderGrad.addColorStop(1, '#755320');
        } else {
          borderGrad.addColorStop(0, '#c4a166');
          borderGrad.addColorStop(0.5, '#8c6c3c');
          borderGrad.addColorStop(1, '#563f22');
        }
        roundedRect2d(ctx, pad + 0.9, pad + 0.9, w - 1.8, h - 1.8, Math.max(2, r - 0.9));
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = borderGrad;
        ctx.stroke();

        // Subtle top rim highlight along bronze chamfer
        if (w > r * 2 + 8) {
          const rimGrad = ctx.createLinearGradient(pad + r, 0, pad + w - r, 0);
          rimGrad.addColorStop(0, 'rgba(255, 232, 180, 0)');
          rimGrad.addColorStop(0.5, 'rgba(255, 232, 180, 0.24)');
          rimGrad.addColorStop(1, 'rgba(255, 232, 180, 0)');
          ctx.beginPath();
          ctx.moveTo(pad + r, pad + 1.3);
          ctx.lineTo(pad + w - r, pad + 1.3);
          ctx.strokeStyle = rimGrad;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }

        // Delicate 0.9px inner hairline
        const grooveInset = 3.8;
        if (w > grooveInset * 2 + 8 && h > grooveInset * 2 + 8) {
          roundedRect2d(
            ctx,
            pad + grooveInset,
            pad + grooveInset,
            w - grooveInset * 2,
            h - grooveInset * 2,
            Math.max(2, r - grooveInset),
          );
          ctx.lineWidth = 0.9;
          ctx.strokeStyle = warmHighlight
            ? 'rgba(242, 200, 114, 0.26)'
            : 'rgba(184, 148, 92, 0.22)';
          ctx.stroke();
        }
      },
    );
    return { tex, pad };
  }

  // Deep recessed groove slot (#1a130e -> #231a13 + top 2px inner shadow + 1px bronze border)
  function makeRecessedSlotTex(bucket: Texture[], w: number, h: number, r: number): Texture {
    return createDynamicCanvasTex(bucket, w, h, 'bg-recessed-slot', (ctx) => {
      const bx = 0.75;
      const by = 0.75;
      const bw = w - 1.5;
      const bh = h - 1.5;

      ctx.save();
      roundedRect2d(ctx, bx, by, bw, bh, r);
      ctx.clip();

      const bgGrad = ctx.createLinearGradient(0, by, 0, by + bh);
      bgGrad.addColorStop(0, '#1a130e');
      bgGrad.addColorStop(0.5, '#1f1711');
      bgGrad.addColorStop(1, '#231a13');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(bx, by, bw, bh);

      // Top 2px recessed inner shadow
      const topSh = ctx.createLinearGradient(0, by, 0, by + 5);
      topSh.addColorStop(0, 'rgba(0, 0, 0, 0.50)');
      topSh.addColorStop(0.45, 'rgba(0, 0, 0, 0.16)');
      topSh.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = topSh;
      ctx.fillRect(bx, by, bw, 5);

      // Subtle bottom inner rim catch-light
      ctx.fillStyle = 'rgba(255, 224, 176, 0.06)';
      ctx.fillRect(bx + 2, by + bh - 1.2, bw - 4, 1.2);
      ctx.restore();

      const strokeGrad = ctx.createLinearGradient(0, by, 0, by + bh);
      strokeGrad.addColorStop(0, '#5a4328');
      strokeGrad.addColorStop(1, '#8c6d42');
      roundedRect2d(ctx, bx, by, bw, bh, r);
      ctx.lineWidth = 1;
      ctx.strokeStyle = strokeGrad;
      ctx.stroke();
    });
  }

  // Brushed champagne-gold button (#e2c282 -> #8f6326)
  function makeGoldMetalBtnTex(
    bucket: Texture[],
    w: number,
    h: number,
    r: number,
    state: ButtonState,
  ): Texture {
    return createDynamicCanvasTex(bucket, w, h, `bg-gold-btn-${state}`, (ctx) => {
      const bx = 0.75;
      const bw = w - 1.5;
      const lipH = state === 'pressed' ? 1 : 2.2;
      const faceY = state === 'pressed' ? 2.0 : 0.75;
      const faceH = Math.max(4, h - 1.5 - lipH);

      roundedRect2d(ctx, bx, faceY + lipH, bw, faceH, r);
      ctx.fillStyle = state === 'disabled' ? '#3d3326' : '#5b3e15';
      ctx.fill();

      ctx.save();
      roundedRect2d(ctx, bx, faceY, bw, faceH, r);
      ctx.clip();

      const grad = ctx.createLinearGradient(0, faceY, 0, faceY + faceH);
      if (state === 'disabled') {
        grad.addColorStop(0, '#786c58');
        grad.addColorStop(1, '#594e3f');
      } else if (state === 'hover') {
        grad.addColorStop(0, '#edd092');
        grad.addColorStop(0.45, '#d8ae64');
        grad.addColorStop(0.82, '#bc8e46');
        grad.addColorStop(1, '#9b6e2f');
      } else if (state === 'pressed') {
        grad.addColorStop(0, '#c49b56');
        grad.addColorStop(0.55, '#aa7f38');
        grad.addColorStop(1, '#825920');
      } else {
        grad.addColorStop(0, '#e2c282');
        grad.addColorStop(0.45, '#cca158');
        grad.addColorStop(0.82, '#b0823c');
        grad.addColorStop(1, '#8f6326');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(bx, faceY, bw, faceH);

      // Ultra-subtle brushed metal horizontal grain
      if (state !== 'disabled') {
        const lineCount = 16;
        for (let i = 0; i < lineCount; i++) {
          const ly = faceY + ((i + 0.5) / lineCount) * faceH;
          ctx.fillStyle =
            i % 2 === 0 ? 'rgba(255, 244, 210, 0.035)' : 'rgba(72, 46, 10, 0.035)';
          ctx.fillRect(bx, ly, bw, 1);
        }

        const ridgeGrad = ctx.createLinearGradient(bx + r * 0.4, 0, bx + bw - r * 0.4, 0);
        ridgeGrad.addColorStop(0, 'rgba(255, 236, 185, 0)');
        ridgeGrad.addColorStop(0.2, 'rgba(255, 236, 185, 0.52)');
        ridgeGrad.addColorStop(0.8, 'rgba(255, 236, 185, 0.52)');
        ridgeGrad.addColorStop(1, 'rgba(255, 236, 185, 0)');
        ctx.fillStyle = ridgeGrad;
        ctx.fillRect(bx + 2, faceY + 1, bw - 4, 1);
      }
      ctx.restore();

      const borderGrad = ctx.createLinearGradient(0, faceY, 0, faceY + faceH);
      if (state === 'disabled') {
        borderGrad.addColorStop(0, '#8d816c');
        borderGrad.addColorStop(1, '#584e40');
      } else {
        borderGrad.addColorStop(0, '#e8c67e');
        borderGrad.addColorStop(1, '#845c22');
      }
      roundedRect2d(ctx, bx, faceY, bw, faceH, r);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = borderGrad;
      ctx.stroke();
    });
  }

  // Matte dark walnut button (#503f30 -> #291f17)
  function makeWalnutBtnTex(
    bucket: Texture[],
    w: number,
    h: number,
    r: number,
    state: ButtonState,
  ): Texture {
    return createDynamicCanvasTex(bucket, w, h, `bg-walnut-btn-${state}`, (ctx) => {
      const bx = 0.75;
      const bw = w - 1.5;
      const lipH = state === 'pressed' ? 1 : 2.2;
      const faceY = state === 'pressed' ? 2.0 : 0.75;
      const faceH = Math.max(4, h - 1.5 - lipH);

      roundedRect2d(ctx, bx, faceY + lipH, bw, faceH, r);
      ctx.fillStyle = '#140e09';
      ctx.fill();

      ctx.save();
      roundedRect2d(ctx, bx, faceY, bw, faceH, r);
      ctx.clip();

      const grad = ctx.createLinearGradient(0, faceY, 0, faceY + faceH);
      if (state === 'disabled') {
        grad.addColorStop(0, '#362d26');
        grad.addColorStop(1, '#261f1a');
      } else if (state === 'hover') {
        grad.addColorStop(0, '#5e4b3a');
        grad.addColorStop(0.5, '#48372a');
        grad.addColorStop(1, '#34271d');
      } else if (state === 'pressed') {
        grad.addColorStop(0, '#3a2d22');
        grad.addColorStop(1, '#291f17');
      } else {
        grad.addColorStop(0, '#503f30');
        grad.addColorStop(0.5, '#3a2d22');
        grad.addColorStop(1, '#291f17');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(bx, faceY, bw, faceH);

      if (state !== 'disabled') {
        const ridgeGrad = ctx.createLinearGradient(bx + r * 0.4, 0, bx + bw - r * 0.4, 0);
        ridgeGrad.addColorStop(0, 'rgba(133, 106, 79, 0)');
        ridgeGrad.addColorStop(0.2, 'rgba(133, 106, 79, 0.70)');
        ridgeGrad.addColorStop(0.8, 'rgba(133, 106, 79, 0.70)');
        ridgeGrad.addColorStop(1, 'rgba(133, 106, 79, 0)');
        ctx.fillStyle = ridgeGrad;
        ctx.fillRect(bx + 2, faceY + 1, bw - 4, 1);
      }
      ctx.restore();

      const borderGrad = ctx.createLinearGradient(0, faceY, 0, faceY + faceH);
      borderGrad.addColorStop(0, state === 'disabled' ? '#695a49' : '#b08f5c');
      borderGrad.addColorStop(1, state === 'disabled' ? '#42382d' : '#634b2b');
      roundedRect2d(ctx, bx, faceY, bw, faceH, r);
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = borderGrad;
      ctx.stroke();

      if (bw > 16 && faceH > 14 && state !== 'disabled') {
        roundedRect2d(ctx, bx + 2.6, faceY + 2.6, bw - 5.2, faceH - 5.2, Math.max(2, r - 2.6));
        ctx.lineWidth = 0.75;
        ctx.strokeStyle = 'rgba(205, 170, 114, 0.22)';
        ctx.stroke();
      }
    });
  }

  // Deep crimson wood button (#5a2220 -> #361211)
  function makeCrimsonBtnTex(
    bucket: Texture[],
    w: number,
    h: number,
    r: number,
    state: ButtonState,
  ): Texture {
    return createDynamicCanvasTex(bucket, w, h, `bg-crimson-btn-${state}`, (ctx) => {
      const bx = 0.75;
      const bw = w - 1.5;
      const lipH = state === 'pressed' ? 1 : 2.2;
      const faceY = state === 'pressed' ? 2.0 : 0.75;
      const faceH = Math.max(4, h - 1.5 - lipH);

      roundedRect2d(ctx, bx, faceY + lipH, bw, faceH, r);
      ctx.fillStyle = '#220a09';
      ctx.fill();

      ctx.save();
      roundedRect2d(ctx, bx, faceY, bw, faceH, r);
      ctx.clip();

      const grad = ctx.createLinearGradient(0, faceY, 0, faceY + faceH);
      if (state === 'disabled') {
        grad.addColorStop(0, '#442625');
        grad.addColorStop(1, '#2e1817');
      } else if (state === 'hover') {
        grad.addColorStop(0, '#702c29');
        grad.addColorStop(0.5, '#59201e');
        grad.addColorStop(1, '#441716');
      } else if (state === 'pressed') {
        grad.addColorStop(0, '#4a1b19');
        grad.addColorStop(1, '#2f100f');
      } else {
        grad.addColorStop(0, '#5a2220');
        grad.addColorStop(0.5, '#481a18');
        grad.addColorStop(1, '#361211');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(bx, faceY, bw, faceH);

      if (state !== 'disabled') {
        const ridgeGrad = ctx.createLinearGradient(bx + r * 0.4, 0, bx + bw - r * 0.4, 0);
        ridgeGrad.addColorStop(0, 'rgba(218, 128, 118, 0)');
        ridgeGrad.addColorStop(0.2, 'rgba(218, 128, 118, 0.42)');
        ridgeGrad.addColorStop(0.8, 'rgba(218, 128, 118, 0.42)');
        ridgeGrad.addColorStop(1, 'rgba(218, 128, 118, 0)');
        ctx.fillStyle = ridgeGrad;
        ctx.fillRect(bx + 2, faceY + 1, bw - 4, 1);
      }
      ctx.restore();

      const borderGrad = ctx.createLinearGradient(0, faceY, 0, faceY + faceH);
      borderGrad.addColorStop(0, state === 'disabled' ? '#6d4745' : '#b86258');
      borderGrad.addColorStop(1, state === 'disabled' ? '#472a29' : '#6c2d28');
      roundedRect2d(ctx, bx, faceY, bw, faceH, r);
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = borderGrad;
      ctx.stroke();
    });
  }

  type ButtonTexTriplet = {
    normal: Texture;
    hover: Texture;
    pressed: Texture;
    disabled?: Texture;
  };

  function makeBtnTriplet(
    bucket: Texture[],
    kind: 'gold' | 'walnut' | 'crimson',
    w: number,
    h: number,
    r: number,
    withDisabled = false,
  ): ButtonTexTriplet {
    const fn =
      kind === 'gold'
        ? makeGoldMetalBtnTex
        : kind === 'crimson'
          ? makeCrimsonBtnTex
          : makeWalnutBtnTex;
    return {
      normal: fn(bucket, w, h, r, 'normal'),
      hover: fn(bucket, w, h, r, 'hover'),
      pressed: fn(bucket, w, h, r, 'pressed'),
      disabled: withDisabled ? fn(bucket, w, h, r, 'disabled') : undefined,
    };
  }

  function createCanvasBtn(bOpts: {
    width: number;
    height: number;
    textures: ButtonTexTriplet;
    label?: string;
    icon?: Texture;
    drawnIcon?: DrawnIcon;
    iconSize?: number;
    fontSize?: number;
    textColor: number;
    disabled?: boolean;
    onTap?: () => void;
  }): Container {
    const btnRoot = new Container();
    const disabled = Boolean(bOpts.disabled);
    const { normal, hover, pressed: pressedTex, disabled: disabledTex } = bOpts.textures;

    const bgSpr = new Sprite({
      texture: disabled ? (disabledTex ?? normal) : normal,
      roundPixels: true,
    });
    bgSpr.width = bOpts.width;
    bgSpr.height = bOpts.height;
    bgSpr.eventMode = 'none';
    btnRoot.addChild(bgSpr);

    const content = new Container();
    content.eventMode = 'none';
    btnRoot.addChild(content);

    const hasTexIcon = Boolean(bOpts.icon && !bOpts.icon.destroyed);
    const hasDrawnIcon = !hasTexIcon && Boolean(bOpts.drawnIcon);
    const hasIcon = hasTexIcon || hasDrawnIcon;
    const iconSz = hasIcon ? (bOpts.iconSize ?? Math.round(bOpts.height * 0.48)) : 0;
    const hasLabel = Boolean(bOpts.label);
    const iconGap = hasIcon && hasLabel ? 5 : 0;

    let labelNode: ReturnType<typeof makeText> | null = null;
    if (bOpts.label) {
      labelNode = makeText(bOpts.label, bOpts.fontSize ?? 14, disabled ? 0x9c9082 : bOpts.textColor, {
        bold: true,
      });
      const maxLabelW = Math.max(20, bOpts.width - iconSz - iconGap - 14);
      if (labelNode.width > maxLabelW) {
        labelNode.scale.set(maxLabelW / labelNode.width);
      }
    }

    const totalW = iconSz + iconGap + (labelNode ? labelNode.width : 0);
    const startX = Math.round((bOpts.width - totalW) * 0.5);
    const shiftY = -1;

    if (hasTexIcon && bOpts.icon) {
      const iconSpr = new Sprite({ texture: bOpts.icon, roundPixels: true });
      iconSpr.width = iconSz;
      iconSpr.height = iconSz;
      iconSpr.position.set(startX, Math.round((bOpts.height - iconSz) * 0.5) + shiftY);
      iconSpr.eventMode = 'none';
      content.addChild(iconSpr);
    } else if (hasDrawnIcon && bOpts.drawnIcon) {
      drawPixelIcon(
        content,
        bOpts.drawnIcon,
        startX,
        Math.round((bOpts.height - iconSz) * 0.5) + shiftY,
        iconSz,
        iconSz,
      );
    }

    if (labelNode) {
      labelNode.position.set(
        startX + iconSz + iconGap,
        Math.round((bOpts.height - labelNode.height) * 0.5) + shiftY,
      );
      content.addChild(labelNode);
    }

    if (disabled) {
      btnRoot.eventMode = 'none';
      content.alpha = 0.65;
      return btnRoot;
    }

    btnRoot.eventMode = 'static';
    btnRoot.cursor = 'pointer';
    btnRoot.hitArea = new Rectangle(0, 0, bOpts.width, bOpts.height);

    let isHovered = false;
    let isPressed = false;
    const syncVisual = () => {
      if (btnRoot.destroyed || bgSpr.destroyed) return;
      bgSpr.texture = isPressed ? pressedTex : isHovered ? hover : normal;
      content.y = isPressed ? 1.4 : 0;
      opts.markDirty();
    };

    btnRoot.on('pointerover', () => {
      if (!isHovered) {
        isHovered = true;
        syncVisual();
      }
    });
    btnRoot.on('pointerout', () => {
      if (isHovered || isPressed) {
        isHovered = false;
        isPressed = false;
        syncVisual();
      }
    });
    btnRoot.on('pointerdown', () => {
      isPressed = true;
      syncVisual();
    });
    btnRoot.on('pointerup', () => {
      if (isPressed) {
        isPressed = false;
        syncVisual();
      }
    });
    btnRoot.on('pointerupoutside', () => {
      if (isPressed || isHovered) {
        isPressed = false;
        isHovered = false;
        syncVisual();
      }
    });
    btnRoot.on('pointertap', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      isPressed = false;
      syncVisual();
      bOpts.onTap?.();
    });

    return btnRoot;
  }

  // ── Cached focal art textures ────────────────────────────────────────────

  const artCache = new Map<string, Texture>();
  const artLoading = new Set<string>();

  function getArtTexture(path: string): Texture | undefined {
    const cached = artCache.get(path);
    if (cached && !cached.destroyed) return cached;
    const fromHost = opts.cachedTexture(path);
    if (fromHost && !fromHost.destroyed) {
      artCache.set(path, fromHost);
      return fromHost;
    }
    return undefined;
  }

  function ensureArtTextures(): void {
    for (let i = 0; i < BOARDGAME_ART_PATHS.length; i++) {
      const path = BOARDGAME_ART_PATHS[i];
      if (getArtTexture(path) || artLoading.has(path)) continue;
      artLoading.add(path);
      void opts.loadTexture(path).then((tex) => {
        artLoading.delete(path);
        if (disposed || !tex || tex.destroyed) return;
        artCache.set(path, tex);
        rebuildAll();
        opts.markDirty();
      });
    }
  }

  // ── Manor Owner 2D avatar & full portrait cache (aligned with mahjong-parlor-ui) ─

  type CachedManorTex = { texture: Texture; destroy: () => void };
  const playerAvatarCache = new Map<string, CachedManorTex>();
  const playerFullCache = new Map<string, CachedManorTex>();
  const playerTexturePending = new Set<string>();
  const playerFullFailed = new Set<string>();

  function getPlayerAppearance(world: any = opts.getWorld()): ManorOwnerAppearance {
    return sanitizeManorAppearance(world?.manorProfile?.appearance);
  }

  function getPlayerAppearanceSig(world: any = opts.getWorld()): string {
    return manorAppearanceKey(getPlayerAppearance(world), 'smile');
  }

  function rawPlayerOwnerName(world: any = opts.getWorld()): string {
    const raw = world?.manorProfile?.ownerName;
    return typeof raw === 'string' ? raw.trim() : '';
  }

  function playerDisplayName(): string {
    const raw = rawPlayerOwnerName();
    const base = raw || t('manorProfile.defaultOwnerName');
    return `${base}(${t('boardgame.lobby.youLabel')})`;
  }

  function clearPlayerTextureCaches(): void {
    for (const entry of playerAvatarCache.values()) {
      entry.destroy();
    }
    playerAvatarCache.clear();
    for (const entry of playerFullCache.values()) {
      entry.destroy();
    }
    playerFullCache.clear();
    playerTexturePending.clear();
    playerFullFailed.clear();
  }

  function playerAvatarTexture(expr: LudoExpression = 'smile'): Texture | undefined {
    const appearance = getPlayerAppearance();
    const manorExpr = ludoToManorExpression(expr);
    const key = manorAppearanceKey(appearance, manorExpr);
    const cached = playerAvatarCache.get(key);
    if (cached && !cached.texture.destroyed) return cached.texture;

    const pendingKey = `avatar:${key}`;
    if (!playerTexturePending.has(pendingKey)) {
      playerTexturePending.add(pendingKey);
      const expectedSig = manorAppearanceKey(appearance, 'smile');
      void createManorOwnerAvatarTexture(appearance, manorExpr, 128).then(
        (created) => {
          playerTexturePending.delete(pendingKey);
          if (disposed || getPlayerAppearanceSig() !== expectedSig) {
            created.destroy();
            return;
          }
          const existing = playerAvatarCache.get(key);
          if (existing && existing !== created) existing.destroy();
          playerAvatarCache.set(key, created);
          rebuildAll();
          opts.markDirty();
        },
        () => {
          playerTexturePending.delete(pendingKey);
        },
      );
    }

    if (manorExpr !== 'smile') {
      const smileKey = manorAppearanceKey(appearance, 'smile');
      const smileCached = playerAvatarCache.get(smileKey);
      if (smileCached && !smileCached.texture.destroyed) return smileCached.texture;
    }
    return undefined;
  }

  function playerFullPortraitTexture(expr: LudoExpression = 'happy'): Texture | undefined {
    const appearance = getPlayerAppearance();
    const manorExpr = ludoToManorExpression(expr);
    const key = manorAppearanceKey(appearance, manorExpr);
    const cached = playerFullCache.get(key);
    if (cached && !cached.texture.destroyed) return cached.texture;

    const pendingKey = `full:${key}`;
    if (!playerTexturePending.has(pendingKey) && !playerFullFailed.has(key)) {
      playerTexturePending.add(pendingKey);
      const expectedSig = manorAppearanceKey(appearance, 'smile');
      void createManorOwnerFullTexture(appearance, manorExpr).then(
        (created) => {
          playerTexturePending.delete(pendingKey);
          if (disposed || getPlayerAppearanceSig() !== expectedSig) {
            created.destroy();
            return;
          }
          const existing = playerFullCache.get(key);
          if (existing && existing !== created) existing.destroy();
          playerFullCache.set(key, created);
          rebuildOverlay();
          opts.markDirty();
        },
        () => {
          playerTexturePending.delete(pendingKey);
          if (disposed || getPlayerAppearanceSig() !== expectedSig) return;
          playerFullFailed.add(key);
          if (overlay?.kind === 'finalResult') {
            rebuildOverlay();
            opts.markDirty();
          }
        },
      );
    }

    if (manorExpr !== 'smile') {
      const smileCached = playerFullCache.get(manorAppearanceKey(appearance, 'smile'));
      if (smileCached && !smileCached.texture.destroyed) return smileCached.texture;
    }
    if (manorExpr !== 'happy') {
      const happyCached = playerFullCache.get(manorAppearanceKey(appearance, 'happy'));
      if (happyCached && !happyCached.texture.destroyed) return happyCached.texture;
    }
    return undefined;
  }

  function playerFullPortraitFailed(): boolean {
    return playerFullFailed.has(
      manorAppearanceKey(getPlayerAppearance(), ludoToManorExpression('happy')),
    );
  }

  function prewarmMatchPortraits(activeMatch: LudoMatch | null): void {
    playerFullFailed.clear();
    playerAvatarTexture('smile');
    playerAvatarTexture('happy');
    playerAvatarTexture('sad');
    playerFullPortraitTexture('happy');
    if (!activeMatch) return;
    const snap = activeMatch.getSnapshot();
    const opponents: Array<{ role: string; gender: string }> = [];
    for (let i = 0; i < snap.seats.length; i++) {
      const seat = snap.seats[i];
      if (!seat.isHuman && seat.profile) {
        opponents.push({ role: seat.profile.role, gender: seat.profile.gender });
      }
    }
    if (opponents.length > 0) {
      opts.prewarmPortraits?.(opponents);
    }
  }

  // ── Core club & match state ──────────────────────────────────────────────

  const initialWorld = opts.getWorld();
  let lastPlayerAppearanceSig = getPlayerAppearanceSig(initialWorld);
  let lastPlayerOwnerName = rawPlayerOwnerName(initialWorld);

  let roster: LudoCharacterProfile[] = getActiveLudoCharacters(initialWorld);
  let playerCount: LudoPlayerCount = 4;
  let takeoffRule: LudoTakeoffRule = 'fiveOrSix';
  let selectedOpponents: LudoCharacterProfile[] = pickRandomDistinct(roster, 3);

  let screen: 'lobby' | 'table' = 'lobby';
  let match: LudoMatch | null = null;
  let overlay: OverlayState = null;
  let pendingMatchAction = false;

  // Table runtime state
  let speedMultiplier: 1 | 2 = 1;
  let autoPlay = false;
  let animPhase: AnimPhase = 'idle';
  let animFallbackEndAt = 0;
  let pendingPostDiceEvent: LudoEvent | null = null;
  let pendingPostMoveEvent: LudoEvent | null = null;
  let hoveredPieceId: number | null = null;
  let nextStepAt = 0;

  // Presentation & stage animation state
  type PendingGreetState = {
    seat: number;
    event: LudoSpeechEvent;
    expression: LudoExpression;
  };

  type OpeningAnimState = {
    startedAt: number;
    durationMs: number;
    scrim: Graphics;
    bandBg: Graphics;
    topLine: Graphics;
    botLine: Graphics;
    sheenSpr: Sprite | null;
    sheenStartX: number;
    sheenEndX: number;
    titleContainer: Container;
    subContainer: Container;
    subBaseY: number;
  };

  type VictoryCueState = {
    startedAt: number;
    durationMs: number;
    lastTickAt: number;
    winnerSeat: number;
    winnerColorIndex: LudoColorIndex;
    winnerName: string;
    bannerRoot: Container;
    bannerBaseY: number;
    sheenSpr: Sprite | null;
    sheenStartX: number;
    sheenEndX: number;
  };

  type ConfettiPiece = {
    node: Graphics;
    startX: number;
    startY: number;
    vx: number;
    vy: number;
    gravity: number;
    swayAmp: number;
    swayFreq: number;
    phase: number;
    rotSpeed: number;
    delayMs: number;
    lifeMs: number;
  };

  type FinalResultRowAnim = {
    rank: number;
    container: Container;
    baseX: number;
    baseY: number;
    revealAtMs: number;
    revealDurMs: number;
    isFirst: boolean;
    sheen: Sprite | null;
    sheenStartX: number;
    sheenEndX: number;
  };

  type FinalResultAnimRefs = {
    scrim: Graphics;
    cardPivot: Container;
    cardBaseX: number;
    cardBaseY: number;
    topSheen: Sprite | null;
    topSheenStartX: number;
    topSheenEndX: number;
    champContainer: Container | null;
    champBaseX: number;
    titleContainer: Container;
    titleBaseY: number;
    rows: FinalResultRowAnim[];
    footerContainer: Container;
    confettiContainer: Container | null;
    confettiPieces: ConfettiPiece[];
    totalDurationMs: number;
  };

  let openingAnim: OpeningAnimState | null = null;
  let pendingGreet: PendingGreetState | null = null;
  let victoryCue: VictoryCueState | null = null;
  let finalResultAnim: FinalResultAnimRefs | null = null;
  let finalResultAnimStartAt = 0;
  let finalResultAnimSkipped = false;
  const finalResultRevealedRanks = new Set<number>();

  // Speech & expression state
  const seatExpressions = new Map<number, LudoExpression>();
  const activeSpeeches = new Map<number, SpeechBubbleState>();
  const activeSpeechNodes = new Map<number, Container>();

  // Pulse animation nodes (active seat golden breathing ring + clickable dice pad aura)
  let pulseNodes: Graphics[] = [];
  let pulseFps = graphicsProfile().mahjongPulseFps;
  let lastPulseSlot = -1;

  // Scroll containers & persisted scroll positions
  const activeScrollHandles: ScrollContainerHandle[] = [];
  let lobbyScrollY = 0;
  let pickerScrollY = 0;
  let rulesScrollY = 0;

  // Serialized save/action transaction queue
  let actionChain: Promise<void> = Promise.resolve();
  let queuedSaveSnapshot: LudoMatchSnapshot | null = null;
  let saveLoopScheduled = false;
  let allowSaveAfterDispose = false;
  let lastFlushedSeq: number | null = null;

  function enqueueAction<T>(
    fn: () => Promise<T>,
    allowAfterDispose = false,
  ): Promise<T | undefined> {
    const run = async (): Promise<T | undefined> => {
      if (disposed && !allowAfterDispose) return undefined;
      return await fn();
    };
    const next = actionChain.then(run, run);
    actionChain = next.then(
      () => undefined,
      () => undefined,
    );
    return next;
  }

  function queueSave(snapshot: LudoMatchSnapshot, allowAfterDispose = false): void {
    if (!opts.dispatchAction || snapshot.phase === 'match_end') return;
    if (allowAfterDispose) allowSaveAfterDispose = true;
    queuedSaveSnapshot = snapshot;
    lastFlushedSeq = snapshot.eventSeq;
    if (saveLoopScheduled) return;
    saveLoopScheduled = true;
    void enqueueAction(async () => {
      saveLoopScheduled = false;
      while (queuedSaveSnapshot) {
        if (disposed && !allowSaveAfterDispose) {
          queuedSaveSnapshot = null;
          return;
        }
        const snap = queuedSaveSnapshot;
        queuedSaveSnapshot = null;
        if (snap.phase === 'match_end') continue;
        await opts.dispatchAction!('saveBoardGameMatch', snap);
      }
      allowSaveAfterDispose = false;
    }, true);
  }

  function flushBeforeExit(): void {
    if (screen !== 'table' || !match || pendingMatchAction) return;
    const snap = match.getSnapshot();
    if (snap.phase === 'match_end') return;
    if (lastFlushedSeq === snap.eventSeq) return;
    queueSave(snap, true);
  }

  // ── Scroll cleanup helpers ───────────────────────────────────────────────

  function clearScrollHandles(): void {
    for (let i = 0; i < activeScrollHandles.length; i++) {
      activeScrollHandles[i].dispose();
    }
    activeScrollHandles.length = 0;
  }

  const overlayScrollHandles: ScrollContainerHandle[] = [];
  function clearOverlayScrollHandles(): void {
    for (let i = 0; i < overlayScrollHandles.length; i++) {
      overlayScrollHandles[i].dispose();
    }
    overlayScrollHandles.length = 0;
  }

  // ── Layout scaling helpers ───────────────────────────────────────────────

  function computeLayoutMetrics(): {
    W: number;
    H: number;
    inset: BoardGameClubViewport['inset'];
    usableW: number;
    usableH: number;
    isLandscape: boolean;
    uiScale: number;
    sc: (v: number) => number;
    fs: (v: number) => number;
  } {
    const W = Math.max(240, viewport.width);
    const H = Math.max(240, viewport.height);
    const inset = viewport.inset;
    const usableW = Math.max(240, W - inset.left - inset.right);
    const usableH = Math.max(240, H - inset.top - inset.bottom);
    const isLandscape = W > H && W >= 600;
    const uiScale = isLandscape
      ? clamp(Math.min(usableW / 1280, usableH / 720), 0.78, 1.35)
      : clamp(Math.min(usableW / 390, usableH / 844), 0.80, 1.25);
    const sc = (v: number): number => Math.round(v * uiScale);
    const fs = (v: number): number => Math.max(10, Math.round(v * uiScale * 10) / 10);
    return { W, H, inset, usableW, usableH, isLandscape, uiScale, sc, fs };
  }

  function computeTableAvatarSize(
    W: number,
    H: number,
    usableW: number,
    isLandscape: boolean,
    sc: (v: number) => number,
  ): number {
    if (isLandscape) {
      if (H < 460) return clamp(Math.round(H * 0.165), 58, 68);
      return clamp(sc(86), 72, 100);
    }
    return clamp(Math.round(usableW * 0.175), 56, 74);
  }

  function syncTable3dViewport(): void {
    if (!table3d) return;
    const { W, H, inset, usableW, isLandscape, sc } = computeLayoutMetrics();
    const avSize = computeTableAvatarSize(W, H, usableW, isLandscape, sc);
    if (isLandscape) {
      const shortL = H < 460;
      const sidePad = shortL ? Math.max(96, avSize + 32) : clamp(Math.max(sc(132), avSize + 44), 110, 156);
      table3d.resize({
        width: W,
        height: H,
        topReserved: inset.top + 44,
        bottomReserved: inset.bottom + 14,
        leftInset: inset.left + sidePad,
        rightInset: inset.right + sidePad,
      });
    } else {
      const topReserved = inset.top + 42 + avSize + 30;
      const bottomReserved = inset.bottom + Math.max(106, avSize + 54);
      table3d.resize({
        width: W,
        height: H,
        topReserved,
        bottomReserved,
        leftInset: inset.left + 4,
        rightInset: inset.right + 4,
      });
    }
  }

  // ── Opponent roster helpers ──────────────────────────────────────────────

  function activeOpponentsForMode(): LudoCharacterProfile[] {
    const needed = playerCount === 4 ? 3 : 1;
    if (selectedOpponents.length < 3) {
      const used = new Set(selectedOpponents.map((o) => o.role));
      for (const ch of roster) {
        if (selectedOpponents.length >= 3) break;
        if (!used.has(ch.role)) {
          selectedOpponents.push(ch);
          used.add(ch.role);
        }
      }
    }
    return selectedOpponents.slice(0, needed);
  }

  function seatDisplayName(seat: LudoSeatState | LudoRankingEntry): string {
    if (seat.isHuman) return playerDisplayName();
    if (seat.profile) return characterName(seat.profile.role, seat.profile.gender);
    return t(teamStyleByColor(seat.color).labelKey);
  }

  function speechTextFor(profile: LudoCharacterProfile, event: LudoSpeechEvent): string {
    return t(`boardgame.lines.${profile.role}.${profile.gender}.${event}`);
  }

  // ── Speech bubble helpers ────────────────────────────────────────────────

  function clearSpeech(seatIdx?: number): void {
    if (seatIdx !== undefined) {
      activeSpeeches.delete(seatIdx);
      const node = activeSpeechNodes.get(seatIdx);
      if (node && !node.destroyed) {
        node.visible = false;
        node.eventMode = 'none';
      }
      activeSpeechNodes.delete(seatIdx);
      seatExpressions.delete(seatIdx);
      if (activeSpeeches.size === 0) {
        seatExpressions.clear();
      }
      return;
    }

    activeSpeeches.clear();
    for (const node of activeSpeechNodes.values()) {
      if (node && !node.destroyed) {
        node.visible = false;
        node.eventMode = 'none';
      }
    }
    activeSpeechNodes.clear();
    seatExpressions.clear();
  }

  function pruneExpiredSpeeches(now: number): void {
    if (activeSpeeches.size === 0) return;
    for (const [seatIdx, speech] of activeSpeeches) {
      if (now >= speech.expiresAt) {
        clearSpeech(seatIdx);
      }
    }
  }

  function isHumanMultiChoice(snap: LudoMatchSnapshot): boolean {
    const currentSeat = snap.seats[snap.turnSeat];
    return (
      animPhase === 'idle' &&
      snap.phase === 'awaiting_move' &&
      Boolean(currentSeat?.isHuman) &&
      !autoPlay &&
      snap.legalMoves.length > 1
    );
  }

  function triggerSpeechText(
    seatIdx: number,
    text: string,
    expr: LudoExpression,
    now: number,
    durationMs = 2600,
    preserveOthers = false,
  ): void {
    if (!match || !text) return;
    const seat = match.getSnapshot().seats[seatIdx];
    if (!seat) return;

    if (!preserveOthers) {
      clearSpeech();
    }
    seatExpressions.set(seatIdx, expr);
    activeSpeeches.set(seatIdx, {
      seat: seatIdx,
      text,
      expiresAt: now + durationMs,
      lastTickAt: now,
      alpha: 1,
    });
  }

  function triggerSpeech(
    seatIdx: number,
    event: LudoSpeechEvent,
    expr: LudoExpression,
    now: number,
    preserveOthers = false,
  ): void {
    if (!match) return;
    const seat = match.getSnapshot().seats[seatIdx];
    if (!seat || seat.isHuman || !seat.profile) return;
    const text = speechTextFor(seat.profile, event);
    if (!text) return;

    triggerSpeechText(seatIdx, text, expr, now, 2600, preserveOthers);
  }

  // ── 3D board state synchronization ───────────────────────────────────────

  function syncTable3dState(): void {
    if (!table3d) return;
    if (screen !== 'table' || !match) {
      table3d.setState(null, [], null, 0);
      return;
    }
    const snap = match.getSnapshot();
    const humanChoosing =
      animPhase === 'idle' &&
      openingAnim === null &&
      victoryCue === null &&
      snap.phase === 'awaiting_move' &&
      Boolean(snap.seats[snap.turnSeat]?.isHuman) &&
      !autoPlay;
    const shownMoves: readonly LudoMovePreview[] = humanChoosing ? snap.legalMoves : [];
    const hovered = humanChoosing ? hoveredPieceId : null;
    table3d.setState(snap, shownMoves, hovered, snap.turnSeat);
  }

  // ── Persistent Table Controls (Speed & Auto-Play, never rebuilt per turn) ─

  type PersistentTogglePill = {
    root: Container;
    update: (params: {
      x: number;
      y: number;
      width: number;
      height: number;
      fontSize: number;
      label: string;
      active: boolean;
      hitPadLeft: number;
      hitPadRight: number;
      hitPadTop: number;
      hitPadBottom: number;
    }) => void;
    resetPointerState: () => void;
  };

  let speedControl: PersistentTogglePill | null = null;
  let autoControl: PersistentTogglePill | null = null;
  let lastTableSeat0Bounds: { x: number; y: number; w: number; h: number } | null = null;
  let lastTableSeat3Bounds: { x: number; y: number; w: number; h: number } | null = null;

  function createPersistentTogglePill(onTap: () => void): PersistentTogglePill {
    const pill = new Container();
    pill.eventMode = 'static';
    pill.cursor = 'pointer';

    const bg = new Graphics();
    bg.eventMode = 'none';
    pill.addChild(bg);

    const lbl = makeText('', 11, BG_PALETTE.ivoryBright, { bold: true });
    lbl.eventMode = 'none';
    pill.addChild(lbl);

    let curW = 50;
    let curH = 24;
    let curFontSize = 11;
    let curLabel = '';
    let curActive = false;
    let hovered = false;
    let pressed = false;

    const redraw = (): void => {
      if (pill.destroyed || bg.destroyed) return;
      const tw = curW;
      const th = curH;
      const rad = Math.round(th * 0.5);
      const yOff = pressed ? 1 : 0;

      bg.clear();
      const fill = pressed
        ? 0x1c140e
        : hovered
          ? 0x3b2b1e
          : curActive
            ? 0x322419
            : 0x241911;
      const border = curActive ? BG_PALETTE.goldWarm : hovered ? 0x9c7b4a : 0x7a5e39;
      bg.roundRect(0, 1.5, tw, th, rad).fill({ color: 0x050302, alpha: 0.36 });
      bg.roundRect(0, yOff, tw, th, rad)
        .fill({ color: fill, alpha: 0.92 })
        .stroke({ color: border, width: curActive ? 1.35 : 1.0, alpha: 0.94 });

      const dotX = 11;
      const dotY = Math.round(th * 0.5) + yOff;
      if (curActive) {
        bg.circle(dotX, dotY, 5).fill({ color: BG_PALETTE.goldBright, alpha: 0.28 });
        bg.circle(dotX, dotY, 3.1).fill({ color: BG_PALETTE.goldWarm, alpha: 1 });
      } else {
        bg.circle(dotX, dotY, 2.9).fill({ color: 0x746a60, alpha: 0.9 });
      }

      if (!lbl.destroyed) {
        const textStartX = 18;
        const maxW = Math.max(18, tw - textStartX - 6);
        lbl.position.set(
          textStartX + Math.round((maxW - lbl.width) * 0.5),
          Math.round((th - lbl.height) * 0.5) + yOff,
        );
      }
    };

    pill.on('pointerover', () => {
      if (!hovered) {
        hovered = true;
        redraw();
        opts.markDirty();
      }
    });
    pill.on('pointerout', () => {
      if (hovered || pressed) {
        hovered = false;
        pressed = false;
        redraw();
        opts.markDirty();
      }
    });
    pill.on('pointerdown', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      if (!pressed) {
        pressed = true;
        redraw();
        opts.markDirty();
      }
    });
    pill.on('pointerup', () => {
      if (pressed) {
        pressed = false;
        redraw();
        opts.markDirty();
      }
    });
    pill.on('pointerupoutside', () => {
      if (pressed || hovered) {
        pressed = false;
        hovered = false;
        redraw();
        opts.markDirty();
      }
    });
    pill.on('pointertap', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      pressed = false;
      onTap();
    });

    return {
      root: pill,
      update(params) {
        if (pill.destroyed || lbl.destroyed) return;
        pill.position.set(params.x, params.y);
        curW = params.width;
        curH = params.height;
        curActive = params.active;
        pill.hitArea = new Rectangle(
          -params.hitPadLeft,
          -params.hitPadTop,
          params.width + params.hitPadLeft + params.hitPadRight,
          params.height + params.hitPadTop + params.hitPadBottom,
        );

        const fontFamily = mjFontFamily();
        const nextFill = params.active ? BG_PALETTE.ivoryBright : 0xd8cbb6;
        if (
          curLabel !== params.label ||
          curFontSize !== params.fontSize ||
          lbl.style.fontFamily !== fontFamily ||
          lbl.style.fill !== nextFill
        ) {
          curLabel = params.label;
          curFontSize = params.fontSize;
          lbl.style.fontFamily = fontFamily;
          lbl.style.fontSize = params.fontSize;
          lbl.style.fill = nextFill;
          lbl.text = params.label;
        }
        const textStartX = 18;
        const maxW = Math.max(18, params.width - textStartX - 6);
        lbl.scale.set(1);
        if (lbl.width > maxW) {
          lbl.scale.set(maxW / lbl.width);
        }
        redraw();
      },
      resetPointerState() {
        if (hovered || pressed) {
          hovered = false;
          pressed = false;
          redraw();
        }
      },
    };
  }

  function resetTableControlsPointerState(): void {
    speedControl?.resetPointerState();
    autoControl?.resetPointerState();
  }

  function handleToggleSpeed(): void {
    if (disposed || screen !== 'table' || !match || overlay !== null) return;
    opts.playSfx?.('click');
    const prevSpeed = speedMultiplier;
    const nextSpeed: 1 | 2 = prevSpeed === 2 ? 1 : 2;
    speedMultiplier = nextSpeed;
    const now = performance.now();
    if (nextStepAt > now) {
      const remaining = nextStepAt - now;
      nextStepAt = now + Math.max(0, Math.round((remaining * prevSpeed) / nextSpeed));
    }
    syncTableControls();
    opts.markDirty();
  }

  function handleToggleAutoPlay(): void {
    if (disposed || screen !== 'table' || !match || overlay !== null) return;
    opts.playSfx?.('click');
    autoPlay = !autoPlay;
    hoveredPieceId = null;
    syncTableControls();

    if (animPhase === 'idle' && openingAnim === null && victoryCue === null) {
      const snap = match.getSnapshot();
      const now = performance.now();
      const isHumanTurn = Boolean(snap.seats[snap.turnSeat]?.isHuman);
      if (isHumanTurn) {
        if (autoPlay) {
          const seat0Speech = activeSpeeches.get(0);
          if (seat0Speech && seat0Speech.text === t('boardgame.table.yourTurnMove')) {
            clearSpeech(0);
          }
        } else if (isHumanMultiChoice(snap)) {
          triggerSpeechText(0, t('boardgame.table.yourTurnMove'), 'smile', now, 2800);
        }
        scheduleNextStepFromSnapshot(snap, now);
        syncTable3dState();
        rebuildScreen();
      } else if (nextStepAt === 0 && snap.phase !== 'match_end') {
        scheduleNextStepFromSnapshot(snap, now);
      }
    }

    opts.markDirty();
  }

  function ensureTableControls(): void {
    if (!speedControl || speedControl.root.destroyed) {
      speedControl = createPersistentTogglePill(handleToggleSpeed);
      tableControlsLayer.addChild(speedControl.root);
    }
    if (!autoControl || autoControl.root.destroyed) {
      autoControl = createPersistentTogglePill(handleToggleAutoPlay);
      tableControlsLayer.addChild(autoControl.root);
    }
  }

  function syncTableControls(): void {
    if (disposed || screen !== 'table' || !match) {
      tableControlsLayer.visible = false;
      resetTableControlsPointerState();
      return;
    }

    ensureTableControls();
    tableControlsLayer.visible = true;

    const snap = match.getSnapshot();
    const { W, H, inset, isLandscape } = computeLayoutMetrics();
    const togglePillH = isLandscape ? 26 : 24;
    const toggleFont = isLandscape ? 11.5 : 11;
    const speedPillW = isLandscape ? 52 : 50;
    const autoPillW = isLandscape ? 62 : 58;
    const toggleGap = 6;
    const pillsBottomY = H - inset.bottom - (isLandscape ? 12 : 4) - togglePillH;

    let speedX: number;
    let speedY: number;
    let autoX: number;
    let autoY: number;
    let speedPadL: number;
    let speedPadR: number;
    let autoPadL: number;
    let autoPadR: number;

    if (isLandscape) {
      const px = inset.left + 12;
      speedX = px;
      speedY = pillsBottomY;
      autoX = px + speedPillW + toggleGap;
      autoY = pillsBottomY;
      speedPadL = 6;
      speedPadR = 3;
      autoPadL = 3;
      autoPadR = 6;
    } else if (snap.playerCount === 4) {
      const seat0Bounds = lastTableSeat0Bounds;
      const seat3Bounds = lastTableSeat3Bounds;
      speedX = seat0Bounds
        ? Math.max(inset.left + 6, Math.round(seat0Bounds.x + (seat0Bounds.w - speedPillW) * 0.5))
        : inset.left + 10;
      speedY = pillsBottomY;
      autoX = seat3Bounds
        ? Math.min(
            W - inset.right - 6 - autoPillW,
            Math.round(seat3Bounds.x + (seat3Bounds.w - autoPillW) * 0.5),
          )
        : W - inset.right - 10 - autoPillW;
      autoY = pillsBottomY;
      speedPadL = 6;
      speedPadR = 6;
      autoPadL = 6;
      autoPadR = 6;
    } else {
      const totalW = speedPillW + toggleGap + autoPillW;
      const rx = W - inset.right - 10 - totalW;
      const py = H - inset.bottom - 14 - togglePillH;
      speedX = rx;
      speedY = py;
      autoX = rx + speedPillW + toggleGap;
      autoY = py;
      speedPadL = 6;
      speedPadR = 3;
      autoPadL = 3;
      autoPadR = 6;
    }

    speedControl!.update({
      x: speedX,
      y: speedY,
      width: speedPillW,
      height: togglePillH,
      fontSize: toggleFont,
      label: speedMultiplier === 2 ? t('boardgame.table.speed2x') : t('boardgame.table.speed1x'),
      active: speedMultiplier === 2,
      hitPadLeft: speedPadL,
      hitPadRight: speedPadR,
      hitPadTop: 8,
      hitPadBottom: 8,
    });
    autoControl!.update({
      x: autoX,
      y: autoY,
      width: autoPillW,
      height: togglePillH,
      fontSize: toggleFont,
      label: t('boardgame.table.autoPlay'),
      active: autoPlay,
      hitPadLeft: autoPadL,
      hitPadRight: autoPadR,
      hitPadTop: 8,
      hitPadBottom: 8,
    });
  }

  // ── Overlay lifecycle ────────────────────────────────────────────────────

  function openOverlay(next: Exclude<OverlayState, null>): void {
    if (openingAnim !== null) {
      finishOpeningPresentation(performance.now());
    }
    const wasOpen = overlay !== null;
    overlay = next;
    resetTableControlsPointerState();
    rebuildOverlay();
    opts.markDirty();
    if (!wasOpen) opts.onOverlayChange?.(true);
  }

  function dismissOverlay(fromRoute = false): void {
    if (overlay === null) return;
    overlay = null;
    rebuildOverlay();
    opts.markDirty();
    if (!fromRoute) opts.onOverlayChange?.(false);
  }

  // ── Opening & Victory Presentation Sequences ─────────────────────────────

  function clearAllPresentations(stop3d = true): void {
    openingAnim = null;
    pendingGreet = null;
    victoryCue = null;
    finalResultAnim = null;
    finalResultAnimStartAt = 0;
    finalResultAnimSkipped = false;
    finalResultRevealedRanks.clear();
    clearPresentationLayer();
    if (stop3d) {
      table3d?.stopOpeningAnimation();
      table3d?.stopVictoryCelebration();
    }
  }

  function buildOpeningPresentationNodes(startedAt: number, durationMs: number): OpeningAnimState | null {
    if (disposed || !match) return null;
    const snap = match.getSnapshot();
    const { W, H, inset, usableW, isLandscape, sc, fs } = computeLayoutMetrics();

    clearPresentationLayer();
    presentationLayer.eventMode = 'passive';

    const scrimTop = inset.top + 48;
    const scrimH = Math.max(1, H - scrimTop);
    const scrim = new Graphics();
    scrim.rect(0, scrimTop, W, scrimH).fill({ color: 0x0b0603, alpha: 1 });
    scrim.alpha = 0;
    scrim.eventMode = 'static';
    scrim.cursor = 'pointer';
    scrim.hitArea = new Rectangle(0, scrimTop, W, scrimH);
    scrim.on('pointertap', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      finishOpeningPresentation(performance.now());
    });
    presentationLayer.addChild(scrim);

    const bandH = isLandscape ? clamp(sc(96), 82, 110) : clamp(sc(90), 78, 102);
    const minCenterY = scrimTop + Math.round(bandH * 0.5) + 10;
    const maxCenterY = Math.max(minCenterY, H - inset.bottom - Math.round(bandH * 0.5) - 44);
    const centerY = clamp(Math.round(H * 0.44), minCenterY, maxCenterY);

    const bandBg = new Graphics();
    bandBg
      .rect(0, 0, W, bandH)
      .fill({ color: 0x1c130d, alpha: 0.88 })
      .rect(0, 3, W, Math.round(bandH * 0.44))
      .fill({ color: 0x3b2919, alpha: 0.28 });
    bandBg.pivot.set(0, Math.round(bandH * 0.5));
    bandBg.position.set(0, centerY);
    bandBg.scale.set(1, 0.06);
    bandBg.alpha = 0;
    bandBg.eventMode = 'none';
    presentationLayer.addChild(bandBg);

    let sheenSpr: Sprite | null = null;
    let sheenStartX = -160;
    let sheenEndX = W + 160;
    if (pulseFps > 0) {
      const sheenClip = new Container();
      sheenClip.position.set(0, centerY - Math.round(bandH * 0.5));
      sheenClip.eventMode = 'none';
      presentationLayer.addChild(sheenClip);

      const sheenMask = new Graphics();
      sheenMask.rect(0, 0, W, bandH).fill({ color: 0xffffff });
      sheenMask.eventMode = 'none';
      sheenClip.addChild(sheenMask);

      const sheenWrap = new Container();
      sheenWrap.mask = sheenMask;
      sheenWrap.eventMode = 'none';
      sheenClip.addChild(sheenWrap);

      const sheenW = clamp(Math.round(W * 0.22), 110, 210);
      const sheenTex = makeChampagneSheenTex(
        presentationDynamicTextures,
        sheenW,
        bandH,
        0.38,
        'bg-opening-sheen',
      );
      sheenSpr = new Sprite({ texture: sheenTex, roundPixels: true });
      sheenSpr.width = sheenW;
      sheenSpr.height = bandH;
      sheenSpr.alpha = 0;
      sheenSpr.eventMode = 'none';
      sheenStartX = -sheenW - 24;
      sheenEndX = W + 24;
      sheenSpr.position.set(sheenStartX, 0);
      sheenWrap.addChild(sheenSpr);
    }

    const halfW = W * 0.5;
    const topLine = new Graphics();
    topLine
      .moveTo(-halfW, 0)
      .lineTo(halfW, 0)
      .stroke({ color: BG_PALETTE.goldBright, width: 1.8, alpha: 0.96 });
    topLine.position.set(halfW, centerY - Math.round(bandH * 0.5));
    topLine.scale.set(0, 1);
    topLine.alpha = 0;
    topLine.eventMode = 'none';
    presentationLayer.addChild(topLine);

    const botLine = new Graphics();
    botLine
      .moveTo(-halfW, 0)
      .lineTo(halfW, 0)
      .stroke({ color: BG_PALETTE.goldBright, width: 1.8, alpha: 0.96 });
    botLine.position.set(halfW, centerY + Math.round(bandH * 0.5));
    botLine.scale.set(0, 1);
    botLine.alpha = 0;
    botLine.eventMode = 'none';
    presentationLayer.addChild(botLine);

    // Main title
    const titleContainer = new Container();
    titleContainer.position.set(Math.round(W * 0.5), centerY - Math.round(bandH * 0.16));
    titleContainer.alpha = 0;
    titleContainer.eventMode = 'none';
    presentationLayer.addChild(titleContainer);

    const titleFont = isLandscape ? clamp(fs(27), 22, 31) : clamp(fs(23), 20, 27);
    const titleNode = makeText(t('boardgame.table.matchStartBanner'), titleFont, 0xffe9a8, {
      bold: true,
      anchorX: 0.5,
      anchorY: 0.5,
      strokeColor: 0x1c0f06,
      strokeWidth: 3.4,
    });
    const maxTitleW = Math.max(160, usableW - 40);
    if (titleNode.width > maxTitleW) {
      titleNode.scale.set(maxTitleW / titleNode.width);
    }
    titleContainer.addChild(titleNode);

    // Single-line subtitle with refined gold diamonds & hairlines
    const subBaseY = centerY + Math.round(bandH * 0.24);
    const subContainer = new Container();
    subContainer.position.set(Math.round(W * 0.5), subBaseY);
    subContainer.alpha = 0;
    subContainer.eventMode = 'none';
    presentationLayer.addChild(subContainer);

    const modeLabel =
      snap.playerCount === 2 ? t('boardgame.lobby.mode2p') : t('boardgame.lobby.mode4p');
    const ruleLabel =
      snap.takeoffRule === 'sixOnly'
        ? t('boardgame.lobby.takeoff6')
        : t('boardgame.lobby.takeoff56');
    const firstTurnLabel = t('boardgame.table.firstTurnTag', {
      color: t('boardgame.lobby.seatRed'),
    });
    const subStr = `${modeLabel} · ${ruleLabel} · ${firstTurnLabel}`;
    const subFont = isLandscape ? clamp(fs(13.5), 11.5, 15) : clamp(fs(12.5), 11, 14);
    const subText = makeText(subStr, subFont, BG_PALETTE.ivoryBright, {
      bold: true,
      anchorX: 0.5,
      anchorY: 0.5,
      strokeColor: 0x140b05,
      strokeWidth: 2.0,
    });
    const maxSubTextW = Math.max(150, usableW - 96);
    if (subText.width > maxSubTextW) {
      subText.scale.set(maxSubTextW / subText.width);
    }
    subContainer.addChild(subText);

    const halfTextW = subText.width * 0.5;
    const ornGap = 10;
    const diamondR = 3.2;
    const wingLen = isLandscape ? 32 : 18;
    const ornament = new Graphics();
    for (const dir of [-1, 1] as const) {
      const dx = dir * (halfTextW + ornGap + diamondR);
      ornament
        .moveTo(dx, -diamondR)
        .lineTo(dx + diamondR, 0)
        .lineTo(dx, diamondR)
        .lineTo(dx - diamondR, 0)
        .closePath()
        .fill({ color: BG_PALETTE.goldBright, alpha: 0.94 });
      const lineStart = dx + dir * (diamondR + 4);
      const lineEnd = lineStart + dir * wingLen;
      ornament
        .moveTo(lineStart, 0)
        .lineTo(lineEnd, 0)
        .stroke({ color: BG_PALETTE.bronzeLine, width: 1.1, alpha: 0.78 });
    }
    ornament.eventMode = 'none';
    subContainer.addChild(ornament);

    return {
      startedAt,
      durationMs,
      scrim,
      bandBg,
      topLine,
      botLine,
      sheenSpr,
      sheenStartX,
      sheenEndX,
      titleContainer,
      subContainer,
      subBaseY,
    };
  }

  function applyOpeningPresentationFrame(now: number): void {
    const st = openingAnim;
    if (!st) return;
    const p = clamp((now - st.startedAt) / Math.max(1, st.durationMs), 0, 1);

    if (p >= 1) {
      finishOpeningPresentation(now);
      return;
    }

    const simpleMode = pulseFps === 0;
    const inEnd = 0.22;
    const outStart = 0.78;

    if (p < inEnd) {
      const k = p / inEnd;
      const eOut = easeOutCubic(k);
      st.scrim.alpha = 0.34 * easeOutQuad(k);
      st.bandBg.scale.set(1, simpleMode ? 1 : 0.06 + 0.94 * eOut);
      st.bandBg.alpha = easeOutQuad(clamp(k * 1.2, 0, 1));
      st.topLine.scale.set(simpleMode ? 1 : eOut, 1);
      st.botLine.scale.set(simpleMode ? 1 : eOut, 1);
      st.topLine.alpha = easeOutQuad(k);
      st.botLine.alpha = easeOutQuad(k);
    } else if (p < outStart) {
      st.scrim.alpha = 0.34;
      st.bandBg.scale.set(1, 1);
      st.bandBg.alpha = 1;
      st.topLine.scale.set(1, 1);
      st.botLine.scale.set(1, 1);
      st.topLine.alpha = 1;
      st.botLine.alpha = 1;
    } else {
      const k = (p - outStart) / (1 - outStart);
      const eIn = easeInCubic(k);
      st.scrim.alpha = 0.34 * (1 - eIn);
      st.bandBg.scale.set(1, simpleMode ? 1 : Math.max(0.06, 1 - 0.9 * eIn));
      st.bandBg.alpha = 1 - eIn;
      st.topLine.scale.set(simpleMode ? 1 : Math.max(0.01, 1 - eIn), 1);
      st.botLine.scale.set(simpleMode ? 1 : Math.max(0.01, 1 - eIn), 1);
      st.topLine.alpha = 1 - eIn;
      st.botLine.alpha = 1 - eIn;
    }

    // Title entrance / settle / exit
    if (p < outStart) {
      const tk = clamp((p - 0.05) / 0.21, 0, 1);
      st.titleContainer.alpha = easeOutQuad(tk);
      const titleScale = simpleMode ? 1 : 1.22 - 0.22 * easeOutBack(tk, 1.1);
      st.titleContainer.scale.set(titleScale);

      const sk = clamp((p - 0.13) / 0.19, 0, 1);
      st.subContainer.alpha = easeOutQuad(sk);
      st.subContainer.y = st.subBaseY + (simpleMode ? 0 : Math.round(6 * (1 - easeOutCubic(sk))));
    } else {
      const k = (p - outStart) / (1 - outStart);
      const fade = 1 - easeOutQuad(k);
      st.titleContainer.alpha = fade;
      st.titleContainer.scale.set(1);
      st.subContainer.alpha = fade;
      st.subContainer.y = st.subBaseY;
    }

    // Diagonal champagne-gold sheen sweep during hold phase
    if (st.sheenSpr && !st.sheenSpr.destroyed) {
      const sp = (p - 0.24) / 0.5;
      if (sp >= 0 && sp <= 1) {
        const eased = easeOutQuad(sp);
        st.sheenSpr.x = st.sheenStartX + (st.sheenEndX - st.sheenStartX) * eased;
        const env = Math.sin(sp * Math.PI);
        st.sheenSpr.alpha = clamp(env * 1.15, 0, 1);
      } else {
        st.sheenSpr.alpha = 0;
      }
    }
  }

  function startOpeningPresentation(now: number): void {
    if (disposed || !match) return;
    const durationMs = speedMultiplier === 2 ? 950 : 1300;
    table3d?.startOpeningAnimation(speedMultiplier);
    opts.playSfx?.('matchStart');
    openingAnim = buildOpeningPresentationNodes(now, durationMs);
    applyOpeningPresentationFrame(now);
  }

  function finishOpeningPresentation(now: number): void {
    if (!openingAnim) return;
    openingAnim = null;
    clearPresentationLayer();
    table3d?.stopOpeningAnimation();

    const greet = pendingGreet;
    pendingGreet = null;

    if (match) {
      const snap = match.getSnapshot();
      if (greet && snap.phase !== 'match_end') {
        triggerSpeech(greet.seat, greet.event, greet.expression, now);
      }
      syncTable3dState();
      if (snap.phase !== 'match_end') {
        scheduleNextStepFromSnapshot(snap, now);
      }
      rebuildScreen();
      opts.markDirty();
    }
  }

  function buildVictoryCueNodes(
    startedAt: number,
    durationMs: number,
    lastTickAt: number,
    winnerSeat: number,
    winnerColorIndex: LudoColorIndex,
    winnerName: string,
  ): VictoryCueState | null {
    if (disposed || !match) return null;
    const { W, H, inset, usableW, isLandscape, sc } = computeLayoutMetrics();
    const tStyle = teamStyleOf(winnerColorIndex);

    clearPresentationLayer();
    presentationLayer.eventMode = 'passive';

    const scrimTop = inset.top + 48;
    const scrimH = Math.max(1, H - scrimTop);
    const clickLayer = new Graphics();
    clickLayer.rect(0, scrimTop, W, scrimH).fill({ color: 0x000000, alpha: 0.001 });
    clickLayer.eventMode = 'static';
    clickLayer.cursor = 'pointer';
    clickLayer.hitArea = new Rectangle(0, scrimTop, W, scrimH);
    clickLayer.on('pointertap', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      finishVictoryCue(performance.now());
    });
    presentationLayer.addChild(clickLayer);

    const bw = clamp(isLandscape ? sc(344) : usableW - 32, 248, 396);
    const bh = isLandscape ? 64 : 60;
    const minY = scrimTop + Math.round(bh * 0.5) + 8;
    const maxY = Math.max(minY, H - inset.bottom - Math.round(bh * 0.5) - 56);
    const bannerBaseY = clamp(Math.round(H * 0.26), minY, maxY);

    const bannerRoot = new Container();
    bannerRoot.pivot.set(Math.round(bw * 0.5), Math.round(bh * 0.5));
    bannerRoot.position.set(Math.round(W * 0.5), bannerBaseY);
    bannerRoot.alpha = 0;
    bannerRoot.eventMode = 'none';
    presentationLayer.addChild(bannerRoot);

    const panel = makePanelTex(presentationDynamicTextures, bw, bh, {
      radius: 13,
      subCard: true,
      pad: 8,
      warmHighlight: true,
    });
    const panelSpr = new Sprite({ texture: panel.tex, roundPixels: true });
    panelSpr.position.set(-panel.pad, -panel.pad);
    panelSpr.eventMode = 'none';
    bannerRoot.addChild(panelSpr);

    let sheenSpr: Sprite | null = null;
    let sheenStartX = -100;
    let sheenEndX = bw + 100;
    if (pulseFps > 0) {
      const sheenMask = new Graphics();
      sheenMask.roundRect(2, 2, bw - 4, bh - 4, 11).fill({ color: 0xffffff });
      sheenMask.eventMode = 'none';
      bannerRoot.addChild(sheenMask);

      const sheenWrap = new Container();
      sheenWrap.mask = sheenMask;
      sheenWrap.eventMode = 'none';
      bannerRoot.addChild(sheenWrap);

      const sheenW = Math.round(bw * 0.34);
      const sheenTex = makeChampagneSheenTex(
        presentationDynamicTextures,
        sheenW,
        bh,
        0.46,
        'bg-victory-sheen',
      );
      sheenSpr = new Sprite({ texture: sheenTex, roundPixels: true });
      sheenSpr.width = sheenW;
      sheenSpr.height = bh;
      sheenSpr.alpha = 0;
      sheenSpr.eventMode = 'none';
      sheenStartX = -sheenW - 12;
      sheenEndX = bw + 12;
      sheenSpr.position.set(sheenStartX, 0);
      sheenWrap.addChild(sheenSpr);
    }

    // Team color badge + subtle trophy accent on the left
    const badgeR = 16;
    const badgeCx = 28;
    const badgeCy = Math.round(bh * 0.5);
    const badge = new Graphics();
    badge
      .circle(badgeCx, badgeCy, badgeR + 2)
      .fill({ color: BG_PALETTE.goldWarm, alpha: 0.25 })
      .circle(badgeCx, badgeCy, badgeR)
      .fill({ color: tStyle.main, alpha: 1 })
      .stroke({ color: BG_PALETTE.goldBright, width: 2.0, alpha: 0.96 });
    badge.eventMode = 'none';
    bannerRoot.addChild(badge);

    const trophyTex = opts.uiIcon('boardgame-trophy');
    if (trophyTex && !trophyTex.destroyed) {
      const tr = new Sprite({ texture: trophyTex, roundPixels: true });
      tr.width = 18;
      tr.height = 18;
      tr.position.set(badgeCx - 9, badgeCy - 9);
      tr.eventMode = 'none';
      bannerRoot.addChild(tr);
    } else {
      const innerDot = new Graphics();
      innerDot.circle(badgeCx, badgeCy, 5).fill({ color: tStyle.light, alpha: 0.95 });
      innerDot.eventMode = 'none';
      bannerRoot.addChild(innerDot);
    }

    // Centered text stack in remaining area
    const textLeft = badgeCx + badgeR + 14;
    const textW = Math.max(120, bw - textLeft - 16);
    const textCenterX = textLeft + Math.round(textW * 0.5);

    const titleNode = makeText(
      t('boardgame.result.victoryBanner'),
      isLandscape ? 19 : 17.5,
      0xffe9a8,
      {
        bold: true,
        anchorX: 0.5,
        anchorY: 0.5,
        strokeColor: 0x1c0f06,
        strokeWidth: 2.6,
      },
    );
    if (titleNode.width > textW) titleNode.scale.set(textW / titleNode.width);
    titleNode.position.set(textCenterX, Math.round(bh * 0.36));
    bannerRoot.addChild(titleNode);

    const winnerNode = makeText(winnerName, isLandscape ? 13.5 : 12.5, BG_PALETTE.ivoryBright, {
      bold: true,
      anchorX: 0.5,
      anchorY: 0.5,
      strokeColor: 0x140b05,
      strokeWidth: 1.8,
    });
    if (winnerNode.width > textW) winnerNode.scale.set(textW / winnerNode.width);
    winnerNode.position.set(textCenterX, Math.round(bh * 0.72));
    bannerRoot.addChild(winnerNode);

    return {
      startedAt,
      durationMs,
      lastTickAt,
      winnerSeat,
      winnerColorIndex,
      winnerName,
      bannerRoot,
      bannerBaseY,
      sheenSpr,
      sheenStartX,
      sheenEndX,
    };
  }

  function applyVictoryCueFrame(now: number): void {
    const vc = victoryCue;
    if (!vc) return;
    vc.lastTickAt = now;
    const p = clamp((now - vc.startedAt) / Math.max(1, vc.durationMs), 0, 1);

    if (p >= 1) {
      finishVictoryCue(now);
      return;
    }

    const simpleMode = pulseFps === 0;
    if (p < 0.22) {
      const k = p / 0.22;
      vc.bannerRoot.alpha = easeOutQuad(k);
      const s = simpleMode ? 1 : 0.86 + 0.14 * easeOutBack(k, 1.35);
      vc.bannerRoot.scale.set(s);
      vc.bannerRoot.y = vc.bannerBaseY - (simpleMode ? 0 : Math.round(10 * (1 - easeOutCubic(k))));
    } else if (p < 0.82) {
      vc.bannerRoot.alpha = 1;
      vc.bannerRoot.scale.set(1);
      vc.bannerRoot.y = vc.bannerBaseY;
    } else {
      const k = (p - 0.82) / 0.18;
      vc.bannerRoot.alpha = 1 - easeInCubic(k);
      vc.bannerRoot.scale.set(1);
      vc.bannerRoot.y = vc.bannerBaseY - (simpleMode ? 0 : Math.round(6 * easeOutQuad(k)));
    }

    if (vc.sheenSpr && !vc.sheenSpr.destroyed) {
      const sp = (p - 0.16) / 0.6;
      if (sp >= 0 && sp <= 1) {
        vc.sheenSpr.x = vc.sheenStartX + (vc.sheenEndX - vc.sheenStartX) * easeOutQuad(sp);
        vc.sheenSpr.alpha = clamp(Math.sin(sp * Math.PI) * 1.15, 0, 1);
      } else {
        vc.sheenSpr.alpha = 0;
      }
    }
  }

  function startVictoryCue(
    winnerSeat: number,
    winnerColorIndex: LudoColorIndex,
    winnerName: string,
    now: number,
  ): void {
    if (disposed || !match) return;
    const durationMs = speedMultiplier === 2 ? 850 : 1150;
    victoryCue = buildVictoryCueNodes(
      now,
      durationMs,
      now,
      winnerSeat,
      winnerColorIndex,
      winnerName,
    );
    applyVictoryCueFrame(now);
  }

  function finishVictoryCue(now: number): void {
    if (!victoryCue) return;
    victoryCue = null;
    clearPresentationLayer();
    // Keep 3D winner celebration hopping as background ambiance until returnToLobby / startNewMatch
    finalResultAnimStartAt = now;
    finalResultAnimSkipped = false;
    finalResultRevealedRanks.clear();
    openOverlay({ kind: 'finalResult' });
  }

  function rebuildPresentation(): void {
    if (disposed) return;
    const now = performance.now();
    if (openingAnim !== null) {
      const { startedAt, durationMs } = openingAnim;
      openingAnim = buildOpeningPresentationNodes(startedAt, durationMs);
      applyOpeningPresentationFrame(now);
    } else if (victoryCue !== null) {
      const { startedAt, durationMs, lastTickAt, winnerSeat, winnerColorIndex } = victoryCue;
      let winnerName = victoryCue.winnerName;
      if (match) {
        const snap = match.getSnapshot();
        const curSeat = snap.seats[winnerSeat];
        if (curSeat) winnerName = seatDisplayName(curSeat);
      }
      victoryCue = buildVictoryCueNodes(
        startedAt,
        durationMs,
        lastTickAt,
        winnerSeat,
        winnerColorIndex,
        winnerName,
      );
      applyVictoryCueFrame(now);
    } else {
      clearPresentationLayer();
    }
  }

  // ── Match lifecycle actions ──────────────────────────────────────────────

  function resetTableRuntimeState(): void {
    autoPlay = false;
    animPhase = 'idle';
    animFallbackEndAt = 0;
    pendingPostDiceEvent = null;
    pendingPostMoveEvent = null;
    hoveredPieceId = null;
    nextStepAt = 0;
    seatExpressions.clear();
    activeSpeeches.clear();
    activeSpeechNodes.clear();
    lastTableSeat0Bounds = null;
    lastTableSeat3Bounds = null;
    lastFlushedSeq = null;
    clearAllPresentations(true);
  }

  function scheduleNextStepFromSnapshot(snap: LudoMatchSnapshot, now: number): void {
    nextStepAt = 0;
    if (snap.phase === 'match_end') return;
    const currentSeat = snap.seats[snap.turnSeat];
    if (!currentSeat) return;

    if (!currentSeat.isHuman) {
      const baseMs = snap.phase === 'awaiting_roll' ? 540 : 420;
      nextStepAt = now + Math.round(baseMs / speedMultiplier);
      return;
    }

    if (snap.phase === 'awaiting_move') {
      if (snap.legalMoves.length === 1 || autoPlay) {
        nextStepAt = now + Math.round(260 / speedMultiplier);
      }
    } else if (snap.phase === 'awaiting_roll' && autoPlay) {
      nextStepAt = now + Math.round(380 / speedMultiplier);
    }
  }

  function enterTableWithMatch(loadedMatch: LudoMatch, isFreshStart: boolean): void {
    match = loadedMatch;
    screen = 'table';
    resetTableRuntimeState();

    const snap = loadedMatch.getSnapshot();
    playerCount = snap.playerCount;
    takeoffRule = snap.takeoffRule;

    const matchOpps: LudoCharacterProfile[] = [];
    for (let i = 1; i < snap.seats.length; i++) {
      const prof = snap.seats[i]?.profile;
      if (prof) matchOpps.push(prof);
    }
    if (matchOpps.length > 0) {
      const used = new Set(matchOpps.map((o) => o.role));
      const filled = matchOpps.slice();
      for (const ch of roster) {
        if (filled.length >= 3) break;
        if (!used.has(ch.role)) {
          filled.push(ch);
          used.add(ch.role);
        }
      }
      selectedOpponents = filled;
    }

    table3d?.setVisible(true);
    syncTable3dViewport();
    prewarmMatchPortraits(loadedMatch);

    const now = performance.now();
    if (isFreshStart && snap.phase !== 'match_end') {
      if (snap.lastEvent?.speechSeat !== undefined && snap.lastEvent.speechEvent) {
        pendingGreet = {
          seat: snap.lastEvent.speechSeat,
          event: snap.lastEvent.speechEvent,
          expression: snap.lastEvent.expression ?? 'smile',
        };
      }
      syncTable3dState();
      startOpeningPresentation(now);
    } else if (snap.phase === 'match_end') {
      syncTable3dState();
      finalResultAnimStartAt = 0;
      finalResultAnimSkipped = true;
      finalResultRevealedRanks.clear();
      openOverlay({ kind: 'finalResult' });
    } else {
      syncTable3dState();
      if (isHumanMultiChoice(snap)) {
        triggerSpeechText(0, t('boardgame.table.yourTurnMove'), 'smile', now, 2800);
      }
      scheduleNextStepFromSnapshot(snap, now);
    }

    rebuildScreen();
    rebuildOverlay();
    opts.markDirty();
  }

  function startNewMatch(): void {
    if (pendingMatchAction) return;
    opts.playSfx?.('click');
    table3d?.stopOpeningAnimation();
    table3d?.stopVictoryCelebration();
    const opponents = activeOpponentsForMode();
    const seed = ((Math.random() * 0x100000000) >>> 0) || 1;

    if (!opts.dispatchAction) {
      const created = createLudoMatch({ playerCount, takeoffRule, opponents, seed });
      dismissOverlay(false);
      enterTableWithMatch(created, true);
      return;
    }

    pendingMatchAction = true;
    rebuildScreen();
    rebuildOverlay();
    opts.markDirty();

    void enqueueAction(async () => {
      try {
        const ok = await opts.dispatchAction!('startBoardGameMatch', {
          playerCount,
          takeoffRule,
          opponents,
          seed,
        });
        if (disposed || !ok) return;
        const active = boardGameActiveMatch(opts.getWorld());
        const created = active
          ? LudoMatch.fromSnapshot(active.snapshot)
          : createLudoMatch({ playerCount, takeoffRule, opponents, seed });
        if (overlay !== null) {
          overlay = null;
          opts.onOverlayChange?.(false);
        }
        enterTableWithMatch(created, true);
      } finally {
        pendingMatchAction = false;
        if (!disposed) {
          rebuildScreen();
          rebuildOverlay();
          opts.markDirty();
        }
      }
    });
  }

  function abandonCurrentMatch(): void {
    if (!match || pendingMatchAction) return;
    opts.playSfx?.('click');
    queuedSaveSnapshot = null;

    if (!opts.dispatchAction) {
      returnToLobby(false);
      return;
    }

    pendingMatchAction = true;
    rebuildOverlay();
    opts.markDirty();

    void enqueueAction(async () => {
      try {
        const ok = await opts.dispatchAction!('abandonBoardGameMatch');
        if (disposed) return;
        if (ok || !boardGameActiveMatch(opts.getWorld())) {
          returnToLobby(false);
        }
      } finally {
        pendingMatchAction = false;
        if (!disposed) {
          rebuildScreen();
          rebuildOverlay();
          opts.markDirty();
        }
      }
    });
  }

  function returnToLobby(fromRoute = false): void {
    match = null;
    screen = 'lobby';
    autoPlay = false;
    resetTableRuntimeState();
    table3d?.setState(null, [], null, 0);
    table3d?.setVisible(false);

    const hadOverlay = overlay !== null;
    overlay = null;
    if (hadOverlay && !fromRoute) {
      opts.onOverlayChange?.(false);
    }

    rebuildAll();
    opts.markDirty();
  }

  // ── Core Gameplay: Roll Dice & Apply Move ────────────────────────────────

  function triggerRollDice(now: number): void {
    if (
      !match ||
      pendingMatchAction ||
      animPhase !== 'idle' ||
      openingAnim !== null ||
      victoryCue !== null ||
      overlay !== null
    ) {
      return;
    }
    const snap = match.getSnapshot();
    if (snap.phase !== 'awaiting_roll') return;

    const rollerSeat = snap.turnSeat;
    const rollerColor = seatColorIndexFor(snap.playerCount, rollerSeat);
    if (snap.seats[rollerSeat]?.isHuman && !autoPlay) {
      clearSpeech();
    } else {
      pruneExpiredSpeeches(now);
    }
    const ev = match.rollDice();
    const afterSnap = match.getSnapshot();

    hoveredPieceId = null;
    nextStepAt = 0;
    animPhase = 'dice_rolling';
    pendingPostDiceEvent = ev;
    opts.playSfx?.('diceRoll');

    if (table3d) {
      table3d.startDiceRoll(ev.dice ?? 1, rollerColor, speedMultiplier);
      table3d.setState(afterSnap, [], null, ev.seat);
      animFallbackEndAt = 0;
    } else {
      animFallbackEndAt = now + Math.round(420 / speedMultiplier);
    }

    rebuildScreen();
    opts.markDirty();
  }

  function onDiceRollComplete(now: number): void {
    const ev = pendingPostDiceEvent;
    pendingPostDiceEvent = null;
    animPhase = 'idle';
    animFallbackEndAt = 0;

    if (!match || !ev) return;
    const snap = match.getSnapshot();

    opts.playSfx?.('diceLand');

    if (ev.kind === 'triple_six') {
      triggerSpeechText(
        ev.seat,
        t('boardgame.table.tripleSix'),
        'sad',
        now,
        Math.round(2100 / speedMultiplier),
      );
      syncTable3dState();
      queueSave(snap);
      nextStepAt = now + Math.round(920 / speedMultiplier);
    } else if (ev.kind === 'no_move') {
      triggerSpeechText(
        ev.seat,
        t('boardgame.table.noMove'),
        'sad',
        now,
        Math.round(1800 / speedMultiplier),
      );
      syncTable3dState();
      queueSave(snap);
      nextStepAt = now + Math.round(760 / speedMultiplier);
    } else {
      if (isHumanMultiChoice(snap)) {
        triggerSpeechText(0, t('boardgame.table.yourTurnMove'), 'smile', now, 2800);
      } else if (ev.speechSeat !== undefined && ev.speechEvent) {
        triggerSpeech(ev.speechSeat, ev.speechEvent, ev.expression ?? 'happy', now);
      }
      syncTable3dState();
      queueSave(snap);
      scheduleNextStepFromSnapshot(snap, now);
    }

    rebuildScreen();
    opts.markDirty();
  }

  function triggerApplyMove(pieceId: number, now: number): void {
    if (
      !match ||
      pendingMatchAction ||
      animPhase !== 'idle' ||
      openingAnim !== null ||
      victoryCue !== null ||
      overlay !== null
    ) {
      return;
    }
    const snap = match.getSnapshot();
    if (snap.phase !== 'awaiting_move') return;
    if (!snap.legalMoves.some((m) => m.pieceId === pieceId)) return;

    const moverSeat = snap.turnSeat;
    const moverColor = seatColorIndexFor(snap.playerCount, moverSeat);
    if (snap.seats[moverSeat]?.isHuman && !autoPlay) {
      clearSpeech();
    } else {
      pruneExpiredSpeeches(now);
    }
    const ev = match.applyMove(pieceId);
    const afterSnap = match.getSnapshot();
    const move = ev.move;

    hoveredPieceId = null;
    nextStepAt = 0;
    animPhase = 'piece_moving';
    pendingPostMoveEvent = ev;

    if (move) {
      if (move.isTakeoff) {
        opts.playSfx?.('takeoff');
      } else if (move.shortcutToStep !== undefined) {
        opts.playSfx?.('shortcut');
      } else if (move.jumpToStep !== undefined) {
        opts.playSfx?.('jump');
      } else {
        opts.playSfx?.('step');
      }
    }

    if (table3d && move) {
      table3d.startMoveAnimation(moverSeat, moverColor, move, speedMultiplier);
      table3d.setState(afterSnap, [], null, afterSnap.turnSeat);
      animFallbackEndAt = 0;
    } else {
      animFallbackEndAt = now + Math.round(460 / speedMultiplier);
    }

    rebuildScreen();
    opts.markDirty();
  }

  function onMoveAnimationComplete(now: number): void {
    const ev = pendingPostMoveEvent;
    pendingPostMoveEvent = null;
    animPhase = 'idle';
    animFallbackEndAt = 0;

    if (!match || !ev) return;
    const snap = match.getSnapshot();
    const move = ev.move;

    if (move && move.bumpedTargets.length > 0) {
      opts.playSfx?.('bump');
    }
    if (move?.isArrival) {
      opts.playSfx?.('arrive');
    }

    if (ev.kind === 'match_end' || snap.phase === 'match_end') {
      syncTable3dState();
      queuedSaveSnapshot = null;
      if (opts.dispatchAction) {
        const finalSnap = snap;
        void enqueueAction(async () => {
          await opts.dispatchAction!('completeBoardGameMatch', finalSnap);
        }, true);
      }
      opts.playSfx?.('win');

      const rankings = snap.rankings ?? [];
      const champ = rankings[0];
      const winnerSeat = champ?.seat ?? ev.seat;
      const winnerColorIndex: LudoColorIndex = champ
        ? COLOR_TO_INDEX[champ.color]
        : seatColorIndexFor(snap.playerCount, winnerSeat);
      const winnerSeatState = snap.seats[winnerSeat];

      table3d?.startVictoryCelebration(winnerColorIndex, speedMultiplier);

      if (winnerSeatState && !winnerSeatState.isHuman && winnerSeatState.profile) {
        triggerSpeech(winnerSeat, 'matchWin', 'happy', now);
      } else {
        clearSpeech();
        seatExpressions.set(winnerSeat, 'happy');
      }

      const winnerName = champ
        ? seatDisplayName(champ)
        : winnerSeatState
          ? seatDisplayName(winnerSeatState)
          : t(teamStyleOf(winnerColorIndex).labelKey);

      startVictoryCue(winnerSeat, winnerColorIndex, winnerName, now);
      rebuildScreen();
      opts.markDirty();
      return;
    }

    const hasPrimarySpeech = ev.speechSeat !== undefined && Boolean(ev.speechEvent);
    const bumpedSeats = new Set<number>();
    let hasBumpedAi = false;
    if (move && move.bumpedTargets.length > 0) {
      for (let i = 0; i < move.bumpedTargets.length; i++) {
        const victimSeat = move.bumpedTargets[i].seat;
        if (!bumpedSeats.has(victimSeat)) {
          bumpedSeats.add(victimSeat);
          if (!snap.seats[victimSeat]?.isHuman) {
            hasBumpedAi = true;
          }
        }
      }
    }
    const hasHumanBonusRoll = Boolean(move?.grantsBonusRoll && ev.seat === 0);

    if (hasPrimarySpeech || hasBumpedAi || hasHumanBonusRoll) {
      clearSpeech();

      if (ev.speechSeat !== undefined && ev.speechEvent) {
        triggerSpeech(ev.speechSeat, ev.speechEvent, ev.expression ?? 'smile', now, true);
      }

      if (move && bumpedSeats.size > 0) {
        for (const victimSeat of bumpedSeats) {
          const victim = snap.seats[victimSeat];
          if (!victim) continue;
          if (!victim.isHuman) {
            if (ev.speechSeat === victimSeat && ev.speechEvent === 'bumped') continue;
            triggerSpeech(victimSeat, 'bumped', 'angry', now, true);
          } else if (victimSeat === 0) {
            seatExpressions.set(0, 'sad');
          }
        }
      }

      if (hasHumanBonusRoll) {
        triggerSpeechText(
          0,
          t('boardgame.table.bonusRoll'),
          'happy',
          now,
          Math.round(2000 / speedMultiplier),
          true,
        );
      }
    }

    syncTable3dState();
    queueSave(snap);
    scheduleNextStepFromSnapshot(snap, now);

    rebuildScreen();
    opts.markDirty();
  }

  // ── Build Lobby Screen (Airy, Single-Column Flow, Mahjong Parlor Material System) ─

  function buildLobbyScreen(): void {
    const { W, H, inset, usableW, isLandscape, sc, fs } = computeLayoutMetrics();
    const shortLandscape = isLandscape && H < 460;
    const narrowPortrait = !isLandscape && usableW < 360;

    // 1. Full-bleed illustrated club background + gentle atmospheric vignette
    const fallbackBg = new Graphics();
    fallbackBg.rect(0, 0, W, H).fill({ color: 0x1b130d });
    fallbackBg.eventMode = 'none';
    screenLayer.addChild(fallbackBg);

    const bgTex = getArtTexture(CLUB_BG_PATH);
    if (bgTex && !bgTex.destroyed) {
      const bgSpr = new Sprite({ texture: bgTex, roundPixels: true });
      coverSprite(bgSpr, bgTex, W, H);
      bgSpr.eventMode = 'none';
      screenLayer.addChild(bgSpr);
    }

    // Soft radial/vertical vignette so foreground walnut panels & gold text stay crisp and airy
    const vignetteTex = createDynamicCanvasTex(lobbyDynamicTextures, 64, 64, 'bg-lobby-vignette', (ctx, w, h) => {
      const topGrad = ctx.createLinearGradient(0, 0, 0, h);
      topGrad.addColorStop(0, 'rgba(14, 9, 5, 0.52)');
      topGrad.addColorStop(0.20, 'rgba(16, 10, 6, 0.24)');
      topGrad.addColorStop(0.80, 'rgba(16, 10, 6, 0.26)');
      topGrad.addColorStop(1, 'rgba(12, 7, 4, 0.48)');
      ctx.fillStyle = topGrad;
      ctx.fillRect(0, 0, w, h);

      const rad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.2, w * 0.5, h * 0.5, w * 0.72);
      rad.addColorStop(0, 'rgba(12, 8, 4, 0)');
      rad.addColorStop(1, 'rgba(10, 6, 3, 0.30)');
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, w, h);
    });
    const vignetteSpr = new Sprite({ texture: vignetteTex, roundPixels: true });
    vignetteSpr.width = W;
    vignetteSpr.height = H;
    vignetteSpr.eventMode = 'none';
    screenLayer.addChild(vignetteSpr);

    // 2. Transparent Top Header (NO solid horizontal bar, NO heavy wooden signboard!)
    const headerPadX = isLandscape ? Math.max(16, sc(20)) : 10;
    const headerTopY = inset.top + (shortLandscape ? 6 : 10);
    const headerH = shortLandscape ? 38 : isLandscape ? sc(44) : 40;
    const pillBtnH = shortLandscape ? 34 : isLandscape ? sc(38) : 34;
    const pillBtnR = Math.round(pillBtnH * 0.5);
    const exitBtnW = isLandscape ? sc(116) : narrowPortrait ? 88 : 98;
    const rulesBtnW = isLandscape ? sc(92) : narrowPortrait ? 70 : 80;
    const headerFont = isLandscape ? fs(14) : narrowPortrait ? 12 : 13;
    const headerIconSz = isLandscape ? sc(17) : 15;

    const exitTriplet = makeBtnTriplet(lobbyDynamicTextures, 'walnut', exitBtnW, pillBtnH, pillBtnR);
    const exitBtn = createCanvasBtn({
      width: exitBtnW,
      height: pillBtnH,
      textures: exitTriplet,
      label: t('boardgame.exit'),
      icon: opts.uiIcon('house-exit'),
      iconSize: headerIconSz,
      fontSize: headerFont,
      textColor: BG_PALETTE.ivory,
      onTap: () => {
        opts.playSfx?.('click');
        opts.onExit();
      },
    });
    exitBtn.position.set(inset.left + headerPadX, headerTopY + Math.round((headerH - pillBtnH) * 0.5));
    screenLayer.addChild(exitBtn);

    const rulesTriplet = makeBtnTriplet(lobbyDynamicTextures, 'walnut', rulesBtnW, pillBtnH, pillBtnR);
    const rulesBtn = createCanvasBtn({
      width: rulesBtnW,
      height: pillBtnH,
      textures: rulesTriplet,
      label: t('boardgame.rules'),
      icon: opts.uiIcon('boardgame-rules'),
      iconSize: headerIconSz,
      fontSize: headerFont,
      textColor: BG_PALETTE.ivory,
      onTap: () => {
        opts.playSfx?.('click');
        openOverlay({ kind: 'rules' });
      },
    });
    rulesBtn.position.set(
      W - inset.right - headerPadX - rulesBtnW,
      headerTopY + Math.round((headerH - pillBtnH) * 0.5),
    );
    screenLayer.addChild(rulesBtn);

    // Clean bright gold center title + sign icon floating directly over the scene
    const titleGroup = new Container();
    titleGroup.eventMode = 'none';
    const signTex = opts.uiIcon('boardgame-sign');
    const signSize = shortLandscape ? 24 : isLandscape ? sc(30) : narrowPortrait ? 22 : 26;
    const showSignIcon = Boolean(signTex && !signTex.destroyed);
    const signGap = showSignIcon ? 7 : 0;

    const titleNode = makeText(
      t('boardgame.title'),
      shortLandscape ? 18 : isLandscape ? fs(22) : narrowPortrait ? 17 : 19,
      BG_PALETTE.goldBright,
      {
        bold: true,
        strokeColor: 0x1b0f06,
        strokeWidth: 2.8,
      },
    );
    const maxCenterW = Math.max(
      76,
      usableW - exitBtnW - rulesBtnW - headerPadX * 2 - 20 - (showSignIcon ? signSize + signGap : 0),
    );
    if (titleNode.width > maxCenterW) {
      titleNode.scale.set(maxCenterW / titleNode.width);
    }

    const rowH = Math.max(showSignIcon ? signSize : 0, Math.ceil(titleNode.height));
    let tx = 0;
    if (showSignIcon && signTex) {
      const signSpr = new Sprite({ texture: signTex, roundPixels: true });
      signSpr.width = signSize;
      signSpr.height = signSize;
      signSpr.position.set(0, Math.round((rowH - signSize) * 0.5));
      titleGroup.addChild(signSpr);
      tx = signSize + signGap;
    }
    titleNode.position.set(tx, Math.round((rowH - titleNode.height) * 0.5));
    titleGroup.addChild(titleNode);

    const totalTitleW = tx + titleNode.width;
    titleGroup.position.set(
      Math.round(inset.left + (usableW - totalTitleW) * 0.5),
      headerTopY + Math.round((headerH - rowH) * 0.5),
    );
    screenLayer.addChild(titleGroup);

    // 3. Centered Single-Column Scrollable Content Stream
    const bodyTop = headerTopY + headerH + (shortLandscape ? 6 : 10);
    const bodyAvailH = Math.max(160, H - inset.bottom - bodyTop);
    const targetColW = isLandscape
      ? Math.min(740, Math.round(usableW * 0.78))
      : Math.max(240, usableW - 20);
    const scrollW = Math.min(usableW, targetColW + PANEL_PAD * 2);
    const colW = Math.min(targetColW, scrollW - PANEL_PAD * 2);
    const colX = Math.round((scrollW - colW) * 0.5);
    const scrollX = Math.round(inset.left + (usableW - scrollW) * 0.5);

    const scroll = createScrollContainer({
      width: scrollW,
      height: bodyAvailH,
      initialScroll: lobbyScrollY,
      onScrollChange: (y) => {
        lobbyScrollY = y;
      },
      markDirty: opts.markDirty,
    });
    scroll.root.position.set(scrollX, bodyTop);
    screenLayer.addChild(scroll.root);
    activeScrollHandles.push(scroll);

    const contentHolder = new Container();
    scroll.content.addChild(contentHolder);

    const sectionGap = shortLandscape ? 9 : isLandscape ? sc(13) : 11;
    const panelPadX = shortLandscape ? 12 : isLandscape ? sc(18) : narrowPortrait ? 10 : 14;
    const panelRadius = 14;
    let curY = shortLandscape ? 6 : PANEL_PAD;

    // ── (1) Compact Game Switcher Groove Bar (~46px height) ────────────────
    const switcherH = shortLandscape ? 40 : 46;
    const switcherPad = 4;
    const switcherGap = 6;
    const switcherTex = makeRecessedSlotTex(lobbyDynamicTextures, colW, switcherH, 12);
    const switcherSpr = new Sprite({ texture: switcherTex, roundPixels: true });
    switcherSpr.position.set(colX, curY);
    switcherSpr.eventMode = 'none';
    contentHolder.addChild(switcherSpr);

    const tabInnerW = colW - switcherPad * 2 - switcherGap;
    const ludoTabW = Math.round(tabInnerW * 0.54);
    const soonTabW = tabInnerW - ludoTabW;
    const tabH = switcherH - switcherPad * 2;
    const tabR = 9;

    // Active tab: [ 飞行棋 ] (brushed champagne-gold)
    const ludoTabTex = makeGoldMetalBtnTex(lobbyDynamicTextures, ludoTabW, tabH, tabR, 'normal');
    const ludoTabSpr = new Sprite({ texture: ludoTabTex, roundPixels: true });
    ludoTabSpr.position.set(colX + switcherPad, curY + switcherPad);
    ludoTabSpr.eventMode = 'none';
    contentHolder.addChild(ludoTabSpr);

    {
      const iconTex = opts.uiIcon('boardgame-ludo');
      const iconSz = shortLandscape ? 18 : 22;
      const hasIc = Boolean(iconTex && !iconTex.destroyed);
      const lbl = makeText(t('boardgame.games.ludo'), shortLandscape ? 14 : 15.5, BG_PALETTE.inkGoldBtn, {
        bold: true,
      });
      const maxW = Math.max(30, ludoTabW - (hasIc ? iconSz + 6 : 0) - 12);
      if (lbl.width > maxW) lbl.scale.set(maxW / lbl.width);
      const spanW = (hasIc ? iconSz + 6 : 0) + lbl.width;
      const sx = colX + switcherPad + Math.round((ludoTabW - spanW) * 0.5);
      const cy = curY + switcherPad;
      if (hasIc && iconTex) {
        const ic = new Sprite({ texture: iconTex, roundPixels: true });
        ic.width = iconSz;
        ic.height = iconSz;
        ic.position.set(sx, cy + Math.round((tabH - iconSz) * 0.5) - 1);
        ic.eventMode = 'none';
        contentHolder.addChild(ic);
      }
      lbl.position.set(sx + (hasIc ? iconSz + 6 : 0), cy + Math.round((tabH - lbl.height) * 0.5) - 1);
      contentHolder.addChild(lbl);
    }

    // Subtle translucent placeholder tab: [ 敬请期待 ]
    {
      const soonX = colX + switcherPad + ludoTabW + switcherGap;
      const soonY = curY + switcherPad;
      const soonBg = new Graphics();
      soonBg
        .roundRect(soonX, soonY, soonTabW, tabH, tabR)
        .fill({ color: 0x2c2119, alpha: 0.42 })
        .stroke({ color: 0x6e5434, width: 0.9, alpha: 0.36 });
      soonBg.eventMode = 'none';
      contentHolder.addChild(soonBg);

      const iconTex = opts.uiIcon('boardgame-coming-soon');
      const iconSz = shortLandscape ? 16 : 19;
      const hasIc = Boolean(iconTex && !iconTex.destroyed);
      const lbl = makeText(t('boardgame.games.comingSoon'), shortLandscape ? 12.5 : 13.5, BG_PALETTE.mutedText, {
        bold: true,
      });
      const maxW = Math.max(28, soonTabW - (hasIc ? iconSz + 5 : 0) - 12);
      if (lbl.width > maxW) lbl.scale.set(maxW / lbl.width);
      const spanW = (hasIc ? iconSz + 5 : 0) + lbl.width;
      const sx = soonX + Math.round((soonTabW - spanW) * 0.5);
      if (hasIc && iconTex) {
        const ic = new Sprite({ texture: iconTex, roundPixels: true });
        ic.width = iconSz;
        ic.height = iconSz;
        ic.alpha = 0.62;
        ic.position.set(sx, soonY + Math.round((tabH - iconSz) * 0.5));
        ic.eventMode = 'none';
        contentHolder.addChild(ic);
      }
      lbl.alpha = 0.72;
      lbl.position.set(sx + (hasIc ? iconSz + 5 : 0), soonY + Math.round((tabH - lbl.height) * 0.5));
      contentHolder.addChild(lbl);
    }

    curY += switcherH + sectionGap;

    // ── (2) Card 1: Match Settings (2 clean centered segmented rows, zero clutter) ─
    const segPad = 4;
    const segGap = 6;
    const segBtnH = shortLandscape ? 32 : isLandscape ? 38 : 36;
    const segTrayH = segBtnH + segPad * 2;
    const segRowGap = shortLandscape ? 8 : 10;
    const settingsPadY = shortLandscape ? 10 : 14;
    const settingsCardH = settingsPadY * 2 + segTrayH * 2 + segRowGap;

    const settingsPanel = makePanelTex(lobbyDynamicTextures, colW, settingsCardH, { radius: panelRadius });
    const settingsSpr = new Sprite({ texture: settingsPanel.tex, roundPixels: true });
    settingsSpr.position.set(colX - settingsPanel.pad, curY - settingsPanel.pad);
    settingsSpr.eventMode = 'none';
    contentHolder.addChild(settingsSpr);

    const segTrayW = Math.min(colW - panelPadX * 2, isLandscape ? 436 : colW - panelPadX * 2);
    const segTrayX = colX + Math.round((colW - segTrayW) * 0.5);
    const segBtnW = Math.floor((segTrayW - segPad * 2 - segGap) * 0.5);
    const segBtnR = 8;

    const segTrayTex = makeRecessedSlotTex(lobbyDynamicTextures, segTrayW, segTrayH, 10);
    const segGold = makeBtnTriplet(lobbyDynamicTextures, 'gold', segBtnW, segBtnH, segBtnR);
    const segWalnut = makeBtnTriplet(lobbyDynamicTextures, 'walnut', segBtnW, segBtnH, segBtnR);
    const segFont = shortLandscape ? 13 : isLandscape ? 15 : 14;

    const buildSegmentedRow = (
      rowY: number,
      leftLabel: string,
      leftActive: boolean,
      onLeft: () => void,
      rightLabel: string,
      rightActive: boolean,
      onRight: () => void,
    ) => {
      const traySpr = new Sprite({ texture: segTrayTex, roundPixels: true });
      traySpr.position.set(segTrayX, rowY);
      traySpr.eventMode = 'none';
      contentHolder.addChild(traySpr);

      const btnY = rowY + segPad;
      const btnL = createCanvasBtn({
        width: segBtnW,
        height: segBtnH,
        textures: leftActive ? segGold : segWalnut,
        label: leftLabel,
        fontSize: segFont,
        textColor: leftActive ? BG_PALETTE.inkGoldBtn : BG_PALETTE.ivory,
        onTap: onLeft,
      });
      btnL.position.set(segTrayX + segPad, btnY);
      contentHolder.addChild(btnL);

      const btnR = createCanvasBtn({
        width: segBtnW,
        height: segBtnH,
        textures: rightActive ? segGold : segWalnut,
        label: rightLabel,
        fontSize: segFont,
        textColor: rightActive ? BG_PALETTE.inkGoldBtn : BG_PALETTE.ivory,
        onTap: onRight,
      });
      btnR.position.set(segTrayX + segPad + segBtnW + segGap, btnY);
      contentHolder.addChild(btnR);
    };

    buildSegmentedRow(
      curY + settingsPadY,
      t('boardgame.lobby.mode4p'),
      playerCount === 4,
      () => {
        if (playerCount === 4) return;
        opts.playSfx?.('click');
        playerCount = 4;
        rebuildScreen();
        opts.markDirty();
      },
      t('boardgame.lobby.mode2p'),
      playerCount === 2,
      () => {
        if (playerCount === 2) return;
        opts.playSfx?.('click');
        playerCount = 2;
        rebuildScreen();
        opts.markDirty();
      },
    );

    buildSegmentedRow(
      curY + settingsPadY + segTrayH + segRowGap,
      t('boardgame.lobby.takeoff56'),
      takeoffRule === 'fiveOrSix',
      () => {
        if (takeoffRule === 'fiveOrSix') return;
        opts.playSfx?.('click');
        takeoffRule = 'fiveOrSix';
        rebuildScreen();
        opts.markDirty();
      },
      t('boardgame.lobby.takeoff6'),
      takeoffRule === 'sixOnly',
      () => {
        if (takeoffRule === 'sixOnly') return;
        opts.playSfx?.('click');
        takeoffRule = 'sixOnly';
        rebuildScreen();
        opts.markDirty();
      },
    );

    curY += settingsCardH + sectionGap;

    // ── (3) Card 2: Opponents Panel (Title + Random btn, 3-col subcards) ────
    const opponents = activeOpponentsForMode();
    const oppHeaderH = shortLandscape ? 36 : 42;
    const oppCardGap = shortLandscape ? 8 : isLandscape ? 14 : narrowPortrait ? 6 : 10;
    const oppAvailW = colW - panelPadX * 2;
    const threeColW = Math.floor((oppAvailW - oppCardGap * 2) / 3);
    const subCardW = opponents.length === 1 ? Math.min(isLandscape ? 220 : 186, Math.max(threeColW, 148)) : threeColW;
    const avSize = shortLandscape
      ? clamp(subCardW - 36, 48, 60)
      : isLandscape
        ? clamp(subCardW - 44, 68, 88)
        : clamp(subCardW - 22, 54, 74);
    const chgBtnH = shortLandscape ? 26 : isLandscape ? 32 : 28;
    const subCardTopPad = shortLandscape ? 8 : 12;
    const nameGap = shortLandscape ? 5 : 8;
    const nameLineH = shortLandscape ? 17 : isLandscape ? 21 : 19;
    const btnTopGap = shortLandscape ? 6 : 10;
    const subCardBtmPad = shortLandscape ? 8 : 11;
    const subCardH = subCardTopPad + avSize + nameGap + nameLineH + btnTopGap + chgBtnH + subCardBtmPad;
    const oppPanelBtmPad = shortLandscape ? 10 : 14;
    const oppPanelH = oppHeaderH + 4 + subCardH + oppPanelBtmPad;

    const oppPanel = makePanelTex(lobbyDynamicTextures, colW, oppPanelH, { radius: panelRadius });
    const oppPanelSpr = new Sprite({ texture: oppPanel.tex, roundPixels: true });
    oppPanelSpr.position.set(colX - oppPanel.pad, curY - oppPanel.pad);
    oppPanelSpr.eventMode = 'none';
    contentHolder.addChild(oppPanelSpr);

    // Header row: left "同桌伙伴" + right compact "随机选人"
    const oppTitle = makeText(
      t('boardgame.lobby.opponentsTitle'),
      shortLandscape ? 14.5 : isLandscape ? 16.5 : 15,
      BG_PALETTE.goldBright,
      { bold: true },
    );
    oppTitle.position.set(colX + panelPadX, curY + Math.round((oppHeaderH - oppTitle.height) * 0.5) + 2);
    contentHolder.addChild(oppTitle);

    const randBtnW = shortLandscape ? 98 : isLandscape ? 114 : 102;
    const randBtnH = shortLandscape ? 26 : 30;
    const randTriplet = makeBtnTriplet(lobbyDynamicTextures, 'walnut', randBtnW, randBtnH, 8);
    const randBtn = createCanvasBtn({
      width: randBtnW,
      height: randBtnH,
      textures: randTriplet,
      label: t('boardgame.lobby.randomOpponents'),
      icon: opts.uiIcon('boardgame-dice'),
      iconSize: shortLandscape ? 14 : 16,
      fontSize: shortLandscape ? 11.5 : 12.5,
      textColor: BG_PALETTE.ivory,
      onTap: () => {
        opts.playSfx?.('click');
        selectedOpponents = pickRandomDistinct(roster, 3);
        rebuildScreen();
        opts.markDirty();
      },
    });
    randBtn.position.set(
      colX + colW - panelPadX - randBtnW,
      curY + Math.round((oppHeaderH - randBtnH) * 0.5) + 2,
    );
    contentHolder.addChild(randBtn);

    // Opponent subcards row (team color indicated ONLY by crisp 2.2px avatar border!)
    const cardsY = curY + oppHeaderH + 4;
    const totalCardsW = subCardW * opponents.length + oppCardGap * Math.max(0, opponents.length - 1);
    const cardsStartX = colX + Math.round((colW - totalCardsW) * 0.5);

    const subCardTex = makePanelTex(lobbyDynamicTextures, subCardW, subCardH, {
      radius: 11,
      subCard: true,
      pad: 7,
    });
    const chgBtnW = Math.min(isLandscape ? 112 : 84, subCardW - 14);
    const chgTriplet = makeBtnTriplet(lobbyDynamicTextures, 'walnut', chgBtnW, chgBtnH, 8);

    for (let i = 0; i < opponents.length; i++) {
      const opp = opponents[i];
      const colorIdx = seatColorIndexFor(playerCount, i + 1);
      const tStyle = teamStyleOf(colorIdx);
      const cx = cardsStartX + i * (subCardW + oppCardGap);

      const cardSpr = new Sprite({ texture: subCardTex.tex, roundPixels: true });
      cardSpr.position.set(cx - subCardTex.pad, cardsY - subCardTex.pad);
      cardSpr.eventMode = 'none';
      contentHolder.addChild(cardSpr);

      // Large crisp rounded 2D avatar with 2.2px team-color border
      const avX = cx + Math.round((subCardW - avSize) * 0.5);
      const avY = cardsY + subCardTopPad;
      const portrait = createPortraitFrame({
        size: avSize,
        role: opp.role,
        gender: opp.gender,
        expression: 'smile',
        portraitTexture: opts.portraitTexture,
        shape: 'rounded',
        borderColor: tStyle.main,
        borderWidth: 2.2,
        bgColor: BG_PALETTE.plateBg,
      });
      portrait.position.set(avX, avY);
      contentHolder.addChild(portrait);

      // Centered ivory character name
      const nameNode = makeText(
        characterName(opp.role, opp.gender),
        shortLandscape ? 12.5 : isLandscape ? 15.5 : narrowPortrait ? 12.5 : 14,
        BG_PALETTE.ivoryBright,
        { bold: true },
      );
      const maxNameW = Math.max(36, subCardW - 12);
      if (nameNode.width > maxNameW) nameNode.scale.set(maxNameW / nameNode.width);
      nameNode.position.set(
        cx + Math.round((subCardW - nameNode.width) * 0.5),
        avY + avSize + nameGap + Math.round((nameLineH - nameNode.height) * 0.5),
      );
      contentHolder.addChild(nameNode);

      // Compact Change button
      const chgBtn = createCanvasBtn({
        width: chgBtnW,
        height: chgBtnH,
        textures: chgTriplet,
        label: t('boardgame.lobby.changeOpponent'),
        fontSize: shortLandscape ? 11 : isLandscape ? 13 : 12,
        textColor: BG_PALETTE.ivory,
        onTap: () => {
          opts.playSfx?.('click');
          pickerScrollY = 0;
          openOverlay({ kind: 'opponentPicker', slotIndex: i });
        },
      });
      chgBtn.position.set(
        cx + Math.round((subCardW - chgBtnW) * 0.5),
        cardsY + subCardH - chgBtnH - subCardBtmPad,
      );
      contentHolder.addChild(chgBtn);
    }

    curY += oppPanelH + (shortLandscape ? 10 : 16);

    // ── (4) Bottom Primary CTA: Brushed Champagne-Gold 「开始对局」 ──────────
    const ctaW = Math.min(isLandscape ? 268 : 244, colW);
    const ctaH = shortLandscape ? 42 : 48;
    const ctaTriplet = makeBtnTriplet(
      lobbyDynamicTextures,
      'gold',
      ctaW,
      ctaH,
      Math.round(ctaH * 0.48),
      true,
    );
    const startBtn = createCanvasBtn({
      width: ctaW,
      height: ctaH,
      textures: ctaTriplet,
      label: t('boardgame.lobby.startMatch'),
      icon: opts.uiIcon('boardgame-ludo'),
      iconSize: shortLandscape ? 20 : 22,
      fontSize: shortLandscape ? 15.5 : 17,
      textColor: BG_PALETTE.inkGoldBtn,
      disabled: pendingMatchAction,
      onTap: startNewMatch,
    });
    startBtn.position.set(colX + Math.round((colW - ctaW) * 0.5), curY);
    contentHolder.addChild(startBtn);

    curY += ctaH + 16;

    // Gently vertically center when content fits comfortably inside viewport
    if (curY < bodyAvailH - 12) {
      contentHolder.y = Math.round((bodyAvailH - curY) * 0.36);
      scroll.setContentHeight(bodyAvailH);
    } else {
      scroll.setContentHeight(curY);
    }
  }

  // ── Build 3D Table HUD Screen (Zero Top/Bottom Bars, Board is Hero!) ─────

  function buildTableScreen(): void {
    if (!match) return;
    const snap = match.getSnapshot();
    const { W, H, inset, usableW, isLandscape, uiScale, sc, fs } = computeLayoutMetrics();
    const shortL = isLandscape && H < 460;
    const compactToolbar = W < 620;

    pulseNodes = [];
    activeSpeechNodes.clear();

    // 1. Transparent 3D Board Raycast Capture Layer (underneath all floating HUD controls)
    const boardHitLayer = new Container();
    boardHitLayer.eventMode = 'static';
    boardHitLayer.hitArea = new Rectangle(0, 0, W, H);
    boardHitLayer.on('pointermove', (ev: FederatedPointerEvent) => {
      if (
        disposed ||
        !match ||
        !table3d ||
        animPhase !== 'idle' ||
        openingAnim !== null ||
        victoryCue !== null ||
        overlay !== null
      ) {
        return;
      }
      const cur = match.getSnapshot();
      const isHumanTurn = Boolean(cur.seats[cur.turnSeat]?.isHuman);
      if (!isHumanTurn || autoPlay) {
        boardHitLayer.cursor = 'default';
        return;
      }
      if (cur.phase === 'awaiting_move') {
        const picked = table3d.pickSelectablePiece(ev.global.x, ev.global.y);
        boardHitLayer.cursor = picked !== null ? 'pointer' : 'default';
        if (picked !== hoveredPieceId) {
          hoveredPieceId = picked;
          table3d.setState(cur, cur.legalMoves, hoveredPieceId, cur.turnSeat);
        }
      } else if (cur.phase === 'awaiting_roll') {
        const overDice = table3d.pickDice(ev.global.x, ev.global.y);
        boardHitLayer.cursor = overDice ? 'pointer' : 'default';
      } else {
        boardHitLayer.cursor = 'default';
      }
    });
    boardHitLayer.on('pointertap', (ev: FederatedPointerEvent) => {
      if (disposed || !match || overlay !== null || openingAnim !== null || victoryCue !== null) {
        return;
      }
      if (table3d && animPhase === 'idle' && !pendingMatchAction) {
        const cur = match.getSnapshot();
        const isHumanTurn = Boolean(cur.seats[cur.turnSeat]?.isHuman);
        if (isHumanTurn && !autoPlay) {
          if (cur.phase === 'awaiting_roll') {
            if (table3d.pickDice(ev.global.x, ev.global.y)) {
              ev.stopPropagation();
              triggerRollDice(performance.now());
              return;
            }
          } else if (cur.phase === 'awaiting_move') {
            const picked = table3d.pickSelectablePiece(ev.global.x, ev.global.y);
            if (picked !== null) {
              ev.stopPropagation();
              triggerApplyMove(picked, performance.now());
              return;
            }
          }
        }
      }
      if (activeSpeeches.size > 0) {
        clearSpeech();
        opts.markDirty();
      }
    });
    screenLayer.addChild(boardHitLayer);

    // 2. Top-Right 3 Lightweight Floating Buttons: [规则] [放弃] [返回庄园]
    //    (Collapses cleanly to 36×36 icon-only rounded buttons when W < 620)
    const toolTopY = inset.top + (compactToolbar ? 6 : 8);
    const toolRightX = W - inset.right - 8;
    const toolBtnH = compactToolbar ? 36 : 34;
    const toolRadius = compactToolbar ? 10 : Math.round(toolBtnH * 0.5);
    const toolGap = compactToolbar ? 6 : 7;
    const toolIconSz = compactToolbar ? 19 : 16;
    const toolFont = isLandscape ? fs(12.5) : 12;

    const exitW = compactToolbar ? 36 : Math.max(92, sc(98));
    const abandonW = compactToolbar ? 36 : Math.max(70, sc(74));
    const rulesW = compactToolbar ? 36 : Math.max(70, sc(74));

    let tx = toolRightX;

    // Rightmost: 返回庄园 (house-exit)
    tx -= exitW;
    const exitTriplet = makeBtnTriplet(lobbyDynamicTextures, 'walnut', exitW, toolBtnH, toolRadius);
    const exitBtn = createCanvasBtn({
      width: exitW,
      height: toolBtnH,
      textures: exitTriplet,
      label: compactToolbar ? undefined : t('boardgame.exit'),
      icon: opts.uiIcon('house-exit'),
      iconSize: toolIconSz,
      fontSize: toolFont,
      textColor: BG_PALETTE.ivory,
      onTap: () => {
        opts.playSfx?.('click');
        clearAllPresentations(true);
        flushBeforeExit();
        opts.onExit();
      },
    });
    exitBtn.position.set(tx, toolTopY);
    screenLayer.addChild(exitBtn);

    // Middle: 放弃 (boardgame-abandon, deep crimson)
    tx -= toolGap + abandonW;
    const abandonDisabled = snap.phase === 'match_end' || pendingMatchAction;
    const abandonTriplet = makeBtnTriplet(
      lobbyDynamicTextures,
      'crimson',
      abandonW,
      toolBtnH,
      toolRadius,
      abandonDisabled,
    );
    const abandonBtn = createCanvasBtn({
      width: abandonW,
      height: toolBtnH,
      textures: abandonTriplet,
      label: compactToolbar ? undefined : t('boardgame.table.abandon'),
      icon: opts.uiIcon('boardgame-abandon'),
      iconSize: toolIconSz,
      fontSize: toolFont,
      textColor: 0xfff0e6,
      disabled: abandonDisabled,
      onTap: () => {
        opts.playSfx?.('click');
        openOverlay({ kind: 'quitConfirm' });
      },
    });
    abandonBtn.position.set(tx, toolTopY);
    screenLayer.addChild(abandonBtn);

    // Leftmost: 规则 (boardgame-rules, walnut)
    tx -= toolGap + rulesW;
    const rulesTriplet = makeBtnTriplet(lobbyDynamicTextures, 'walnut', rulesW, toolBtnH, toolRadius);
    const rulesBtn = createCanvasBtn({
      width: rulesW,
      height: toolBtnH,
      textures: rulesTriplet,
      label: compactToolbar ? undefined : t('boardgame.rules'),
      icon: opts.uiIcon('boardgame-rules'),
      iconSize: toolIconSz,
      fontSize: toolFont,
      textColor: BG_PALETTE.ivory,
      onTap: () => {
        opts.playSfx?.('click');
        openOverlay({ kind: 'rules' });
      },
    });
    rulesBtn.position.set(tx, toolTopY);
    screenLayer.addChild(rulesBtn);

    const toolbarBottom = toolTopY + toolBtnH;

    // 3. Dice Pad Size & Position (Circular Green-Felt Brass Compass Button)
    const dicePadSize = isLandscape
      ? shortL
        ? 76
        : clamp(sc(88), 80, 96)
      : usableW < 350
        ? 76
        : 82;
    const dicePadX = isLandscape
      ? W - inset.right - (shortL ? 10 : 14) - dicePadSize
      : Math.round(inset.left + (usableW - dicePadSize) * 0.5);
    const dicePadY = isLandscape
      ? H - inset.bottom - (shortL ? 10 : 14) - dicePadSize
      : H - inset.bottom - 10 - dicePadSize;

    // 5. Persistent Bottom Toggle Pills live on tableControlsLayer (synced after seat bounds)
    const togglePillH = isLandscape ? 26 : 24;
    const pillsBottomY = H - inset.bottom - (isLandscape ? 12 : 4) - togglePillH;

    // 6. Four-Corner Minimalist Floating Avatars (generous rounded 2D avatar + dark name pill)
    const avSize = computeTableAvatarSize(W, H, usableW, isLandscape, sc);
    const anchors = table3d?.getSeatAnchors() ?? null;
    const plateBoundsMap = new Map<number, { x: number; y: number; w: number; h: number }>();

    for (let i = 0; i < snap.seats.length; i++) {
      const seat = snap.seats[i];
      const isActive =
        snap.turnSeat === i &&
        snap.phase !== 'match_end' &&
        openingAnim === null &&
        victoryCue === null;
      const built = buildMinimalSeatAvatar(seat, avSize, isActive);

      const pos = resolveMinimalSeatPosition({
        seatIndex: i,
        playerCount: snap.playerCount,
        anchors,
        isLandscape,
        shortL,
        W,
        H,
        inset,
        toolbarBottom,
        plateW: built.width,
        plateH: built.height,
        dicePadY,
        pillsTopY: pillsBottomY,
      });

      built.container.position.set(pos.x, pos.y);
      screenLayer.addChild(built.container);
      plateBoundsMap.set(i, { x: pos.x, y: pos.y, w: built.width, h: built.height });
    }

    lastTableSeat0Bounds = plateBoundsMap.get(0) ?? null;
    lastTableSeat3Bounds = plateBoundsMap.get(3) ?? null;
    syncTableControls();

    // 7. Live Speech Bubbles (rendered above avatars so never covered, with overlap avoidance)
    if (activeSpeeches.size > 0) {
      const placedBubbleRects: Array<{ x: number; y: number; w: number; h: number }> = [];
      for (const [seatIdx, speech] of activeSpeeches) {
        if (speech.alpha <= 0.01) continue;
        const bounds = plateBoundsMap.get(seatIdx);
        if (!bounds) continue;
        const node = buildSpeechBubble(
          seatIdx,
          speech.text,
          bounds,
          W,
          H,
          inset,
          toolbarBottom + 6,
          isLandscape,
          shortL,
          uiScale,
          dicePadY,
          pillsBottomY,
          placedBubbleRects,
        );
        node.alpha = speech.alpha;
        activeSpeechNodes.set(seatIdx, node);
        screenLayer.addChild(node);
      }
    }

    // 8. Circular Green-Felt Brass Dice Pad Button
    const canHumanRoll =
      snap.phase === 'awaiting_roll' &&
      Boolean(snap.seats[snap.turnSeat]?.isHuman) &&
      animPhase === 'idle' &&
      openingAnim === null &&
      victoryCue === null &&
      !autoPlay &&
      overlay === null &&
      !pendingMatchAction;

    buildDicePadButton(dicePadX, dicePadY, dicePadSize, canHumanRoll);
  }

  function buildMinimalSeatAvatar(
    seat: LudoSeatState,
    avSize: number,
    isActive: boolean,
  ): { container: Container; width: number; height: number } {
    const tStyle = teamStyleOf(seat.colorIndex);
    const holder = new Container();
    holder.eventMode = 'none';

    const nameFont = avSize >= 76 ? 13.5 : avSize >= 60 ? 12.5 : 11.5;
    const nameStr = seatDisplayName(seat);
    const nameNode = makeText(nameStr, nameFont, BG_PALETTE.ivoryBright, {
      bold: true,
      anchorX: 0.5,
      strokeColor: 0x120b05,
      strokeWidth: 2,
    });
    const maxNameW = avSize + 28;
    if (nameNode.width > maxNameW) {
      nameNode.scale.set(maxNameW / nameNode.width);
    }
    const namePadX = avSize >= 72 ? 9 : 7;
    const namePillW = Math.max(avSize + 4, Math.ceil(nameNode.width + namePadX * 2));
    const namePillH = Math.ceil(nameNode.height + 5);
    const plateW = Math.max(avSize + 4, namePillW);
    const avX = Math.round((plateW - avSize) * 0.5);
    const avY = 2;
    const avRadius = Math.round(avSize * 0.22);

    // Crisp dark-outlined golden breathing pulse halo when it's this seat's turn
    if (isActive) {
      const turnGlow = new Graphics();
      turnGlow
        .roundRect(avX - 5, avY - 5, avSize + 10, avSize + 10, avRadius + 5)
        .fill({ color: BG_PALETTE.goldWarm, alpha: 0.18 })
        .roundRect(avX - 3, avY - 3, avSize + 6, avSize + 6, avRadius + 3)
        .fill({ color: BG_PALETTE.goldWarm, alpha: 0.24 })
        .stroke({ color: 0x241205, width: 4.4, alpha: 0.84 })
        .roundRect(avX - 3, avY - 3, avSize + 6, avSize + 6, avRadius + 3)
        .stroke({ color: 0xffd24c, width: 2.2, alpha: 0.98 });
      holder.addChild(turnGlow);
      pulseNodes.push(turnGlow);
    }

    // Soft drop shadow behind avatar
    const shadow = new Graphics();
    shadow
      .roundRect(avX - 1, avY + 1.5, avSize + 2, avSize + 2, avRadius)
      .fill({ color: 0x060b08, alpha: 0.38 });
    holder.addChild(shadow);

    // Rounded 2D portrait (deep walnut bg + 2px team-color border)
    const expr = seatExpressions.get(seat.seat) ?? 'smile';
    if (seat.isHuman) {
      const av = createPlayerAvatarFrame({
        size: avSize,
        playerAvatarTexture,
        expression: expr,
        shape: 'rounded',
        borderColor: tStyle.main,
        borderWidth: isActive ? 2.4 : 2.0,
        bgColor: BG_PALETTE.plateBg,
      });
      av.position.set(avX, avY);
      holder.addChild(av);
    } else if (seat.profile) {
      const av = createPortraitFrame({
        size: avSize,
        role: seat.profile.role,
        gender: seat.profile.gender,
        expression: expr,
        portraitTexture: opts.portraitTexture,
        shape: 'rounded',
        borderColor: tStyle.main,
        borderWidth: isActive ? 2.4 : 2.0,
        bgColor: BG_PALETTE.plateBg,
      });
      av.position.set(avX, avY);
      holder.addChild(av);
    }

    // Minimal dark translucent name capsule directly underneath avatar
    const nameY = avY + avSize + 3;
    const nameBg = new Graphics();
    nameBg
      .roundRect(
        Math.round((plateW - namePillW) * 0.5),
        nameY,
        namePillW,
        namePillH,
        Math.round(namePillH * 0.48),
      )
      .fill({ color: BG_PALETTE.nameplateBg, alpha: 0.82 })
      .stroke({
        color: isActive ? BG_PALETTE.goldBright : BG_PALETTE.goldMuted,
        width: isActive ? 1.2 : 0.85,
        alpha: 0.84,
      });
    holder.addChild(nameBg);

    nameNode.position.set(plateW * 0.5, nameY + Math.round((namePillH - nameNode.height) * 0.5));
    holder.addChild(nameNode);

    return {
      container: holder,
      width: plateW,
      height: Math.ceil(nameY + namePillH),
    };
  }

  function resolveMinimalSeatPosition(params: {
    seatIndex: number;
    playerCount: LudoPlayerCount;
    anchors: {
      seat0: LudoBoard3DAnchor;
      seat1: LudoBoard3DAnchor;
      seat2: LudoBoard3DAnchor | null;
      seat3: LudoBoard3DAnchor | null;
    } | null;
    isLandscape: boolean;
    shortL: boolean;
    W: number;
    H: number;
    inset: BoardGameClubViewport['inset'];
    toolbarBottom: number;
    plateW: number;
    plateH: number;
    dicePadY: number;
    pillsTopY: number;
  }): { x: number; y: number } {
    const {
      seatIndex,
      playerCount: pCount,
      anchors,
      isLandscape,
      shortL,
      W,
      H,
      inset,
      toolbarBottom,
      plateW,
      plateH,
      dicePadY,
      pillsTopY,
    } = params;

    if (!isLandscape) {
      // Portrait: upper two float cleanly above the 3D board (inside topReserved=112),
      // lower two float cleanly below the 3D board (inside bottomReserved=104) flanking the dice pad
      const leftX = inset.left + 10;
      const rightX = W - inset.right - 10 - plateW;
      const topY = toolbarBottom + 4;
      const botY =
        pCount === 4
          ? Math.min(pillsTopY - 4 - plateH, H - inset.bottom - 32 - plateH)
          : H - inset.bottom - 14 - plateH;

      if (pCount === 2) {
        return seatIndex === 0 ? { x: leftX, y: botY } : { x: rightX, y: topY };
      }
      if (seatIndex === 0) return { x: leftX, y: botY };
      if (seatIndex === 1) return { x: leftX, y: topY };
      if (seatIndex === 2) return { x: rightX, y: topY };
      return { x: rightX, y: botY };
    }

    // Landscape: float cleanly in the outer left/right wooden tabletop margins aligned with each hangar
    const anchor =
      seatIndex === 0
        ? anchors?.seat0
        : seatIndex === 1
          ? anchors?.seat1
          : seatIndex === 2
            ? anchors?.seat2
            : anchors?.seat3;

    const isLeftSide = pCount === 2 ? seatIndex === 0 : seatIndex === 0 || seatIndex === 1;
    const isTopSide = pCount === 2 ? seatIndex === 1 : seatIndex === 1 || seatIndex === 2;

    const marginX = shortL ? 10 : 14;
    const fixedX = isLeftSide ? inset.left + marginX : W - inset.right - marginX - plateW;

    const topMinY = isLeftSide ? inset.top + 14 : toolbarBottom + 10;
    const botMaxY = isLeftSide
      ? pillsTopY - 10 - plateH
      : Math.min(H - inset.bottom - 16 - plateH, dicePadY - 12 - plateH);

    const defaultY = isTopSide ? topMinY + (shortL ? 0 : 10) : Math.max(topMinY + plateH + 10, botMaxY);

    if (W < 900 || !anchor || !anchor.visible) {
      return { x: Math.round(fixedX), y: Math.round(defaultY) };
    }

    const minY = isTopSide ? topMinY : Math.max(topMinY + plateH + 12, Math.round(H * 0.48));
    const maxY = isTopSide ? Math.min(botMaxY - plateH - 12, Math.round(H * 0.42)) : botMaxY;
    const clampedY = minY <= maxY ? clamp(anchor.y - plateH * 0.5, minY, maxY) : defaultY;
    return {
      x: Math.round(fixedX),
      y: Math.round(clampedY),
    };
  }

  function buildSpeechBubble(
    seatIdx: number,
    text: string,
    anchorBounds: { x: number; y: number; w: number; h: number },
    W: number,
    H: number,
    inset: BoardGameClubViewport['inset'],
    minTopY: number,
    isLandscape: boolean,
    shortL: boolean,
    uiScale: number,
    dicePadY: number,
    pillsBottomY: number,
    placedBubbleRects: Array<{ x: number; y: number; w: number; h: number }>,
  ): Container {
    const bubble = new Container();

    const bubbleFont = isLandscape
      ? shortL
        ? 15
        : clamp(Math.round(16.5 * uiScale * 2) / 2, 16, 18)
      : clamp(Math.round(15.5 * uiScale * 2) / 2, 15, 16.5);
    const maxBubbleW = isLandscape
      ? Math.min(shortL ? 248 : 276, Math.max(160, W - inset.left - inset.right - 24))
      : Math.min(264, W - inset.left - inset.right - 20);
    const padX = 13;
    const padY = 8;
    const txtStyle = new TextStyle({
      fontFamily: mjFontFamily(),
      fontSize: bubbleFont,
      fontWeight: '700',
      fill: BG_PALETTE.bubbleInk,
      align: 'left',
      wordWrap: true,
      wordWrapWidth: Math.max(80, maxBubbleW - padX * 2),
      breakWords: true,
      lineHeight: Math.round(bubbleFont * 1.38),
    });
    const txt = new Text({ text, style: txtStyle, roundPixels: true });
    txt.eventMode = 'none';

    const bw = Math.max(48, Math.min(maxBubbleW, Math.ceil(txt.width + padX * 2)));
    const bh = Math.max(34, Math.ceil(txt.height + padY * 2));

    const isRightSide = anchorBounds.x + anchorBounds.w * 0.5 > W * 0.5;
    const isTopHalf = anchorBounds.y < H * 0.46;

    const r = Math.min(11, bw * 0.5, bh * 0.5);
    const tailLen = 8;
    const tailHalf = 6;
    const tailGap = tailLen + 2;

    let bx: number;
    let by: number;
    let tailSide: 'left' | 'right' | 'up' | 'down';
    let maxBotY = H - inset.bottom - bh - 10;

    if (isLandscape) {
      // Point horizontally inward beside the avatar
      bx = isRightSide ? anchorBounds.x - bw - tailGap : anchorBounds.x + anchorBounds.w + tailGap;
      by = anchorBounds.y + Math.round((anchorBounds.h - bh) * 0.35);
      tailSide = isRightSide ? 'right' : 'left';
      if (!isTopHalf && !isRightSide) {
        // Keep Seat 0 (bottom-left) bubble clear of bottom-left 2× / 托管 toggle pills
        maxBotY = Math.min(maxBotY, pillsBottomY - bh - 6);
      } else if (!isTopHalf && isRightSide) {
        // Keep bottom-right bubble clear of bottom-right dice pad
        maxBotY = Math.min(maxBotY, dicePadY - bh - 6);
      }
    } else {
      // Portrait: neatly below top avatars or above bottom avatars (and clear of bottom dice pad)
      bx = isRightSide ? anchorBounds.x + anchorBounds.w - bw : anchorBounds.x;
      by = isTopHalf
        ? anchorBounds.y + anchorBounds.h + tailGap
        : Math.min(anchorBounds.y - bh - tailGap, dicePadY - bh - 6);
      tailSide = isTopHalf ? 'up' : 'down';
    }

    const safeMaxBotY = Math.max(minTopY, maxBotY);
    bx = Math.round(clamp(bx, inset.left + 8, W - inset.right - bw - 8));
    by = Math.round(clamp(by, minTopY, safeMaxBotY));

    // Gently stagger vertically when overlapping already-placed bubbles (top half down, bottom half up)
    if (placedBubbleRects.length > 0) {
      const horizGap = 4;
      const vertGap = 10;
      const findOverlap = (candY: number) => {
        for (let i = 0; i < placedBubbleRects.length; i++) {
          const placed = placedBubbleRects[i];
          if (
            bx < placed.x + placed.w + horizGap &&
            bx + bw + horizGap > placed.x &&
            candY < placed.y + placed.h + vertGap &&
            candY + bh + vertGap > placed.y
          ) {
            return placed;
          }
        }
        return null;
      };

      if (findOverlap(by) !== null) {
        const tryShift = (dir: 1 | -1): number | null => {
          let candY = by;
          for (let step = 0; step < placedBubbleRects.length + 2; step++) {
            const hit = findOverlap(candY);
            if (!hit) return candY;
            candY = dir > 0 ? hit.y + hit.h + vertGap : hit.y - bh - vertGap;
            if (candY < minTopY || candY > safeMaxBotY) return null;
          }
          return findOverlap(candY) ? null : candY;
        };

        const primaryDir: 1 | -1 = isTopHalf ? 1 : -1;
        const resolved = tryShift(primaryDir) ?? tryShift(primaryDir === 1 ? -1 : 1);
        if (resolved !== null) {
          by = Math.round(clamp(resolved, minTopY, safeMaxBotY));
        } else {
          const hit = findOverlap(by);
          if (hit) {
            const fallbackY = primaryDir > 0 ? hit.y + hit.h + vertGap : hit.y - bh - vertGap;
            by = Math.round(clamp(fallbackY, minTopY, safeMaxBotY));
          }
        }
      }
    }

    placedBubbleRects.push({ x: bx, y: by, w: bw, h: bh });
    bubble.position.set(bx, by);

    // Single continuous closed path (body + triangular pointer) pre-composited onto ONE 2× HD
    // RGBA sprite so fading `bubble.alpha` from 1 -> 0 NEVER exposes a tail seam or shadow bleed.
    const horizTailHalf = Math.min(tailHalf, Math.max(0, (bw - 2 * r) * 0.48));
    const vertTailHalf = Math.min(tailHalf, Math.max(0, (bh - 2 * r) * 0.48));
    const acx = anchorBounds.x + anchorBounds.w * 0.5;
    const acy = anchorBounds.y + anchorBounds.h * 0.38;
    const tx = Math.round(clamp(acx - bx, r + horizTailHalf, bw - r - horizTailHalf));
    const ty = Math.round(clamp(acy - by, r + vertTailHalf, bh - r - vertTailHalf));

    const canvasPad = tailLen + 10;
    const texW = bw + canvasPad * 2;
    const texH = bh + canvasPad * 2;
    const bubbleTex = createDynamicCanvasTex(
      lobbyDynamicTextures,
      texW,
      texH,
      `bg-speech-bubble-${seatIdx}`,
      (ctx) => {
      const ox = canvasPad;
      const oy = canvasPad;

      const traceUnifiedPath = (): void => {
        ctx.beginPath();
        ctx.moveTo(ox + r, oy);
        // Top edge
        if (tailSide === 'up' && horizTailHalf >= 1.5) {
          ctx.lineTo(ox + tx - horizTailHalf, oy);
          ctx.lineTo(ox + tx, oy - tailLen);
          ctx.lineTo(ox + tx + horizTailHalf, oy);
        }
        ctx.lineTo(ox + bw - r, oy);
        ctx.quadraticCurveTo(ox + bw, oy, ox + bw, oy + r);

        // Right edge
        if (tailSide === 'right' && vertTailHalf >= 1.5) {
          ctx.lineTo(ox + bw, oy + ty - vertTailHalf);
          ctx.lineTo(ox + bw + tailLen, oy + ty);
          ctx.lineTo(ox + bw, oy + ty + vertTailHalf);
        }
        ctx.lineTo(ox + bw, oy + bh - r);
        ctx.quadraticCurveTo(ox + bw, oy + bh, ox + bw - r, oy + bh);

        // Bottom edge
        if (tailSide === 'down' && horizTailHalf >= 1.5) {
          ctx.lineTo(ox + tx + horizTailHalf, oy + bh);
          ctx.lineTo(ox + tx, oy + bh + tailLen);
          ctx.lineTo(ox + tx - horizTailHalf, oy + bh);
        }
        ctx.lineTo(ox + r, oy + bh);
        ctx.quadraticCurveTo(ox, oy + bh, ox, oy + bh - r);

        // Left edge
        if (tailSide === 'left' && vertTailHalf >= 1.5) {
          ctx.lineTo(ox, oy + ty + vertTailHalf);
          ctx.lineTo(ox - tailLen, oy + ty);
          ctx.lineTo(ox, oy + ty - vertTailHalf);
        }
        ctx.lineTo(ox, oy + r);
        ctx.quadraticCurveTo(ox, oy, ox + r, oy);
        ctx.closePath();
      };

      // Pre-composite soft drop shadow + single unified fill + single continuous stroke
      ctx.save();
      ctx.shadowColor = 'rgba(9, 5, 2, 0.34)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 2;
      traceUnifiedPath();
      ctx.fillStyle = '#fff8ea';
      ctx.fill();
      ctx.restore();

      traceUnifiedPath();
      ctx.lineWidth = 1.6;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#997335';
      ctx.stroke();
    });

    const bgSpr = new Sprite({ texture: bubbleTex, roundPixels: true });
    bgSpr.position.set(-canvasPad, -canvasPad);
    bgSpr.eventMode = 'none';
    bubble.addChild(bgSpr);

    txt.position.set(padX, padY);
    bubble.addChild(txt);

    bubble.eventMode = 'static';
    bubble.cursor = 'pointer';
    bubble.hitArea = new Rectangle(0, 0, bw, bh);
    bubble.on('pointerdown', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      if (disposed || overlay !== null) return;
      clearSpeech(seatIdx);
      opts.markDirty();
    });

    return bubble;
  }

  function buildDicePadButton(x: number, y: number, size: number, enabled: boolean): void {
    const holder = new Container();
    holder.position.set(x, y);
    screenLayer.addChild(holder);

    // Crisp dark-outlined golden breathing pulse ring when it's player's turn to roll
    if (enabled) {
      const aura = new Graphics();
      const cx = size * 0.5;
      const cy = size * 0.5;
      const ringR = size * 0.5 + 4.5;
      aura
        .circle(cx, cy, ringR + 2.5)
        .fill({ color: BG_PALETTE.goldWarm, alpha: 0.16 })
        .circle(cx, cy, ringR)
        .stroke({ color: 0x241205, width: 5.2, alpha: 0.86 })
        .circle(cx, cy, ringR)
        .stroke({ color: 0xffd24c, width: 2.6, alpha: 0.98 });
      aura.eventMode = 'none';
      holder.addChild(aura);
      pulseNodes.push(aura);
    }

    const body = new Container();
    body.alpha = enabled ? 1 : 0.52;
    holder.addChild(body);

    const padTex = getArtTexture(ART_DICE_PAD);
    let padSpr: Sprite | null = null;
    if (padTex && !padTex.destroyed) {
      padSpr = new Sprite({ texture: padTex, roundPixels: true });
      padSpr.width = size;
      padSpr.height = size;
      padSpr.eventMode = 'none';
      body.addChild(padSpr);
    } else {
      const fallback = new Graphics();
      fallback
        .circle(size * 0.5, size * 0.5, size * 0.5)
        .fill({ color: 0x1e5c34, alpha: 0.96 })
        .stroke({ color: 0xd9a13b, width: 3.5 });
      fallback.eventMode = 'none';
      body.addChild(fallback);
    }

    const diceIconTex = opts.uiIcon('boardgame-dice');
    const iconSize = Math.round(size * 0.36);
    const lbl = makeText(t('boardgame.table.rollDice'), size < 80 ? 12.5 : 14, 0xfff6dc, {
      bold: true,
      strokeColor: 0x0d2614,
      strokeWidth: 2.4,
    });
    const maxLblW = Math.round(size * 0.68);
    if (lbl.width > maxLblW) lbl.scale.set(maxLblW / lbl.width);

    if (diceIconTex && !diceIconTex.destroyed) {
      const ic = new Sprite({ texture: diceIconTex, roundPixels: true });
      ic.width = iconSize;
      ic.height = iconSize;
      ic.eventMode = 'none';
      const totalH = iconSize + 2 + lbl.height;
      const topOff = Math.round((size - totalH) * 0.5);
      ic.position.set(Math.round((size - iconSize) * 0.5), topOff);
      lbl.position.set(Math.round((size - lbl.width) * 0.5), topOff + iconSize + 2);
      body.addChild(ic, lbl);
    } else {
      lbl.position.set(Math.round((size - lbl.width) * 0.5), Math.round((size - lbl.height) * 0.5));
      body.addChild(lbl);
    }

    if (enabled) {
      holder.eventMode = 'static';
      holder.cursor = 'pointer';
      holder.hitArea = new Rectangle(0, 0, size, size);
      holder.on('pointerover', () => {
        if (padSpr) padSpr.tint = 0xffffff;
        body.scale.set(1.03);
        body.position.set(-size * 0.015, -size * 0.015);
        opts.markDirty();
      });
      holder.on('pointerout', () => {
        if (padSpr) padSpr.tint = 0xfaf7f2;
        body.scale.set(1);
        body.position.set(0, 0);
        opts.markDirty();
      });
      holder.on('pointerdown', () => {
        if (padSpr) padSpr.tint = 0xe8e0d4;
        body.y = 2;
        opts.markDirty();
      });
      holder.on('pointerup', () => {
        if (padSpr) padSpr.tint = 0xffffff;
        body.y = 0;
        opts.markDirty();
      });
      holder.on('pointertap', (ev: FederatedPointerEvent) => {
        ev.stopPropagation();
        triggerRollDice(performance.now());
      });
    } else {
      holder.eventMode = 'none';
    }
  }

  // ── Shared Deep-Walnut & Antique-Bronze Lightweight Modal Frame ──────────

  function createBoardModalFrame(params: {
    maxWidth: number;
    maxHeight: number;
    title: string;
    onClose?: () => void;
    closeOnScrim?: boolean;
  }): {
    card: Container;
    bodyX: number;
    bodyY: number;
    bodyW: number;
    bodyH: number;
    cardW: number;
    cardH: number;
  } {
    const { W, H, inset } = computeLayoutMetrics();

    const scrim = new Graphics();
    scrim.rect(0, 0, W, H).fill({ color: 0x090503, alpha: 0.72 });
    scrim.eventMode = 'static';
    scrim.hitArea = new Rectangle(0, 0, W, H);
    scrim.on('pointertap', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      if (params.closeOnScrim && params.onClose && !pendingMatchAction) {
        params.onClose();
      }
    });
    overlayLayer.addChild(scrim);

    const availW = Math.max(280, W - inset.left - inset.right - 20);
    const availH = Math.max(200, H - inset.top - inset.bottom - 20);
    const cardW = Math.min(params.maxWidth, availW);
    const cardH = Math.min(params.maxHeight, availH);
    const cardX = Math.round(inset.left + (W - inset.left - inset.right - cardW) * 0.5);
    const cardY = Math.round(inset.top + (H - inset.top - inset.bottom - cardH) * 0.5);

    const card = new Container();
    card.position.set(cardX, cardY);
    card.eventMode = 'static';
    card.hitArea = new Rectangle(0, 0, cardW, cardH);
    card.on('pointertap', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
    });
    overlayLayer.addChild(card);

    // 2× HD Deep Walnut + Antique Bronze Panel Surface
    const panel = makePanelTex(overlayDynamicTextures, cardW, cardH, { radius: 14, pad: 12 });
    const panelSpr = new Sprite({ texture: panel.tex, roundPixels: true });
    panelSpr.position.set(-panel.pad, -panel.pad);
    panelSpr.eventMode = 'none';
    card.addChild(panelSpr);

    // Clean Header: Centered bright gold title + top-right circular close button + 1px gold divider
    const headerH = 46;
    const titleMaxW = Math.max(120, cardW - 96);
    const titleNode = makeText(params.title, cardW < 340 ? 16 : 17.5, BG_PALETTE.goldBright, {
      bold: true,
      strokeColor: 0x170d06,
      strokeWidth: 2.2,
    });
    if (titleNode.width > titleMaxW) {
      titleNode.scale.set(titleMaxW / titleNode.width);
    }
    titleNode.position.set(
      Math.round((cardW - titleNode.width) * 0.5),
      Math.round((headerH - titleNode.height) * 0.5) + 2,
    );
    card.addChild(titleNode);

    if (params.onClose) {
      const closeSize = 30;
      const closeTriplet = makeBtnTriplet(
        overlayDynamicTextures,
        'walnut',
        closeSize,
        closeSize,
        Math.round(closeSize * 0.5),
        pendingMatchAction,
      );
      const closeIcon: DrawnIcon = {
        ...(drawnIcons.close as DrawnIcon),
        color: 0xfff5e4,
        outline: 0x1a1008,
      };
      const closeBtn = createCanvasBtn({
        width: closeSize,
        height: closeSize,
        textures: closeTriplet,
        drawnIcon: closeIcon,
        iconSize: 14,
        textColor: BG_PALETTE.ivory,
        disabled: pendingMatchAction,
        onTap: params.onClose,
      });
      closeBtn.position.set(cardW - closeSize - 12, Math.round((headerH - closeSize) * 0.5) + 2);
      card.addChild(closeBtn);
    }

    const divider = new Graphics();
    divider
      .moveTo(16, headerH + 2)
      .lineTo(cardW - 16, headerH + 2)
      .stroke({ color: BG_PALETTE.bronzeLine, width: 1, alpha: 0.36 });
    divider.eventMode = 'none';
    card.addChild(divider);

    const bodyX = 16;
    const bodyY = headerH + 12;
    const bodyW = Math.max(200, cardW - bodyX * 2);
    const bodyH = Math.max(96, cardH - bodyY - 14);

    return { card, bodyX, bodyY, bodyW, bodyH, cardW, cardH };
  }

  // ── Modal 1: Opponent Picker (Deep Walnut Subcard Grid, Zero Difficulty/Style Tags) ─

  function buildOpponentPickerModal(slotIndex: number): void {
    const { isLandscape } = computeLayoutMetrics();
    const frame = createBoardModalFrame({
      maxWidth: isLandscape ? 540 : 370,
      maxHeight: isLandscape ? 490 : 540,
      title: t('boardgame.lobby.pickTitle'),
      closeOnScrim: true,
      onClose: () => {
        opts.playSfx?.('click');
        dismissOverlay(false);
      },
    });

    const scroll = createScrollContainer({
      width: frame.bodyW,
      height: frame.bodyH,
      initialScroll: pickerScrollY,
      onScrollChange: (y) => {
        pickerScrollY = y;
      },
      markDirty: opts.markDirty,
    });
    scroll.root.position.set(frame.bodyX, frame.bodyY);
    frame.card.addChild(scroll.root);
    overlayScrollHandles.push(scroll);

    const activeOpps = activeOpponentsForMode();
    const activeRoles = new Set(activeOpps.map((o) => o.role));
    const currentRole = activeOpps[slotIndex]?.role;

    const innerW = frame.bodyW - 6;
    const cols = innerW >= 340 ? 2 : 1;
    const gap = 8;
    const cellW = cols === 2 ? Math.floor((innerW - gap) * 0.5) : innerW;
    const cellH = 58;

    for (let i = 0; i < roster.length; i++) {
      const ch = roster[i];
      const col = i % cols;
      const row = Math.floor(i / cols);
      const cx = col * (cellW + gap);
      const cy = row * (cellH + gap);

      const isCurrentSlot = ch.role === currentRole;
      const isSeated = activeRoles.has(ch.role);

      const item = new Container();
      item.position.set(cx, cy);
      item.eventMode = 'static';
      item.cursor = 'pointer';
      item.hitArea = new Rectangle(0, 0, cellW, cellH);

      const bg = new Graphics();
      const drawItemBg = (hovered: boolean) => {
        bg.clear();
        const fill = isCurrentSlot
          ? hovered
            ? 0x4b3824
            : 0x3f2e1d
          : hovered
            ? 0x3f3024
            : 0x30241b;
        const border = isCurrentSlot ? BG_PALETTE.goldWarm : hovered ? 0xb59159 : 0x6b5133;
        bg.roundRect(0, 0, cellW, cellH, 10)
          .fill({ color: fill, alpha: 0.96 })
          .stroke({ color: border, width: isCurrentSlot ? 1.8 : 1.1 });
      };
      drawItemBg(false);
      item.addChild(bg);

      const avSize = 42;
      const av = createPortraitFrame({
        size: avSize,
        role: ch.role,
        gender: ch.gender,
        expression: 'smile',
        portraitTexture: opts.portraitTexture,
        shape: 'rounded',
        borderColor: isCurrentSlot ? BG_PALETTE.goldBright : 0x9c7b43,
        borderWidth: 1.8,
        bgColor: BG_PALETTE.plateBg,
      });
      av.position.set(8, Math.round((cellH - avSize) * 0.5));
      item.addChild(av);

      let badgeW = 0;
      if (isSeated) {
        const pill = createPill(t('boardgame.lobby.inSeat'), 0x1b4f38, BG_PALETTE.ivoryBright, {
          borderColor: 0x448f6c,
          fontSize: 10.5,
          height: 20,
          padX: 7,
        });
        pill.container.position.set(cellW - pill.width - 8, Math.round((cellH - pill.height) * 0.5));
        item.addChild(pill.container);
        badgeW = pill.width + 12;
      }

      const nameX = 8 + avSize + 10;
      const maxNameW = Math.max(48, cellW - nameX - badgeW - 8);
      const nameNode = makeText(characterName(ch.role, ch.gender), 14, BG_PALETTE.ivoryBright, {
        bold: true,
      });
      if (nameNode.width > maxNameW) nameNode.scale.set(maxNameW / nameNode.width);
      nameNode.position.set(nameX, Math.round((cellH - nameNode.height) * 0.5));
      item.addChild(nameNode);

      item.on('pointerover', () => {
        drawItemBg(true);
        opts.markDirty();
      });
      item.on('pointerout', () => {
        drawItemBg(false);
        opts.markDirty();
      });
      item.on('pointertap', (ev: FederatedPointerEvent) => {
        ev.stopPropagation();
        opts.playSfx?.('click');
        const nextOpps = selectedOpponents.slice();
        while (nextOpps.length <= slotIndex) nextOpps.push(ch);
        const existingIdx = nextOpps.findIndex((o) => o.role === ch.role);
        if (existingIdx >= 0 && existingIdx !== slotIndex) {
          const prev = nextOpps[slotIndex];
          nextOpps[slotIndex] = ch;
          nextOpps[existingIdx] = prev;
        } else {
          nextOpps[slotIndex] = ch;
        }
        selectedOpponents = nextOpps;
        dismissOverlay(false);
        rebuildScreen();
        opts.markDirty();
      });

      scroll.content.addChild(item);
    }

    const totalRows = Math.ceil(roster.length / cols);
    scroll.setContentHeight(totalRows * (cellH + gap) + 4);
  }

  // ── Modal 2: Ludo Rules Reference (4 Recessed Dark Walnut Cards) ─────────

  function buildRulesModal(): void {
    const { isLandscape } = computeLayoutMetrics();
    const frame = createBoardModalFrame({
      maxWidth: isLandscape ? 540 : 370,
      maxHeight: isLandscape ? 480 : 520,
      title: t('boardgame.rulesModal.title'),
      closeOnScrim: true,
      onClose: () => {
        opts.playSfx?.('click');
        dismissOverlay(false);
      },
    });

    const footerH = 42;
    const scrollH = Math.max(100, frame.bodyH - footerH - 8);
    const scroll = createScrollContainer({
      width: frame.bodyW,
      height: scrollH,
      initialScroll: rulesScrollY,
      onScrollChange: (y) => {
        rulesScrollY = y;
      },
      markDirty: opts.markDirty,
    });
    scroll.root.position.set(frame.bodyX, frame.bodyY);
    frame.card.addChild(scroll.root);
    overlayScrollHandles.push(scroll);

    const sections: Array<{ num: string; titleKey: string; bodyKey: string; color: number }> = [
      { num: '1', titleKey: 'boardgame.rulesModal.takeoffTitle', bodyKey: 'boardgame.rulesModal.takeoffBody', color: TEAM_STYLES[0].main },
      { num: '2', titleKey: 'boardgame.rulesModal.jumpTitle', bodyKey: 'boardgame.rulesModal.jumpBody', color: TEAM_STYLES[1].main },
      { num: '3', titleKey: 'boardgame.rulesModal.bumpTitle', bodyKey: 'boardgame.rulesModal.bumpBody', color: TEAM_STYLES[2].main },
      { num: '4', titleKey: 'boardgame.rulesModal.finishTitle', bodyKey: 'boardgame.rulesModal.finishBody', color: TEAM_STYLES[3].main },
    ];

    const innerW = frame.bodyW - 6;
    let curY = 2;

    for (let i = 0; i < sections.length; i++) {
      const sec = sections[i];
      const pad = 11;
      const textX = pad + 28;
      const wrapW = Math.max(120, innerW - textX - pad);

      const titleNode = makeText(t(sec.titleKey), 14, BG_PALETTE.goldBright, {
        bold: true,
        wordWrapWidth: wrapW,
      });
      const bodyNode = makeText(t(sec.bodyKey), 12.5, BG_PALETTE.ivorySoft, {
        bold: false,
        wordWrapWidth: wrapW,
      });
      const cardH = Math.max(54, pad * 2 + titleNode.height + 4 + bodyNode.height);

      const slotTex = makeRecessedSlotTex(overlayDynamicTextures, innerW, cardH, 10);
      const slotSpr = new Sprite({ texture: slotTex, roundPixels: true });
      slotSpr.position.set(0, curY);
      slotSpr.eventMode = 'none';
      scroll.content.addChild(slotSpr);

      const badge = new Graphics();
      badge.circle(pad + 10, curY + pad + 10, 10).fill({ color: sec.color });
      badge.eventMode = 'none';
      scroll.content.addChild(badge);

      const numNode = makeText(sec.num, 12, BG_PALETTE.ivoryBright, {
        bold: true,
        anchorX: 0.5,
        anchorY: 0.5,
      });
      numNode.position.set(pad + 10, curY + pad + 10);
      scroll.content.addChild(numNode);

      titleNode.position.set(textX, curY + pad);
      bodyNode.position.set(textX, curY + pad + titleNode.height + 4);
      scroll.content.addChild(titleNode, bodyNode);

      curY += cardH + 8;
    }

    scroll.setContentHeight(curY + 2);

    const okBtnW = Math.min(168, frame.bodyW);
    const okBtnH = 38;
    const okTriplet = makeBtnTriplet(
      overlayDynamicTextures,
      'walnut',
      okBtnW,
      okBtnH,
      Math.round(okBtnH * 0.48),
    );
    const okBtn = createCanvasBtn({
      width: okBtnW,
      height: okBtnH,
      textures: okTriplet,
      label: t('common.gotIt'),
      fontSize: 14,
      textColor: BG_PALETTE.ivory,
      onTap: () => {
        opts.playSfx?.('click');
        dismissOverlay(false);
      },
    });
    okBtn.position.set(Math.round((frame.cardW - okBtnW) * 0.5), frame.bodyY + scrollH + 8);
    frame.card.addChild(okBtn);
  }

  // ── Modal 3: Quit Confirmation (Compact ~200px Walnut Modal) ─────────────

  function buildQuitConfirmModal(): void {
    const frame = createBoardModalFrame({
      maxWidth: 368,
      maxHeight: 204,
      title: t('boardgame.table.quitConfirmTitle'),
      closeOnScrim: true,
      onClose: () => {
        opts.playSfx?.('click');
        dismissOverlay(false);
      },
    });

    const btnH = 38;
    const msg = makeText(t('boardgame.table.quitConfirmBody'), 14, BG_PALETTE.ivory, {
      bold: false,
      align: 'center',
      wordWrapWidth: frame.bodyW - 12,
      anchorX: 0.5,
      anchorY: 0.5,
    });
    msg.position.set(
      frame.bodyX + Math.round(frame.bodyW * 0.5),
      frame.bodyY + Math.round((frame.bodyH - btnH - 8) * 0.5),
    );
    frame.card.addChild(msg);

    const btnGap = 12;
    const btnW = Math.min(138, Math.floor((frame.bodyW - btnGap) * 0.5));
    const btnR = Math.round(btnH * 0.48);
    const totalW = btnW * 2 + btnGap;
    const startX = frame.bodyX + Math.round((frame.bodyW - totalW) * 0.5);
    const btnY = frame.bodyY + frame.bodyH - btnH;

    const cancelTriplet = makeBtnTriplet(
      overlayDynamicTextures,
      'walnut',
      btnW,
      btnH,
      btnR,
      pendingMatchAction,
    );
    const cancelBtn = createCanvasBtn({
      width: btnW,
      height: btnH,
      textures: cancelTriplet,
      label: t('common.cancel'),
      fontSize: 14,
      textColor: BG_PALETTE.ivory,
      disabled: pendingMatchAction,
      onTap: () => {
        opts.playSfx?.('click');
        dismissOverlay(false);
      },
    });
    cancelBtn.position.set(startX, btnY);
    frame.card.addChild(cancelBtn);

    const confirmTriplet = makeBtnTriplet(
      overlayDynamicTextures,
      'crimson',
      btnW,
      btnH,
      btnR,
      pendingMatchAction,
    );
    const confirmBtn = createCanvasBtn({
      width: btnW,
      height: btnH,
      textures: confirmTriplet,
      label: t('boardgame.table.quitConfirmOk'),
      fontSize: 14,
      textColor: 0xfff0e6,
      disabled: pendingMatchAction,
      onTap: abandonCurrentMatch,
    });
    confirmBtn.position.set(startX + btnW + btnGap, btnY);
    frame.card.addChild(confirmBtn);
  }

  // ── Modal 4: Final Result & Rankings Stage (2-Col Landscape / Stacked Portrait) ─

  function isFinalResultAnimating(now: number): boolean {
    if (overlay?.kind !== 'finalResult' || finalResultAnimSkipped || !finalResultAnim) return false;
    return now - finalResultAnimStartAt < finalResultAnim.totalDurationMs;
  }

  function applyFinalResultAnimFrame(now: number, silent: boolean): void {
    const anim = finalResultAnim;
    if (!anim) return;

    const skipped = finalResultAnimSkipped;
    const elapsed = skipped ? anim.totalDurationMs : Math.max(0, now - finalResultAnimStartAt);
    const simpleMode = pulseFps === 0;

    // 1. Scrim + Walnut Stage Card (0–240ms)
    if (skipped || elapsed >= 240) {
      anim.scrim.alpha = 0.72;
      anim.cardPivot.alpha = 1;
      anim.cardPivot.scale.set(1);
      anim.cardPivot.y = anim.cardBaseY;
    } else {
      const k = elapsed / 240;
      anim.scrim.alpha = 0.72 * easeOutQuad(clamp(elapsed / 210, 0, 1));
      anim.cardPivot.alpha = easeOutQuad(clamp(elapsed / 120, 0, 1));
      const s = simpleMode ? 1 : 0.94 + 0.06 * easeOutBack(k, 1.15);
      anim.cardPivot.scale.set(s);
      anim.cardPivot.y = anim.cardBaseY + (simpleMode ? 0 : Math.round(12 * (1 - easeOutCubic(k))));
    }

    // Top champagne-gold highlight sweep (40–320ms)
    if (anim.topSheen && !anim.topSheen.destroyed) {
      if (skipped || simpleMode) {
        anim.topSheen.alpha = 0;
      } else {
        const sp = (elapsed - 40) / 280;
        if (sp >= 0 && sp <= 1) {
          anim.topSheen.x =
            anim.topSheenStartX + (anim.topSheenEndX - anim.topSheenStartX) * easeOutQuad(sp);
          anim.topSheen.alpha = clamp(Math.sin(sp * Math.PI) * 1.1, 0, 1);
        } else {
          anim.topSheen.alpha = 0;
        }
      }
    }

    // Champion showcase slide-in (50–260ms)
    if (anim.champContainer && !anim.champContainer.destroyed) {
      if (skipped || elapsed >= 260) {
        anim.champContainer.alpha = 1;
        anim.champContainer.x = anim.champBaseX;
      } else {
        const ck = clamp((elapsed - 50) / 210, 0, 1);
        anim.champContainer.alpha = easeOutQuad(ck);
        anim.champContainer.x =
          anim.champBaseX - (simpleMode ? 0 : Math.round(16 * (1 - easeOutCubic(ck))));
      }
    }

    // Stage title settle (30–220ms)
    if (skipped || elapsed >= 220) {
      anim.titleContainer.alpha = 1;
      anim.titleContainer.y = anim.titleBaseY;
    } else {
      const tk = clamp((elapsed - 30) / 190, 0, 1);
      anim.titleContainer.alpha = easeOutQuad(tk);
      anim.titleContainer.y =
        anim.titleBaseY - (simpleMode ? 0 : Math.round(6 * (1 - easeOutCubic(tk))));
    }

    // 2. Reverse-order ranking reveal (220–880ms)
    for (let i = 0; i < anim.rows.length; i++) {
      const row = anim.rows[i];
      if (row.container.destroyed) continue;

      if (skipped) {
        row.container.alpha = 1;
        row.container.x = row.baseX;
        row.container.y = row.baseY;
        row.container.scale.set(1);
        if (row.sheen && !row.sheen.destroyed) row.sheen.alpha = 0;
        continue;
      }

      if (elapsed < row.revealAtMs) {
        row.container.alpha = 0;
        row.container.x = row.isFirst || simpleMode ? row.baseX : row.baseX + 20;
        row.container.scale.set(row.isFirst && !simpleMode ? 0.9 : 1);
        if (row.sheen && !row.sheen.destroyed) row.sheen.alpha = 0;
      } else {
        if (!silent && !finalResultRevealedRanks.has(row.rank)) {
          finalResultRevealedRanks.add(row.rank);
          opts.playSfx?.('rankReveal');
        }
        const rk = clamp((elapsed - row.revealAtMs) / row.revealDurMs, 0, 1);
        if (row.isFirst) {
          row.container.alpha = easeOutQuad(clamp(rk * 1.45, 0, 1));
          row.container.x = row.baseX;
          row.container.scale.set(simpleMode ? 1 : 0.9 + 0.1 * easeOutBack(rk, 1.45));
          if (row.sheen && !row.sheen.destroyed) {
            if (simpleMode) {
              row.sheen.alpha = 0;
            } else {
              const sp = (elapsed - (row.revealAtMs + 40)) / 340;
              if (sp >= 0 && sp <= 1) {
                row.sheen.x =
                  row.sheenStartX + (row.sheenEndX - row.sheenStartX) * easeOutQuad(sp);
                row.sheen.alpha = clamp(Math.sin(sp * Math.PI) * 1.15, 0, 1);
              } else {
                row.sheen.alpha = 0;
              }
            }
          }
        } else {
          row.container.alpha = easeOutQuad(rk);
          row.container.x = row.baseX + (simpleMode ? 0 : Math.round(20 * (1 - easeOutCubic(rk))));
          row.container.scale.set(1);
        }
      }
    }

    // 3. Footer buttons brighten smoothly (920–1200ms) while remaining clickable throughout
    if (skipped || elapsed >= 1200) {
      anim.footerContainer.alpha = 1;
    } else if (elapsed <= 920) {
      anim.footerContainer.alpha = 0.55;
    } else {
      const fk = clamp((elapsed - 920) / 280, 0, 1);
      anim.footerContainer.alpha = 0.55 + 0.45 * easeOutQuad(fk);
    }

    // 4. Human champion celebratory confetti (780–4000ms, only when pulseFps > 0 and not skipped)
    if (anim.confettiContainer && !anim.confettiContainer.destroyed) {
      if (skipped || simpleMode || elapsed < 780 || elapsed >= 4000) {
        anim.confettiContainer.visible = false;
      } else {
        anim.confettiContainer.visible = true;
        const cElapsed = elapsed - 780;
        for (let i = 0; i < anim.confettiPieces.length; i++) {
          const p = anim.confettiPieces[i];
          if (p.node.destroyed) continue;
          const localMs = cElapsed - p.delayMs;
          if (localMs <= 0 || localMs >= p.lifeMs) {
            p.node.visible = false;
            continue;
          }
          p.node.visible = true;
          const sec = localMs * 0.001;
          const ratio = localMs / p.lifeMs;
          p.node.x =
            p.startX + p.vx * sec + Math.sin(sec * p.swayFreq + p.phase) * p.swayAmp;
          p.node.y = p.startY + p.vy * sec + 0.5 * p.gravity * sec * sec;
          p.node.rotation = p.phase + p.rotSpeed * sec;
          p.node.scale.set(1, 0.35 + 0.65 * Math.abs(Math.cos(sec * p.swayFreq * 1.4 + p.phase)));
          const fadeIn = clamp(localMs / 160, 0, 1);
          const fadeOut = ratio > 0.72 ? clamp((1 - ratio) / 0.28, 0, 1) : 1;
          p.node.alpha = fadeIn * fadeOut * 0.94;
        }
      }
    }

    if (!skipped && elapsed >= anim.totalDurationMs) {
      finalResultAnimSkipped = true;
    }
  }

  function skipFinalResultAnim(): void {
    if (overlay?.kind !== 'finalResult' || finalResultAnimSkipped) return;
    finalResultAnimSkipped = true;
    if (finalResultAnim) {
      for (let i = 0; i < finalResultAnim.rows.length; i++) {
        finalResultRevealedRanks.add(finalResultAnim.rows[i].rank);
      }
      applyFinalResultAnimFrame(performance.now(), true);
    }
    opts.markDirty();
  }

  function buildFinalResultModal(): void {
    if (!match) return;
    const snap = match.getSnapshot();
    const rankings: readonly LudoRankingEntry[] = snap.rankings ?? [];
    const champ = rankings[0];
    const { W, H, inset, isLandscape } = computeLayoutMetrics();

    const scrim = new Graphics();
    scrim.rect(0, 0, W, H).fill({ color: 0x090503, alpha: 1 });
    scrim.alpha = 0.72;
    scrim.eventMode = 'static';
    scrim.hitArea = new Rectangle(0, 0, W, H);
    scrim.on('pointertap', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      if (isFinalResultAnimating(performance.now())) {
        skipFinalResultAnim();
      }
    });
    overlayLayer.addChild(scrim);

    const availW = Math.max(280, W - inset.left - inset.right - 20);
    const availH = Math.max(240, H - inset.top - inset.bottom - 20);
    const cardW = Math.min(isLandscape ? 740 : 376, availW);
    const cardH = Math.min(isLandscape ? 446 : 496, availH);
    const cardX = Math.round(inset.left + (W - inset.left - inset.right - cardW) * 0.5);
    const cardY = Math.round(inset.top + (H - inset.top - inset.bottom - cardH) * 0.5);

    const cardPivot = new Container();
    const halfCardW = Math.round(cardW * 0.5);
    const halfCardH = Math.round(cardH * 0.5);
    const cardBaseX = cardX + halfCardW;
    const cardBaseY = cardY + halfCardH;
    cardPivot.pivot.set(halfCardW, halfCardH);
    cardPivot.position.set(cardBaseX, cardBaseY);
    cardPivot.eventMode = 'static';
    cardPivot.hitArea = new Rectangle(0, 0, cardW, cardH);
    cardPivot.on('pointertap', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      if (isFinalResultAnimating(performance.now())) {
        skipFinalResultAnim();
      }
    });
    overlayLayer.addChild(cardPivot);

    // 2× HD Deep Walnut + Antique Bronze Stage Surface
    const panel = makePanelTex(overlayDynamicTextures, cardW, cardH, { radius: 14, pad: 12 });
    const panelSpr = new Sprite({ texture: panel.tex, roundPixels: true });
    panelSpr.position.set(-panel.pad, -panel.pad);
    panelSpr.eventMode = 'none';
    cardPivot.addChild(panelSpr);

    // Top subtle champagne-gold highlight sweep clipped to stage panel
    let topSheen: Sprite | null = null;
    let topSheenStartX = -140;
    let topSheenEndX = cardW + 140;
    if (pulseFps > 0 && !finalResultAnimSkipped) {
      const topMask = new Graphics();
      topMask.roundRect(2, 2, cardW - 4, Math.min(72, cardH - 4), 12).fill({ color: 0xffffff });
      topMask.eventMode = 'none';
      cardPivot.addChild(topMask);

      const topSheenWrap = new Container();
      topSheenWrap.mask = topMask;
      topSheenWrap.eventMode = 'none';
      cardPivot.addChild(topSheenWrap);

      const sheenW = Math.round(cardW * 0.28);
      const sheenTex = makeChampagneSheenTex(
        overlayDynamicTextures,
        sheenW,
        72,
        0.34,
        'bg-stage-top-sheen',
      );
      topSheen = new Sprite({ texture: sheenTex, roundPixels: true });
      topSheen.width = sheenW;
      topSheen.height = 72;
      topSheen.alpha = 0;
      topSheen.eventMode = 'none';
      topSheenStartX = -sheenW - 16;
      topSheenEndX = cardW + 16;
      topSheen.position.set(topSheenStartX, 0);
      topSheenWrap.addChild(topSheen);
    }

    const trophyTex = opts.uiIcon('boardgame-trophy');

    const padX = isLandscape ? 16 : 14;
    const padY = isLandscape ? 16 : 12;

    let champContainer: Container | null = null;
    let champBaseX = padX;

    const titleContainer = new Container();
    titleContainer.eventMode = 'none';
    cardPivot.addChild(titleContainer);
    let titleBaseY = padY;

    let rankAreaX = padX;
    let rankAreaY = padY;
    let rankAreaW = cardW - padX * 2;
    let rankAreaH = 200;

    let footerAreaX = padX;
    let footerAreaY = cardH - padY - 40;
    let footerAreaW = cardW - padX * 2;
    const footerBtnH = isLandscape ? 40 : cardH < 440 ? 36 : 40;

    const buildChampionPortrait = (portBox: Container, portW: number, portH: number): void => {
      if (!champ) return;
      const portMask = new Graphics();
      portMask.roundRect(0, 0, portW, portH, 10).fill({ color: 0xffffff });
      portMask.eventMode = 'none';
      portBox.addChild(portMask);

      const portClipped = new Container();
      portClipped.mask = portMask;
      portClipped.eventMode = 'none';
      portBox.addChild(portClipped);

      const portBackdrop = new Graphics();
      portBackdrop
        .roundRect(0, 0, portW, portH, 10)
        .fill({ color: 0x241a12, alpha: 0.96 })
        .stroke({ color: 0xc99c4a, width: 1.3, alpha: 0.85 });
      portClipped.addChild(portBackdrop);

      if (champ.isHuman) {
        const fullTex = playerFullPortraitFailed() ? undefined : playerFullPortraitTexture('happy');
        if (fullTex && !fullTex.destroyed) {
          const spr = new Sprite({ texture: fullTex, roundPixels: true });
          const targetH = Math.round(portH * 1.46);
          const targetW = Math.round(fullTex.width * (targetH / Math.max(1, fullTex.height)));
          spr.anchor.set(0.5, 0);
          spr.width = targetW;
          spr.height = targetH;
          spr.position.set(Math.round(portW * 0.5), 2);
          portClipped.addChild(spr);
        } else {
          const avSize = Math.min(portW - 14, portH - 14);
          const av = createPlayerAvatarFrame({
            size: avSize,
            playerAvatarTexture,
            expression: 'happy',
            shape: 'rounded',
            borderColor: BG_PALETTE.goldWarm,
            borderWidth: 2.2,
            bgColor: BG_PALETTE.plateBg,
          });
          av.position.set(Math.round((portW - avSize) * 0.5), Math.round((portH - avSize) * 0.5));
          portClipped.addChild(av);
        }
      } else if (champ.profile) {
        const failed = opts.fullPortraitFailed?.(champ.profile.role, champ.profile.gender) ?? false;
        const fullTex = failed
          ? undefined
          : opts.fullPortraitTexture?.(champ.profile.role, champ.profile.gender);
        if (fullTex && !fullTex.destroyed) {
          const spr = new Sprite({ texture: fullTex, roundPixels: true });
          const targetH = Math.round(portH * 1.42);
          const targetW = Math.round(fullTex.width * (targetH / Math.max(1, fullTex.height)));
          spr.anchor.set(0.5, 0);
          spr.width = targetW;
          spr.height = targetH;
          spr.position.set(Math.round(portW * 0.5), 2);
          portClipped.addChild(spr);
        } else {
          const avSize = Math.min(portW - 14, portH - 14);
          const av = createPortraitFrame({
            size: avSize,
            role: champ.profile.role,
            gender: champ.profile.gender,
            expression: 'happy',
            portraitTexture: opts.portraitTexture,
            shape: 'rounded',
            borderColor: BG_PALETTE.goldWarm,
            borderWidth: 2.2,
            bgColor: BG_PALETTE.plateBg,
          });
          av.position.set(Math.round((portW - avSize) * 0.5), Math.round((portH - avSize) * 0.5));
          portClipped.addChild(av);
        }
      }
    };

    if (isLandscape) {
      // Landscape 2-column stage: Left ~37% Champion Showcase, Right ~63% Header + Rankings + Footer
      const colGap = 14;
      const innerW = cardW - padX * 2;
      const innerH = cardH - padY * 2;
      const leftW = Math.round((innerW - colGap) * 0.37);
      const rightX = padX + leftW + colGap;
      const rightW = innerW - leftW - colGap;

      if (champ) {
        champBaseX = padX;
        champContainer = new Container();
        champContainer.position.set(champBaseX, padY);
        champContainer.eventMode = 'none';
        cardPivot.addChild(champContainer);

        const heroPanel = makePanelTex(overlayDynamicTextures, leftW, innerH, {
          radius: 12,
          subCard: true,
          pad: 6,
          warmHighlight: true,
        });
        const heroSpr = new Sprite({ texture: heroPanel.tex, roundPixels: true });
        heroSpr.position.set(-heroPanel.pad, -heroPanel.pad);
        heroSpr.eventMode = 'none';
        champContainer.addChild(heroSpr);

        const portPad = 10;
        const portW = leftW - portPad * 2;
        const infoReservedH = clamp(Math.round(innerH * 0.36), 112, 144);
        const portH = Math.max(108, innerH - infoReservedH - portPad * 2);

        const portBox = new Container();
        portBox.position.set(portPad, portPad);
        portBox.eventMode = 'none';
        champContainer.addChild(portBox);
        buildChampionPortrait(portBox, portW, portH);

        // Bottom info block centered inside showcase
        let infoY = portPad + portH + 10;
        const badgeRow = new Container();
        badgeRow.eventMode = 'none';
        let bx = 0;
        if (trophyTex && !trophyTex.destroyed) {
          const tr = new Sprite({ texture: trophyTex, roundPixels: true });
          tr.width = 20;
          tr.height = 20;
          tr.position.set(0, 0);
          badgeRow.addChild(tr);
          bx += 24;
        }
        const champPill = createPill(
          t('boardgame.result.championTag'),
          0xc88d22,
          BG_PALETTE.ivoryBright,
          {
            borderColor: BG_PALETTE.goldBright,
            fontSize: 11,
            height: 20,
            padX: 9,
          },
        );
        champPill.container.position.set(bx, 0);
        badgeRow.addChild(champPill.container);
        const badgeW = bx + champPill.width;
        badgeRow.position.set(Math.round((leftW - badgeW) * 0.5), infoY);
        champContainer.addChild(badgeRow);
        infoY += 25;

        const nameMaxW = leftW - 20;
        const champName = makeText(seatDisplayName(champ), 17.5, BG_PALETTE.goldBright, {
          bold: true,
          anchorX: 0.5,
          strokeColor: 0x170d06,
          strokeWidth: 2,
        });
        if (champName.width > nameMaxW) champName.scale.set(nameMaxW / champName.width);
        champName.position.set(Math.round(leftW * 0.5), infoY);
        champContainer.addChild(champName);
        infoY += Math.ceil(champName.height) + 6;

        const maxQuoteH = Math.max(22, innerH - infoY - 10);
        if (!champ.isHuman && champ.profile) {
          const quoteStr = speechTextFor(champ.profile, 'matchWin');
          const quoteNode = makeText(quoteStr, 12, BG_PALETTE.ivorySoft, {
            align: 'center',
            wordWrapWidth: nameMaxW,
            anchorX: 0.5,
          });
          if (quoteNode.height > maxQuoteH) {
            quoteNode.scale.set(maxQuoteH / quoteNode.height);
          }
          quoteNode.position.set(Math.round(leftW * 0.5), infoY);
          champContainer.addChild(quoteNode);
        } else {
          const arrivedNode = makeText(
            t('boardgame.result.arrivedUnit', { n: champ.arrivedCount }),
            13,
            BG_PALETTE.ivorySoft,
            { bold: true, anchorX: 0.5 },
          );
          arrivedNode.position.set(Math.round(leftW * 0.5), infoY + 4);
          champContainer.addChild(arrivedNode);
        }
      }

      // Right column header: Trophy + Title + divider
      const headerH = 40;
      titleBaseY = padY;
      titleContainer.position.set(rightX, titleBaseY);

      const titleRow = new Container();
      titleRow.eventMode = 'none';
      let tx = 0;
      if (trophyTex && !trophyTex.destroyed) {
        const tr = new Sprite({ texture: trophyTex, roundPixels: true });
        tr.width = 22;
        tr.height = 22;
        tr.position.set(0, 1);
        titleRow.addChild(tr);
        tx += 28;
      }
      const titleNode = makeText(t('boardgame.result.finalTitle'), 18.5, BG_PALETTE.goldBright, {
        bold: true,
        strokeColor: 0x170d06,
        strokeWidth: 2.2,
      });
      const maxTitleW = Math.max(120, rightW - tx - 8);
      if (titleNode.width > maxTitleW) titleNode.scale.set(maxTitleW / titleNode.width);
      titleNode.position.set(tx, Math.round((24 - titleNode.height) * 0.5));
      titleRow.addChild(titleNode);
      const titleRowW = tx + titleNode.width;
      titleRow.position.set(Math.round((rightW - titleRowW) * 0.5), 4);
      titleContainer.addChild(titleRow);

      const headerDiv = new Graphics();
      headerDiv
        .moveTo(0, headerH - 4)
        .lineTo(rightW, headerH - 4)
        .stroke({ color: BG_PALETTE.bronzeLine, width: 1, alpha: 0.38 });
      titleContainer.addChild(headerDiv);

      rankAreaX = rightX;
      rankAreaY = padY + headerH + 6;
      rankAreaW = rightW;
      footerAreaX = rightX;
      footerAreaW = rightW;
      footerAreaY = cardH - padY - footerBtnH;
      rankAreaH = Math.max(120, footerAreaY - rankAreaY - 12);
    } else {
      // Portrait stacked stage: Header -> Compact Champion Card -> All Ranking Rows -> Footer
      const innerW = cardW - padX * 2;
      const headerH = 38;
      titleBaseY = padY;
      titleContainer.position.set(padX, titleBaseY);

      const titleRow = new Container();
      titleRow.eventMode = 'none';
      let tx = 0;
      if (trophyTex && !trophyTex.destroyed) {
        const tr = new Sprite({ texture: trophyTex, roundPixels: true });
        tr.width = 20;
        tr.height = 20;
        tr.position.set(0, 1);
        titleRow.addChild(tr);
        tx += 25;
      }
      const titleNode = makeText(
        t('boardgame.result.finalTitle'),
        cardW < 340 ? 16 : 17.5,
        BG_PALETTE.goldBright,
        {
          bold: true,
          strokeColor: 0x170d06,
          strokeWidth: 2.2,
        },
      );
      const maxTitleW = Math.max(120, innerW - tx - 8);
      if (titleNode.width > maxTitleW) titleNode.scale.set(maxTitleW / titleNode.width);
      titleNode.position.set(tx, Math.round((22 - titleNode.height) * 0.5));
      titleRow.addChild(titleNode);
      const titleRowW = tx + titleNode.width;
      titleRow.position.set(Math.round((innerW - titleRowW) * 0.5), 4);
      titleContainer.addChild(titleRow);

      const headerDiv = new Graphics();
      headerDiv
        .moveTo(0, headerH - 4)
        .lineTo(innerW, headerH - 4)
        .stroke({ color: BG_PALETTE.bronzeLine, width: 1, alpha: 0.38 });
      titleContainer.addChild(headerDiv);

      let curY = padY + headerH + 6;
      if (champ) {
        const heroH = cardH < 440 ? 92 : 106;
        champBaseX = padX;
        champContainer = new Container();
        champContainer.position.set(champBaseX, curY);
        champContainer.eventMode = 'none';
        cardPivot.addChild(champContainer);

        const heroPanel = makePanelTex(overlayDynamicTextures, innerW, heroH, {
          radius: 12,
          subCard: true,
          pad: 6,
          warmHighlight: true,
        });
        const heroSpr = new Sprite({ texture: heroPanel.tex, roundPixels: true });
        heroSpr.position.set(-heroPanel.pad, -heroPanel.pad);
        heroSpr.eventMode = 'none';
        champContainer.addChild(heroSpr);

        const portW = 82;
        const portH = heroH - 12;
        const portBox = new Container();
        portBox.position.set(8, 6);
        portBox.eventMode = 'none';
        champContainer.addChild(portBox);
        buildChampionPortrait(portBox, portW, portH);

        const rx = 8 + portW + 12;
        const rw = Math.max(100, innerW - rx - 10);
        let ry = 10;

        let tagX = rx;
        if (trophyTex && !trophyTex.destroyed) {
          const tr = new Sprite({ texture: trophyTex, roundPixels: true });
          tr.width = 18;
          tr.height = 18;
          tr.position.set(rx, ry + 1);
          champContainer.addChild(tr);
          tagX += 22;
        }
        const champPill = createPill(
          t('boardgame.result.championTag'),
          0xc88d22,
          BG_PALETTE.ivoryBright,
          {
            borderColor: BG_PALETTE.goldBright,
            fontSize: 10.5,
            height: 20,
            padX: 8,
          },
        );
        champPill.container.position.set(tagX, ry);
        champContainer.addChild(champPill.container);

        ry += 23;
        const champName = makeText(seatDisplayName(champ), 15.5, BG_PALETTE.goldBright, {
          bold: true,
        });
        if (champName.width > rw) champName.scale.set(rw / champName.width);
        champName.position.set(rx, ry);
        champContainer.addChild(champName);
        ry += Math.ceil(champName.height) + 4;

        if (!champ.isHuman && champ.profile) {
          const quoteStr = speechTextFor(champ.profile, 'matchWin');
          const quoteNode = makeText(quoteStr, 11.5, BG_PALETTE.ivorySoft, {
            wordWrapWidth: rw,
          });
          const maxQuoteH = Math.max(20, heroH - ry - 6);
          if (quoteNode.height > maxQuoteH) {
            quoteNode.scale.set(maxQuoteH / quoteNode.height);
          }
          quoteNode.position.set(rx, ry);
          champContainer.addChild(quoteNode);
        } else {
          const arrivedNode = makeText(
            t('boardgame.result.arrivedUnit', { n: champ.arrivedCount }),
            12.5,
            BG_PALETTE.ivorySoft,
            { bold: true },
          );
          arrivedNode.position.set(rx, ry + 2);
          champContainer.addChild(arrivedNode);
        }

        curY += heroH + 10;
      }

      rankAreaX = padX;
      rankAreaY = curY;
      rankAreaW = innerW;
      footerAreaX = padX;
      footerAreaW = innerW;
      footerAreaY = cardH - padY - footerBtnH;
      rankAreaH = Math.max(100, footerAreaY - rankAreaY - 10);
    }

    // All Ranking Rows (fitting on one screen without scrolling)
    const count = rankings.length;
    const rowGap = isLandscape ? 8 : 6;
    const maxRowH = isLandscape ? (count <= 2 ? 66 : 60) : count <= 2 ? 56 : 50;
    const minRowH = 34;
    const computedRowH =
      count > 0
        ? clamp(Math.floor((rankAreaH - rowGap * Math.max(0, count - 1)) / count), minRowH, maxRowH)
        : 44;
    const totalRowsH = count * computedRowH + Math.max(0, count - 1) * rowGap;
    const rowsStartY = rankAreaY + Math.max(0, Math.round((rankAreaH - totalRowsH) * 0.5));

    const rowAnims: FinalResultRowAnim[] = [];
    for (let i = 0; i < count; i++) {
      const entry = rankings[i];
      const tStyle = teamStyleByColor(entry.color);
      const isFirst = entry.rank === 1;
      const rowY = rowsStartY + i * (computedRowH + rowGap);

      const row = new Container();
      row.eventMode = 'none';
      const baseX = isFirst ? rankAreaX + Math.round(rankAreaW * 0.5) : rankAreaX;
      const baseY = isFirst ? rowY + Math.round(computedRowH * 0.5) : rowY;
      if (isFirst) {
        row.pivot.set(Math.round(rankAreaW * 0.5), Math.round(computedRowH * 0.5));
      }
      row.position.set(baseX, baseY);
      cardPivot.addChild(row);

      const rowBg = new Graphics();
      rowBg
        .roundRect(0, 0, rankAreaW, computedRowH, 10)
        .fill({ color: isFirst ? 0x3d2d19 : 0x291f17, alpha: 0.96 })
        .stroke({ color: isFirst ? 0xe5b24c : 0x61492d, width: isFirst ? 1.6 : 1.0 });
      // Subtle left team-color accent bar
      rowBg
        .roundRect(3, 6, 3.5, Math.max(12, computedRowH - 12), 2)
        .fill({ color: tStyle.main, alpha: 0.96 });
      row.addChild(rowBg);

      let rowSheen: Sprite | null = null;
      let rowSheenStartX = -100;
      let rowSheenEndX = rankAreaW + 100;
      if (isFirst && pulseFps > 0 && !finalResultAnimSkipped) {
        const sMask = new Graphics();
        sMask.roundRect(1, 1, rankAreaW - 2, computedRowH - 2, 9).fill({ color: 0xffffff });
        sMask.eventMode = 'none';
        row.addChild(sMask);

        const sWrap = new Container();
        sWrap.mask = sMask;
        sWrap.eventMode = 'none';
        row.addChild(sWrap);

        const sW = Math.round(rankAreaW * 0.34);
        const sTex = makeChampagneSheenTex(
          overlayDynamicTextures,
          sW,
          computedRowH,
          0.48,
          'bg-rank1-sheen',
        );
        rowSheen = new Sprite({ texture: sTex, roundPixels: true });
        rowSheen.width = sW;
        rowSheen.height = computedRowH;
        rowSheen.alpha = 0;
        rowSheen.eventMode = 'none';
        rowSheenStartX = -sW - 12;
        rowSheenEndX = rankAreaW + 12;
        rowSheen.position.set(rowSheenStartX, 0);
        sWrap.addChild(rowSheen);
      }

      const rankPill = createPill(
        t('boardgame.result.rankLabel', { n: entry.rank }),
        isFirst ? 0xc88d22 : 0x463628,
        BG_PALETTE.ivoryBright,
        {
          borderColor: isFirst ? BG_PALETTE.goldBright : 0x7a5e39,
          fontSize: computedRowH >= 46 ? 11.5 : 10.5,
          height: computedRowH >= 46 ? 22 : 20,
          padX: 8,
        },
      );
      rankPill.container.position.set(12, Math.round((computedRowH - rankPill.height) * 0.5));
      row.addChild(rankPill.container);

      const avSize = clamp(computedRowH - 12, 26, 40);
      const avX = 12 + rankPill.width + 9;
      const avY = Math.round((computedRowH - avSize) * 0.5);
      if (entry.isHuman) {
        const av = createPlayerAvatarFrame({
          size: avSize,
          playerAvatarTexture,
          expression: isFirst ? 'happy' : 'smile',
          shape: 'rounded',
          borderColor: tStyle.main,
          borderWidth: 1.9,
          bgColor: BG_PALETTE.plateBg,
        });
        av.position.set(avX, avY);
        row.addChild(av);
      } else if (entry.profile) {
        const av = createPortraitFrame({
          size: avSize,
          role: entry.profile.role,
          gender: entry.profile.gender,
          expression: isFirst ? 'happy' : 'smile',
          portraitTexture: opts.portraitTexture,
          shape: 'rounded',
          borderColor: tStyle.main,
          borderWidth: 1.9,
          bgColor: BG_PALETTE.plateBg,
        });
        av.position.set(avX, avY);
        row.addChild(av);
      }

      const arrivedText = makeText(
        t('boardgame.result.arrivedUnit', { n: entry.arrivedCount }),
        isLandscape ? 12.5 : 12,
        isFirst ? BG_PALETTE.goldBright : BG_PALETTE.ivorySoft,
        { bold: true },
      );
      arrivedText.position.set(
        rankAreaW - arrivedText.width - 12,
        Math.round((computedRowH - arrivedText.height) * 0.5),
      );
      row.addChild(arrivedText);

      const nameX = avX + avSize + 10;
      const maxNameW = Math.max(48, rankAreaW - arrivedText.width - 22 - nameX);
      const nameNode = makeText(
        seatDisplayName(entry),
        isLandscape ? 14.5 : 13.5,
        isFirst ? BG_PALETTE.goldBright : BG_PALETTE.ivoryBright,
        { bold: true },
      );
      if (nameNode.width > maxNameW) nameNode.scale.set(maxNameW / nameNode.width);
      nameNode.position.set(nameX, Math.round((computedRowH - nameNode.height) * 0.5));
      row.addChild(nameNode);

      // Reverse reveal timing: 4->3->2->1 (220..880ms) or 2->1 (260..780ms)
      let revealAtMs = 240;
      let revealDurMs = 190;
      if (isFirst) {
        revealAtMs = count <= 1 ? 240 : count === 2 ? 560 : 680;
        revealDurMs = 200;
      } else if (count === 2) {
        revealAtMs = 260;
        revealDurMs = 200;
      } else {
        const nonFirstCount = count - 1;
        const revIdx = count - 1 - i; // 0 for last place, nonFirstCount - 1 for 2nd place
        const step = nonFirstCount > 1 ? Math.round(300 / (nonFirstCount - 1)) : 0;
        revealAtMs = 220 + revIdx * step;
        revealDurMs = 190;
      }

      rowAnims.push({
        rank: entry.rank,
        container: row,
        baseX,
        baseY,
        revealAtMs,
        revealDurMs,
        isFirst,
        sheen: rowSheen,
        sheenStartX: rowSheenStartX,
        sheenEndX: rowSheenEndX,
      });
    }

    // Footer Dual Buttons (Walnut 「返回大厅」 + Champagne-Gold 「再来一局」, clickable throughout)
    const footerContainer = new Container();
    footerContainer.position.set(footerAreaX, footerAreaY);
    cardPivot.addChild(footerContainer);

    const btnGap = 12;
    const btnW = Math.min(isLandscape ? 196 : 168, Math.floor((footerAreaW - btnGap) * 0.5));
    const btnR = Math.round(footerBtnH * 0.48);
    const totalBtnW = btnW * 2 + btnGap;
    const btnStartX = Math.round((footerAreaW - totalBtnW) * 0.5);

    const backTriplet = makeBtnTriplet(
      overlayDynamicTextures,
      'walnut',
      btnW,
      footerBtnH,
      btnR,
      pendingMatchAction,
    );
    const backBtn = createCanvasBtn({
      width: btnW,
      height: footerBtnH,
      textures: backTriplet,
      label: t('boardgame.result.backLobby'),
      fontSize: 14,
      textColor: BG_PALETTE.ivory,
      disabled: pendingMatchAction,
      onTap: () => {
        opts.playSfx?.('click');
        returnToLobby(false);
      },
    });
    backBtn.position.set(btnStartX, 0);
    footerContainer.addChild(backBtn);

    const againTriplet = makeBtnTriplet(
      overlayDynamicTextures,
      'gold',
      btnW,
      footerBtnH,
      btnR,
      pendingMatchAction,
    );
    const playAgainBtn = createCanvasBtn({
      width: btnW,
      height: footerBtnH,
      textures: againTriplet,
      label: t('boardgame.result.playAgain'),
      fontSize: 14.5,
      textColor: BG_PALETTE.inkGoldBtn,
      disabled: pendingMatchAction,
      onTap: startNewMatch,
    });
    playAgainBtn.position.set(btnStartX + btnW + btnGap, 0);
    footerContainer.addChild(playAgainBtn);

    // Celebratory Confetti Layer (ONLY when human player wins, pulseFps > 0, and not skipped)
    let confettiContainer: Container | null = null;
    const confettiPieces: ConfettiPiece[] = [];
    const wantConfetti = Boolean(champ?.isHuman) && pulseFps > 0 && !finalResultAnimSkipped;
    if (wantConfetti) {
      confettiContainer = new Container();
      confettiContainer.eventMode = 'none';
      confettiContainer.interactiveChildren = false;
      confettiContainer.visible = false;
      overlayLayer.addChild(confettiContainer);

      const confettiColors = [
        TEAM_STYLES[0].main,
        TEAM_STYLES[1].main,
        TEAM_STYLES[2].main,
        TEAM_STYLES[3].main,
        BG_PALETTE.goldBright,
        BG_PALETTE.goldWarm,
      ];
      let rng = 0x51a7c3d9;
      const nextRand = (): number => {
        rng = (Math.imul(rng, 1664525) + 1013904223) >>> 0;
        return rng / 0x100000000;
      };

      const spawnLeft = Math.max(inset.left + 12, cardX - 24);
      const spawnSpan = Math.min(W - inset.left - inset.right - 24, cardW + 48);
      const spawnTop = Math.max(inset.top - 10, cardY - 34);

      for (let i = 0; i < 26; i++) {
        const color = confettiColors[i % confettiColors.length];
        const shape = i % 3;
        const piece = new Graphics();
        if (shape === 0) {
          piece.rect(-4.5, -2.5, 9, 5).fill({ color });
        } else if (shape === 1) {
          piece
            .moveTo(0, -4.5)
            .lineTo(4.5, 0)
            .lineTo(0, 4.5)
            .lineTo(-4.5, 0)
            .closePath()
            .fill({ color });
        } else {
          piece.roundRect(-5.5, -1.8, 11, 3.6, 1.5).fill({ color });
        }
        piece.eventMode = 'none';
        piece.visible = false;
        confettiContainer.addChild(piece);

        const spread = (i + 0.5) / 26;
        confettiPieces.push({
          node: piece,
          startX: spawnLeft + spread * spawnSpan + (nextRand() - 0.5) * 26,
          startY: spawnTop - nextRand() * 24,
          vx: (nextRand() - 0.5) * 44,
          vy: 52 + nextRand() * 72,
          gravity: 88 + nextRand() * 54,
          swayAmp: 12 + nextRand() * 18,
          swayFreq: 3.2 + nextRand() * 2.8,
          phase: nextRand() * Math.PI * 2,
          rotSpeed: (nextRand() - 0.5) * 7.5,
          delayMs: Math.round(nextRand() * 440),
          lifeMs: Math.round(2350 + nextRand() * 780),
        });
      }
    }

    finalResultAnim = {
      scrim,
      cardPivot,
      cardBaseX,
      cardBaseY,
      topSheen,
      topSheenStartX,
      topSheenEndX,
      champContainer,
      champBaseX,
      titleContainer,
      titleBaseY,
      rows: rowAnims,
      footerContainer,
      confettiContainer,
      confettiPieces,
      totalDurationMs: wantConfetti ? 4000 : 1220,
    };

    applyFinalResultAnimFrame(performance.now(), true);
  }

  // ── Rebuild orchestration ────────────────────────────────────────────────

  function rebuildScreen(): void {
    if (disposed) return;
    clearScrollHandles();
    clearContainer(screenLayer);
    clearDynamicTextures(lobbyDynamicTextures);
    pulseNodes = [];
    activeSpeechNodes.clear();

    if (screen === 'lobby') {
      buildLobbyScreen();
      syncTableControls();
    } else {
      buildTableScreen();
    }
  }

  function rebuildOverlay(): void {
    if (disposed) return;
    clearOverlayScrollHandles();
    clearContainer(overlayLayer);
    clearDynamicTextures(overlayDynamicTextures);
    finalResultAnim = null;
    if (!overlay) return;

    if (overlay.kind === 'opponentPicker') {
      buildOpponentPickerModal(overlay.slotIndex);
    } else if (overlay.kind === 'rules') {
      buildRulesModal();
    } else if (overlay.kind === 'quitConfirm') {
      buildQuitConfirmModal();
    } else if (overlay.kind === 'finalResult') {
      buildFinalResultModal();
    }
  }

  function rebuildAll(): void {
    rebuildScreen();
    rebuildPresentation();
    rebuildOverlay();
  }

  // ── Keyboard shortcut (Space to skip presentations / roll / confirm single move) ─

  const onKeyDown = (ev: KeyboardEvent): void => {
    if (disposed || screen !== 'table' || pendingMatchAction) {
      return;
    }
    const target = ev.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
      return;
    }
    if (ev.code !== 'Space') return;

    const now = performance.now();
    if (openingAnim !== null && overlay === null) {
      ev.preventDefault();
      finishOpeningPresentation(now);
      return;
    }
    if (victoryCue !== null && overlay === null) {
      ev.preventDefault();
      finishVictoryCue(now);
      return;
    }
    if (overlay?.kind === 'finalResult') {
      if (isFinalResultAnimating(now)) {
        ev.preventDefault();
        skipFinalResultAnim();
      }
      return;
    }

    if (overlay !== null || animPhase !== 'idle' || !match) return;

    const snap = match.getSnapshot();
    const isHumanTurn = Boolean(snap.seats[snap.turnSeat]?.isHuman);
    if (!isHumanTurn || autoPlay) return;

    if (snap.phase === 'awaiting_roll') {
      ev.preventDefault();
      triggerRollDice(now);
    } else if (snap.phase === 'awaiting_move' && snap.legalMoves.length === 1) {
      ev.preventDefault();
      triggerApplyMove(snap.legalMoves[0].pieceId, now);
    }
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', onKeyDown);
  }

  const offLocale = onLocaleChange(() => {
    if (disposed) return;
    rebuildAll();
    opts.markDirty();
  });

  const offGraphics = onGraphicsChange(() => {
    if (disposed) return;
    pulseFps = graphicsProfile().mahjongPulseFps;
    lastPulseSlot = -1;
    if (openingAnim !== null || victoryCue !== null) {
      rebuildPresentation();
    }
    if (overlay?.kind === 'finalResult') {
      rebuildOverlay();
    }
    opts.markDirty();
  });

  // ── Initial mount & auto-resume check ────────────────────────────────────

  ensureArtTextures();
  playerAvatarTexture('smile');

  const existingActive = boardGameActiveMatch(initialWorld);
  let resumed: LudoMatch | null = null;
  if (existingActive && existingActive.gameId === 'ludo' && existingActive.snapshot) {
    try {
      resumed = LudoMatch.fromSnapshot(existingActive.snapshot);
    } catch {
      resumed = null;
    }
  }

  if (resumed) {
    enterTableWithMatch(resumed, false);
  } else {
    table3d?.setVisible(false);
    rebuildAll();
    opts.markDirty();
  }

  // ── Exported Controller ──────────────────────────────────────────────────

  return {
    resize(nextViewport: BoardGameClubViewport) {
      if (disposed) return;
      viewport = {
        width: nextViewport.width,
        height: nextViewport.height,
        inset: { ...nextViewport.inset },
      };
      if (screen === 'table') {
        syncTable3dViewport();
      }
      rebuildAll();
      opts.markDirty();
    },

    update(now: number, active: boolean): boolean {
      if (disposed) return false;
      let dirty = false;

      for (let i = 0; i < activeScrollHandles.length; i++) {
        if (activeScrollHandles[i].update(now)) dirty = true;
      }
      for (let i = 0; i < overlayScrollHandles.length; i++) {
        if (overlayScrollHandles[i].update(now)) dirty = true;
      }

      if (screen === 'table' && match) {
        if (table3d) {
          const needs3d = table3d.update(now);
          if (active && needs3d) {
            table3d.render();
          }
        }

        if (openingAnim !== null) {
          applyOpeningPresentationFrame(now);
          dirty = true;
        } else if (victoryCue !== null) {
          if (overlay !== null) {
            const dt = Math.min(120, Math.max(0, now - victoryCue.lastTickAt));
            victoryCue.startedAt += dt;
            victoryCue.lastTickAt = now;
          } else {
            applyVictoryCueFrame(now);
            dirty = true;
          }
        }

        if (overlay?.kind === 'finalResult' && finalResultAnim !== null && !finalResultAnimSkipped) {
          applyFinalResultAnimFrame(now, false);
          dirty = true;
        }

        if (animPhase === 'dice_rolling') {
          const done = table3d ? !table3d.isAnimating() : now >= animFallbackEndAt;
          if (done) {
            onDiceRollComplete(now);
            dirty = true;
          }
        } else if (animPhase === 'piece_moving') {
          const done = table3d ? !table3d.isAnimating() : now >= animFallbackEndAt;
          if (done) {
            onMoveAnimationComplete(now);
            dirty = true;
          }
        } else if (
          overlay === null &&
          openingAnim === null &&
          victoryCue === null &&
          !pendingMatchAction &&
          nextStepAt > 0 &&
          now >= nextStepAt
        ) {
          nextStepAt = 0;
          const snap = match.getSnapshot();
          if (snap.phase === 'awaiting_roll') {
            const seat = snap.seats[snap.turnSeat];
            if (seat && (!seat.isHuman || autoPlay)) {
              triggerRollDice(now);
              dirty = true;
            }
          } else if (snap.phase === 'awaiting_move') {
            const seat = snap.seats[snap.turnSeat];
            if (seat && !seat.isHuman) {
              const aiPieceId = match.chooseAiMove();
              triggerApplyMove(aiPieceId, now);
              dirty = true;
            } else if (seat && seat.isHuman && (snap.legalMoves.length === 1 || autoPlay)) {
              const chosenId =
                snap.legalMoves.length === 1 ? snap.legalMoves[0].pieceId : match.chooseAiMove();
              triggerApplyMove(chosenId, now);
              dirty = true;
            }
          }
        }

        if (activeSpeeches.size > 0) {
          const FADE_MS = 400;
          let needsRebuild = false;
          let expiredAny = false;

          for (const [seatIdx, speech] of activeSpeeches) {
            const prevTick = speech.lastTickAt ?? now;
            const dt = Math.min(120, Math.max(0, now - prevTick));
            speech.lastTickAt = now;
            const remaining = speech.expiresAt - now;

            if (overlay !== null && speech.alpha >= 1 && remaining >= FADE_MS) {
              speech.expiresAt += dt;
            } else if (remaining <= 0) {
              activeSpeeches.delete(seatIdx);
              const node = activeSpeechNodes.get(seatIdx);
              if (node && !node.destroyed) {
                node.visible = false;
                node.eventMode = 'none';
              }
              activeSpeechNodes.delete(seatIdx);
              if (seatExpressions.delete(seatIdx)) {
                needsRebuild = true;
              }
              expiredAny = true;
              dirty = true;
            } else if (remaining < FADE_MS) {
              const nextAlpha = clamp(remaining / FADE_MS, 0, 1);
              speech.alpha = nextAlpha;
              const node = activeSpeechNodes.get(seatIdx);
              if (node && !node.destroyed && node.alpha !== nextAlpha) {
                node.alpha = nextAlpha;
                dirty = true;
              }
            }
          }

          if (expiredAny && activeSpeeches.size === 0 && seatExpressions.size > 0) {
            seatExpressions.clear();
            needsRebuild = true;
          }

          if (needsRebuild) {
            rebuildScreen();
          }
        }

        if (
          pulseNodes.length > 0 &&
          overlay === null &&
          openingAnim === null &&
          victoryCue === null
        ) {
          const slot = mahjongPulseSlot(now, pulseFps);
          if (pulseFps === 0 || slot !== lastPulseSlot) {
            lastPulseSlot = slot;
            const pulseAlpha = pulseFps > 0 ? 0.56 + 0.44 * Math.sin(now * 0.006) : 1;
            for (let i = 0; i < pulseNodes.length; i++) {
              const node = pulseNodes[i];
              if (!node.destroyed && node.alpha !== pulseAlpha) {
                node.alpha = pulseAlpha;
                dirty = true;
              }
            }
          }
        }
      }

      return dirty;
    },

    sync(world: any) {
      if (disposed) return;

      const nextRoster = getActiveLudoCharacters(world);
      const byRole = new Map<string, LudoCharacterProfile>();
      for (const ch of nextRoster) byRole.set(ch.role, ch);

      let rosterChanged = nextRoster.length !== roster.length;
      if (!rosterChanged) {
        for (let i = 0; i < nextRoster.length; i++) {
          if (
            nextRoster[i].role !== roster[i]?.role ||
            nextRoster[i].gender !== roster[i]?.gender
          ) {
            rosterChanged = true;
            break;
          }
        }
      }

      roster = nextRoster;
      selectedOpponents = selectedOpponents.map((old) => byRole.get(old.role) ?? old);

      const nextAppearanceSig = getPlayerAppearanceSig(world);
      const nextOwnerName = rawPlayerOwnerName(world);
      const appearanceChanged = nextAppearanceSig !== lastPlayerAppearanceSig;
      const ownerNameChanged = nextOwnerName !== lastPlayerOwnerName;
      lastPlayerAppearanceSig = nextAppearanceSig;
      lastPlayerOwnerName = nextOwnerName;

      if (appearanceChanged) {
        clearPlayerTextureCaches();
        playerAvatarTexture('smile');
        if (screen === 'table') {
          playerFullPortraitTexture('happy');
        }
      }

      if (
        screen === 'table' &&
        match &&
        match.getSnapshot().phase !== 'match_end' &&
        !pendingMatchAction &&
        opts.dispatchAction &&
        !boardGameActiveMatch(world)
      ) {
        returnToLobby(false);
        return;
      }

      if (appearanceChanged || ownerNameChanged) {
        rebuildAll();
        opts.markDirty();
        return;
      }

      if (rosterChanged && screen === 'lobby') {
        rebuildScreen();
        if (overlay?.kind === 'opponentPicker') {
          rebuildOverlay();
        }
        opts.markDirty();
      }
    },

    handleBack(): boolean {
      if (disposed) return false;
      if (overlay !== null) {
        if (pendingMatchAction) return true;
        if (overlay.kind === 'finalResult') {
          returnToLobby(false);
          return true;
        }
        dismissOverlay(false);
        return true;
      }
      if (screen === 'table') {
        clearAllPresentations(true);
        flushBeforeExit();
        return false;
      }
      return false;
    },

    hasOverlay(): boolean {
      return !disposed && overlay !== null;
    },

    isOverlayBusy(): boolean {
      return !disposed && pendingMatchAction;
    },

    closeOverlayFromBack(): void {
      if (disposed || overlay === null || pendingMatchAction) return;
      if (overlay.kind === 'finalResult') {
        returnToLobby(true);
        return;
      }
      dismissOverlay(true);
    },

    onIconsLoaded(): void {
      if (disposed) return;
      playerFullFailed.clear();
      ensureArtTextures();
      rebuildAll();
      opts.markDirty();
    },

    releaseBackgroundResources(): void {
      if (disposed) return;
      table3d?.releaseBackgroundResources();
    },

    dispose(): void {
      if (disposed) return;
      disposed = true;
      offLocale();
      offGraphics();
      if (typeof window !== 'undefined') {
        window.removeEventListener('keydown', onKeyDown);
      }
      clearAllPresentations(true);
      table3d?.dispose();
      clearScrollHandles();
      clearOverlayScrollHandles();
      clearContainer(overlayLayer);
      clearContainer(tableControlsLayer);
      speedControl = null;
      autoControl = null;
      clearContainer(screenLayer);
      clearDynamicTextures(overlayDynamicTextures);
      clearDynamicTextures(presentationDynamicTextures);
      clearDynamicTextures(lobbyDynamicTextures);
      clearPlayerTextureCaches();
      if (root.parent) {
        root.parent.removeChild(root);
      }
      root.destroy({ children: true });
    },
  };
}
