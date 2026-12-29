import {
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
  SugorokuMatch,
  boardGameActiveMatch,
  createLudoMatch,
  createSugorokuMatch,
  getActiveLudoCharacters,
  isSugorokuItemUsable,
  seatColorIndexFor,
  sugorokuGoalIndex,
  type BoardGameId,
  type BoardGameMatchSnapshot,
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
  type SugorokuCourseLength,
  type SugorokuEvent,
  type SugorokuFinishRule,
  type SugorokuItemId,
  type SugorokuMatchSnapshot,
  type SugorokuRankingEntry,
  type SugorokuSeatState,
  type SugorokuSpeechEvent,
} from '../game/boardgame/index.ts';
import { ludoStats, sugorokuStats } from '../game/entertainment-stats.ts';
import { sanitizeManorAppearance } from '../game/manor-profile.ts';
import { onLocaleChange, t } from '../i18n/index.ts';
import { graphicsProfile, onGraphicsChange } from '../platform/graphics.ts';
import type { BoardGameSfxKind } from '../platform/farm-audio.ts';
import type { ManorOwner3DAppearance } from '../harbor/figures/manor-owner/index.ts';
import { preloadImage } from '../harbor/asset-texture.ts';
import { IdlePulse } from '../harbor/idle-pulse.ts';
import { LudoBoard3DScene, type LudoBoard3DAnchor } from '../harbor/ludo-board-3d.ts';
import {
  SugorokuBoard3DScene,
  type SugorokuActiveCalloutAnchor,
} from '../harbor/sugoroku-board-3d.ts';
import type { SharedThreeHost } from '../harbor/shared-renderer.ts';
import {
  createMatchActionQueue,
  createPlayerPortraits,
  runMatchAction,
  tapTargetRects,
} from './entertainment-session.ts';
import type { OccupiedRect } from './cloud-save-indicator.ts';
import {
  buildEntertainmentConfirm,
  characterName,
  clearContainer,
  clearDynamicTextures,
  coverSprite,
  createBubbleBackground,
  createDynamicCanvasTex,
  createEntertainmentModal,
  createPill,
  createPlayerAvatarFrame,
  createPortraitFrame,
  createScrollContainer,
  createTextureButton,
  entertainmentFontFamily,
  makeButtonTex,
  makePanelTex,
  makeText,
  pickRandomDistinct,
  roundedRect2d,
  type BubbleTailSide,
  type ButtonState,
  type ButtonTexTriplet,
  type OverlayHandle,
  type ScrollContainerHandle,
  type TextureButtonKind,
} from './entertainment-ui.ts';
import {
  buildLobbyHeader,
  buildLobbyOption,
  computeEntertainmentLobbyLayout,
  createLobbyButton,
  lobbyOptionBlockWidth,
  lobbyOptionButtonWidth,
  settleLobbyScroll,
  type LobbyOptionChoice,
} from './entertainment-lobby.ts';
import {
  buildEntertainmentResultStage,
  type EntertainmentResultRankEntry,
} from './entertainment-result-stage.ts';
import {
  buildEntertainmentStatsModal,
  ludoStatsView,
  sugorokuStatsView,
  type EntertainmentStatsPage,
} from './entertainment-stats.ts';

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
  /** Controls shown now, in screen coordinates; the cloud save capsule keeps clear of them. */
  bottomControls?(): OccupiedRect[];
  dispose(): void;
};

// ── Curated focal artwork (illustrated images ONLY for focal scenes/controls) ─

const CLUB_BG_PATH = 'art/boardgame/club-bg.webp';
const ART_DICE_PAD = 'art/boardgame/dice-pad.webp';
const ART_SETTLEMENT_BOARD = 'art/boardgame/settlement-board.webp';

const BOARDGAME_ART_PATHS = [
  CLUB_BG_PATH,
  ART_DICE_PAD,
  ART_SETTLEMENT_BOARD,
] as const;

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
  | { kind: 'stats'; tab: BoardGameId; page: EntertainmentStatsPage }
  | { kind: 'quitConfirm' }
  | { kind: 'finalResult' };

type AnimPhase = 'idle' | 'dice_rolling' | 'piece_moving' | 'sugoroku_dice' | 'sugoroku_steps';

type SugorokuItemSubPicker =
  | null
  | { kind: 'dice'; itemIndex: number }
  | { kind: 'target'; itemIndex: number; itemId: 'swapPlace' | 'bananaTrap' };

type SugorokuCalloutTone = 'good' | 'bad' | 'neutral';

/** What one seat says and shows about an event, once the callout of step `atStep` appears. */
type SugorokuReaction = {
  readonly seat: number;
  readonly text: string | null;
  readonly expr: LudoExpression;
  readonly durationMs: number;
  /** -1 is the showcase of an item without steps. */
  readonly atStep: number;
  fired: boolean;
};

const SUGOROKU_CALLOUT_SFX: Record<SugorokuCalloutTone, BoardGameSfxKind> = {
  good: 'sugorokuCalloutGood',
  bad: 'sugorokuCalloutBad',
  neutral: 'sugorokuCalloutNeutral',
};

type SugorokuItemVisual = {
  readonly accent: number;
  readonly bg: number;
  readonly iconKey: string;
  readonly shortKey: string;
  readonly nameKey: string;
};

const SUGOROKU_ITEM_VISUALS: Record<SugorokuItemId, SugorokuItemVisual> = {
  doubleDice: {
    accent: 0xffd24c,
    bg: 0x3b2a14,
    iconKey: 'boardgame-item-double-dice',
    shortKey: 'boardgame.sugoroku.items.doubleDiceShort',
    nameKey: 'boardgame.sugoroku.items.doubleDice',
  },
  remoteDice: {
    accent: 0x5ed7f2,
    bg: 0x162f3b,
    iconKey: 'boardgame-item-remote-dice',
    shortKey: 'boardgame.sugoroku.items.remoteDiceShort',
    nameKey: 'boardgame.sugoroku.items.remoteDice',
  },
  swapPlace: {
    accent: 0xd388ff,
    bg: 0x2f1c3d,
    iconKey: 'boardgame-item-swap-place',
    shortKey: 'boardgame.sugoroku.items.swapPlaceShort',
    nameKey: 'boardgame.sugoroku.items.swapPlace',
  },
  bananaTrap: {
    accent: 0xffe45e,
    bg: 0x3b3314,
    iconKey: 'boardgame-item-banana-trap',
    shortKey: 'boardgame.sugoroku.items.bananaTrapShort',
    nameKey: 'boardgame.sugoroku.items.bananaTrap',
  },
  rocketDash: {
    accent: 0xff7b5c,
    bg: 0x3d1e18,
    iconKey: 'boardgame-item-rocket-dash',
    shortKey: 'boardgame.sugoroku.items.rocketDashShort',
    nameKey: 'boardgame.sugoroku.items.rocketDash',
  },
  luckyShield: {
    accent: 0x5ae0b2,
    bg: 0x16382d,
    iconKey: 'boardgame-item-lucky-shield',
    shortKey: 'boardgame.sugoroku.items.luckyShieldShort',
    nameKey: 'boardgame.sugoroku.items.luckyShield',
  },
};

type SpeechBubbleState = {
  seat: number;
  text: string;
  expiresAt: number;
  lastTickAt?: number;
  alpha: number;
};

// ── Small pure helpers ───────────────────────────────────────────────────────

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function teamStyleOf(colorIndex: LudoColorIndex): TeamVisualStyle {
  return TEAM_STYLES[colorIndex] ?? TEAM_STYLES[0];
}

function teamStyleByColor(color: LudoColor): TeamVisualStyle {
  return TEAM_STYLES[COLOR_TO_INDEX[color]] ?? TEAM_STYLES[0];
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

  // Each board is built when its first match opens and kept until the club closes.
  let table3d: LudoBoard3DScene | null = null;
  let sugoroku3d: SugorokuBoard3DScene | null = null;

  function ensureTable3d(): LudoBoard3DScene | null {
    if (!table3d && opts.host && opts.uiCanvas) {
      table3d = new LudoBoard3DScene(opts.host, opts.uiCanvas);
      table3d.setVisible(false);
    }
    return table3d;
  }

  // An existing board follows a changed course through setState.
  function ensureSugoroku3d(courseLength: SugorokuCourseLength): SugorokuBoard3DScene | null {
    if (!sugoroku3d && opts.host && opts.uiCanvas) {
      sugoroku3d = new SugorokuBoard3DScene(opts.host, opts.uiCanvas, courseLength);
      sugoroku3d.setVisible(false);
    }
    return sugoroku3d;
  }

  function resolvePlayerAppearance(world: any): ManorOwner3DAppearance {
    return sanitizeManorAppearance(world?.manorProfile?.appearance);
  }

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

  // Screen button textures outlive rebuildScreen(); each rebuild releases the ones it did not use.
  const screenBtnTextures = new Map<string, Texture>();
  const usedScreenBtnKeys = new Set<string>();

  function clearPresentationLayer(): void {
    clearContainer(presentationLayer);
    clearDynamicTextures(presentationDynamicTextures);
    presentationLayer.eventMode = 'none';
  }

  function releaseUnusedScreenBtnTextures(): void {
    const stale: Texture[] = [];
    for (const [key, tex] of screenBtnTextures) {
      if (usedScreenBtnKeys.has(key)) continue;
      screenBtnTextures.delete(key);
      stale.push(tex);
    }
    clearDynamicTextures(stale);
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

  // Lobby button triplets come from the screen cache; other buckets own their textures.
  function makeBtnTriplet(
    bucket: Texture[],
    kind: TextureButtonKind,
    w: number,
    h: number,
    r: number,
    withDisabled = false,
  ): ButtonTexTriplet {
    const make = (state: ButtonState): Texture => {
      if (bucket !== lobbyDynamicTextures) return makeButtonTex(bucket, kind, w, h, r, state);
      // Unrounded sizes: the drawing uses them as they are.
      const key = `${kind}|${state}|${w}|${h}|${r}`;
      usedScreenBtnKeys.add(key);
      let tex = screenBtnTextures.get(key);
      if (!tex) {
        // Owned by the cache, so it must stay out of the bucket rebuildScreen() clears.
        tex = makeButtonTex([], kind, w, h, r, state);
        screenBtnTextures.set(key, tex);
      }
      return tex;
    };
    return {
      normal: make('normal'),
      hover: make('hover'),
      pressed: make('pressed'),
      disabled: withDisabled ? make('disabled') : undefined,
    };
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

  // ── Manor Owner 2D avatar & full portrait cache (shared with the mahjong parlor) ─

  const playerPortraits = createPlayerPortraits({
    getWorld: opts.getWorld,
    isDisposed: () => disposed,
    youLabel: () => t('boardgame.lobby.youLabel'),
    onAvatarReady: () => {
      rebuildAll();
      opts.markDirty();
    },
    onFullReady: () => {
      rebuildOverlay();
      opts.markDirty();
    },
    onFullFailed: () => {
      if (overlay?.kind !== 'finalResult') return;
      rebuildOverlay();
      opts.markDirty();
    },
  });

  function prewarmMatchPortraits(
    seats: readonly { isHuman: boolean; profile?: LudoCharacterProfile }[] | null,
  ): void {
    playerPortraits.clearFailed();
    playerPortraits.avatarTexture('smile');
    playerPortraits.avatarTexture('happy');
    playerPortraits.avatarTexture('angry');
    playerPortraits.avatarTexture('sad');
    playerPortraits.fullTexture('happy');
    if (!seats) return;
    const opponents: Array<{ role: string; gender: string }> = [];
    for (let i = 0; i < seats.length; i++) {
      const seat = seats[i];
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
  let lastPlayerAppearanceSig = playerPortraits.appearanceSig(initialWorld);
  let lastPlayerOwnerName = playerPortraits.ownerName(initialWorld);

  let roster: LudoCharacterProfile[] = getActiveLudoCharacters(initialWorld);
  let selectedGame: BoardGameId = 'ludo';
  let playerCount: LudoPlayerCount = 4;
  let takeoffRule: LudoTakeoffRule = 'fiveOrSix';
  let sugorokuCourse: SugorokuCourseLength = 'standard';
  let sugorokuFinishRule: SugorokuFinishRule = 'overshoot';
  let selectedOpponents: LudoCharacterProfile[] = pickRandomDistinct(roster, 3);

  let screen: 'lobby' | 'table' = 'lobby';
  // The seat plates, the dice pad and the item cards of the table, whether or not they take taps now.
  const tableRects: OccupiedRect[] = [];
  let match: LudoMatch | null = null;
  let sugorokuMatch: SugorokuMatch | null = null;
  let overlay: OverlayState = null;
  let pendingMatchAction = false;

  // Table runtime state
  let speedMultiplier: 1 | 2 = 1;
  let autoPlay = false;
  let animPhase: AnimPhase = 'idle';
  let animFallbackEndAt = 0;
  let pendingPostDiceEvent: LudoEvent | null = null;
  let pendingPostMoveEvent: LudoEvent | null = null;
  let pendingSugorokuEvent: SugorokuEvent | null = null;
  let pendingSugorokuBeforeSnap: SugorokuMatchSnapshot | null = null;
  let pendingSugorokuAfterSnap: SugorokuMatchSnapshot | null = null;
  // The player's hand before the roll being played out: cards won by it appear once the show ends.
  let pendingSugorokuHandBefore: readonly SugorokuItemId[] | null = null;
  let pendingSugorokuAutoRollAfter = false;
  let sugorokuReactions: SugorokuReaction[] = [];
  let sugorokuBubblesShown = false;
  // Speech bubbles as last laid out, which the head callout keeps clear of
  let tableBubbleRects: Array<{ seat: number; x: number; y: number; w: number; h: number }> = [];
  let sugorokuItemSubPicker: SugorokuItemSubPicker = null;
  let lastSugorokuCalloutSfxKey: string | null = null;
  let hoveredPieceId: number | null = null;
  let nextStepAt = 0;

  function currentActiveGame(): BoardGameId {
    if (sugorokuMatch) return 'sugoroku';
    if (match) return 'ludo';
    return selectedGame;
  }

  function hasActiveMatch(): boolean {
    return match !== null || sugorokuMatch !== null;
  }

  function isMatchEnded(): boolean {
    if (sugorokuMatch) return sugorokuMatch.getSnapshot().phase === 'match_end';
    if (match) return match.getSnapshot().phase === 'match_end';
    return false;
  }

  // Presentation & stage animation state
  type PendingGreetState = {
    seat: number;
    event: LudoSpeechEvent;
    expression: LudoExpression;
  };

  type PendingSugorokuGreetState = {
    seat: number;
    event: SugorokuSpeechEvent;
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

  let openingAnim: OpeningAnimState | null = null;
  let pendingGreet: PendingGreetState | null = null;
  let pendingSugorokuGreet: PendingSugorokuGreetState | null = null;
  let victoryCue: VictoryCueState | null = null;
  let finalResultHandle: OverlayHandle | null = null;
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
  const pulse = new IdlePulse();
  let pulseAlpha = 1;
  // Time spent under a dialog is left out of the pulse clock, so it resumes at the phase it held.
  let pulsePausedMs = 0;
  let lastPulseTickAt = 0;
  const newPulseAlpha = (): number => (pulseFps > 0 ? pulseAlpha : 1);

  // Scroll containers & persisted scroll positions
  const activeScrollHandles: ScrollContainerHandle[] = [];
  let lobbyScrollY = 0;
  let pickerScrollY = 0;
  let rulesScrollY = 0;
  let statsScrollY = 0;

  // Serialized save/action transaction queue
  const matchQueue = createMatchActionQueue<BoardGameMatchSnapshot>({
    isDisposed: () => disposed,
    save: opts.dispatchAction
      ? (snapshot) => opts.dispatchAction!('saveBoardGameMatch', snapshot)
      : undefined,
  });
  let lastFlushedSeq: number | null = null;

  function queueSave(snapshot: BoardGameMatchSnapshot, allowAfterDispose = false): void {
    if (matchQueue.queueSave(snapshot, allowAfterDispose)) lastFlushedSeq = snapshot.eventSeq;
  }

  function flushBeforeExit(): void {
    if (screen !== 'table' || pendingMatchAction) return;
    if (sugorokuMatch) {
      const snap = sugorokuMatch.getSnapshot();
      if (snap.phase === 'match_end') return;
      if (lastFlushedSeq === snap.eventSeq) return;
      queueSave(snap, true);
      return;
    }
    if (!match) return;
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
    const active3d = sugorokuMatch ? sugoroku3d : table3d;
    if (!active3d) return;
    const { W, H, inset, usableW, isLandscape, sc } = computeLayoutMetrics();
    const avSize = computeTableAvatarSize(W, H, usableW, isLandscape, sc);
    const isSugoroku = sugorokuMatch !== null;
    if (isLandscape) {
      const shortL = H < 460;
      const sidePad = shortL ? Math.max(96, avSize + 32) : clamp(Math.max(sc(132), avSize + 44), 110, 156);
      active3d.resize({
        width: W,
        height: H,
        topReserved: inset.top + 44,
        bottomReserved: inset.bottom + (isSugoroku ? (shortL ? 18 : 22) : 14),
        leftInset: inset.left + sidePad,
        rightInset: inset.right + sidePad,
      });
    } else {
      const topReserved = inset.top + 42 + avSize + 30;
      const bottomReserved = inset.bottom + Math.max(106, avSize + 54);
      active3d.resize({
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

  function seatDisplayName(
    seat: LudoSeatState | LudoRankingEntry | SugorokuSeatState | SugorokuRankingEntry,
  ): string {
    if (seat.isHuman) return playerPortraits.displayName();
    if (seat.profile) return characterName(seat.profile.role, seat.profile.gender);
    return t(teamStyleByColor(seat.color).labelKey);
  }

  function speechTextFor(profile: LudoCharacterProfile, event: LudoSpeechEvent): string {
    return t(`boardgame.lines.${profile.role}.${profile.gender}.${event}`);
  }

  function sugorokuSpeechTextFor(profile: LudoCharacterProfile, event: SugorokuSpeechEvent): string {
    return t(`boardgame.sugoroku.lines.${profile.role}.${profile.gender}.${event}`);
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
    if (!text) return;
    const seats = sugorokuMatch
      ? sugorokuMatch.getSnapshot().seats
      : match
        ? match.getSnapshot().seats
        : null;
    if (!seats || !seats[seatIdx]) return;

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

  function triggerSugorokuSpeech(
    seatIdx: number,
    event: SugorokuSpeechEvent,
    expr: LudoExpression,
    now: number,
    preserveOthers = false,
  ): void {
    if (!sugorokuMatch) return;
    const seat = sugorokuMatch.getSnapshot().seats[seatIdx];
    if (!seat || seat.isHuman || !seat.profile) return;
    const text = sugorokuSpeechTextFor(seat.profile, event);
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

  function canHumanRollSugoroku(snap: SugorokuMatchSnapshot): boolean {
    const seat0 = snap.seats[0];
    return (
      snap.phase === 'awaiting_roll' &&
      snap.turnSeat === 0 &&
      Boolean(seat0?.isHuman) &&
      seat0.skipTurns === 0 &&
      !autoPlay &&
      animPhase === 'idle' &&
      openingAnim === null &&
      victoryCue === null &&
      !pendingMatchAction
    );
  }

  function shownSugorokuHand(liveSnap: SugorokuMatchSnapshot): readonly SugorokuItemId[] {
    return pendingSugorokuHandBefore ?? liveSnap.seats[0]?.items ?? [];
  }

  function syncSugoroku3dState(): void {
    if (!sugoroku3d) return;
    const appearance = resolvePlayerAppearance(opts.getWorld());
    if (screen !== 'table' || !sugorokuMatch) {
      sugoroku3d.setState(null, appearance, 0, false);
      return;
    }
    const snap = sugorokuMatch.getSnapshot();
    sugoroku3d.setState(snap, appearance, snap.turnSeat, canHumanRollSugoroku(snap));
  }

  // ── Persistent Table Controls (Toolbar & Speed/Auto-Play, never rebuilt per turn) ─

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

  type PersistentCanvasBtnParams = {
    x: number;
    y: number;
    width: number;
    height: number;
    radius: number;
    kind: 'gold' | 'walnut' | 'crimson';
    label?: string;
    icon?: Texture;
    iconSize?: number;
    fontSize: number;
    textColor: number;
    disabled?: boolean;
    withDisabled?: boolean;
    hitPadLeft: number;
    hitPadRight: number;
    hitPadTop: number;
    hitPadBottom: number;
  };

  type PersistentCanvasBtn = {
    root: Container;
    update: (params: PersistentCanvasBtnParams) => void;
    resetPointerState: () => void;
    disposeTextures: () => void;
  };

  type PersistentSugorokuItemDock = {
    root: Container;
    update: (params: {
      visible: boolean;
      snap: SugorokuMatchSnapshot | null;
      items: readonly SugorokuItemId[];
      canUseAnyItem: boolean;
      selectedIndex: number | null;
      x: number;
      y: number;
      cardW: number;
      cardH: number;
      cardGap: number;
      iconSize: number;
      labelFontSize: number;
    }) => void;
    resetPointerState: () => void;
    dispose: () => void;
  };

  type PersistentSugorokuSubPicker = {
    root: Container;
    update: (params: {
      picker: SugorokuItemSubPicker;
      snap: SugorokuMatchSnapshot | null;
      goalIndex: number;
      W: number;
      inset: BoardGameClubViewport['inset'];
      usableW: number;
      isLandscape: boolean;
      anchorBottomY: number;
      minTopY: number;
    }) => void;
    dispose: () => void;
  };

  type PersistentSugorokuHeadCallout = {
    root: Container;
    sync: (params: {
      visible: boolean;
      key: string;
      text: string;
      anchor: SugorokuActiveCalloutAnchor;
      H: number;
      inset: BoardGameClubViewport['inset'];
      usableW: number;
      isLandscape: boolean;
      toolbarBottom: number;
      avSize: number;
      bubbleRects: ReadonlyArray<{ x: number; y: number; w: number; h: number }>;
    }) => boolean;
    hide: () => boolean;
    dispose: () => void;
  };

  let speedControl: PersistentTogglePill | null = null;
  let autoControl: PersistentTogglePill | null = null;
  let rulesControl: PersistentCanvasBtn | null = null;
  let abandonControl: PersistentCanvasBtn | null = null;
  let exitControl: PersistentCanvasBtn | null = null;
  let sugorokuItemDock: PersistentSugorokuItemDock | null = null;
  let sugorokuSubPickerControl: PersistentSugorokuSubPicker | null = null;
  let sugorokuHeadCallout: PersistentSugorokuHeadCallout | null = null;
  let lastTableSeat0Bounds: { x: number; y: number; w: number; h: number } | null = null;
  let lastTableSeat3Bounds: { x: number; y: number; w: number; h: number } | null = null;

  function computeTableCommonLayout(metrics: {
    W: number;
    H: number;
    inset: BoardGameClubViewport['inset'];
    usableW: number;
    isLandscape: boolean;
    sc: (v: number) => number;
    fs: (v: number) => number;
  }): {
    shortL: boolean;
    toolbarBottom: number;
    dicePadSize: number;
    dicePadX: number;
    dicePadY: number;
    togglePillH: number;
    pillsBottomY: number;
    avSize: number;
  } {
    const { W, H, inset, usableW, isLandscape, sc } = metrics;
    const shortL = isLandscape && H < 460;
    const { toolbarBottom } = computeTableToolbarLayout(metrics);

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

    const togglePillH = isLandscape ? 26 : 24;
    const pillsBottomY = H - inset.bottom - (isLandscape ? 12 : 4) - togglePillH;
    const avSize = computeTableAvatarSize(W, H, usableW, isLandscape, sc);

    return {
      shortL,
      toolbarBottom,
      dicePadSize,
      dicePadX,
      dicePadY,
      togglePillH,
      pillsBottomY,
      avSize,
    };
  }

  function computeSugorokuItemDockMetrics(
    metrics: {
      W: number;
      H: number;
      inset: BoardGameClubViewport['inset'];
      usableW: number;
      isLandscape: boolean;
    },
    layout: {
      shortL: boolean;
      toolbarBottom: number;
      dicePadX: number;
      dicePadY: number;
    },
    itemCount: number,
  ): {
    x: number;
    y: number;
    cardW: number;
    cardH: number;
    cardGap: number;
    iconSize: number;
    labelFontSize: number;
    totalW: number;
  } {
    const { W, H, inset, usableW, isLandscape } = metrics;
    const { shortL, toolbarBottom, dicePadX, dicePadY } = layout;
    const narrowP = !isLandscape && usableW < 350;

    const cardW = isLandscape ? (shortL ? 60 : 72) : narrowP ? 58 : 64;
    const cardH = isLandscape ? (shortL ? 68 : 84) : narrowP ? 68 : 74;
    const cardGap = isLandscape ? (shortL ? 8 : 10) : narrowP ? 8 : 10;
    const iconSize = isLandscape ? (shortL ? 34 : 44) : narrowP ? 36 : 42;
    const labelFontSize = isLandscape ? (shortL ? 11 : 12) : narrowP ? 11 : 11.5;

    const count = Math.max(1, itemCount);
    const totalW = count * cardW + Math.max(0, count - 1) * cardGap;

    let x: number;
    let y: number;
    if (isLandscape) {
      const leftClear = inset.left + 144;
      const rightClear = dicePadX - 12;
      const idealX =
        rightClear - leftClear >= totalW
          ? Math.round((leftClear + rightClear - totalW) * 0.5)
          : Math.round(inset.left + (usableW - totalW) * 0.5);
      x = Math.round(clamp(idealX, inset.left + 8, W - inset.right - totalW - 8));
      y = Math.round(H - inset.bottom - cardH - 8);
    } else {
      x = Math.round(clamp(inset.left + (usableW - totalW) * 0.5, inset.left + 8, W - inset.right - totalW - 8));
      y = Math.round(Math.max(toolbarBottom + 48, dicePadY - cardH - 6));
    }

    return { x, y, cardW, cardH, cardGap, iconSize, labelFontSize, totalW };
  }

  function computeTableToolbarLayout(metrics: {
    W: number;
    inset: BoardGameClubViewport['inset'];
    isLandscape: boolean;
    sc: (v: number) => number;
    fs: (v: number) => number;
  }): {
    compactToolbar: boolean;
    toolTopY: number;
    toolBtnH: number;
    toolRadius: number;
    toolGap: number;
    toolIconSz: number;
    toolFont: number;
    exitW: number;
    abandonW: number;
    rulesW: number;
    exitX: number;
    abandonX: number;
    rulesX: number;
    toolbarBottom: number;
  } {
    const { W, inset, isLandscape, sc, fs } = metrics;
    const compactToolbar = W < 620;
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

    const exitX = toolRightX - exitW;
    const abandonX = exitX - toolGap - abandonW;
    const rulesX = abandonX - toolGap - rulesW;
    const toolbarBottom = toolTopY + toolBtnH;

    return {
      compactToolbar,
      toolTopY,
      toolBtnH,
      toolRadius,
      toolGap,
      toolIconSz,
      toolFont,
      exitW,
      abandonW,
      rulesW,
      exitX,
      abandonX,
      rulesX,
      toolbarBottom,
    };
  }

  function createPersistentCanvasBtn(onTap: () => void): PersistentCanvasBtn {
    const btnRoot = new Container();
    btnRoot.eventMode = 'static';
    btnRoot.cursor = 'pointer';

    const bgSpr = new Sprite({ texture: Texture.EMPTY, roundPixels: true });
    bgSpr.eventMode = 'none';
    btnRoot.addChild(bgSpr);

    const content = new Container();
    content.eventMode = 'none';
    btnRoot.addChild(content);

    const iconSpr = new Sprite({ texture: Texture.EMPTY, roundPixels: true });
    iconSpr.eventMode = 'none';
    iconSpr.visible = false;
    content.addChild(iconSpr);

    const labelNode = makeText('', 12, BG_PALETTE.ivory, { bold: true });
    labelNode.eventMode = 'none';
    labelNode.visible = false;
    content.addChild(labelNode);

    let texBucket: Texture[] = [];
    let textures: ButtonTexTriplet | null = null;
    let curTexKey = '';
    let curDisabled = false;
    let curLabel: string | undefined = undefined;
    let curFontSize = 12;
    let curTextColor: number = BG_PALETTE.ivory;
    let curFontFamily = '';
    let hovered = false;
    let pressed = false;

    const syncVisual = (): void => {
      if (btnRoot.destroyed || bgSpr.destroyed || !textures) return;
      if (curDisabled) {
        bgSpr.texture = textures.disabled ?? textures.normal;
        content.y = 0;
        content.alpha = 0.65;
      } else {
        bgSpr.texture = pressed ? textures.pressed : hovered ? textures.hover : textures.normal;
        content.y = pressed ? 1.4 : 0;
        content.alpha = 1;
      }
    };

    btnRoot.on('pointerover', () => {
      if (curDisabled) return;
      if (!hovered) {
        hovered = true;
        syncVisual();
        opts.markDirty();
      }
    });
    btnRoot.on('pointerout', () => {
      if (hovered || pressed) {
        hovered = false;
        pressed = false;
        syncVisual();
        opts.markDirty();
      }
    });
    btnRoot.on('pointerdown', (ev: FederatedPointerEvent) => {
      if (curDisabled) return;
      ev.stopPropagation();
      if (!pressed) {
        pressed = true;
        syncVisual();
        opts.markDirty();
      }
    });
    btnRoot.on('pointerup', () => {
      if (pressed) {
        pressed = false;
        syncVisual();
        opts.markDirty();
      }
    });
    btnRoot.on('pointerupoutside', () => {
      if (pressed || hovered) {
        pressed = false;
        hovered = false;
        syncVisual();
        opts.markDirty();
      }
    });
    btnRoot.on('pointertap', (ev: FederatedPointerEvent) => {
      if (curDisabled) return;
      ev.stopPropagation();
      if (pressed) {
        pressed = false;
        syncVisual();
        opts.markDirty();
      }
      onTap();
    });

    return {
      root: btnRoot,
      update(params) {
        if (btnRoot.destroyed || bgSpr.destroyed || iconSpr.destroyed || labelNode.destroyed) {
          return;
        }
        btnRoot.position.set(params.x, params.y);

        const nextDisabled = Boolean(params.disabled);
        const needDisabled = Boolean(params.withDisabled || nextDisabled);
        const nextTexKey = `${params.kind}|${params.width}|${params.height}|${params.radius}|${needDisabled ? 1 : 0}`;
        if (nextTexKey !== curTexKey || !textures) {
          const prevBucket = texBucket;
          const nextBucket: Texture[] = [];
          textures = makeBtnTriplet(
            nextBucket,
            params.kind,
            params.width,
            params.height,
            params.radius,
            needDisabled,
          );
          texBucket = nextBucket;
          curTexKey = nextTexKey;
          // Switch bgSpr away from previous textures before destroying them.
          bgSpr.texture = nextDisabled
            ? (textures.disabled ?? textures.normal)
            : pressed
              ? textures.pressed
              : hovered
                ? textures.hover
                : textures.normal;
          clearDynamicTextures(prevBucket);
        }
        bgSpr.width = params.width;
        bgSpr.height = params.height;

        if (nextDisabled !== curDisabled) {
          curDisabled = nextDisabled;
          if (curDisabled) {
            hovered = false;
            pressed = false;
          }
        }
        if (curDisabled) {
          btnRoot.eventMode = 'none';
          btnRoot.cursor = 'default';
        } else {
          btnRoot.eventMode = 'static';
          btnRoot.cursor = 'pointer';
        }
        btnRoot.hitArea = new Rectangle(
          -params.hitPadLeft,
          -params.hitPadTop,
          params.width + params.hitPadLeft + params.hitPadRight,
          params.height + params.hitPadTop + params.hitPadBottom,
        );

        const hasTexIcon = Boolean(params.icon && !params.icon.destroyed);
        const iconSz = hasTexIcon ? (params.iconSize ?? Math.round(params.height * 0.48)) : 0;
        const hasLabel = Boolean(params.label);
        const iconGap = hasTexIcon && hasLabel ? 5 : 0;

        if (hasLabel && params.label) {
          const fontFamily = entertainmentFontFamily();
          const nextFill = curDisabled ? 0x9c9082 : params.textColor;
          if (
            curLabel !== params.label ||
            curFontSize !== params.fontSize ||
            curTextColor !== nextFill ||
            curFontFamily !== fontFamily
          ) {
            curLabel = params.label;
            curFontSize = params.fontSize;
            curTextColor = nextFill;
            curFontFamily = fontFamily;
            labelNode.style.fontFamily = fontFamily;
            labelNode.style.fontSize = params.fontSize;
            labelNode.style.fill = nextFill;
            labelNode.text = params.label;
          }
          labelNode.visible = true;
          labelNode.scale.set(1);
          const maxLabelW = Math.max(20, params.width - iconSz - iconGap - 14);
          if (labelNode.width > maxLabelW) {
            labelNode.scale.set(maxLabelW / labelNode.width);
          }
        } else {
          curLabel = undefined;
          labelNode.visible = false;
        }

        const totalW = iconSz + iconGap + (hasLabel ? labelNode.width : 0);
        const startX = Math.round((params.width - totalW) * 0.5);
        const shiftY = -1;

        if (hasTexIcon && params.icon) {
          if (iconSpr.texture !== params.icon) {
            iconSpr.texture = params.icon;
          }
          iconSpr.width = iconSz;
          iconSpr.height = iconSz;
          iconSpr.position.set(startX, Math.round((params.height - iconSz) * 0.5) + shiftY);
          iconSpr.visible = true;
        } else {
          if (iconSpr.texture !== Texture.EMPTY) {
            iconSpr.texture = Texture.EMPTY;
          }
          iconSpr.visible = false;
        }

        if (hasLabel) {
          labelNode.position.set(
            startX + iconSz + iconGap,
            Math.round((params.height - labelNode.height) * 0.5) + shiftY,
          );
        }

        syncVisual();
      },
      resetPointerState() {
        if (hovered || pressed) {
          hovered = false;
          pressed = false;
          syncVisual();
        }
      },
      disposeTextures() {
        textures = null;
        curTexKey = '';
        clearDynamicTextures(texBucket);
      },
    };
  }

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

        const fontFamily = entertainmentFontFamily();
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

  function createPersistentSugorokuItemDock(): PersistentSugorokuItemDock {
    const dockRoot = new Container();
    dockRoot.label = 'boardgame-sugoroku-item-dock';
    dockRoot.visible = false;

    const cardPanelBucket: Texture[] = [];
    const cardPanelCache = new Map<string, { tex: Texture; pad: number }>();
    let cachedSizeKey = '';

    type CardSlot = {
      root: Container;
      visual: Container;
      bgSpr: Sprite;
      goldFrame: Graphics;
      glowUnderlay: Graphics;
      iconSpr: Sprite;
      labelNode: Text;
      itemIndex: number;
      itemId: SugorokuItemId | null;
      usable: boolean;
      selected: boolean;
      hovered: boolean;
      pressed: boolean;
      curW: number;
      curH: number;
      curIconSz: number;
      curLabel: string;
      curFontSize: number;
      curFontFamily: string;
      curGlowKey: string;
    };

    const slots: CardSlot[] = [];

    const getCardPanel = (
      kind: 'normal' | 'hover',
      w: number,
      h: number,
      selected: boolean,
    ): { tex: Texture; pad: number } => {
      const sizeKey = `${w}|${h}`;
      if (sizeKey !== cachedSizeKey) {
        for (let i = 0; i < slots.length; i++) {
          if (!slots[i].bgSpr.destroyed) {
            slots[i].bgSpr.texture = Texture.EMPTY;
          }
        }
        clearDynamicTextures(cardPanelBucket);
        cardPanelCache.clear();
        cachedSizeKey = sizeKey;
      }
      const key = `${kind}|${w}|${h}|${selected ? 1 : 0}`;
      let entry = cardPanelCache.get(key);
      if (!entry) {
        entry = makePanelTex(cardPanelBucket, w, h, {
          radius: 10,
          subCard: true,
          pad: 6,
          warmHighlight: selected || kind === 'hover',
        });
        cardPanelCache.set(key, entry);
      }
      return entry;
    };

    const syncSlotVisual = (slot: CardSlot): void => {
      if (slot.root.destroyed || slot.visual.destroyed || slot.bgSpr.destroyed || !slot.itemId) {
        return;
      }
      const highlight = slot.usable && (slot.hovered || slot.selected);
      const panel = getCardPanel(highlight ? 'hover' : 'normal', slot.curW, slot.curH, slot.selected);
      if (slot.bgSpr.texture !== panel.tex) {
        slot.bgSpr.texture = panel.tex;
      }
      slot.bgSpr.position.set(-panel.pad, -panel.pad);

      slot.goldFrame.visible = highlight;
      slot.root.alpha = slot.usable ? 1 : 0.56;

      if (!slot.usable) {
        slot.visual.y = 0;
      } else if (slot.pressed) {
        slot.visual.y = 1;
      } else if (slot.hovered) {
        slot.visual.y = -4;
      } else if (slot.selected) {
        slot.visual.y = -2;
      } else {
        slot.visual.y = 0;
      }
    };

    const ensureSlot = (idx: number): CardSlot => {
      let slot = slots[idx];
      if (slot && !slot.root.destroyed) return slot;

      const cardRoot = new Container();
      const visual = new Container();
      visual.eventMode = 'none';
      cardRoot.addChild(visual);

      const bgSpr = new Sprite({ texture: Texture.EMPTY, roundPixels: true });
      bgSpr.eventMode = 'none';
      visual.addChild(bgSpr);

      const glowUnderlay = new Graphics();
      glowUnderlay.eventMode = 'none';
      visual.addChild(glowUnderlay);

      const iconSpr = new Sprite({ texture: Texture.EMPTY, roundPixels: true });
      iconSpr.eventMode = 'none';
      iconSpr.visible = false;
      visual.addChild(iconSpr);

      const labelNode = makeText('', 12, BG_PALETTE.ivoryBright, {
        bold: true,
        anchorX: 0.5,
        strokeColor: 0x1b0f06,
        strokeWidth: 2.2,
      });
      labelNode.eventMode = 'none';
      visual.addChild(labelNode);

      const goldFrame = new Graphics();
      goldFrame.eventMode = 'none';
      goldFrame.visible = false;
      visual.addChild(goldFrame);

      slot = {
        root: cardRoot,
        visual,
        bgSpr,
        goldFrame,
        glowUnderlay,
        iconSpr,
        labelNode,
        itemIndex: idx,
        itemId: null,
        usable: false,
        selected: false,
        hovered: false,
        pressed: false,
        curW: 0,
        curH: 0,
        curIconSz: 0,
        curLabel: '',
        curFontSize: 12,
        curFontFamily: '',
        curGlowKey: '',
      };

      const sRef = slot;
      cardRoot.on('pointerover', () => {
        if (!sRef.usable) return;
        if (!sRef.hovered) {
          sRef.hovered = true;
          syncSlotVisual(sRef);
          opts.markDirty();
        }
      });
      cardRoot.on('pointerout', () => {
        if (sRef.hovered || sRef.pressed) {
          sRef.hovered = false;
          sRef.pressed = false;
          syncSlotVisual(sRef);
          opts.markDirty();
        }
      });
      cardRoot.on('pointerdown', (ev: FederatedPointerEvent) => {
        if (!sRef.usable) return;
        ev.stopPropagation();
        if (!sRef.pressed) {
          sRef.pressed = true;
          syncSlotVisual(sRef);
          opts.markDirty();
        }
      });
      cardRoot.on('pointerup', () => {
        if (sRef.pressed) {
          sRef.pressed = false;
          syncSlotVisual(sRef);
          opts.markDirty();
        }
      });
      cardRoot.on('pointerupoutside', () => {
        if (sRef.pressed || sRef.hovered) {
          sRef.pressed = false;
          sRef.hovered = false;
          syncSlotVisual(sRef);
          opts.markDirty();
        }
      });
      cardRoot.on('pointertap', (ev: FederatedPointerEvent) => {
        ev.stopPropagation();
        if (
          disposed ||
          !sRef.usable ||
          !sRef.itemId ||
          overlay !== null ||
          animPhase !== 'idle' ||
          pendingMatchAction
        ) {
          return;
        }
        sRef.pressed = false;
        const itemId = sRef.itemId;
        const slotIdx = sRef.itemIndex;
        if (sugorokuItemSubPicker?.itemIndex === slotIdx) {
          opts.playSfx?.('click');
          sugorokuItemSubPicker = null;
          syncTableControls();
          opts.markDirty();
          return;
        }
        if (itemId === 'remoteDice') {
          opts.playSfx?.('click');
          sugorokuItemSubPicker = { kind: 'dice', itemIndex: slotIdx };
          syncTableControls();
          opts.markDirty();
          return;
        }
        if (itemId === 'swapPlace' || itemId === 'bananaTrap') {
          opts.playSfx?.('click');
          sugorokuItemSubPicker = { kind: 'target', itemIndex: slotIdx, itemId };
          syncTableControls();
          opts.markDirty();
          return;
        }
        triggerSugorokuUseItem(slotIdx, undefined, performance.now(), false);
      });

      slots[idx] = slot;
      dockRoot.addChild(cardRoot);
      return slot;
    };

    return {
      root: dockRoot,
      update(params) {
        if (dockRoot.destroyed) return;
        if (!params.visible || !params.snap || params.items.length === 0) {
          dockRoot.visible = false;
          for (let i = 0; i < slots.length; i++) {
            const s = slots[i];
            if (s && !s.root.destroyed) {
              s.root.visible = false;
              s.hovered = false;
              s.pressed = false;
            }
          }
          return;
        }

        dockRoot.visible = true;
        dockRoot.position.set(params.x, params.y);

        const count = params.items.length;
        const fontFamily = entertainmentFontFamily();

        for (let i = 0; i < count; i++) {
          const slot = ensureSlot(i);
          const itemId = params.items[i];
          const vis = SUGOROKU_ITEM_VISUALS[itemId];
          const usable = params.canUseAnyItem && isSugorokuItemUsable(params.snap, i);
          const selected = params.selectedIndex === i && usable;

          slot.root.visible = true;
          slot.root.position.set(i * (params.cardW + params.cardGap), 0);
          slot.itemIndex = i;
          slot.itemId = itemId;
          slot.selected = selected;

          if (slot.usable !== usable) {
            slot.usable = usable;
            if (!usable) {
              slot.hovered = false;
              slot.pressed = false;
            }
          }

          if (usable) {
            slot.root.eventMode = 'static';
            slot.root.cursor = 'pointer';
          } else {
            slot.root.eventMode = 'none';
            slot.root.cursor = 'default';
          }
          slot.root.hitArea = new Rectangle(-3, -6, params.cardW + 6, params.cardH + 10);

          const sizeChanged =
            slot.curW !== params.cardW ||
            slot.curH !== params.cardH ||
            slot.curIconSz !== params.iconSize;
          slot.curW = params.cardW;
          slot.curH = params.cardH;
          slot.curIconSz = params.iconSize;

          const glowKey = `${itemId}|${params.cardW}|${params.cardH}|${params.iconSize}`;
          if (slot.curGlowKey !== glowKey) {
            slot.curGlowKey = glowKey;
            const iconCx = Math.round(params.cardW * 0.5);
            const topAreaH = Math.max(params.iconSize + 4, params.cardH - 22);
            const iconCy = Math.round(topAreaH * 0.52);
            const discR = Math.round(params.iconSize * 0.46);
            slot.glowUnderlay.clear();
            slot.glowUnderlay
              .ellipse(iconCx, iconCy + Math.round(params.iconSize * 0.36), discR * 0.85, Math.max(3.5, discR * 0.24))
              .fill({ color: 0x090502, alpha: 0.36 })
              .circle(iconCx, iconCy, discR)
              .fill({ color: vis.accent, alpha: 0.14 })
              .circle(iconCx, iconCy, Math.round(discR * 0.66))
              .fill({ color: 0xfff0cc, alpha: 0.10 });
          }

          if (sizeChanged) {
            slot.goldFrame.clear();
            slot.goldFrame
              .roundRect(0.5, 0.5, params.cardW - 1, params.cardH - 1, 10)
              .stroke({ color: BG_PALETTE.goldBright, width: 2.0, alpha: 0.98 })
              .roundRect(2.5, 2.5, params.cardW - 5, params.cardH - 5, 8)
              .stroke({ color: 0xfff2c2, width: 0.9, alpha: 0.42 });
          }

          const iconTex = opts.uiIcon(vis.iconKey);
          if (iconTex && !iconTex.destroyed) {
            if (slot.iconSpr.texture !== iconTex) {
              slot.iconSpr.texture = iconTex;
            }
            const topAreaH = Math.max(params.iconSize + 4, params.cardH - 22);
            slot.iconSpr.width = params.iconSize;
            slot.iconSpr.height = params.iconSize;
            slot.iconSpr.position.set(
              Math.round((params.cardW - params.iconSize) * 0.5),
              Math.round((topAreaH - params.iconSize) * 0.52),
            );
            slot.iconSpr.visible = true;
          } else {
            if (slot.iconSpr.texture !== Texture.EMPTY) {
              slot.iconSpr.texture = Texture.EMPTY;
            }
            slot.iconSpr.visible = false;
          }

          const nextLabel = t(vis.shortKey);
          if (
            slot.curLabel !== nextLabel ||
            slot.curFontSize !== params.labelFontSize ||
            slot.curFontFamily !== fontFamily
          ) {
            slot.curLabel = nextLabel;
            slot.curFontSize = params.labelFontSize;
            slot.curFontFamily = fontFamily;
            slot.labelNode.style.fontFamily = fontFamily;
            slot.labelNode.style.fontSize = params.labelFontSize;
            slot.labelNode.text = nextLabel;
          }
          slot.labelNode.scale.set(1);
          const maxLblW = Math.max(24, params.cardW - 8);
          if (slot.labelNode.width > maxLblW) {
            slot.labelNode.scale.set(maxLblW / slot.labelNode.width);
          }
          slot.labelNode.position.set(
            Math.round(params.cardW * 0.5),
            params.cardH - Math.ceil(slot.labelNode.height) - 5,
          );

          syncSlotVisual(slot);
        }

        for (let i = count; i < slots.length; i++) {
          const s = slots[i];
          if (s && !s.root.destroyed) {
            s.root.visible = false;
            s.hovered = false;
            s.pressed = false;
            s.itemId = null;
          }
        }
      },
      resetPointerState() {
        for (let i = 0; i < slots.length; i++) {
          const s = slots[i];
          if (s && (s.hovered || s.pressed)) {
            s.hovered = false;
            s.pressed = false;
            syncSlotVisual(s);
          }
        }
      },
      dispose() {
        for (let i = 0; i < slots.length; i++) {
          if (!slots[i].bgSpr.destroyed) {
            slots[i].bgSpr.texture = Texture.EMPTY;
          }
        }
        slots.length = 0;
        clearContainer(dockRoot);
        clearDynamicTextures(cardPanelBucket);
        cardPanelCache.clear();
        cachedSizeKey = '';
      },
    };
  }

  function createPersistentSugorokuSubPicker(): PersistentSugorokuSubPicker {
    const pickerRoot = new Container();
    pickerRoot.label = 'boardgame-sugoroku-sub-picker';
    pickerRoot.visible = false;
    pickerRoot.eventMode = 'none';
    pickerRoot.on('pointertap', (ev: FederatedPointerEvent) => ev.stopPropagation());

    const panelTexBucket: Texture[] = [];
    const panelTexCache = new Map<string, { tex: Texture; pad: number }>();
    const btnTexBucket: Texture[] = [];
    const btnTexCache = new Map<string, ButtonTexTriplet>();
    let lastRenderSig = '';

    const getCachedPanelTex = (w: number, h: number): { tex: Texture; pad: number } => {
      const key = `${w}|${h}`;
      let entry = panelTexCache.get(key);
      if (!entry) {
        entry = makePanelTex(panelTexBucket, w, h, {
          radius: 12,
          subCard: true,
          pad: 7,
        });
        panelTexCache.set(key, entry);
      }
      return entry;
    };

    const getCachedBtnTriplet = (
      kind: TextureButtonKind,
      w: number,
      h: number,
      r: number,
    ): ButtonTexTriplet => {
      const key = `${kind}|${w}|${h}|${r}`;
      let entry = btnTexCache.get(key);
      if (!entry) {
        entry = makeBtnTriplet(btnTexBucket, kind, w, h, r);
        btnTexCache.set(key, entry);
      }
      return entry;
    };

    return {
      root: pickerRoot,
      update(params) {
        if (pickerRoot.destroyed) return;
        const { picker, snap, goalIndex, W, inset, usableW, isLandscape, anchorBottomY, minTopY } =
          params;
        if (!picker || !snap) {
          if (pickerRoot.visible) {
            pickerRoot.visible = false;
            pickerRoot.eventMode = 'none';
            clearContainer(pickerRoot);
            lastRenderSig = '';
          }
          return;
        }

        const padX = 12;
        const padY = 9;
        const headerH = 24;
        const contentGap = 8;

        if (picker.kind === 'dice') {
          const btnSize = isLandscape ? 36 : usableW < 350 ? 32 : 36;
          const btnGap = isLandscape ? 8 : 6;
          const rowW = btnSize * 6 + btnGap * 5;
          const panelW = Math.min(usableW - 16, Math.max(244, rowW + padX * 2));
          const panelH = padY * 2 + headerH + contentGap + btnSize;
          const px = Math.round(
            clamp(inset.left + (usableW - panelW) * 0.5, inset.left + 8, W - inset.right - panelW - 8),
          );
          const py = Math.round(Math.max(minTopY, anchorBottomY - panelH));

          const titleStr = t('boardgame.sugoroku.table.pickDiceTitle');
          const cancelStr = t('common.cancel');
          const sig = `dice|${picker.itemIndex}|${panelW}|${panelH}|${btnSize}|${btnGap}|${titleStr}|${cancelStr}`;

          pickerRoot.visible = true;
          pickerRoot.position.set(px, py);
          if (sig === lastRenderSig) return;
          lastRenderSig = sig;

          clearContainer(pickerRoot);
          pickerRoot.eventMode = 'static';
          pickerRoot.hitArea = new Rectangle(0, 0, panelW, panelH);

          const panel = getCachedPanelTex(panelW, panelH);
          const panelSpr = new Sprite({ texture: panel.tex, roundPixels: true });
          panelSpr.position.set(-panel.pad, -panel.pad);
          panelSpr.eventMode = 'none';
          pickerRoot.addChild(panelSpr);

          const titleNode = makeText(titleStr, 13, BG_PALETTE.goldBright, { bold: true });
          titleNode.position.set(padX, padY + Math.round((headerH - titleNode.height) * 0.5));
          pickerRoot.addChild(titleNode);

          const cancelW = 54;
          const cancelH = 22;
          const cancelBtn = createTextureButton({
            markDirty: opts.markDirty,
            width: cancelW,
            height: cancelH,
            textures: getCachedBtnTriplet('walnut', cancelW, cancelH, 11),
            label: cancelStr,
            fontSize: 11,
            textColor: BG_PALETTE.ivorySoft,
            onTap: () => {
              opts.playSfx?.('click');
              sugorokuItemSubPicker = null;
              syncTableControls();
              opts.markDirty();
            },
          });
          cancelBtn.position.set(panelW - padX - cancelW, padY + Math.round((headerH - cancelH) * 0.5));
          pickerRoot.addChild(cancelBtn);

          const startX = Math.round((panelW - rowW) * 0.5);
          const rowY = padY + headerH + contentGap;
          const diceTriplet = getCachedBtnTriplet(
            'gold',
            btnSize,
            btnSize,
            Math.round(btnSize * 0.5),
          );
          for (let d = 1; d <= 6; d++) {
            const chosen = d;
            const itemIndex = picker.itemIndex;
            const btn = createTextureButton({
              markDirty: opts.markDirty,
              width: btnSize,
              height: btnSize,
              textures: diceTriplet,
              label: String(chosen),
              fontSize: 15,
              textColor: BG_PALETTE.inkGoldBtn,
              onTap: () => {
                triggerSugorokuUseItem(itemIndex, { chosenDice: chosen }, performance.now(), true);
              },
            });
            btn.position.set(startX + (d - 1) * (btnSize + btnGap), rowY);
            pickerRoot.addChild(btn);
          }
          return;
        }

        // Target opponent picker (swapPlace / bananaTrap)
        const opponents = snap.seats.filter((s) => s.seat !== 0);
        if (opponents.length === 0) {
          pickerRoot.visible = false;
          pickerRoot.eventMode = 'none';
          clearContainer(pickerRoot);
          lastRenderSig = '';
          return;
        }

        const btnGap = 7;
        const maxPanelW = Math.min(isLandscape ? 440 : usableW - 16, usableW - 16);
        const btnW = Math.min(
          128,
          Math.max(
            82,
            Math.floor((maxPanelW - padX * 2 - btnGap * (opponents.length - 1)) / opponents.length),
          ),
        );
        const btnH = 44;
        const rowW = opponents.length * btnW + Math.max(0, opponents.length - 1) * btnGap;
        const panelW = Math.min(maxPanelW, Math.max(220, rowW + padX * 2));
        const panelH = padY * 2 + headerH + contentGap + btnH;
        const px = Math.round(
          clamp(inset.left + (usableW - panelW) * 0.5, inset.left + 8, W - inset.right - panelW - 8),
        );
        const py = Math.round(Math.max(minTopY, anchorBottomY - panelH));

        const titleStr = t('boardgame.sugoroku.table.pickTargetTitle');
        const cancelStr = t('common.cancel');
        const oppSig = opponents
          .map((o) => `${o.seat}:${seatDisplayName(o)}:${o.tileIndex}:${o.colorIndex}`)
          .join(',');
        const sig = `target|${picker.itemIndex}|${picker.itemId}|${panelW}|${panelH}|${btnW}|${goalIndex}|${titleStr}|${cancelStr}|${oppSig}`;

        pickerRoot.visible = true;
        pickerRoot.position.set(px, py);
        if (sig === lastRenderSig) return;
        lastRenderSig = sig;

        clearContainer(pickerRoot);
        pickerRoot.eventMode = 'static';
        pickerRoot.hitArea = new Rectangle(0, 0, panelW, panelH);

        const panel = getCachedPanelTex(panelW, panelH);
        const panelSpr = new Sprite({ texture: panel.tex, roundPixels: true });
        panelSpr.position.set(-panel.pad, -panel.pad);
        panelSpr.eventMode = 'none';
        pickerRoot.addChild(panelSpr);

        const titleNode = makeText(titleStr, 13, BG_PALETTE.goldBright, { bold: true });
        titleNode.position.set(padX, padY + Math.round((headerH - titleNode.height) * 0.5));
        pickerRoot.addChild(titleNode);

        const cancelW = 54;
        const cancelH = 22;
        const cancelBtn = createTextureButton({
          markDirty: opts.markDirty,
          width: cancelW,
          height: cancelH,
          textures: getCachedBtnTriplet('walnut', cancelW, cancelH, 11),
          label: cancelStr,
          fontSize: 11,
          textColor: BG_PALETTE.ivorySoft,
          onTap: () => {
            opts.playSfx?.('click');
            sugorokuItemSubPicker = null;
            syncTableControls();
            opts.markDirty();
          },
        });
        cancelBtn.position.set(panelW - padX - cancelW, padY + Math.round((headerH - cancelH) * 0.5));
        pickerRoot.addChild(cancelBtn);

        const startX = Math.round((panelW - rowW) * 0.5);
        const rowY = padY + headerH + contentGap;
        const targetTriplet = getCachedBtnTriplet('walnut', btnW, btnH, 9);
        const vis = SUGOROKU_ITEM_VISUALS[picker.itemId];

        for (let i = 0; i < opponents.length; i++) {
          const opp = opponents[i];
          const tStyle = teamStyleOf(opp.colorIndex);
          const itemIndex = picker.itemIndex;
          const cell = new Container();
          cell.position.set(startX + i * (btnW + btnGap), rowY);
          cell.eventMode = 'static';
          cell.cursor = 'pointer';
          cell.hitArea = new Rectangle(0, 0, btnW, btnH);

          const bgSpr = new Sprite({ texture: targetTriplet.normal, roundPixels: true });
          bgSpr.width = btnW;
          bgSpr.height = btnH;
          bgSpr.eventMode = 'none';
          cell.addChild(bgSpr);

          const accentRing = new Graphics();
          accentRing
            .roundRect(0.5, 0.5, btnW - 1, btnH - 1, 9)
            .stroke({ color: vis.accent, width: 1.4, alpha: 0.78 });
          accentRing.eventMode = 'none';
          cell.addChild(accentRing);

          const content = new Container();
          content.eventMode = 'none';
          cell.addChild(content);

          const avSz = 28;
          if (opp.profile) {
            const av = createPortraitFrame({
              size: avSz,
              role: opp.profile.role,
              gender: opp.profile.gender,
              expression: 'smile',
              portraitTexture: opts.portraitTexture,
              shape: 'rounded',
              borderColor: tStyle.main,
              borderWidth: 1.8,
              bgColor: BG_PALETTE.plateBg,
            });
            av.position.set(6, Math.round((btnH - avSz) * 0.5) - 1);
            content.addChild(av);
          }

          const textX = 6 + avSz + 6;
          const maxTW = Math.max(30, btnW - textX - 5);
          const nameNode = makeText(seatDisplayName(opp), 12, BG_PALETTE.ivoryBright, { bold: true });
          if (nameNode.width > maxTW) nameNode.scale.set(maxTW / nameNode.width);
          nameNode.position.set(textX, 6);
          nameNode.eventMode = 'none';
          content.addChild(nameNode);

          const progStr = t('boardgame.sugoroku.table.tileProgress', {
            cur: opp.tileIndex,
            goal: goalIndex,
          });
          const progNode = makeText(progStr, 10.5, BG_PALETTE.goldWarm, { bold: true });
          if (progNode.width > maxTW) progNode.scale.set(maxTW / progNode.width);
          progNode.position.set(textX, btnH - progNode.height - 7);
          progNode.eventMode = 'none';
          content.addChild(progNode);

          let cellHovered = false;
          let cellPressed = false;
          const syncCell = (): void => {
            if (cell.destroyed || bgSpr.destroyed) return;
            bgSpr.texture = cellPressed
              ? targetTriplet.pressed
              : cellHovered
                ? targetTriplet.hover
                : targetTriplet.normal;
            content.y = cellPressed ? 1.2 : 0;
            accentRing.alpha = cellHovered ? 1 : 0.72;
          };

          cell.on('pointerover', () => {
            cellHovered = true;
            syncCell();
            opts.markDirty();
          });
          cell.on('pointerout', () => {
            cellHovered = false;
            cellPressed = false;
            syncCell();
            opts.markDirty();
          });
          cell.on('pointerdown', (ev: FederatedPointerEvent) => {
            ev.stopPropagation();
            cellPressed = true;
            syncCell();
            opts.markDirty();
          });
          cell.on('pointerup', () => {
            cellPressed = false;
            syncCell();
            opts.markDirty();
          });
          cell.on('pointerupoutside', () => {
            cellPressed = false;
            cellHovered = false;
            syncCell();
            opts.markDirty();
          });
          cell.on('pointertap', (ev: FederatedPointerEvent) => {
            ev.stopPropagation();
            cellPressed = false;
            triggerSugorokuUseItem(itemIndex, { targetSeat: opp.seat }, performance.now(), false);
          });

          pickerRoot.addChild(cell);
        }
      },
      dispose() {
        lastRenderSig = '';
        clearContainer(pickerRoot);
        clearDynamicTextures(panelTexBucket);
        panelTexCache.clear();
        clearDynamicTextures(btnTexBucket);
        btnTexCache.clear();
      },
    };
  }

  function createPersistentSugorokuHeadCallout(): PersistentSugorokuHeadCallout {
    const calloutRoot = new Container();
    calloutRoot.label = 'boardgame-sugoroku-head-callout';
    calloutRoot.eventMode = 'none';
    calloutRoot.visible = false;

    const bgGfx = new Graphics();
    bgGfx.eventMode = 'none';
    calloutRoot.addChild(bgGfx);

    const labelNode = makeText('', 21, 0xfff8e6, {
      bold: true,
      anchorX: 0.5,
      anchorY: 0.5,
      strokeColor: 0x1a0c04,
      strokeWidth: 3.4,
    });
    labelNode.eventMode = 'none';
    calloutRoot.addChild(labelNode);

    let curKey = '';
    let curW = 0;
    let curH = 0;
    let placedKey = '';
    let placedTopY = 0;
    let lastX = Number.NaN;
    let lastY = Number.NaN;
    let lastScale = Number.NaN;
    let lastAlpha = Number.NaN;

    return {
      root: calloutRoot,
      sync(params) {
        if (calloutRoot.destroyed || bgGfx.destroyed || labelNode.destroyed) return false;
        const { visible, key, text, anchor, H, inset, usableW, isLandscape, toolbarBottom, avSize } =
          params;
        const { bubbleRects } = params;
        if (!visible || !text || anchor.alpha <= 0.005) {
          if (calloutRoot.visible) {
            calloutRoot.visible = false;
            return true;
          }
          return false;
        }

        const shortL = isLandscape && H < 460;
        const narrowP = !isLandscape && usableW < 350;
        const fontSize = isLandscape ? (shortL ? 17.5 : 21) : narrowP ? 17 : 19;
        const pillH = isLandscape ? (shortL ? 42 : 50) : narrowP ? 44 : 48;
        const maxPillW = Math.max(
          160,
          isLandscape
            ? Math.min(shortL ? 480 : 560, usableW - (shortL ? 28 : 36))
            : usableW - 20,
        );
        const fontFamily = entertainmentFontFamily();
        const renderKey = `${key}|${anchor.accentColor}|${maxPillW}|${pillH}|${fontSize}|${fontFamily}`;

        let changed = false;
        if (renderKey !== curKey) {
          curKey = renderKey;
          changed = true;

          labelNode.style.fontFamily = fontFamily;
          labelNode.style.fontSize = fontSize;
          labelNode.text = text;
          labelNode.scale.set(1);

          const sidePad = isLandscape ? (shortL ? 32 : 38) : narrowP ? 30 : 34;
          const maxTextW = Math.max(80, maxPillW - sidePad * 2);
          if (labelNode.width > maxTextW) {
            labelNode.scale.set(maxTextW / labelNode.width);
          }

          curW = Math.min(maxPillW, Math.ceil(labelNode.width + sidePad * 2));
          curH = pillH;
          const rad = Math.round(pillH * 0.5);

          bgGfx.clear();
          // Soft bottom drop shadow
          bgGfx
            .roundRect(0, 4, curW, curH, rad)
            .fill({ color: 0x070402, alpha: 0.48 });
          // Deep walnut capsule fill + subtle upper warm sheen
          bgGfx
            .roundRect(0, 0, curW, curH, rad)
            .fill({ color: 0x1d130b, alpha: 0.96 });
          bgGfx
            .roundRect(2.5, 2.5, Math.max(4, curW - 5), Math.round(curH * 0.46), Math.max(2, rad - 2.5))
            .fill({ color: 0x3d2a18, alpha: 0.36 });
          // Double high-contrast champagne-gold border
          bgGfx
            .roundRect(0.8, 0.8, curW - 1.6, curH - 1.6, Math.max(2, rad - 0.8))
            .stroke({ color: BG_PALETTE.goldBright, width: 2.2, alpha: 0.98 });
          bgGfx
            .roundRect(3.6, 3.6, Math.max(4, curW - 7.2), Math.max(4, curH - 7.2), Math.max(2, rad - 3.6))
            .stroke({ color: 0xffeec2, width: 1.0, alpha: 0.36 });

          // Symmetrical accent diamond stars flanking the centered title
          const starInset = Math.round(sidePad * 0.52);
          const cy = curH * 0.5;
          const dr = shortL || narrowP ? 5.6 : 6.6;
          const ir = dr * 0.42;
          for (const cx of [starInset, curW - starInset]) {
            bgGfx
              .moveTo(cx, cy - dr)
              .lineTo(cx + dr, cy)
              .lineTo(cx, cy + dr)
              .lineTo(cx - dr, cy)
              .closePath()
              .fill({ color: anchor.accentColor, alpha: 1 })
              .stroke({ color: 0x241205, width: 1.4, alpha: 0.92 });
            bgGfx
              .moveTo(cx, cy - ir)
              .lineTo(cx + ir, cy)
              .lineTo(cx, cy + ir)
              .lineTo(cx - ir, cy)
              .closePath()
              .fill({ color: 0xfff8e6, alpha: 0.94 });
          }

          labelNode.position.set(curW * 0.5, curH * 0.5 - 0.5);
          // Pivot at exact capsule center so pop-in scale blooms cleanly in place
          calloutRoot.pivot.set(Math.round(curW * 0.5), Math.round(curH * 0.5));
        }

        const effScale = clamp(anchor.scale, 0.4, 1.35);
        const effAlpha = clamp(anchor.alpha, 0, 1);
        const px = Math.round(inset.left + usableW * 0.5);
        // Placed once per callout, so a bubble that ends does not make it jump
        const nextPlacedKey = `${renderKey}|${usableW}|${H}`;
        if (nextPlacedKey !== placedKey) {
          placedKey = nextPlacedKey;
          const baseTopY = isLandscape
            ? shortL
              ? toolbarBottom + 6
              : Math.max(toolbarBottom + 12, Math.round(H * 0.115))
            : Math.min(toolbarBottom + avSize + 34, Math.round(H * 0.24));
          const maxTopY = Math.max(baseTopY, Math.round(H * 0.36));
          const left = px - curW * 0.5;
          placedTopY = baseTopY;
          for (let pass = 0; pass < bubbleRects.length; pass++) {
            const hit = bubbleRects.find(
              (r) =>
                left < r.x + r.w &&
                left + curW > r.x &&
                placedTopY < r.y + r.h &&
                placedTopY + curH > r.y,
            );
            if (!hit) break;
            placedTopY = Math.min(maxTopY, hit.y + hit.h + 8);
          }
        }
        const py = Math.round(placedTopY + curH * 0.5);

        if (!calloutRoot.visible) {
          calloutRoot.visible = true;
          changed = true;
        }
        if (px !== lastX || py !== lastY) {
          lastX = px;
          lastY = py;
          calloutRoot.position.set(px, py);
          changed = true;
        }
        if (Math.abs(effScale - lastScale) > 0.002) {
          lastScale = effScale;
          calloutRoot.scale.set(effScale);
          changed = true;
        }
        if (Math.abs(effAlpha - lastAlpha) > 0.002) {
          lastAlpha = effAlpha;
          calloutRoot.alpha = effAlpha;
          changed = true;
        }

        return changed;
      },
      hide() {
        placedKey = '';
        if (!calloutRoot.destroyed && calloutRoot.visible) {
          calloutRoot.visible = false;
          return true;
        }
        return false;
      },
      dispose() {
        curKey = '';
        curW = 0;
        curH = 0;
        lastX = Number.NaN;
        lastY = Number.NaN;
        lastScale = Number.NaN;
        lastAlpha = Number.NaN;
        clearContainer(calloutRoot);
      },
    };
  }

  function hideSugorokuHeadCallout(): boolean {
    lastSugorokuCalloutSfxKey = null;
    return sugorokuHeadCallout ? sugorokuHeadCallout.hide() : false;
  }

  function resetTableControlsPointerState(): void {
    speedControl?.resetPointerState();
    autoControl?.resetPointerState();
    rulesControl?.resetPointerState();
    abandonControl?.resetPointerState();
    exitControl?.resetPointerState();
    sugorokuItemDock?.resetPointerState();
  }

  function handleOpenRules(): void {
    if (disposed || screen !== 'table' || !hasActiveMatch() || overlay !== null) return;
    opts.playSfx?.('click');
    openOverlay({ kind: 'rules' });
  }

  function handleRequestAbandon(): void {
    if (disposed || screen !== 'table' || !hasActiveMatch() || overlay !== null || pendingMatchAction) {
      return;
    }
    if (isMatchEnded()) return;
    opts.playSfx?.('click');
    openOverlay({ kind: 'quitConfirm' });
  }

  function handleExitFromTable(): void {
    if (disposed || screen !== 'table' || !hasActiveMatch() || overlay !== null) return;
    opts.playSfx?.('click');
    clearAllPresentations(true);
    flushBeforeExit();
    opts.onExit();
  }

  function handleToggleSpeed(): void {
    if (disposed || screen !== 'table' || !hasActiveMatch() || overlay !== null) return;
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
    if (disposed || screen !== 'table' || !hasActiveMatch() || overlay !== null) return;
    opts.playSfx?.('click');
    autoPlay = !autoPlay;
    hoveredPieceId = null;
    if (autoPlay && sugorokuItemSubPicker !== null) {
      sugorokuItemSubPicker = null;
    }
    syncTableControls();

    if (animPhase === 'idle' && openingAnim === null && victoryCue === null) {
      const now = performance.now();
      if (sugorokuMatch) {
        const snap = sugorokuMatch.getSnapshot();
        const isHumanTurn = Boolean(snap.seats[snap.turnSeat]?.isHuman);
        syncSugoroku3dState();
        if (isHumanTurn) {
          scheduleNextSugorokuStep(snap, now);
          rebuildScreen();
        } else if (nextStepAt === 0 && snap.phase !== 'match_end') {
          scheduleNextSugorokuStep(snap, now);
        }
      } else if (match) {
        const snap = match.getSnapshot();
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
    if (!rulesControl || rulesControl.root.destroyed) {
      rulesControl?.disposeTextures();
      rulesControl = createPersistentCanvasBtn(handleOpenRules);
      tableControlsLayer.addChild(rulesControl.root);
    }
    if (!abandonControl || abandonControl.root.destroyed) {
      abandonControl?.disposeTextures();
      abandonControl = createPersistentCanvasBtn(handleRequestAbandon);
      tableControlsLayer.addChild(abandonControl.root);
    }
    if (!exitControl || exitControl.root.destroyed) {
      exitControl?.disposeTextures();
      exitControl = createPersistentCanvasBtn(handleExitFromTable);
      tableControlsLayer.addChild(exitControl.root);
    }
    if (!sugorokuItemDock || sugorokuItemDock.root.destroyed) {
      sugorokuItemDock?.dispose();
      sugorokuItemDock = createPersistentSugorokuItemDock();
      tableControlsLayer.addChild(sugorokuItemDock.root);
    }
    if (!sugorokuSubPickerControl || sugorokuSubPickerControl.root.destroyed) {
      sugorokuSubPickerControl?.dispose();
      sugorokuSubPickerControl = createPersistentSugorokuSubPicker();
      tableControlsLayer.addChild(sugorokuSubPickerControl.root);
    }
    if (!sugorokuHeadCallout || sugorokuHeadCallout.root.destroyed) {
      sugorokuHeadCallout?.dispose();
      sugorokuHeadCallout = createPersistentSugorokuHeadCallout();
      tableControlsLayer.addChild(sugorokuHeadCallout.root);
    }
  }

  function syncTableControls(): void {
    if (disposed || screen !== 'table' || !hasActiveMatch()) {
      tableControlsLayer.visible = false;
      sugoroku3d?.setTargetSeats([], 0);
      hideSugorokuHeadCallout();
      resetTableControlsPointerState();
      return;
    }

    ensureTableControls();
    tableControlsLayer.visible = true;

    const activePlayerCount = sugorokuMatch
      ? sugorokuMatch.getSnapshot().playerCount
      : match!.getSnapshot().playerCount;
    const matchEnded = isMatchEnded();
    const metrics = computeLayoutMetrics();
    const { W, H, inset, isLandscape } = metrics;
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
    } else if (activePlayerCount === 4) {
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

    const toolbar = computeTableToolbarLayout(metrics);
    const halfGap = Math.floor(toolbar.toolGap * 0.5);
    const abandonDisabled = matchEnded || pendingMatchAction;

    rulesControl!.update({
      x: toolbar.rulesX,
      y: toolbar.toolTopY,
      width: toolbar.rulesW,
      height: toolbar.toolBtnH,
      radius: toolbar.toolRadius,
      kind: 'walnut',
      label: toolbar.compactToolbar ? undefined : t('boardgame.rules'),
      icon: opts.uiIcon('boardgame-rules'),
      iconSize: toolbar.toolIconSz,
      fontSize: toolbar.toolFont,
      textColor: BG_PALETTE.ivory,
      disabled: false,
      withDisabled: false,
      hitPadLeft: 6,
      hitPadRight: halfGap,
      hitPadTop: 6,
      hitPadBottom: 4,
    });
    abandonControl!.update({
      x: toolbar.abandonX,
      y: toolbar.toolTopY,
      width: toolbar.abandonW,
      height: toolbar.toolBtnH,
      radius: toolbar.toolRadius,
      kind: 'crimson',
      label: toolbar.compactToolbar ? undefined : t('boardgame.table.abandon'),
      icon: opts.uiIcon('boardgame-abandon'),
      iconSize: toolbar.toolIconSz,
      fontSize: toolbar.toolFont,
      textColor: 0xfff0e6,
      disabled: abandonDisabled,
      withDisabled: true,
      hitPadLeft: halfGap,
      hitPadRight: halfGap,
      hitPadTop: 6,
      hitPadBottom: 4,
    });
    exitControl!.update({
      x: toolbar.exitX,
      y: toolbar.toolTopY,
      width: toolbar.exitW,
      height: toolbar.toolBtnH,
      radius: toolbar.toolRadius,
      kind: 'walnut',
      label: toolbar.compactToolbar ? undefined : t('boardgame.exit'),
      icon: opts.uiIcon('house-exit'),
      iconSize: toolbar.toolIconSz,
      fontSize: toolbar.toolFont,
      textColor: BG_PALETTE.ivory,
      disabled: false,
      withDisabled: false,
      hitPadLeft: halfGap,
      hitPadRight: 6,
      hitPadTop: 6,
      hitPadBottom: 4,
    });

    // Persistent Sugoroku Nano Banana item card dock & sub-picker
    if (sugorokuMatch) {
      const liveSnap = sugorokuMatch.getSnapshot();
      const isHumanTurnReady = canHumanRollSugoroku(liveSnap) && overlay === null;
      const canUseAnyItem = isHumanTurnReady && !liveSnap.seats[0].itemUsedThisTurn;

      if (
        sugorokuItemSubPicker !== null &&
        (!canUseAnyItem || !isSugorokuItemUsable(liveSnap, sugorokuItemSubPicker.itemIndex))
      ) {
        sugorokuItemSubPicker = null;
      }

      if (sugorokuItemSubPicker?.kind === 'target') {
        sugoroku3d?.setTargetSeats(
          liveSnap.seats.filter((s) => s.seat !== 0).map((s) => s.seat),
          SUGOROKU_ITEM_VISUALS[sugorokuItemSubPicker.itemId].accent,
        );
      } else {
        sugoroku3d?.setTargetSeats([], 0);
      }

      const items = shownSugorokuHand(liveSnap);
      const common = computeTableCommonLayout(metrics);
      const dockMetrics = computeSugorokuItemDockMetrics(metrics, common, items.length);

      sugorokuItemDock!.update({
        visible: items.length > 0 && liveSnap.phase !== 'match_end',
        snap: liveSnap,
        items,
        canUseAnyItem,
        selectedIndex: sugorokuItemSubPicker ? sugorokuItemSubPicker.itemIndex : null,
        x: dockMetrics.x,
        y: dockMetrics.y,
        cardW: dockMetrics.cardW,
        cardH: dockMetrics.cardH,
        cardGap: dockMetrics.cardGap,
        iconSize: dockMetrics.iconSize,
        labelFontSize: dockMetrics.labelFontSize,
      });

      sugorokuSubPickerControl!.update({
        picker: items.length > 0 ? sugorokuItemSubPicker : null,
        snap: liveSnap,
        goalIndex: sugorokuGoalIndex(liveSnap.courseLength),
        W: metrics.W,
        inset: metrics.inset,
        usableW: metrics.usableW,
        isLandscape: metrics.isLandscape,
        anchorBottomY: dockMetrics.y - 8,
        minTopY: common.toolbarBottom + 8,
      });
      if (overlay !== null || animPhase !== 'sugoroku_steps') {
        hideSugorokuHeadCallout();
      }
    } else {
      sugoroku3d?.setTargetSeats([], 0);
      hideSugorokuHeadCallout();
      sugorokuItemDock?.update({
        visible: false,
        snap: null,
        items: [],
        canUseAnyItem: false,
        selectedIndex: null,
        x: 0,
        y: 0,
        cardW: 64,
        cardH: 74,
        cardGap: 8,
        iconSize: 40,
        labelFontSize: 11.5,
      });
      sugorokuSubPickerControl?.update({
        picker: null,
        snap: null,
        goalIndex: 0,
        W: metrics.W,
        inset: metrics.inset,
        usableW: metrics.usableW,
        isLandscape: metrics.isLandscape,
        anchorBottomY: 0,
        minTopY: 0,
      });
    }
  }

  // ── Overlay lifecycle ────────────────────────────────────────────────────

  function openOverlay(next: Exclude<OverlayState, null>): void {
    if (openingAnim !== null) {
      finishOpeningPresentation(performance.now());
    }
    const wasOpen = overlay !== null;
    overlay = next;
    if (sugorokuItemSubPicker !== null) {
      sugorokuItemSubPicker = null;
    }
    resetTableControlsPointerState();
    syncTableControls();
    rebuildOverlay();
    opts.markDirty();
    if (!wasOpen) opts.onOverlayChange?.(true);
  }

  function openStats(tab: BoardGameId, page: EntertainmentStatsPage = 'overview'): void {
    opts.playSfx?.('click');
    statsScrollY = 0;
    openOverlay({ kind: 'stats', tab, page });
  }

  function dismissOverlay(fromRoute = false): void {
    if (overlay === null) return;
    overlay = null;
    syncTableControls();
    rebuildOverlay();
    opts.markDirty();
    if (!fromRoute) opts.onOverlayChange?.(false);
  }

  // ── Opening & Victory Presentation Sequences ─────────────────────────────

  function clearAllPresentations(stop3d = true): void {
    openingAnim = null;
    pendingGreet = null;
    pendingSugorokuGreet = null;
    victoryCue = null;
    finalResultHandle?.dispose();
    finalResultHandle = null;
    finalResultAnimStartAt = 0;
    finalResultAnimSkipped = false;
    finalResultRevealedRanks.clear();
    hideSugorokuHeadCallout();
    clearPresentationLayer();
    if (stop3d) {
      table3d?.stopOpeningAnimation();
      table3d?.stopVictoryCelebration();
      sugoroku3d?.stopOpeningAnimation();
      sugoroku3d?.stopVictoryCelebration();
    }
  }

  function buildOpeningPresentationNodes(startedAt: number, durationMs: number): OpeningAnimState | null {
    if (disposed || !hasActiveMatch()) return null;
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
    const bannerTitleStr = sugorokuMatch
      ? t('boardgame.sugoroku.table.matchStartBanner')
      : t('boardgame.table.matchStartBanner');
    const titleNode = makeText(bannerTitleStr, titleFont, 0xffe9a8, {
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

    let subStr: string;
    if (sugorokuMatch) {
      const sSnap = sugorokuMatch.getSnapshot();
      const modeLabel =
        sSnap.playerCount === 2 ? t('boardgame.lobby.mode2p') : t('boardgame.lobby.mode4p');
      const courseLabel =
        sSnap.courseLength === 'short'
          ? t('boardgame.sugoroku.lobby.courseShort')
          : t('boardgame.sugoroku.lobby.courseStandard');
      const finishLabel =
        sSnap.finishRule === 'exact'
          ? t('boardgame.sugoroku.lobby.finishExact')
          : t('boardgame.sugoroku.lobby.finishOvershoot');
      const firstTurnLabel = t('boardgame.sugoroku.table.firstTurnTag', {
        color: t('boardgame.lobby.seatRed'),
      });
      subStr = `${modeLabel} · ${courseLabel} · ${finishLabel} · ${firstTurnLabel}`;
    } else {
      const lSnap = match!.getSnapshot();
      const modeLabel =
        lSnap.playerCount === 2 ? t('boardgame.lobby.mode2p') : t('boardgame.lobby.mode4p');
      const ruleLabel =
        lSnap.takeoffRule === 'sixOnly'
          ? t('boardgame.lobby.takeoff6')
          : t('boardgame.lobby.takeoff56');
      const firstTurnLabel = t('boardgame.table.firstTurnTag', {
        color: t('boardgame.lobby.seatRed'),
      });
      subStr = `${modeLabel} · ${ruleLabel} · ${firstTurnLabel}`;
    }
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
    if (disposed || !hasActiveMatch()) return;
    const durationMs = speedMultiplier === 2 ? 950 : 1300;
    if (sugorokuMatch) {
      sugoroku3d?.startOpeningAnimation(speedMultiplier);
    } else {
      table3d?.startOpeningAnimation(speedMultiplier);
    }
    opts.playSfx?.('matchStart');
    openingAnim = buildOpeningPresentationNodes(now, durationMs);
    applyOpeningPresentationFrame(now);
  }

  function finishOpeningPresentation(now: number): void {
    if (!openingAnim) return;
    openingAnim = null;
    clearPresentationLayer();
    table3d?.stopOpeningAnimation();
    sugoroku3d?.stopOpeningAnimation();

    const greet = pendingGreet;
    const sGreet = pendingSugorokuGreet;
    pendingGreet = null;
    pendingSugorokuGreet = null;

    if (sugorokuMatch) {
      const snap = sugorokuMatch.getSnapshot();
      if (sGreet && snap.phase !== 'match_end') {
        triggerSugorokuSpeech(sGreet.seat, sGreet.event, sGreet.expression, now);
      }
      syncSugoroku3dState();
      if (snap.phase !== 'match_end') {
        scheduleNextSugorokuStep(snap, now);
      }
      rebuildScreen();
      opts.markDirty();
    } else if (match) {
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
    if (disposed || !hasActiveMatch()) return null;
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
    if (disposed || !hasActiveMatch()) return;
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
      if (sugorokuMatch) {
        const snap = sugorokuMatch.getSnapshot();
        const curSeat = snap.seats[winnerSeat];
        if (curSeat) winnerName = seatDisplayName(curSeat);
      } else if (match) {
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
    pendingSugorokuEvent = null;
    pendingSugorokuBeforeSnap = null;
    pendingSugorokuAfterSnap = null;
    pendingSugorokuHandBefore = null;
    pendingSugorokuAutoRollAfter = false;
    setSugorokuReactions([]);
    sugorokuItemSubPicker = null;
    hideSugorokuHeadCallout();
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

  function scheduleNextSugorokuStep(
    snap: SugorokuMatchSnapshot,
    now: number,
    extraDelayMs = 0,
  ): void {
    nextStepAt = 0;
    if (snap.phase === 'match_end') return;
    const currentSeat = snap.seats[snap.turnSeat];
    if (!currentSeat) return;

    if (currentSeat.skipTurns > 0) {
      nextStepAt = now + Math.round((540 + extraDelayMs) / speedMultiplier);
      return;
    }

    if (!currentSeat.isHuman) {
      nextStepAt = now + Math.round((560 + extraDelayMs) / speedMultiplier);
      return;
    }

    if (autoPlay) {
      nextStepAt = now + Math.round((420 + extraDelayMs) / speedMultiplier);
    }
  }

  function syncSelectedOpponentsFromSeats(
    seats: readonly { profile?: LudoCharacterProfile }[],
  ): void {
    const matchOpps: LudoCharacterProfile[] = [];
    for (let i = 1; i < seats.length; i++) {
      const prof = seats[i]?.profile;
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
  }

  function enterTableWithMatch(loadedMatch: LudoMatch, isFreshStart: boolean): void {
    sugorokuMatch = null;
    match = loadedMatch;
    selectedGame = 'ludo';
    screen = 'table';
    resetTableRuntimeState();

    const snap = loadedMatch.getSnapshot();
    playerCount = snap.playerCount;
    takeoffRule = snap.takeoffRule;
    syncSelectedOpponentsFromSeats(snap.seats);

    sugoroku3d?.setState(null, resolvePlayerAppearance(opts.getWorld()), 0, false);
    sugoroku3d?.setVisible(false);
    const t3d = ensureTable3d();
    t3d?.setVisible(true);
    syncTable3dViewport();
    prewarmMatchPortraits(snap.seats);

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

  function enterTableWithSugorokuMatch(loadedMatch: SugorokuMatch, isFreshStart: boolean): void {
    match = null;
    sugorokuMatch = loadedMatch;
    selectedGame = 'sugoroku';
    screen = 'table';
    resetTableRuntimeState();

    const snap = loadedMatch.getSnapshot();
    playerCount = snap.playerCount;
    sugorokuCourse = snap.courseLength;
    sugorokuFinishRule = snap.finishRule;
    syncSelectedOpponentsFromSeats(snap.seats);

    table3d?.setState(null, [], null, 0);
    table3d?.setVisible(false);
    const s3d = ensureSugoroku3d(snap.courseLength);
    s3d?.setVisible(true);
    syncTable3dViewport();
    prewarmMatchPortraits(snap.seats);

    const now = performance.now();
    if (isFreshStart && snap.phase !== 'match_end') {
      if (snap.lastEvent?.speechSeat !== undefined && snap.lastEvent.speechEvent) {
        pendingSugorokuGreet = {
          seat: snap.lastEvent.speechSeat,
          event: snap.lastEvent.speechEvent,
          expression: snap.lastEvent.expression ?? 'smile',
        };
      }
      syncSugoroku3dState();
      startOpeningPresentation(now);
    } else if (snap.phase === 'match_end') {
      syncSugoroku3dState();
      finalResultAnimStartAt = 0;
      finalResultAnimSkipped = true;
      finalResultRevealedRanks.clear();
      openOverlay({ kind: 'finalResult' });
    } else {
      syncSugoroku3dState();
      scheduleNextSugorokuStep(snap, now);
    }

    rebuildScreen();
    rebuildOverlay();
    opts.markDirty();
  }

  function setMatchActionPending(pending: boolean): void {
    pendingMatchAction = pending;
  }

  function refreshMatchViews(): void {
    rebuildScreen();
    rebuildOverlay();
    opts.markDirty();
  }

  function startNewMatch(): void {
    if (pendingMatchAction) return;
    opts.playSfx?.('click');
    table3d?.stopOpeningAnimation();
    table3d?.stopVictoryCelebration();
    sugoroku3d?.stopOpeningAnimation();
    sugoroku3d?.stopVictoryCelebration();
    const opponents = activeOpponentsForMode();
    const seed = ((Math.random() * 0x100000000) >>> 0) || 1;
    const gameId = currentActiveGame();

    if (gameId === 'sugoroku') {
      const config = {
        gameId: 'sugoroku' as const,
        playerCount,
        courseLength: sugorokuCourse,
        finishRule: sugorokuFinishRule,
        opponents,
        seed,
      };
      if (!opts.dispatchAction) {
        const created = createSugorokuMatch(config);
        dismissOverlay(false);
        enterTableWithSugorokuMatch(created, true);
        return;
      }

      runMatchAction({
        queue: matchQueue,
        isDisposed: () => disposed,
        setPending: setMatchActionPending,
        before: refreshMatchViews,
        action: async () => {
          const ok = await opts.dispatchAction!('startBoardGameMatch', config);
          if (disposed || !ok) return;
          const active = boardGameActiveMatch(opts.getWorld());
          const created =
            active && active.gameId === 'sugoroku'
              ? SugorokuMatch.fromSnapshot(active.snapshot)
              : createSugorokuMatch(config);
          if (overlay !== null) {
            overlay = null;
            opts.onOverlayChange?.(false);
          }
          enterTableWithSugorokuMatch(created, true);
        },
        after: refreshMatchViews,
      });
      return;
    }

    if (!opts.dispatchAction) {
      const created = createLudoMatch({ playerCount, takeoffRule, opponents, seed });
      dismissOverlay(false);
      enterTableWithMatch(created, true);
      return;
    }

    runMatchAction({
      queue: matchQueue,
      isDisposed: () => disposed,
      setPending: setMatchActionPending,
      before: refreshMatchViews,
      action: async () => {
        const ok = await opts.dispatchAction!('startBoardGameMatch', {
          gameId: 'ludo',
          playerCount,
          takeoffRule,
          opponents,
          seed,
        });
        if (disposed || !ok) return;
        const active = boardGameActiveMatch(opts.getWorld());
        const created =
          active && active.gameId === 'ludo'
            ? LudoMatch.fromSnapshot(active.snapshot)
            : createLudoMatch({ playerCount, takeoffRule, opponents, seed });
        if (overlay !== null) {
          overlay = null;
          opts.onOverlayChange?.(false);
        }
        enterTableWithMatch(created, true);
      },
      after: refreshMatchViews,
    });
  }

  function abandonCurrentMatch(): void {
    if (!hasActiveMatch() || pendingMatchAction) return;
    opts.playSfx?.('click');
    matchQueue.dropQueuedSave();

    if (!opts.dispatchAction) {
      returnToLobby(false);
      return;
    }

    // The match as shown, which may be ahead of the last saved snapshot.
    const snap = (sugorokuMatch ?? match)!.getSnapshot();
    runMatchAction({
      queue: matchQueue,
      isDisposed: () => disposed,
      setPending: setMatchActionPending,
      before: () => {
        syncTableControls();
        rebuildOverlay();
        opts.markDirty();
      },
      action: async () => {
        const ok = await opts.dispatchAction!('abandonBoardGameMatch', snap);
        if (disposed) return;
        if (ok || !boardGameActiveMatch(opts.getWorld())) {
          returnToLobby(false);
        }
      },
      after: refreshMatchViews,
    });
  }

  function returnToLobby(fromRoute = false): void {
    match = null;
    sugorokuMatch = null;
    screen = 'lobby';
    autoPlay = false;
    resetTableRuntimeState();
    table3d?.setState(null, [], null, 0);
    table3d?.setVisible(false);
    sugoroku3d?.setState(null, resolvePlayerAppearance(opts.getWorld()), 0, false);
    sugoroku3d?.setVisible(false);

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

    // The 3D board plays each sound in sync with its own animation
    if (!table3d && move) {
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
      table3d.startMoveAnimation(moverSeat, moverColor, move, speedMultiplier, (kind) =>
        opts.playSfx?.(kind),
      );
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

    if (!table3d) {
      if (move && move.bumpedTargets.length > 0) {
        opts.playSfx?.('bump');
      }
      if (move?.isArrival) {
        opts.playSfx?.('arrive');
      }
    }

    if (ev.kind === 'match_end' || snap.phase === 'match_end') {
      syncTable3dState();
      matchQueue.dropQueuedSave();
      if (opts.dispatchAction) {
        const finalSnap = snap;
        void matchQueue.enqueue(async () => {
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

  // ── Core Gameplay: Sugoroku Turn Loop, Items, Dice & Step Sequences ──────

  function calloutSeatName(seat: SugorokuSeatState | undefined): string {
    if (!seat) return '';
    if (seat.isHuman) {
      return playerPortraits.ownerName() || t('boardgame.lobby.youLabel');
    }
    return seatDisplayName(seat);
  }

  function resolveSugorokuStepCallout(
    ev: SugorokuEvent,
    snap: SugorokuMatchSnapshot,
    stepIndex: number,
  ): { text: string; tone: SugorokuCalloutTone } | null {
    const nameOf = (seatIdx: number): string => calloutSeatName(snap.seats[seatIdx]);
    const actorName = nameOf(ev.seat);

    // Non-moving item showcase (doubleDice / remoteDice / luckyShield)
    if (stepIndex === -1) {
      if (!ev.usedItem) return null;
      const itemName = t(SUGOROKU_ITEM_VISUALS[ev.usedItem].nameKey);
      return {
        text: t('boardgame.sugoroku.callouts.useItem', { name: actorName, item: itemName }),
        tone: 'good',
      };
    }

    const step = ev.steps[stepIndex];
    if (!step) return null;

    // 1. Moving / targeted item casts
    if (ev.kind === 'use_item' && ev.usedItem) {
      const itemName = t(SUGOROKU_ITEM_VISUALS[ev.usedItem].nameKey);
      const targetName = ev.targetSeat !== undefined ? nameOf(ev.targetSeat) : '';
      if (ev.usedItem === 'swapPlace') {
        return {
          text: t('boardgame.sugoroku.callouts.swapItem', { name: actorName, target: targetName }),
          tone: 'neutral',
        };
      }
      if (ev.usedItem === 'bananaTrap') {
        if (step.kind === 'shieldBlock') {
          return {
            text: t('boardgame.sugoroku.callouts.shieldBlock', {
              name: nameOf(step.seat) || targetName,
            }),
            tone: 'good',
          };
        }
        return {
          text: t('boardgame.sugoroku.callouts.useItemOnTarget', {
            name: actorName,
            target: targetName,
            item: itemName,
          }),
          tone: 'bad',
        };
      }
      return {
        text: t('boardgame.sugoroku.callouts.useItem', { name: actorName, item: itemName }),
        tone: 'good',
      };
    }

    // 2. Surprise event steps
    if (ev.surpriseEvent) {
      switch (ev.surpriseEvent) {
        case 'tailwindAll':
          if (step.kind === 'boost' && step.reason === 'event') {
            const n = Math.max(1, step.toTile - step.fromTile);
            return {
              text: t('boardgame.sugoroku.callouts.tailwindAll', { name: actorName, n }),
              tone: 'good',
            };
          }
          break;
        case 'bigWindRotate':
          if (step.kind === 'swap' && step.reason === 'bigWindRotate') {
            return {
              text: t('boardgame.sugoroku.callouts.bigWindRotate', { name: actorName }),
              tone: 'neutral',
            };
          }
          break;
        case 'randomSwap':
          if (step.kind === 'swap' && step.reason === 'randomSwap' && step.moves.length >= 2) {
            return {
              text: t('boardgame.sugoroku.callouts.randomSwap', {
                name: nameOf(step.moves[0].seat),
                target: nameOf(step.moves[1].seat),
              }),
              tone: 'neutral',
            };
          }
          break;
        case 'catchupDash':
          if (step.kind === 'boost' && step.reason === 'event') {
            const n = Math.max(1, step.toTile - step.fromTile);
            return {
              text: t('boardgame.sugoroku.callouts.catchupDash', {
                name: nameOf(step.seat),
                n,
              }),
              tone: 'good',
            };
          }
          break;
        case 'luckyDouble':
          if (step.kind === 'bonusRoll') {
            return {
              text: t('boardgame.sugoroku.callouts.luckyDouble', { name: nameOf(step.seat) }),
              tone: 'good',
            };
          }
          break;
        case 'leaderSlip':
          if (step.kind === 'slip' && step.reason === 'event') {
            const n = Math.max(1, step.fromTile - step.toTile);
            return {
              text: t('boardgame.sugoroku.callouts.leaderSlip', {
                name: actorName,
                target: nameOf(step.seat),
                n,
              }),
              tone: 'bad',
            };
          }
          if (step.kind === 'shieldBlock' && step.blocked === 'event') {
            return {
              text: t('boardgame.sugoroku.callouts.shieldBlock', { name: nameOf(step.seat) }),
              tone: 'good',
            };
          }
          if (step.kind === 'gainItem') {
            return {
              text: t('boardgame.sugoroku.callouts.gainItem', {
                name: nameOf(step.seat) || actorName,
                item: t(SUGOROKU_ITEM_VISUALS[step.item].nameKey),
              }),
              tone: 'good',
            };
          }
          break;
        case 'rainbowBridge':
          if (step.kind === 'boost' && step.reason === 'event') {
            const n = Math.max(1, step.toTile - step.fromTile);
            return {
              text: t('boardgame.sugoroku.callouts.rainbowBridge', {
                name: nameOf(step.seat),
                n,
              }),
              tone: 'good',
            };
          }
          break;
        case 'gachaParty':
          if (step.kind === 'gainItem') {
            const firstGainIdx = ev.steps.findIndex((s) => s.kind === 'gainItem');
            if (firstGainIdx === stepIndex) {
              return {
                text: t('boardgame.sugoroku.callouts.gachaParty', { name: actorName }),
                tone: 'good',
              };
            }
          }
          break;
      }
    }

    // 3. Regular tile & chain steps
    if (step.kind === 'boost') {
      const n = Math.max(1, step.toTile - step.fromTile);
      const who = nameOf(step.seat);
      if (step.reason === 'bumpBoost') {
        return { text: t('boardgame.sugoroku.callouts.bumpBoost', { name: who, n }), tone: 'good' };
      }
      if (step.reason === 'fullHandBonus') {
        return {
          text: t('boardgame.sugoroku.callouts.fullHandBoost', { name: who, n }),
          tone: 'good',
        };
      }
      return { text: t('boardgame.sugoroku.callouts.boost', { name: who, n }), tone: 'good' };
    }
    if (step.kind === 'slip') {
      const n = Math.max(1, step.fromTile - step.toTile);
      return {
        text: t('boardgame.sugoroku.callouts.slip', { name: nameOf(step.seat), n }),
        tone: 'bad',
      };
    }
    if (step.kind === 'bonusRoll') {
      return {
        text: t('boardgame.sugoroku.callouts.bonusRoll', { name: nameOf(step.seat) }),
        tone: 'good',
      };
    }
    if (step.kind === 'restSet') {
      return {
        text: t('boardgame.sugoroku.callouts.rest', { name: nameOf(step.seat) }),
        tone: 'bad',
      };
    }
    if (step.kind === 'gainItem') {
      return {
        text: t('boardgame.sugoroku.callouts.gainItem', {
          name: nameOf(step.seat),
          item: t(SUGOROKU_ITEM_VISUALS[step.item].nameKey),
        }),
        tone: 'good',
      };
    }
    if (step.kind === 'shieldBlock') {
      return {
        text: t('boardgame.sugoroku.callouts.shieldBlock', { name: nameOf(step.seat) }),
        tone: 'good',
      };
    }

    return null;
  }

  /** Faces one step puts on: happy for a gain, angry for a setback, smile for a rest. */
  function sugorokuStepExpressions(
    step: SugorokuEvent['steps'][number],
  ): Map<number, LudoExpression> {
    const faces = new Map<number, LudoExpression>();
    switch (step.kind) {
      case 'boost':
        if (step.toTile !== step.fromTile) faces.set(step.seat, 'happy');
        break;
      case 'gainItem':
      case 'bonusRoll':
      case 'shieldBlock':
        faces.set(step.seat, 'happy');
        break;
      case 'slip':
        faces.set(step.seat, 'angry');
        break;
      case 'restSet':
        faces.set(step.seat, 'smile');
        break;
      case 'swap':
        for (const move of step.moves) {
          if (move.toTile !== move.fromTile) {
            faces.set(move.seat, move.toTile > move.fromTile ? 'happy' : 'angry');
          }
        }
        break;
    }
    return faces;
  }

  /** Faces a whole event leaves behind. Later steps win. */
  function sugorokuFinalExpressions(ev: SugorokuEvent): Map<number, LudoExpression> {
    const faces = new Map<number, LudoExpression>();
    for (const step of ev.steps) {
      for (const [seat, face] of sugorokuStepExpressions(step)) faces.set(seat, face);
    }
    // Whoever plays an item stays happy, whatever comes of it
    if (ev.usedItem) faces.set(ev.seat, 'happy');
    return faces;
  }

  /** Before a new roll or item: a face left without a live bubble does not carry over. */
  function dropSilentSugorokuExpressions(): void {
    for (const seat of seatExpressions.keys()) {
      if (!activeSpeeches.has(seat)) seatExpressions.delete(seat);
    }
  }

  function resolveSugorokuPlayerBubble(
    ev: SugorokuEvent,
    snap: SugorokuMatchSnapshot,
  ): { text: string; expr: LudoExpression } | null {
    const actorSeat = snap.seats[ev.seat];
    const actorName = actorSeat ? seatDisplayName(actorSeat) : '';

    if (ev.kind === 'use_item' && ev.usedItem) {
      const vis = SUGOROKU_ITEM_VISUALS[ev.usedItem];
      const itemName = t(vis.nameKey);
      const targetSeatState = ev.targetSeat !== undefined ? snap.seats[ev.targetSeat] : undefined;
      const targetName = targetSeatState ? seatDisplayName(targetSeatState) : '';

      if (ev.seat === 0) {
        if (ev.usedItem === 'rocketDash') {
          return { text: t('boardgame.sugoroku.table.rocketSelf'), expr: 'happy' };
        }
        if (ev.usedItem === 'swapPlace') {
          return {
            text: t('boardgame.sugoroku.table.swapSelf', { target: targetName }),
            expr: 'happy',
          };
        }
        if (ev.usedItem === 'bananaTrap') {
          if (ev.steps.some((s) => s.kind === 'shieldBlock')) {
            return {
              text: t('boardgame.sugoroku.table.bananaBlockedSelf', { target: targetName }),
              expr: 'happy',
            };
          }
          return {
            text: t('boardgame.sugoroku.table.bananaThrowSelf', { target: targetName }),
            expr: 'happy',
          };
        }
        return {
          text: t('boardgame.sugoroku.table.useItemSelf', { item: itemName }),
          expr: 'happy',
        };
      }

      if (ev.targetSeat === 0) {
        if (ev.steps.some((s) => s.kind === 'shieldBlock' && s.seat === 0)) {
          return { text: t('boardgame.sugoroku.table.shieldBlocked'), expr: 'happy' };
        }
        if (ev.usedItem === 'bananaTrap') {
          return { text: t('boardgame.sugoroku.table.slippedSelf'), expr: 'angry' };
        }
        if (ev.usedItem === 'swapPlace') {
          return {
            text: t('boardgame.sugoroku.table.swappedSelf', { target: actorName }),
            expr: 'smile',
          };
        }
      }
      return null;
    }

    if (ev.kind !== 'roll_and_resolve') return null;

    if (ev.surpriseEvent) {
      const evt = ev.surpriseEvent;
      switch (evt) {
        case 'tailwindAll':
          return { text: t('boardgame.sugoroku.events.tailwindAll'), expr: 'happy' };
        case 'bigWindRotate':
          return { text: t('boardgame.sugoroku.events.bigWindRotate'), expr: 'smile' };
        case 'gachaParty':
          return { text: t('boardgame.sugoroku.events.gachaParty'), expr: 'happy' };
        case 'randomSwap': {
          const swapStep = ev.steps.find((s) => s.kind === 'swap' && s.reason === 'randomSwap');
          if (swapStep && swapStep.kind === 'swap' && swapStep.moves.length >= 2) {
            const playerSwapped = swapStep.moves.some((m) => m.seat === 0);
            if (playerSwapped) {
              const other = swapStep.moves.find((m) => m.seat !== 0);
              const otherSeat = other ? snap.seats[other.seat] : undefined;
              return {
                text: t('boardgame.sugoroku.table.swappedSelf', {
                  target: otherSeat ? seatDisplayName(otherSeat) : '',
                }),
                expr: 'smile',
              };
            }
            if (ev.seat !== 0) return null;
            const sA = snap.seats[swapStep.moves[0].seat];
            const sB = snap.seats[swapStep.moves[1].seat];
            return {
              text: t('boardgame.sugoroku.events.randomSwap', {
                name: sA ? seatDisplayName(sA) : '',
                target: sB ? seatDisplayName(sB) : '',
              }),
              expr: 'smile',
            };
          }
          return null;
        }
        case 'catchupDash': {
          const boostStep = ev.steps.find((s) => s.kind === 'boost' && s.reason === 'event');
          const dashedSeat = boostStep && boostStep.kind === 'boost' ? boostStep.seat : ev.seat;
          if (ev.seat !== 0 && dashedSeat !== 0) return null;
          const delta =
            boostStep && boostStep.kind === 'boost'
              ? Math.max(1, boostStep.toTile - boostStep.fromTile)
              : 3;
          if (dashedSeat === 0) {
            return {
              text: t('boardgame.sugoroku.table.catchupSelf', { n: delta }),
              expr: 'happy',
            };
          }
          const dashedState = snap.seats[dashedSeat];
          return {
            text: t('boardgame.sugoroku.events.catchupDash', {
              name: dashedState ? seatDisplayName(dashedState) : '',
              n: delta,
            }),
            expr: 'smile',
          };
        }
        case 'luckyDouble':
          if (ev.seat !== 0) return null;
          return { text: t('boardgame.sugoroku.events.luckyDouble'), expr: 'happy' };
        case 'leaderSlip': {
          const shieldStep = ev.steps.find((s) => s.kind === 'shieldBlock');
          const giftStep = ev.steps.find((s) => s.kind === 'gainItem');
          const fullHandStep = ev.steps.find((s) => s.kind === 'boost' && s.reason === 'fullHandBonus');
          const slipStep = ev.steps.find((s) => s.kind === 'slip' && s.reason === 'event');
          const involvesPlayer =
            ev.seat === 0 ||
            (shieldStep !== undefined && shieldStep.seat === 0) ||
            (giftStep !== undefined && giftStep.seat === 0) ||
            (fullHandStep !== undefined && fullHandStep.seat === 0) ||
            (slipStep !== undefined && slipStep.seat === 0);
          if (!involvesPlayer) return null;
          if (shieldStep && shieldStep.seat === 0) {
            return { text: t('boardgame.sugoroku.table.shieldBlocked'), expr: 'happy' };
          }
          if (giftStep && giftStep.kind === 'gainItem' && giftStep.seat === 0) {
            return {
              text: t('boardgame.sugoroku.table.gainItemSelf', {
                item: t(SUGOROKU_ITEM_VISUALS[giftStep.item].nameKey),
              }),
              expr: 'happy',
            };
          }
          if (fullHandStep && fullHandStep.seat === 0) {
            return { text: t('boardgame.sugoroku.table.fullHandBoost'), expr: 'happy' };
          }
          if (slipStep && slipStep.kind === 'slip') {
            if (slipStep.seat === 0) {
              return { text: t('boardgame.sugoroku.table.slippedSelf'), expr: 'angry' };
            }
            const victim = snap.seats[slipStep.seat];
            return {
              text: t('boardgame.sugoroku.events.leaderSlip', {
                target: victim ? seatDisplayName(victim) : '',
              }),
              expr: 'happy',
            };
          }
          if (shieldStep) {
            const shieldTarget = snap.seats[shieldStep.seat];
            return {
              text: t('boardgame.sugoroku.table.bananaBlockedSelf', {
                target: shieldTarget ? seatDisplayName(shieldTarget) : '',
              }),
              expr: 'sad',
            };
          }
          if (giftStep && giftStep.kind === 'gainItem') {
            return {
              text: t('boardgame.sugoroku.events.leaderSlipGift', {
                item: t(SUGOROKU_ITEM_VISUALS[giftStep.item].nameKey),
              }),
              expr: 'smile',
            };
          }
          return null;
        }
        case 'rainbowBridge':
          if (ev.seat !== 0) return null;
          return { text: t('boardgame.sugoroku.events.rainbowBridge'), expr: 'happy' };
      }
    }

    if (ev.steps.some((s) => s.kind === 'shieldBlock' && s.seat === 0)) {
      return { text: t('boardgame.sugoroku.table.shieldBlocked'), expr: 'happy' };
    }

    if (ev.seat === 0) {
      if (ev.grantsBonusRoll) {
        return { text: t('boardgame.sugoroku.table.bonusRoll'), expr: 'happy' };
      }
      for (let i = ev.steps.length - 1; i >= 0; i--) {
        const step = ev.steps[i];
        if (step.kind === 'gainItem' && step.seat === 0) {
          const vis = SUGOROKU_ITEM_VISUALS[step.item];
          return {
            text: t('boardgame.sugoroku.table.gainItemSelf', { item: t(vis.nameKey) }),
            expr: 'happy',
          };
        }
        if (step.kind === 'boost' && step.seat === 0) {
          if (step.reason === 'fullHandBonus') {
            return { text: t('boardgame.sugoroku.table.fullHandBoost'), expr: 'happy' };
          }
          if (step.reason === 'bumpBoost') {
            return { text: t('boardgame.sugoroku.table.bumpBoostSelf'), expr: 'happy' };
          }
          const delta = Math.max(1, step.toTile - step.fromTile);
          return { text: t('boardgame.sugoroku.table.boostSelf', { n: delta }), expr: 'happy' };
        }
        if (step.kind === 'restSet' && step.seat === 0) {
          return { text: t('boardgame.sugoroku.table.restSelf'), expr: 'smile' };
        }
        if (step.kind === 'slip' && step.seat === 0) {
          const delta = Math.max(1, step.fromTile - step.toTile);
          return { text: t('boardgame.sugoroku.table.slipSelf', { n: delta }), expr: 'angry' };
        }
      }
    }

    return null;
  }

  /** Steps a surprise event produces, as opposed to the tiles that led to it. */
  function isSurpriseStep(step: SugorokuEvent['steps'][number]): boolean {
    switch (step.kind) {
      case 'swap':
      case 'gainItem':
      case 'bonusRoll':
        return true;
      case 'boost':
        return step.reason === 'event' || step.reason === 'fullHandBonus';
      case 'slip':
        return step.reason === 'event';
      case 'shieldBlock':
        return step.blocked === 'event';
      default:
        return false;
    }
  }

  /** One reaction per seat, timed to the callout of the step that settles that seat's outcome. */
  function sugorokuReactionsFor(
    ev: SugorokuEvent,
    snap: SugorokuMatchSnapshot,
  ): SugorokuReaction[] {
    // The victory cue speaks for the end of a match
    if (ev.kind === 'match_end') return [];

    const bubbles: Array<{ seat: number; text: string; expr: LudoExpression; durationMs: number }> = [];
    const pushAiBubble = (seatIdx: number, event: SugorokuSpeechEvent, expr: LudoExpression) => {
      if (bubbles.some((b) => b.seat === seatIdx)) return;
      const seat = snap.seats[seatIdx];
      if (!seat || seat.isHuman || !seat.profile) return;
      const text = sugorokuSpeechTextFor(seat.profile, event);
      if (text) bubbles.push({ seat: seatIdx, text, expr, durationMs: 2600 });
    };

    if (ev.speechSeat !== undefined && ev.speechEvent) {
      pushAiBubble(ev.speechSeat, ev.speechEvent, ev.expression ?? 'happy');
    }
    for (const step of ev.steps) {
      if (step.kind === 'slip' && (step.reason === 'banana' || step.reason === 'event')) {
        pushAiBubble(step.seat, 'slip', 'angry');
      } else if (step.kind === 'swap' && (step.reason === 'item' || step.reason === 'randomSwap')) {
        for (const move of step.moves) {
          if (move.seat !== ev.seat) pushAiBubble(move.seat, 'event', 'smile');
        }
      }
    }
    const playerBubble = resolveSugorokuPlayerBubble(ev, snap);
    if (playerBubble) {
      bubbles.push({ seat: 0, ...playerBubble, durationMs: Math.round(2300 / speedMultiplier) });
    }

    // A surprise is only talked about once it happens, not at the tiles that led to it
    const firstStep = ev.surpriseEvent ? Math.max(0, ev.steps.findIndex(isSurpriseStep)) : 0;
    const atSteps = new Map<number, number>();
    let lastCalloutStep = -1;
    for (let i = firstStep; i < ev.steps.length; i++) {
      const step = ev.steps[i];
      if (step.kind === 'walk') continue;
      // The board plays the tailwind boosts as one step, under the index of the first
      const calloutStep = ev.surpriseEvent === 'tailwindAll' ? firstStep : i;
      lastCalloutStep = calloutStep;
      for (const seat of sugorokuStepExpressions(step).keys()) atSteps.set(seat, calloutStep);
    }
    if (ev.usedItem) atSteps.set(ev.seat, ev.steps.length > 0 ? 0 : -1);

    const faces = sugorokuFinalExpressions(ev);
    const reactions: SugorokuReaction[] = bubbles.map((b) => ({
      ...b,
      expr: faces.get(b.seat) ?? b.expr,
      atStep: atSteps.get(b.seat) ?? lastCalloutStep,
      fired: false,
    }));
    for (const [seat, expr] of faces) {
      if (bubbles.some((b) => b.seat === seat)) continue;
      const atStep = atSteps.get(seat) ?? lastCalloutStep;
      reactions.push({ seat, text: null, expr, durationMs: 0, atStep, fired: false });
    }
    return reactions;
  }

  function setSugorokuReactions(reactions: SugorokuReaction[]): void {
    sugorokuReactions = reactions;
    sugorokuBubblesShown = false;
  }

  /** Shows the bubble and face of every reaction due by the callout of `stepIndex`, each once. */
  function fireSugorokuReactions(stepIndex: number, now: number): boolean {
    let fired = false;
    for (const r of sugorokuReactions) {
      if (r.fired || r.atStep > stepIndex) continue;
      if (r.text !== null) {
        if (!sugorokuBubblesShown) {
          // The first bubble of this event replaces those of earlier ones, not the faces already shown
          clearSpeech();
          restoreSugorokuFaces();
          sugorokuBubblesShown = true;
        }
        triggerSpeechText(r.seat, r.text, r.expr, now, r.durationMs, true);
      } else {
        seatExpressions.set(r.seat, r.expr);
      }
      r.fired = true;
      fired = true;
    }
    return fired;
  }

  /** Until this event has a bubble of its own, older bubbles ending must not take its faces along. */
  function restoreSugorokuFaces(): void {
    if (sugorokuBubblesShown) return;
    for (const r of sugorokuReactions) {
      if (r.fired) seatExpressions.set(r.seat, r.expr);
    }
  }

  function triggerSugorokuSkipTurn(now: number): void {
    if (
      !sugorokuMatch ||
      pendingMatchAction ||
      animPhase !== 'idle' ||
      openingAnim !== null ||
      victoryCue !== null ||
      overlay !== null
    ) {
      return;
    }
    const snap = sugorokuMatch.getSnapshot();
    if (snap.phase !== 'awaiting_roll') return;
    const currentSeat = snap.seats[snap.turnSeat];
    if (!currentSeat || currentSeat.skipTurns <= 0) return;

    sugorokuItemSubPicker = null;
    nextStepAt = 0;
    pruneExpiredSpeeches(now);

    const ev = sugorokuMatch.resolveSkipTurn();
    setSugorokuReactions([]);
    const afterSnap = sugorokuMatch.getSnapshot();
    opts.playSfx?.('sugorokuRest');

    if (ev.seat === 0) {
      triggerSpeechText(
        0,
        t('boardgame.sugoroku.table.skipRestSelf'),
        'smile',
        now,
        Math.round(2200 / speedMultiplier),
      );
    } else if (ev.speechSeat !== undefined && ev.speechEvent) {
      triggerSugorokuSpeech(ev.speechSeat, ev.speechEvent, ev.expression ?? 'smile', now);
    }

    syncSugoroku3dState();
    queueSave(afterSnap);
    scheduleNextSugorokuStep(afterSnap, now, 420);
    rebuildScreen();
    opts.markDirty();
  }

  function triggerSugorokuUseItem(
    itemIndex: number,
    options: { targetSeat?: number; chosenDice?: number } | undefined,
    now: number,
    autoRollAfter = false,
  ): void {
    if (
      !sugorokuMatch ||
      pendingMatchAction ||
      animPhase !== 'idle' ||
      openingAnim !== null ||
      victoryCue !== null ||
      overlay !== null
    ) {
      return;
    }
    const beforeSnap = sugorokuMatch.getSnapshot();
    if (!isSugorokuItemUsable(beforeSnap, itemIndex)) return;

    sugorokuItemSubPicker = null;
    nextStepAt = 0;
    if (beforeSnap.seats[beforeSnap.turnSeat]?.isHuman && !autoPlay) {
      clearSpeech();
    } else {
      pruneExpiredSpeeches(now);
    }

    const ev = sugorokuMatch.useItem(itemIndex, options);
    const afterSnap = sugorokuMatch.getSnapshot();
    dropSilentSugorokuExpressions();
    setSugorokuReactions(sugorokuReactionsFor(ev, afterSnap));

    if (ev.usedItem === 'luckyShield') {
      opts.playSfx?.('sugorokuShield');
    } else {
      opts.playSfx?.('sugorokuItem');
    }

    if (ev.steps.length > 0) {
      animPhase = 'sugoroku_steps';
      pendingSugorokuEvent = ev;
      pendingSugorokuBeforeSnap = null;
      pendingSugorokuAfterSnap = afterSnap;
      pendingSugorokuAutoRollAfter = autoRollAfter;

      if (sugoroku3d) {
        sugoroku3d.startStepSequence(
          ev.steps,
          speedMultiplier,
          (kind) => opts.playSfx?.(kind),
          { usedItem: ev.usedItem },
        );
        sugoroku3d.setState(
          afterSnap,
          resolvePlayerAppearance(opts.getWorld()),
          afterSnap.turnSeat,
          false,
        );
        animFallbackEndAt = 0;
      } else {
        animFallbackEndAt = now + Math.round(520 / speedMultiplier);
      }

      rebuildScreen();
      opts.markDirty();
      return;
    }

    // Non-moving item showcase (doubleDice / remoteDice / luckyShield):
    // play close-up character & item showcase (with overhead callout) before character bubble / auto-roll.
    animPhase = 'sugoroku_steps';
    pendingSugorokuEvent = ev;
    pendingSugorokuBeforeSnap = null;
    pendingSugorokuAfterSnap = afterSnap;
    pendingSugorokuAutoRollAfter = autoRollAfter;

    if (sugoroku3d && ev.usedItem) {
      sugoroku3d.startItemShowcase(
        ev.seat,
        ev.usedItem,
        speedMultiplier,
        (kind) => opts.playSfx?.(kind),
      );
      sugoroku3d.setState(
        afterSnap,
        resolvePlayerAppearance(opts.getWorld()),
        afterSnap.turnSeat,
        false,
      );
      animFallbackEndAt = 0;
    } else {
      animFallbackEndAt = now + Math.round(420 / speedMultiplier);
    }

    rebuildScreen();
    opts.markDirty();
  }

  function triggerSugorokuRoll(now: number, preserveSpeech = false): void {
    if (
      !sugorokuMatch ||
      pendingMatchAction ||
      animPhase !== 'idle' ||
      openingAnim !== null ||
      victoryCue !== null ||
      overlay !== null
    ) {
      return;
    }
    const beforeSnap = sugorokuMatch.getSnapshot();
    if (beforeSnap.phase !== 'awaiting_roll') return;
    if ((beforeSnap.seats[beforeSnap.turnSeat]?.skipTurns ?? 0) > 0) {
      triggerSugorokuSkipTurn(now);
      return;
    }

    sugorokuItemSubPicker = null;
    const rollerSeat = beforeSnap.turnSeat;
    const rollerColor = seatColorIndexFor(beforeSnap.playerCount, rollerSeat);
    if (!preserveSpeech && beforeSnap.seats[rollerSeat]?.isHuman && !autoPlay) {
      clearSpeech();
    } else {
      pruneExpiredSpeeches(now);
    }

    const ev = sugorokuMatch.rollDice();
    const afterSnap = sugorokuMatch.getSnapshot();
    dropSilentSugorokuExpressions();
    setSugorokuReactions(sugorokuReactionsFor(ev, afterSnap));

    nextStepAt = 0;
    animPhase = 'sugoroku_dice';
    pendingSugorokuEvent = ev;
    pendingSugorokuBeforeSnap = beforeSnap;
    pendingSugorokuHandBefore = beforeSnap.seats[0].items;
    pendingSugorokuAfterSnap = afterSnap;
    pendingSugorokuAutoRollAfter = false;
    opts.playSfx?.('diceRoll');

    if (sugoroku3d) {
      // Keep the 3D figurines at their pre-roll positions until the dice land!
      sugoroku3d.startDiceRoll(ev.dice ?? [1], rollerColor, speedMultiplier);
      animFallbackEndAt = 0;
    } else {
      animFallbackEndAt = now + Math.round(420 / speedMultiplier);
    }

    rebuildScreen();
    opts.markDirty();
  }

  function onSugorokuDiceComplete(now: number): void {
    const ev = pendingSugorokuEvent;
    const afterSnap = pendingSugorokuAfterSnap;

    if (!sugorokuMatch || !ev || !afterSnap) {
      animPhase = 'idle';
      animFallbackEndAt = 0;
      pendingSugorokuEvent = null;
      pendingSugorokuBeforeSnap = null;
      pendingSugorokuAfterSnap = null;
      pendingSugorokuHandBefore = null;
      pendingSugorokuAutoRollAfter = false;
      setSugorokuReactions([]);
      return;
    }

    opts.playSfx?.('diceLand');
    pendingSugorokuBeforeSnap = null;

    if (ev.dice && ev.dice.length >= 2 && ev.seat === 0) {
      const a = ev.dice[0];
      const b = ev.dice[1];
      triggerSpeechText(
        0,
        t('boardgame.sugoroku.table.rolledDouble', { a, b, n: a + b }),
        'happy',
        now,
        Math.round(2100 / speedMultiplier),
      );
    }

    // A plain walk has no callout to wait for
    if (ev.steps.every((step) => step.kind === 'walk')) fireSugorokuReactions(Infinity, now);

    if (ev.steps.length > 0) {
      animPhase = 'sugoroku_steps';
      if (sugoroku3d) {
        sugoroku3d.startStepSequence(
          ev.steps,
          speedMultiplier,
          (kind) => opts.playSfx?.(kind),
          { surpriseEvent: ev.surpriseEvent, usedItem: ev.usedItem },
        );
        sugoroku3d.setState(
          afterSnap,
          resolvePlayerAppearance(opts.getWorld()),
          afterSnap.turnSeat,
          false,
        );
        animFallbackEndAt = 0;
      } else {
        animFallbackEndAt = now + Math.round(540 / speedMultiplier);
      }
      rebuildScreen();
      opts.markDirty();
      return;
    }

    onSugorokuStepsComplete(now);
  }

  function onSugorokuStepsComplete(now: number): void {
    const ev = pendingSugorokuEvent;
    const shouldAutoRoll = pendingSugorokuAutoRollAfter;
    pendingSugorokuEvent = null;
    pendingSugorokuBeforeSnap = null;
    pendingSugorokuAfterSnap = null;
    pendingSugorokuHandBefore = null;
    pendingSugorokuAutoRollAfter = false;
    animPhase = 'idle';
    animFallbackEndAt = 0;
    hideSugorokuHeadCallout();

    if (!sugorokuMatch || !ev) return;
    const snap = sugorokuMatch.getSnapshot();

    if (ev.kind === 'match_end' || snap.phase === 'match_end') {
      syncSugoroku3dState();
      matchQueue.dropQueuedSave();
      if (opts.dispatchAction) {
        const finalSnap = snap;
        void matchQueue.enqueue(async () => {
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

      sugoroku3d?.startVictoryCelebration(winnerSeat, winnerColorIndex, speedMultiplier);

      if (winnerSeatState && !winnerSeatState.isHuman && winnerSeatState.profile) {
        triggerSugorokuSpeech(winnerSeat, 'matchWin', 'happy', now);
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

    const isShowcaseOnlyItem = ev.kind === 'use_item' && ev.steps.length === 0;
    // Whatever no callout has shown: without a 3D board, or missed under a dialog
    fireSugorokuReactions(Infinity, now);

    syncSugoroku3dState();
    queueSave(snap);

    if (shouldAutoRoll) {
      triggerSugorokuRoll(now, true);
      return;
    }

    scheduleNextSugorokuStep(snap, now, isShowcaseOnlyItem ? 120 : 0);

    rebuildScreen();
    opts.markDirty();
  }

  // ── Build Lobby Screen (Airy, Single-Column Flow, Mahjong Parlor Material System) ─

  function buildLobbyScreen(): void {
    const layout = computeEntertainmentLobbyLayout(viewport);
    const { W, H, lsc, sizes, innerW, panelX, wide } = layout;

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

    // 2. Top header bar and lobby sizes (shared with the mahjong parlor)
    buildLobbyHeader(screenLayer, layout, {
      bucket: lobbyDynamicTextures,
      makeButtonTextures: (w, h, r) => makeBtnTriplet(lobbyDynamicTextures, 'walnut', w, h, r),
      title: t('boardgame.title'),
      signIcon: opts.uiIcon('boardgame-sign'),
      exitLabel: t('boardgame.exit'),
      exitIcon: opts.uiIcon('house-exit'),
      onExit: () => {
        opts.playSfx?.('click');
        opts.onExit();
      },
      statsLabel: t('entertainment.stats.button'),
      statsIcon: opts.uiIcon('statistics'),
      onStats: () => openStats(selectedGame),
      rulesLabel: t('boardgame.rules'),
      rulesIcon: opts.uiIcon('boardgame-rules'),
      onRules: () => {
        opts.playSfx?.('click');
        openOverlay({ kind: 'rules' });
      },
      markDirty: opts.markDirty,
    });

    // 3. Centered Single-Column Scrollable Content Stream
    const scroll = createScrollContainer({
      width: layout.scrollW,
      height: layout.bodyAvailH,
      initialScroll: lobbyScrollY,
      onScrollChange: (y) => {
        lobbyScrollY = y;
      },
      markDirty: opts.markDirty,
    });
    scroll.root.position.set(layout.scrollX, layout.bodyTop);
    screenLayer.addChild(scroll.root);
    activeScrollHandles.push(scroll);

    const { panelPadX, panelRadius, panelPad } = sizes;
    const applySetting = (change: () => void) => {
      opts.playSfx?.('click');
      change();
      rebuildScreen();
      opts.markDirty();
    };
    let curY = sizes.sectionGap;

    // ── (1) Game Switcher Groove Bar (50/50 [ 飞行棋 ] & [ 双六 ]) ──
    const switcherSpr = new Sprite({
      texture: makeRecessedSlotTex(
        lobbyDynamicTextures,
        innerW,
        sizes.optionTrayH,
        sizes.optionTrayR,
      ),
      roundPixels: true,
    });
    switcherSpr.position.set(panelX, curY);
    switcherSpr.eventMode = 'none';
    scroll.content.addChild(switcherSpr);

    const tabW = lobbyOptionButtonWidth(layout, innerW);
    const games: ReadonlyArray<{ id: BoardGameId; label: string; icon: string }> = [
      { id: 'ludo', label: t('boardgame.games.ludo'), icon: 'boardgame-ludo' },
      { id: 'sugoroku', label: t('boardgame.games.sugoroku'), icon: 'boardgame-sugoroku' },
    ];
    games.forEach((game, idx) => {
      const active = selectedGame === game.id;
      const tabBtn = createLobbyButton(layout, {
        markDirty: opts.markDirty,
        width: tabW,
        height: sizes.optionBtnH,
        textures: makeBtnTriplet(
          lobbyDynamicTextures,
          active ? 'gold' : 'walnut',
          tabW,
          sizes.optionBtnH,
          sizes.optionBtnR,
        ),
        label: game.label,
        icon: opts.uiIcon(game.icon),
        iconSize: lsc(24),
        fontSize: sizes.optionFont,
        textColor: active ? BG_PALETTE.inkGoldBtn : BG_PALETTE.ivory,
        onTap: () => {
          if (selectedGame !== game.id) applySetting(() => { selectedGame = game.id; });
        },
      });
      tabBtn.position.set(
        panelX + sizes.optionTrayPad + idx * (tabW + sizes.optionBtnGap),
        curY + sizes.optionTrayPad,
      );
      scroll.content.addChild(tabBtn);
    });

    curY += sizes.optionTrayH + sizes.sectionGap;

    // ── (2) Card 1: Match Settings (2 options for Ludo, 3 for Sugoroku) ───
    const options: Array<{
      label: string;
      choices: readonly [LobbyOptionChoice, LobbyOptionChoice];
    }> = [
      {
        label: t('boardgame.lobby.modeLabel'),
        choices: [
          {
            label: t('boardgame.lobby.mode4p'),
            active: playerCount === 4,
            onTap: () => {
              if (playerCount !== 4) applySetting(() => { playerCount = 4; });
            },
          },
          {
            label: t('boardgame.lobby.mode2p'),
            active: playerCount === 2,
            onTap: () => {
              if (playerCount !== 2) applySetting(() => { playerCount = 2; });
            },
          },
        ],
      },
    ];
    if (selectedGame === 'sugoroku') {
      options.push(
        {
          label: t('boardgame.sugoroku.lobby.courseLabel'),
          choices: [
            {
              label: t('boardgame.sugoroku.lobby.courseShort'),
              active: sugorokuCourse === 'short',
              onTap: () => {
                if (sugorokuCourse !== 'short') applySetting(() => { sugorokuCourse = 'short'; });
              },
            },
            {
              label: t('boardgame.sugoroku.lobby.courseStandard'),
              active: sugorokuCourse === 'standard',
              onTap: () => {
                if (sugorokuCourse !== 'standard') applySetting(() => { sugorokuCourse = 'standard'; });
              },
            },
          ],
        },
        {
          label: t('boardgame.sugoroku.lobby.finishLabel'),
          choices: [
            {
              label: t('boardgame.sugoroku.lobby.finishOvershoot'),
              active: sugorokuFinishRule === 'overshoot',
              onTap: () => {
                if (sugorokuFinishRule !== 'overshoot') applySetting(() => { sugorokuFinishRule = 'overshoot'; });
              },
            },
            {
              label: t('boardgame.sugoroku.lobby.finishExact'),
              active: sugorokuFinishRule === 'exact',
              onTap: () => {
                if (sugorokuFinishRule !== 'exact') applySetting(() => { sugorokuFinishRule = 'exact'; });
              },
            },
          ],
        },
      );
    } else {
      options.push({
        label: t('boardgame.lobby.takeoffLabel'),
        choices: [
          {
            label: t('boardgame.lobby.takeoff56'),
            active: takeoffRule === 'fiveOrSix',
            onTap: () => {
              if (takeoffRule !== 'fiveOrSix') applySetting(() => { takeoffRule = 'fiveOrSix'; });
            },
          },
          {
            label: t('boardgame.lobby.takeoff6'),
            active: takeoffRule === 'sixOnly',
            onTap: () => {
              if (takeoffRule !== 'sixOnly') applySetting(() => { takeoffRule = 'sixOnly'; });
            },
          },
        ],
      });
    }

    // Three options share one row when their button labels still fit; otherwise two per row.
    const optionCols = !wide ? 1 : options.length === 3 && innerW >= lsc(680) ? 3 : 2;
    const optionRows = Math.ceil(options.length / optionCols);
    const settingsCardH =
      sizes.optionTopPad +
      sizes.optionBlockH * optionRows +
      sizes.optionRowGap * (optionRows - 1) +
      lsc(12);
    const settingsPanel = makePanelTex(lobbyDynamicTextures, innerW, settingsCardH, {
      radius: panelRadius,
      pad: panelPad,
    });
    const settingsSpr = new Sprite({ texture: settingsPanel.tex, roundPixels: true });
    settingsSpr.position.set(panelX - settingsPanel.pad, curY - settingsPanel.pad);
    settingsSpr.eventMode = 'none';
    scroll.content.addChild(settingsSpr);

    const optionW = lobbyOptionBlockWidth(layout, optionCols);
    const optionBtnW = lobbyOptionButtonWidth(layout, optionW);
    const optionTrayTex = makeRecessedSlotTex(
      lobbyDynamicTextures,
      optionW,
      sizes.optionTrayH,
      sizes.optionTrayR,
    );
    const optionGold = makeBtnTriplet(
      lobbyDynamicTextures,
      'gold',
      optionBtnW,
      sizes.optionBtnH,
      sizes.optionBtnR,
    );
    const optionWalnut = makeBtnTriplet(
      lobbyDynamicTextures,
      'walnut',
      optionBtnW,
      sizes.optionBtnH,
      sizes.optionBtnR,
    );
    options.forEach((option, idx) => {
      buildLobbyOption(scroll.content, layout, {
        x: panelX + panelPadX + (idx % optionCols) * (optionW + sizes.optionColGap),
        y:
          curY +
          sizes.optionTopPad +
          Math.floor(idx / optionCols) * (sizes.optionBlockH + sizes.optionRowGap),
        label: option.label,
        buttonWidth: optionBtnW,
        trayTexture: optionTrayTex,
        activeTextures: optionGold,
        idleTextures: optionWalnut,
        choices: option.choices,
        markDirty: opts.markDirty,
      });
    });

    curY += settingsCardH + sizes.sectionGap;

    // ── (3) Card 2: Opponents Panel (side-by-side cards, or stacked rows in portrait) ──
    const opponents = activeOpponentsForMode();
    const oppHeaderH = sizes.opponentHeaderH;
    const cardGap = sizes.opponentCardGap;
    const { rowH, rowGap } = sizes;
    const cardNameH = lsc(26);
    // Avatar, name and change button; these cards carry no play-style or difficulty tags.
    const cardH =
      lsc(12) +
      sizes.cardAvatar +
      lsc(4) +
      cardNameH +
      lsc(10) +
      sizes.cardChangeH +
      sizes.cardChangeBottom;
    const oppBodyH = wide ? cardH : opponents.length * rowH + (opponents.length - 1) * rowGap;
    const oppPanelH = oppHeaderH + oppBodyH + sizes.opponentPanelBottom;

    const oppPanel = makePanelTex(lobbyDynamicTextures, innerW, oppPanelH, {
      radius: panelRadius,
      pad: panelPad,
    });
    const oppPanelSpr = new Sprite({ texture: oppPanel.tex, roundPixels: true });
    oppPanelSpr.position.set(panelX - oppPanel.pad, curY - oppPanel.pad);
    oppPanelSpr.eventMode = 'none';
    scroll.content.addChild(oppPanelSpr);

    // Header row: left "同桌伙伴" + right "随机选人"
    const oppTitle = makeText(
      t('boardgame.lobby.opponentsTitle'),
      sizes.opponentTitleFont,
      BG_PALETTE.goldBright,
      { bold: true },
    );
    oppTitle.position.set(
      panelX + panelPadX,
      curY + Math.round((oppHeaderH - oppTitle.height) * 0.5),
    );
    scroll.content.addChild(oppTitle);

    const randBtn = createLobbyButton(layout, {
      markDirty: opts.markDirty,
      width: sizes.randomBtnW,
      height: sizes.randomBtnH,
      textures: makeBtnTriplet(
        lobbyDynamicTextures,
        'walnut',
        sizes.randomBtnW,
        sizes.randomBtnH,
        sizes.randomBtnR,
      ),
      label: t('boardgame.lobby.randomOpponents'),
      icon: opts.uiIcon('boardgame-dice'),
      iconSize: sizes.randomIcon,
      fontSize: sizes.randomFont,
      textColor: BG_PALETTE.ivory,
      onTap: () => {
        applySetting(() => { selectedOpponents = pickRandomDistinct(roster, 3); });
      },
    });
    randBtn.position.set(
      panelX + innerW - panelPadX - sizes.randomBtnW,
      curY + Math.round((oppHeaderH - sizes.randomBtnH) * 0.5),
    );
    scroll.content.addChild(randBtn);

    const cardsY = curY + oppHeaderH + lsc(2);
    const cardsAvailW = innerW - panelPadX * 2;
    // A single opponent keeps the width of one card in a row of three.
    const cardW = wide ? Math.floor((cardsAvailW - cardGap * 2) / 3) : cardsAvailW;
    const cardsStartX = wide
      ? panelX +
        Math.round((innerW - cardW * opponents.length - cardGap * (opponents.length - 1)) * 0.5)
      : panelX + panelPadX;
    const subCardTex = makePanelTex(lobbyDynamicTextures, cardW, wide ? cardH : rowH, {
      radius: sizes.cardRadius,
      subCard: true,
      pad: wide ? 10 : 8,
    });
    const avSize = wide ? sizes.cardAvatar : sizes.rowAvatar;
    const chgBtnW = wide ? cardW - lsc(26) : sizes.rowChangeW;
    const chgBtnH = wide ? sizes.cardChangeH : sizes.rowChangeH;
    const chgTriplet = makeBtnTriplet(
      lobbyDynamicTextures,
      'walnut',
      chgBtnW,
      chgBtnH,
      wide ? sizes.cardChangeR : sizes.rowChangeR,
    );

    opponents.forEach((opp, i) => {
      // Team color is indicated ONLY by the crisp 2.2px avatar border.
      const tStyle = teamStyleOf(seatColorIndexFor(playerCount, i + 1));
      const cx = wide ? cardsStartX + i * (cardW + cardGap) : cardsStartX;
      const cy = wide ? cardsY : cardsY + i * (rowH + rowGap);

      const cardSpr = new Sprite({ texture: subCardTex.tex, roundPixels: true });
      cardSpr.position.set(cx - subCardTex.pad, cy - subCardTex.pad);
      cardSpr.eventMode = 'none';
      scroll.content.addChild(cardSpr);

      const avX = wide ? cx + Math.round((cardW - avSize) * 0.5) : cx + lsc(10);
      const avY = wide ? cy + lsc(12) : cy + Math.round((rowH - avSize) * 0.5);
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
      scroll.content.addChild(portrait);

      const nameNode = makeText(
        characterName(opp.role, opp.gender),
        wide ? sizes.cardNameFont : sizes.rowNameFont,
        BG_PALETTE.ivoryBright,
        { bold: true },
      );
      const rowNameX = avX + avSize + lsc(12);
      const chgX = wide ? cx + sizes.cardChangeInset : cx + cardW - chgBtnW - lsc(10);
      const maxNameW = Math.max(40, wide ? cardW - lsc(20) : chgX - rowNameX - lsc(6));
      if (nameNode.width > maxNameW) nameNode.scale.set(maxNameW / nameNode.width);
      nameNode.position.set(
        wide ? cx + Math.round((cardW - nameNode.width) * 0.5) : rowNameX,
        wide
          ? avY + avSize + lsc(4) + Math.round((cardNameH - nameNode.height) * 0.5)
          : cy + Math.round((rowH - nameNode.height) * 0.5),
      );
      scroll.content.addChild(nameNode);

      const chgBtn = createLobbyButton(layout, {
        markDirty: opts.markDirty,
        width: chgBtnW,
        height: chgBtnH,
        textures: chgTriplet,
        label: t('boardgame.lobby.changeOpponent'),
        fontSize: wide ? sizes.cardChangeFont : sizes.rowChangeFont,
        textColor: BG_PALETTE.ivory,
        onTap: () => {
          opts.playSfx?.('click');
          pickerScrollY = 0;
          openOverlay({ kind: 'opponentPicker', slotIndex: i });
        },
      });
      chgBtn.position.set(
        chgX,
        wide
          ? cy + cardH - chgBtnH - sizes.cardChangeBottom
          : cy + Math.round((rowH - chgBtnH) * 0.5),
      );
      scroll.content.addChild(chgBtn);
    });

    curY += oppPanelH + sizes.sectionGap;

    // ── (4) Bottom Primary CTA: Brushed Champagne-Gold 「开始对局」 ──────────
    const startBtn = createLobbyButton(layout, {
      markDirty: opts.markDirty,
      width: sizes.startW,
      height: sizes.startH,
      textures: makeBtnTriplet(
        lobbyDynamicTextures,
        'gold',
        sizes.startW,
        sizes.startH,
        Math.round(sizes.startH * 0.48),
        true,
      ),
      label: t('boardgame.lobby.startMatch'),
      icon: opts.uiIcon(selectedGame === 'sugoroku' ? 'boardgame-sugoroku' : 'boardgame-ludo'),
      iconSize: lsc(26),
      fontSize: sizes.startFont,
      textColor: BG_PALETTE.inkGoldBtn,
      disabled: pendingMatchAction,
      onTap: startNewMatch,
    });
    startBtn.position.set(panelX + Math.round((innerW - sizes.startW) * 0.5), curY);
    scroll.content.addChild(startBtn);

    curY += sizes.startH + 12;
    settleLobbyScroll(layout, scroll, curY);
  }

  // ── Build 3D Table HUD Screen (Zero Top/Bottom Bars, Board is Hero!) ─────

  function renderTableAvatarsAndBubbles(params: {
    seats: readonly (LudoSeatState | SugorokuSeatState)[];
    playerCount: LudoPlayerCount;
    turnSeat: number;
    matchEnded: boolean;
    anchors: {
      seat0: LudoBoard3DAnchor;
      seat1: LudoBoard3DAnchor;
      seat2: LudoBoard3DAnchor | null;
      seat3: LudoBoard3DAnchor | null;
    } | null;
    metrics: ReturnType<typeof computeLayoutMetrics>;
    layout: ReturnType<typeof computeTableCommonLayout>;
    bubbleSafeDiceY?: number;
  }): void {
    const { seats, playerCount: pCount, turnSeat, matchEnded, anchors, metrics, layout } = params;
    const { W, H, inset, isLandscape, uiScale } = metrics;
    const { shortL, toolbarBottom, dicePadY, pillsBottomY, avSize } = layout;

    const plateBoundsMap = new Map<number, { x: number; y: number; w: number; h: number }>();
    for (let i = 0; i < seats.length; i++) {
      const seat = seats[i];
      const isActive =
        turnSeat === i && !matchEnded && openingAnim === null && victoryCue === null;
      const built = buildMinimalSeatAvatar(seat, avSize, isActive);

      const pos = resolveMinimalSeatPosition({
        seatIndex: i,
        playerCount: pCount,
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
      tableRects.push({ x: pos.x, y: pos.y, width: built.width, height: built.height });
    }

    lastTableSeat0Bounds = plateBoundsMap.get(0) ?? null;
    lastTableSeat3Bounds = plateBoundsMap.get(3) ?? null;
    syncTableControls();

    tableBubbleRects = [];
    if (activeSpeeches.size > 0) {
      const placedBubbleRects: Array<{ x: number; y: number; w: number; h: number }> = [];
      const safeDiceY = params.bubbleSafeDiceY ?? dicePadY;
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
          safeDiceY,
          pillsBottomY,
          placedBubbleRects,
        );
        tableBubbleRects.push({ seat: seatIdx, ...placedBubbleRects[placedBubbleRects.length - 1] });
        node.alpha = speech.alpha;
        activeSpeechNodes.set(seatIdx, node);
        screenLayer.addChild(node);
      }
    }
  }

  function buildTableScreen(): void {
    if (!match) return;
    const snap = match.getSnapshot();
    const metrics = computeLayoutMetrics();
    const { W, H } = metrics;
    const layout = computeTableCommonLayout(metrics);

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

    // 2. Four-Corner Minimalist Avatars, Persistent Table Controls & Speech Bubbles
    renderTableAvatarsAndBubbles({
      seats: snap.seats,
      playerCount: snap.playerCount,
      turnSeat: snap.turnSeat,
      matchEnded: snap.phase === 'match_end',
      anchors: table3d?.getSeatAnchors() ?? null,
      metrics,
      layout,
    });

    // 3. Circular Green-Felt Brass Dice Pad Button
    const canHumanRoll =
      snap.phase === 'awaiting_roll' &&
      Boolean(snap.seats[snap.turnSeat]?.isHuman) &&
      animPhase === 'idle' &&
      openingAnim === null &&
      victoryCue === null &&
      !autoPlay &&
      overlay === null &&
      !pendingMatchAction;

    buildDicePadButton(layout.dicePadX, layout.dicePadY, layout.dicePadSize, canHumanRoll);
    tableRects.push({ x: layout.dicePadX, y: layout.dicePadY, width: layout.dicePadSize, height: layout.dicePadSize });
  }

  function buildMinimalSeatAvatar(
    seat: LudoSeatState | SugorokuSeatState,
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
      turnGlow.alpha = newPulseAlpha();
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
        playerAvatarTexture: playerPortraits.avatarTexture,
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
      fontFamily: entertainmentFontFamily(),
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
    let tailSide: BubbleTailSide;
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
    const bgSpr = createBubbleBackground({
      textures: lobbyDynamicTextures,
      label: `bg-speech-bubble-${seatIdx}`,
      width: bw,
      height: bh,
      radius: r,
      tailSide,
      tailLen,
      tailHalf,
      tailX: tx,
      tailY: ty,
      pad: { left: canvasPad, right: canvasPad, top: canvasPad, bottom: canvasPad },
      fill: '#fff8ea',
      stroke: '#997335',
      strokeWidth: 1.6,
      shadow: { color: 'rgba(9, 5, 2, 0.34)', blur: 6, offsetY: 2 },
    });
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

  function buildDicePadButton(
    x: number,
    y: number,
    size: number,
    enabled: boolean,
    customLabel?: string,
    onRollTap?: () => void,
  ): void {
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
      aura.alpha = newPulseAlpha();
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
    const lbl = makeText(
      customLabel ?? t('boardgame.table.rollDice'),
      size < 80 ? 12.5 : 14,
      0xfff6dc,
      {
        bold: true,
        strokeColor: 0x0d2614,
        strokeWidth: 2.4,
      },
    );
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
        if (onRollTap) {
          onRollTap();
        } else {
          triggerRollDice(performance.now());
        }
      });
    } else {
      holder.eventMode = 'none';
    }
  }

  // ── Build Sugoroku 3D Table HUD Screen ───────────────────────────────────

  function buildSugorokuTableScreen(): void {
    if (!sugorokuMatch) return;
    const liveSnap = sugorokuMatch.getSnapshot();
    const snap =
      animPhase === 'sugoroku_dice' && pendingSugorokuBeforeSnap
        ? pendingSugorokuBeforeSnap
        : liveSnap;
    const metrics = computeLayoutMetrics();
    const { W, H, isLandscape } = metrics;
    const layout = computeTableCommonLayout(metrics);

    pulseNodes = [];
    activeSpeechNodes.clear();

    // 1. Transparent 3D Board Raycast Capture Layer
    const boardHitLayer = new Container();
    boardHitLayer.eventMode = 'static';
    boardHitLayer.hitArea = new Rectangle(0, 0, W, H);
    boardHitLayer.on('pointermove', (ev: FederatedPointerEvent) => {
      if (
        disposed ||
        !sugorokuMatch ||
        !sugoroku3d ||
        animPhase !== 'idle' ||
        openingAnim !== null ||
        victoryCue !== null ||
        overlay !== null
      ) {
        return;
      }
      const cur = sugorokuMatch.getSnapshot();
      const seat = cur.seats[cur.turnSeat];
      if (!seat?.isHuman || autoPlay || seat.skipTurns > 0 || cur.phase !== 'awaiting_roll') {
        boardHitLayer.cursor = 'default';
        return;
      }
      const overTarget =
        sugorokuItemSubPicker?.kind === 'target'
          ? sugoroku3d.pickTargetSeat(ev.global.x, ev.global.y) !== null
          : sugoroku3d.pickDice(ev.global.x, ev.global.y);
      boardHitLayer.cursor = overTarget ? 'pointer' : 'default';
    });
    boardHitLayer.on('pointertap', (ev: FederatedPointerEvent) => {
      if (
        disposed ||
        !sugorokuMatch ||
        overlay !== null ||
        openingAnim !== null ||
        victoryCue !== null
      ) {
        return;
      }
      if (sugorokuItemSubPicker !== null) {
        if (sugorokuItemSubPicker.kind === 'target' && sugoroku3d) {
          const targetSeat = sugoroku3d.pickTargetSeat(ev.global.x, ev.global.y);
          if (targetSeat !== null) {
            ev.stopPropagation();
            triggerSugorokuUseItem(
              sugorokuItemSubPicker.itemIndex,
              { targetSeat },
              performance.now(),
              false,
            );
            return;
          }
        }
        sugorokuItemSubPicker = null;
        syncTableControls();
        opts.markDirty();
        return;
      }
      if (sugoroku3d && animPhase === 'idle' && !pendingMatchAction) {
        const cur = sugorokuMatch.getSnapshot();
        const seat = cur.seats[cur.turnSeat];
        if (seat?.isHuman && !autoPlay && seat.skipTurns === 0 && cur.phase === 'awaiting_roll') {
          if (sugoroku3d.pickDice(ev.global.x, ev.global.y)) {
            ev.stopPropagation();
            triggerSugorokuRoll(performance.now());
            return;
          }
        }
      }
      if (activeSpeeches.size > 0) {
        clearSpeech();
        opts.markDirty();
      }
    });
    screenLayer.addChild(boardHitLayer);

    // 2. Four-Corner Minimalist Avatars, Persistent Table Controls (incl. Item Cards) & Speech Bubbles
    const humanSeat = snap.seats[0];
    const handCount = shownSugorokuHand(liveSnap).length;
    const hasHumanItems = handCount > 0 && liveSnap.phase !== 'match_end';
    const itemDockMetrics = hasHumanItems
      ? computeSugorokuItemDockMetrics(metrics, layout, handCount)
      : null;
    const bubbleSafeDiceY =
      !isLandscape && itemDockMetrics
        ? Math.min(layout.dicePadY, itemDockMetrics.y)
        : layout.dicePadY;

    renderTableAvatarsAndBubbles({
      seats: snap.seats,
      playerCount: snap.playerCount,
      turnSeat: snap.turnSeat,
      matchEnded: snap.phase === 'match_end',
      anchors: sugoroku3d?.getSeatAnchors() ?? null,
      metrics,
      layout,
      bubbleSafeDiceY,
    });

    // 3. Circular Green-Felt Brass Dice Pad Button
    const isHumanTurnReady = canHumanRollSugoroku(snap) && overlay === null;

    const diceLabel = humanSeat?.doubleDiceReady
      ? t('boardgame.sugoroku.table.rollDouble')
      : t('boardgame.table.rollDice');
    buildDicePadButton(layout.dicePadX, layout.dicePadY, layout.dicePadSize, isHumanTurnReady, diceLabel, () => {
      triggerSugorokuRoll(performance.now());
    });
    tableRects.push({ x: layout.dicePadX, y: layout.dicePadY, width: layout.dicePadSize, height: layout.dicePadSize });
    if (itemDockMetrics) {
      const { x, y, totalW, cardH } = itemDockMetrics;
      tableRects.push({ x, y, width: totalW, height: cardH });
    }
  }

  // The shared dialogs center and clamp against the same viewport as the rest of this page.
  function modalViewport(): BoardGameClubViewport {
    const { W, H, inset } = computeLayoutMetrics();
    return { width: W, height: H, inset };
  }

  // ── Modal 1: Opponent Picker (Deep Walnut Subcard Grid, Zero Difficulty/Style Tags) ─

  function buildOpponentPickerModal(slotIndex: number): void {
    const { isLandscape } = computeLayoutMetrics();
    const frame = createEntertainmentModal(overlayLayer, {
      viewport: modalViewport(),
      textures: overlayDynamicTextures,
      busy: pendingMatchAction,
      markDirty: opts.markDirty,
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

  // ── Modal 2: Rules Reference (Ludo or Sugoroku — 4 Recessed Dark Walnut Cards) ─

  function buildRulesModal(): void {
    const { isLandscape } = computeLayoutMetrics();
    const isSugoroku = currentActiveGame() === 'sugoroku';
    const frame = createEntertainmentModal(overlayLayer, {
      viewport: modalViewport(),
      textures: overlayDynamicTextures,
      busy: pendingMatchAction,
      markDirty: opts.markDirty,
      maxWidth: isLandscape ? 540 : 370,
      maxHeight: isLandscape ? 480 : 520,
      title: t(isSugoroku ? 'boardgame.sugoroku.rulesModal.title' : 'boardgame.rulesModal.title'),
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

    const sections: Array<{ num: string; titleKey: string; bodyKey: string; color: number }> = isSugoroku
      ? [
          {
            num: '1',
            titleKey: 'boardgame.sugoroku.rulesModal.raceTitle',
            bodyKey: 'boardgame.sugoroku.rulesModal.raceBody',
            color: TEAM_STYLES[0].main,
          },
          {
            num: '2',
            titleKey: 'boardgame.sugoroku.rulesModal.tilesTitle',
            bodyKey: 'boardgame.sugoroku.rulesModal.tilesBody',
            color: TEAM_STYLES[1].main,
          },
          {
            num: '3',
            titleKey: 'boardgame.sugoroku.rulesModal.itemsTitle',
            bodyKey: 'boardgame.sugoroku.rulesModal.itemsBody',
            color: TEAM_STYLES[2].main,
          },
          {
            num: '4',
            titleKey: 'boardgame.sugoroku.rulesModal.chainTitle',
            bodyKey: 'boardgame.sugoroku.rulesModal.chainBody',
            color: TEAM_STYLES[3].main,
          },
        ]
      : [
          {
            num: '1',
            titleKey: 'boardgame.rulesModal.takeoffTitle',
            bodyKey: 'boardgame.rulesModal.takeoffBody',
            color: TEAM_STYLES[0].main,
          },
          {
            num: '2',
            titleKey: 'boardgame.rulesModal.jumpTitle',
            bodyKey: 'boardgame.rulesModal.jumpBody',
            color: TEAM_STYLES[1].main,
          },
          {
            num: '3',
            titleKey: 'boardgame.rulesModal.bumpTitle',
            bodyKey: 'boardgame.rulesModal.bumpBody',
            color: TEAM_STYLES[2].main,
          },
          {
            num: '4',
            titleKey: 'boardgame.rulesModal.finishTitle',
            bodyKey: 'boardgame.rulesModal.finishBody',
            color: TEAM_STYLES[3].main,
          },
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
    const okBtn = createTextureButton({
      markDirty: opts.markDirty,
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

  // ── Statistics (shared with the mahjong parlor) ──────────────────────────

  function buildStatsModal(tab: BoardGameId, page: EntertainmentStatsPage): void {
    const world = opts.getWorld();
    const scroll = buildEntertainmentStatsModal(overlayLayer, {
      viewport: modalViewport(),
      textures: overlayDynamicTextures,
      uiIcon: opts.uiIcon,
      portraitTexture: opts.portraitTexture,
      tabs: (['ludo', 'sugoroku'] as const).map((game) => ({
        label: t(game === 'ludo' ? 'boardgame.games.ludo' : 'boardgame.games.sugoroku'),
        active: game === tab,
        onSelect: (kept) => openStats(game, kept),
      })),
      view: tab === 'ludo' ? ludoStatsView(ludoStats(world)) : sugorokuStatsView(sugorokuStats(world)),
      page,
      onPage: (next) => openStats(tab, next),
      initialScroll: statsScrollY,
      onScrollChange: (y) => {
        statsScrollY = y;
      },
      onClose: () => {
        opts.playSfx?.('click');
        dismissOverlay(false);
      },
      markDirty: opts.markDirty,
    });
    overlayScrollHandles.push(scroll);
  }

  // ── Modal 3: Quit Confirmation (Shared Entertainment Confirm Dialog) ──────

  function buildQuitConfirmModal(): void {
    buildEntertainmentConfirm(overlayLayer, {
      viewport: modalViewport(),
      textures: overlayDynamicTextures,
      title: t('boardgame.table.quitConfirmTitle'),
      body: t(
        sugorokuMatch
          ? 'boardgame.sugoroku.table.quitConfirmBody'
          : 'boardgame.table.quitConfirmBody',
      ),
      cancelLabel: t('common.cancel'),
      confirmLabel: t('boardgame.table.quitConfirmOk'),
      busy: pendingMatchAction,
      onCancel: () => {
        opts.playSfx?.('click');
        dismissOverlay(false);
      },
      onConfirm: abandonCurrentMatch,
      markDirty: opts.markDirty,
    });
  }

  // ── Modal 4: Final Result & Rankings Stage (Shared Entertainment Result Stage) ─

  function buildFinalResultModal(): void {
    if (!hasActiveMatch()) return;
    const { W, H, inset } = computeLayoutMetrics();

    let subtitle: string;
    let isTwoPlayer: boolean;
    let entries: EntertainmentResultRankEntry[];
    let champInfo: {
      name: string;
      isHuman: boolean;
      profile?: LudoCharacterProfile;
      rankLabel: string;
      quote: string | null;
    } | null = null;

    if (sugorokuMatch) {
      const snap = sugorokuMatch.getSnapshot();
      const rankings: readonly SugorokuRankingEntry[] = snap.rankings ?? [];
      const champ = rankings[0];
      isTwoPlayer = rankings.length <= 2;
      subtitle = `${t(snap.playerCount === 2 ? 'boardgame.lobby.mode2p' : 'boardgame.lobby.mode4p')} · ${t(snap.courseLength === 'short' ? 'boardgame.sugoroku.lobby.courseShort' : 'boardgame.sugoroku.lobby.courseStandard')} · ${t(snap.finishRule === 'exact' ? 'boardgame.sugoroku.lobby.finishExact' : 'boardgame.sugoroku.lobby.finishOvershoot')}`;

      entries = rankings.map((entry) => {
        const tStyle = teamStyleByColor(entry.color);
        const isFirst = entry.rank === 1;
        return {
          rank: entry.rank,
          name: seatDisplayName(entry),
          isHuman: entry.isHuman,
          profile: entry.profile,
          expression:
            entry.rank === 1 ? 'happy' : entry.rank === rankings.length ? 'sad' : 'smile',
          accentColor: tStyle.main,
          avatarBorderColor: tStyle.main,
          rankPillLabel: t('boardgame.result.rankLabel', { n: entry.rank }),
          rankPillBg: isFirst ? 0xdba544 : 0x3c3227,
          rankPillText: isFirst ? BG_PALETTE.inkGoldBtn : BG_PALETTE.ivory,
          valueText: isFirst
            ? t('boardgame.sugoroku.result.finishedTag')
            : t('boardgame.sugoroku.result.progressUnit', {
                cur: entry.tileIndex,
                goal: entry.goalIndex,
              }),
        };
      });

      if (champ) {
        champInfo = {
          name: seatDisplayName(champ),
          isHuman: champ.isHuman,
          profile: champ.profile,
          rankLabel: t('boardgame.result.rankLabel', { n: 1 }),
          quote:
            !champ.isHuman && champ.profile
              ? sugorokuSpeechTextFor(champ.profile, 'matchWin')
              : null,
        };
      }
    } else {
      const snap = match!.getSnapshot();
      const rankings: readonly LudoRankingEntry[] = snap.rankings ?? [];
      const champ = rankings[0];
      isTwoPlayer = rankings.length <= 2;
      subtitle = `${t(snap.playerCount === 2 ? 'boardgame.lobby.mode2p' : 'boardgame.lobby.mode4p')} · ${t(snap.takeoffRule === 'fiveOrSix' ? 'boardgame.lobby.takeoff56' : 'boardgame.lobby.takeoff6')}`;

      entries = rankings.map((entry) => {
        const tStyle = teamStyleByColor(entry.color);
        const isFirst = entry.rank === 1;
        return {
          rank: entry.rank,
          name: seatDisplayName(entry),
          isHuman: entry.isHuman,
          profile: entry.profile,
          expression:
            entry.rank === 1 ? 'happy' : entry.rank === rankings.length ? 'sad' : 'smile',
          accentColor: tStyle.main,
          avatarBorderColor: tStyle.main,
          rankPillLabel: t('boardgame.result.rankLabel', { n: entry.rank }),
          rankPillBg: isFirst ? 0xdba544 : 0x3c3227,
          rankPillText: isFirst ? BG_PALETTE.inkGoldBtn : BG_PALETTE.ivory,
          valueText: t('boardgame.result.arrivedUnit', { n: entry.arrivedCount }),
        };
      });

      if (champ) {
        champInfo = {
          name: seatDisplayName(champ),
          isHuman: champ.isHuman,
          profile: champ.profile,
          rankLabel: t('boardgame.result.rankLabel', { n: 1 }),
          quote: !champ.isHuman && champ.profile ? speechTextFor(champ.profile, 'matchWin') : null,
        };
      }
    }

    finalResultHandle = buildEntertainmentResultStage(overlayLayer, {
      width: W,
      height: H,
      inset,
      maxStageWidth: isTwoPlayer ? 940 : 980,
      maxStageHeight: isTwoPlayer ? 460 : 540,
      maxPortraitStageHeight: isTwoPlayer ? 430 : 530,
      backdropTexture: getArtTexture(ART_SETTLEMENT_BOARD),
      showTitleSplash: false,
      titleIcon: opts.uiIcon('boardgame-trophy'),
      title: t('boardgame.result.finalTitle'),
      subtitle,
      theme: {
        leftBg: 0x281c13,
        rightBg: 0x151c1a,
        veilColor: 0x0d1412,
        veilAlphaWide: 0.80,
        veilAlphaNarrow: 0.72,
        dividerColor: 0xffe48f,
        dividerAlpha: 0.72,
        borderColor: 0xdba544,
        nameplateBg: 0x261a11,
        nameplateBorder: 0xffe48f,
        rowBg: 0x1a1e1c,
        rowBorder: 0x5c4b35,
        rowFirstBg: 0x352616,
        rowFirstBorder: 0xffe48f,
        titleSplashFallbackBg: 0x6e231c,
        subtitleColor: 0xd8c7aa,
      },
      champion: champInfo,
      entries,
      rowHeights: isTwoPlayer
        ? {
            wideFirst: 78,
            wideOther: 68,
            compactFirst: 64,
            compactOther: 56,
            gapWide: 12,
            gapCompact: 9,
          }
        : {
            wideFirst: 62,
            wideOther: 52,
            compactFirst: 56,
            compactOther: 48,
            gapWide: 8,
            gapCompact: 7,
          },
      portraitTexture: opts.portraitTexture,
      fullPortraitTexture: (role, gender) =>
        opts.fullPortraitFailed?.(role, gender)
          ? undefined
          : opts.fullPortraitTexture?.(role, gender),
      playerAvatarTexture: (expr) => playerPortraits.avatarTexture(expr),
      playerFullPortraitTexture: (expr) =>
        playerPortraits.fullFailed()
          ? undefined
          : playerPortraits.fullTexture(expr ?? 'smile'),
      playerName: playerPortraits.displayName,
      actions: [
        {
          label: t('boardgame.result.backLobby'),
          bgColor: 0x453528,
          bgHoverColor: 0x584434,
          lipColor: 0x1a110b,
          borderColor: 0x9e7d4b,
          textColor: 0xfff5e4,
          disabled: pendingMatchAction,
          onTap: () => {
            opts.playSfx?.('click');
            returnToLobby(false);
          },
        },
        {
          label: t('boardgame.result.playAgain'),
          tone: 'gold',
          disabled: pendingMatchAction,
          onTap: startNewMatch,
        },
      ],
      isHumanChampion: Boolean(champInfo?.isHuman),
      confettiColors: [
        TEAM_STYLES[0].main,
        TEAM_STYLES[1].main,
        TEAM_STYLES[2].main,
        TEAM_STYLES[3].main,
        BG_PALETTE.goldBright,
        BG_PALETTE.goldWarm,
      ],
      reduceMotion: pulseFps === 0,
      animStartAt: finalResultAnimStartAt || performance.now(),
      skipAnimation: finalResultAnimSkipped,
      revealedRanks: finalResultRevealedRanks,
      onRowReveal: () => opts.playSfx?.('rankReveal'),
      onAnimationSkipped: () => {
        finalResultAnimSkipped = true;
      },
      markDirty: opts.markDirty,
    });
  }

  // ── Rebuild orchestration ────────────────────────────────────────────────

  function rebuildScreen(): void {
    if (disposed) return;
    clearScrollHandles();
    clearContainer(screenLayer);
    clearDynamicTextures(lobbyDynamicTextures);
    usedScreenBtnKeys.clear();
    pulseNodes = [];
    activeSpeechNodes.clear();
    tableRects.length = 0;

    if (screen === 'lobby') {
      buildLobbyScreen();
      syncTableControls();
    } else if (sugorokuMatch) {
      buildSugorokuTableScreen();
    } else {
      buildTableScreen();
    }
    // Skipped when a build throws: the partial screen still shows these textures.
    releaseUnusedScreenBtnTextures();
  }

  function rebuildOverlay(): void {
    if (disposed) return;
    finalResultHandle?.dispose();
    finalResultHandle = null;
    clearOverlayScrollHandles();
    clearContainer(overlayLayer);
    clearDynamicTextures(overlayDynamicTextures);
    if (!overlay) return;

    if (overlay.kind === 'opponentPicker') {
      buildOpponentPickerModal(overlay.slotIndex);
    } else if (overlay.kind === 'rules') {
      buildRulesModal();
    } else if (overlay.kind === 'stats') {
      buildStatsModal(overlay.tab, overlay.page);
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
    if (ev.code === 'Escape' && overlay === null && sugorokuItemSubPicker !== null) {
      ev.preventDefault();
      sugorokuItemSubPicker = null;
      syncTableControls();
      opts.markDirty();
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
      if (finalResultHandle?.skipAnimation?.()) {
        ev.preventDefault();
      }
      return;
    }

    if (overlay !== null || animPhase !== 'idle') return;

    if (sugorokuMatch) {
      if (sugorokuItemSubPicker !== null) return;
      const snap = sugorokuMatch.getSnapshot();
      const seat = snap.seats[snap.turnSeat];
      if (!seat?.isHuman || autoPlay || seat.skipTurns > 0) return;
      if (snap.phase === 'awaiting_roll') {
        ev.preventDefault();
        triggerSugorokuRoll(now);
      }
      return;
    }

    if (!match) return;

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
    pulse.reset();
    if (openingAnim !== null || victoryCue !== null) {
      rebuildPresentation();
    }
    if (overlay?.kind === 'finalResult') {
      rebuildOverlay();
    }
    opts.markDirty();
  });

  // ── Initial mount & auto-resume check ────────────────────────────────────

  if (opts.host && opts.uiCanvas) {
    // A direct link reaches the lobby before anything has attached the shared 3D canvas.
    opts.host.mountCanvas(opts.uiCanvas);
    // Both boards use this wood but load it only when built, after a match has opened.
    preloadImage('art/boardgame/table-wood.webp');
  }
  ensureArtTextures();
  playerPortraits.avatarTexture('smile');

  const existingActive = boardGameActiveMatch(initialWorld);
  let resumedLudo: LudoMatch | null = null;
  let resumedSugoroku: SugorokuMatch | null = null;
  if (existingActive && existingActive.gameId === 'ludo' && existingActive.snapshot) {
    try {
      resumedLudo = LudoMatch.fromSnapshot(existingActive.snapshot);
    } catch {
      resumedLudo = null;
    }
  } else if (existingActive && existingActive.gameId === 'sugoroku' && existingActive.snapshot) {
    try {
      resumedSugoroku = SugorokuMatch.fromSnapshot(existingActive.snapshot);
    } catch {
      resumedSugoroku = null;
    }
  }

  if (resumedLudo) {
    enterTableWithMatch(resumedLudo, false);
  } else if (resumedSugoroku) {
    enterTableWithSugorokuMatch(resumedSugoroku, false);
  } else {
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

    bottomControls(): OccupiedRect[] {
      if (disposed) return [];
      return [...tableRects, ...tapTargetRects(root, [screenLayer, tableControlsLayer], viewport)];
    },

    update(now: number, active: boolean): boolean {
      if (disposed) return false;
      let dirty = false;
      if (overlay !== null) pulsePausedMs += now - lastPulseTickAt;
      lastPulseTickAt = now;

      for (let i = 0; i < activeScrollHandles.length; i++) {
        if (activeScrollHandles[i].update(now)) dirty = true;
      }
      for (let i = 0; i < overlayScrollHandles.length; i++) {
        if (overlayScrollHandles[i].update(now)) dirty = true;
      }

      if (screen === 'table' && hasActiveMatch()) {
        const active3d = sugorokuMatch ? sugoroku3d : table3d;
        if (active3d) {
          const needs3d = active3d.update(now, overlay !== null);
          if (active && needs3d) {
            active3d.render();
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

        if (overlay?.kind === 'finalResult' && finalResultHandle?.update?.(now)) {
          dirty = true;
        }

        if (sugorokuMatch) {
          if (animPhase === 'sugoroku_dice') {
            const done = sugoroku3d ? !sugoroku3d.isAnimating() : now >= animFallbackEndAt;
            if (done) {
              onSugorokuDiceComplete(now);
              dirty = true;
            }
          } else if (animPhase === 'sugoroku_steps') {
            const done = sugoroku3d ? !sugoroku3d.isAnimating() : now >= animFallbackEndAt;
            if (done) {
              onSugorokuStepsComplete(now);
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
            const snap = sugorokuMatch.getSnapshot();
            if (snap.phase === 'awaiting_roll') {
              const seat = snap.seats[snap.turnSeat];
              if (seat) {
                if (seat.skipTurns > 0) {
                  triggerSugorokuSkipTurn(now);
                  dirty = true;
                } else if (!seat.isHuman || autoPlay) {
                  const action = sugorokuMatch.chooseAiAction();
                  if (action.kind === 'skip_turn') {
                    triggerSugorokuSkipTurn(now);
                  } else if (action.kind === 'use_item') {
                    triggerSugorokuUseItem(
                      action.itemIndex,
                      { targetSeat: action.targetSeat, chosenDice: action.chosenDice },
                      now,
                      false,
                    );
                  } else {
                    triggerSugorokuRoll(now);
                  }
                  dirty = true;
                }
              }
            }
          }
        } else if (match) {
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
        }

        if (sugorokuMatch && sugorokuHeadCallout) {
          const canShowCallout =
            overlay === null &&
            openingAnim === null &&
            victoryCue === null &&
            animPhase === 'sugoroku_steps' &&
            pendingSugorokuEvent !== null &&
            sugoroku3d !== null;
          const anchor = canShowCallout ? sugoroku3d!.getActiveCalloutAnchor() : null;
          if (anchor && pendingSugorokuEvent) {
            const snapForCallout = pendingSugorokuAfterSnap ?? sugorokuMatch.getSnapshot();
            const callout = resolveSugorokuStepCallout(
              pendingSugorokuEvent,
              snapForCallout,
              anchor.stepIndex,
            );
            if (callout) {
              const calloutKey = `${pendingSugorokuEvent.seq}|${anchor.stepIndex}|${callout.text}`;
              if (calloutKey !== lastSugorokuCalloutSfxKey) {
                lastSugorokuCalloutSfxKey = calloutKey;
                opts.playSfx?.(SUGOROKU_CALLOUT_SFX[callout.tone]);
                if (fireSugorokuReactions(anchor.stepIndex, now)) {
                  rebuildScreen();
                  dirty = true;
                }
              }
              const metrics = computeLayoutMetrics();
              const { toolbarBottom } = computeTableToolbarLayout(metrics);
              const avSize = computeTableAvatarSize(
                metrics.W,
                metrics.H,
                metrics.usableW,
                metrics.isLandscape,
                metrics.sc,
              );
              if (
                sugorokuHeadCallout.sync({
                  visible: true,
                  key: calloutKey,
                  text: callout.text,
                  anchor,
                  H: metrics.H,
                  inset: metrics.inset,
                  usableW: metrics.usableW,
                  isLandscape: metrics.isLandscape,
                  toolbarBottom,
                  avSize,
                  bubbleRects: tableBubbleRects.filter((r) => activeSpeeches.has(r.seat)),
                })
              ) {
                dirty = true;
              }
            } else if (hideSugorokuHeadCallout()) {
              dirty = true;
            }
          } else if (hideSugorokuHeadCallout()) {
            dirty = true;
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
          if (expiredAny) restoreSugorokuFaces();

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
          const pulseNow = now - pulsePausedMs;
          if (pulseFps === 0 || pulse.due(pulseNow, pulseFps)) {
            pulse.commit(pulseNow, pulseFps);
            pulseAlpha = pulseFps > 0 ? 0.56 + 0.44 * Math.sin(pulseNow * 0.006) : 1;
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

      const nextAppearanceSig = playerPortraits.appearanceSig(world);
      const nextOwnerName = playerPortraits.ownerName(world);
      const appearanceChanged = nextAppearanceSig !== lastPlayerAppearanceSig;
      const ownerNameChanged = nextOwnerName !== lastPlayerOwnerName;
      lastPlayerAppearanceSig = nextAppearanceSig;
      lastPlayerOwnerName = nextOwnerName;

      if (appearanceChanged) {
        playerPortraits.clear();
        playerPortraits.avatarTexture('smile');
        if (screen === 'table') {
          playerPortraits.fullTexture('happy');
        }
        sugoroku3d?.setPlayerAppearance(resolvePlayerAppearance(world));
      }

      if (
        screen === 'table' &&
        hasActiveMatch() &&
        !isMatchEnded() &&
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
      if (sugorokuItemSubPicker !== null) {
        sugorokuItemSubPicker = null;
        syncTableControls();
        opts.markDirty();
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
      playerPortraits.clearFailed();
      ensureArtTextures();
      rebuildAll();
      opts.markDirty();
    },

    releaseBackgroundResources(): void {
      if (disposed) return;
      table3d?.releaseBackgroundResources();
      sugoroku3d?.releaseBackgroundResources();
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
      table3d = null;
      sugoroku3d?.dispose();
      sugoroku3d = null;
      clearScrollHandles();
      clearOverlayScrollHandles();
      clearContainer(overlayLayer);
      sugorokuItemDock?.dispose();
      sugorokuSubPickerControl?.dispose();
      sugorokuHeadCallout?.dispose();
      sugorokuItemDock = null;
      sugorokuSubPickerControl = null;
      sugorokuHeadCallout = null;
      lastSugorokuCalloutSfxKey = null;
      clearContainer(tableControlsLayer);
      speedControl = null;
      autoControl = null;
      rulesControl?.disposeTextures();
      abandonControl?.disposeTextures();
      exitControl?.disposeTextures();
      rulesControl = null;
      abandonControl = null;
      exitControl = null;
      clearContainer(screenLayer);
      clearDynamicTextures(overlayDynamicTextures);
      clearDynamicTextures(presentationDynamicTextures);
      clearDynamicTextures(lobbyDynamicTextures);
      usedScreenBtnKeys.clear();
      releaseUnusedScreenBtnTextures();
      playerPortraits.clear();
      if (root.parent) {
        root.parent.removeChild(root);
      }
      root.destroy({ children: true });
    },
  };
}
