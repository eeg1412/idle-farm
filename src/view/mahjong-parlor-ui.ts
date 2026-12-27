import {
  CanvasSource,
  Container,
  Graphics,
  Rectangle,
  Sprite,
  Texture,
  type FederatedPointerEvent,
  type Text,
} from '../gl-ui/index.ts';
import {
  MAHJONG_BUY_IN_4P,
  computeMahjongSettlementPreview,
  createMahjongMatch,
  deserializeMahjongMatch,
  doraFromIndicator,
  getActiveManorCharacters,
  mahjongActiveMatch,
  mahjongEntryCost,
  sortTiles,
  type DiscardEntry,
  type MahjongCharacterProfile,
  type MahjongEvent,
  type MahjongExpression,
  type MahjongLength,
  type MahjongMatch,
  type MahjongMatchSnapshot,
  type MahjongMode,
  type MahjongSettlementSummary,
  type MahjongSpeechEvent,
  type MatchResult,
  type PlayerReactionActions,
  type PlayerTurnActions,
  type RoundResult,
  type SeatState,
  type TileInstance,
  type TileType,
  type WaitHint,
} from '../game/mahjong/index.ts';
import { onLocaleChange, t } from '../i18n/index.ts';
import managerPortraits from '../content/manager-portraits.json' with { type: 'json' };
import {
  sanitizeManorAppearance,
  type ManorExpressionId,
  type ManorOwnerAppearance,
} from '../game/manor-profile.ts';
import { graphicsProfile, mahjongPulseSlot, onGraphicsChange } from '../platform/graphics.ts';
import {
  createManorOwnerAvatarTexture,
  createManorOwnerFullTexture,
  manorAppearanceKey,
} from './manor-owner-2d.ts';
import {
  MAHJONG_TILE_RATIO,
  createMahjongTileAtlas,
  type MahjongTileAtlas,
} from './mahjong-tiles.ts';
import {
  DIFFICULTY_COLORS,
  MJ_PALETTE,
  STYLE_COLORS,
  attachDoraShimmer,
  brightenColor,
  buildFinalResultOverlay,
  buildMeldStrip,
  buildOpponentPickerOverlay,
  buildQuitConfirmOverlay,
  buildRoundResultOverlay,
  buildScoreFlowOverlay,
  buildYakuReferenceOverlay,
  characterName,
  characterTitle,
  createButton,
  createPill,
  createPlayerAvatarFrame,
  createPortraitFrame,
  createScrollContainer,
  createTileSprite,
  darkenColor,
  formatCoins,
  formatPoints,
  limitTierLabel,
  makeText,
  roundLabel,
  windLabel,
  type DoraShimmerHandle,
  type MahjongOverlayContext,
  type OverlayHandle,
  type ScrollContainerHandle,
} from './mahjong-overlays.ts';
import type { SharedThreeHost } from '../harbor/shared-renderer.ts';
import {
  MahjongTable3DScene,
  type MahjongTable3DAnchors,
  type MahjongTable3DSeatSnapshot,
  type MahjongTable3DState,
} from '../harbor/mahjong-table-3d.ts';

type PortraitMetric = {
  width: number;
  height: number;
  faceX: number;
  inkLeft: number;
  inkRight: number;
};

const PORTRAIT_METRICS = managerPortraits as Record<string, Record<string, PortraitMetric>>;

export type MahjongSfxKind =
  | 'select'
  | 'drawTile'
  | 'tile'
  | 'call'
  | 'riichi'
  | 'dealIn'
  | 'win'
  | 'draw'
  | 'scoreFlow'
  | 'matchEnd';

export type MahjongParlorViewport = {
  width: number;
  height: number;
  inset: { top: number; bottom: number; left: number; right: number };
};

export type MahjongParlorOptions = {
  host?: SharedThreeHost;
  uiCanvas?: HTMLCanvasElement;
  getWorld: () => any;
  dispatchAction?: (name: string, ...args: any[]) => Promise<any>;
  markDirty: () => void;
  onExit: () => void;
  onOverlayChange?: (open: boolean) => void;
  playSfx?: (kind: MahjongSfxKind) => void;
  uiIcon: (id: string) => Texture | undefined;
  cachedTexture: (path: string) => Texture | undefined;
  loadTexture: (path: string) => Promise<Texture | undefined>;
  portraitTexture: (role: string, gender: string, expression: string) => Texture | undefined;
  fullPortraitTexture?: (role: string, gender: string) => Texture | undefined;
  fullPortraitFailed?: (role: string, gender: string) => boolean;
  /** Loads the smile/happy/sad avatars and full portraits of a match's opponents without a rebuild. */
  prewarmPortraits?: (opponents: readonly MahjongCharacterProfile[]) => void;
  initialViewport: MahjongParlorViewport;
};

export type MahjongParlorController = {
  resize(viewport: MahjongParlorViewport): void;
  update(now: number, active: boolean): boolean;
  sync(world: any): void;
  handleBack(): boolean;
  hasOverlay?(): boolean;
  isOverlayBusy?(): boolean;
  closeOverlayFromBack?(): void;
  flushBeforeExit?(): void;
  releaseBackgroundResources?(): void;
  onIconsLoaded(): void;
  dispose(): void;
};

type OverlayState =
  | null
  | { kind: 'pickOpponent'; slotIndex: number }
  | { kind: 'yaku' }
  | { kind: 'quitConfirm' };

type ComboPickerState =
  | null
  | { kind: 'chi'; targetTile: TileInstance; combos: TileInstance[][] }
  | { kind: 'pon'; targetTile: TileInstance; combos: TileInstance[][] }
  | {
      kind: 'kan';
      options: Array<
        | { kind: 'ankan'; type: TileType }
        | { kind: 'kakan'; tile: TileInstance }
      >;
    };

type SpeechBubbleState = {
  seat: number;
  text: string;
  createdAt: number;
  expiresAt: number;
  lastTickAt?: number;
  alpha: number;
};

type CutInActionKind = 'chi' | 'pon' | 'kan' | 'kita' | 'riichi' | 'tsumo' | 'ron';

type CutInState = {
  seatIdx: number;
  isHuman: boolean;
  actionKind: CutInActionKind;
  actionText: string;
  speaker: string;
  accentColor: number;
  profile?: MahjongCharacterProfile;
  expression: MahjongExpression;
  seatWind: number;
  focusTiles: TileInstance[];
  createdAt: number;
  durationMs: number;
  blocksRoundOverlay: boolean;
};

type CutInSpeedLine = {
  yFrac: number;
  len: number;
  speed: number;
  phase: number;
  color: number;
  alpha: number;
  thick: number;
};

type CutInAnimRefs = {
  bandNode: Container;
  bandH: number;
  skewPx: number;
  speedLinesGfx: Graphics;
  speedLines: CutInSpeedLine[];
  leftNode: Container;
  leftTargetX: number;
  titleNode: Container;
  tilesNode: Container;
  rightTargetX: number;
  tilesBaseY: number;
  portraitMask?: Graphics;
  portraitBottomY: number;
  starburstNode?: Graphics;
  sheenNode?: Graphics;
  sheenSpan: number;
  riichiStickNode?: Sprite;
  riichiStickTargetX: number;
  flashGfx: Graphics;
};

type DrawAnimState = {
  tileId: number;
  startAt: number;
  durationMs: number;
};

type SortAnimMove = {
  fromX: number;
  toX: number;
  arc: boolean;
};

type SortAnimState = {
  startAt: number;
  durationMs: number;
  moves: Map<number, SortAnimMove>;
};

type PendingTedashiSort = {
  prevXMap: Map<number, number>;
  insertedId: number;
  startAt: number;
};

type HandTileNodeRef = {
  container: Container;
  baseX: number;
  baseY: number;
  isDrawn: boolean;
};

function easeOutCubic(t: number): number {
  const inv = 1 - t;
  return 1 - inv * inv * inv;
}

type RoundBannerState = {
  roundText: string;
  honba: number;
  dealerName: string;
  dealerWind: string;
  isHumanDealer: boolean;
  createdAt: number;
  durationMs: number;
};

type RoundBannerAnimRefs = {
  bandNode: Container;
  topRule: Graphics;
  bottomRule: Graphics;
  titleNode: Container;
  titleBaseScale: number;
  splashNode?: Container;
  sheenNode?: Graphics;
  sheenSpan: number;
  subNode: Container;
  subBaseY: number;
};

type PendingDealInCutIn = {
  seatIdx: number;
  accentColor: number;
  focusTiles: TileInstance[];
  blocksRoundOverlay: boolean;
  expression: MahjongExpression;
};

type DealInStrikeState = {
  tile: TileInstance;
  fromSeat: number;
  winnerSeat: number;
  originX: number;
  originY: number;
  targetX: number;
  targetY: number;
  createdAt: number;
  durationMs: number;
  pendingCutIn: PendingDealInCutIn;
};

type DealInSparkParticle = {
  node: Graphics;
  angle: number;
  speed: number;
  gravity: number;
  spin: number;
};

type DealInSmokePuff = {
  node: Graphics;
  angle: number;
  speed: number;
  rise: number;
  delayMs: number;
  maxAlpha: number;
  spin: number;
};

type DealInStrikeRefs = {
  scrim: Graphics;
  smokePuffs: DealInSmokePuff[];
  waveOuter: Graphics;
  waveInner: Graphics;
  fireballCorona: Graphics;
  fireballMid: Graphics;
  flashCircle: Graphics;
  tileHalo: Graphics;
  tileNode: Container;
  sparks: DealInSparkParticle[];
  arcSegments: Graphics[];
  arcHead: Graphics;
  arcOriginX: number;
  arcOriginY: number;
  arcCtrlX: number;
  arcCtrlY: number;
  arcTargetX: number;
  arcTargetY: number;
  shakeAmp: number;
};

const PARLOR_BG_PATH = 'art/mahjong/parlor-bg.webp';
const TABLE_FELT_PATH = 'art/mahjong/table-felt.webp';
const MAHJONG_ART_PATHS = [
  'art/mahjong/settlement-board.webp',
  'art/mahjong/brush-splash-red.webp',
  'art/mahjong/han-medallion.webp',
  'art/mahjong/action-seal.webp',
  'art/mahjong/lobby-signboard.webp',
  'art/mahjong/lobby-rule-ribbon.webp',
  'art/mahjong/lobby-btn-green.webp',
  'art/mahjong/lobby-btn-start.webp',
  'art/mahjong/lobby-btn-cream.webp',
  'art/mahjong/table-btn-walnut.webp',
  'art/mahjong/table-btn-active.webp',
  'art/mahjong/table-btn-forfeit.webp',
] as const;

function mahjongToManorExpression(expr: MahjongExpression): ManorExpressionId {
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

export function mountMahjongParlor(
  parent: Container,
  opts: MahjongParlorOptions,
): MahjongParlorController {
  let disposed = false;
  let viewport: MahjongParlorViewport = {
    width: opts.initialViewport.width,
    height: opts.initialViewport.height,
    inset: { ...opts.initialViewport.inset },
  };

  const atlas: MahjongTileAtlas = createMahjongTileAtlas();
  const table3d: MahjongTable3DScene | null =
    opts.host && opts.uiCanvas ? new MahjongTable3DScene(opts.host, opts.uiCanvas) : null;
  let lastTopReserved = 68;
  let lastBottomReserved = 148;

  // Root layer stack (ordered back-to-front; gl-ui renders in child order)
  const root = new Container();
  root.label = 'mahjong-parlor-root';
  parent.addChild(root);

  const screenLayer = new Container();
  screenLayer.label = 'mahjong-screen-layer';
  root.addChild(screenLayer);

  const tableControlsLayer = new Container();
  tableControlsLayer.label = 'mahjong-table-controls-layer';
  tableControlsLayer.visible = false;
  root.addChild(tableControlsLayer);

  const tenpaiButtonLayer = new Container();
  tenpaiButtonLayer.label = 'mahjong-tenpai-button-layer';
  tenpaiButtonLayer.visible = false;
  root.addChild(tenpaiButtonLayer);

  const tenpaiPopupLayer = new Container();
  tenpaiPopupLayer.label = 'mahjong-tenpai-popup-layer';
  tenpaiPopupLayer.eventMode = 'none';
  root.addChild(tenpaiPopupLayer);

  const roundBannerLayer = new Container();
  roundBannerLayer.label = 'mahjong-round-banner-layer';
  roundBannerLayer.eventMode = 'none';
  root.addChild(roundBannerLayer);

  const dealInLayer = new Container();
  dealInLayer.label = 'mahjong-deal-in-layer';
  dealInLayer.eventMode = 'none';
  root.addChild(dealInLayer);

  const cutInLayer = new Container();
  cutInLayer.label = 'mahjong-cutin-layer';
  cutInLayer.eventMode = 'none';
  root.addChild(cutInLayer);

  const overlayLayer = new Container();
  overlayLayer.label = 'mahjong-overlay-layer';
  root.addChild(overlayLayer);

  // State
  let screen: 'lobby' | 'table' = 'lobby';
  let mode: MahjongMode = '4p';
  let length: MahjongLength = 'east';
  let roster: MahjongCharacterProfile[] = getActiveManorCharacters(opts.getWorld());
  let selectedOpponents: MahjongCharacterProfile[] = pickRandomDistinct(roster, 3);

  let match: MahjongMatch | null = null;
  let currentBuyIn: bigint = MAHJONG_BUY_IN_4P;
  let lastSettlement: MahjongSettlementSummary | null = null;
  let settledMatchRef: MahjongMatch | null = null;
  let pendingMatchAction = false;
  let pendingRoundOverlayAfterCutIn = false;
  let overlay: OverlayState = null;
  let activeOverlayHandle: OverlayHandle | null = null;
  let lobbyScrollHandle: ScrollContainerHandle | null = null;
  const lobbyDynamicTextures: Texture[] = [];

  function clearLobbyDynamicTextures(): void {
    if (lobbyDynamicTextures.length === 0) return;
    for (let i = 0; i < lobbyDynamicTextures.length; i++) {
      const tex = lobbyDynamicTextures[i];
      if (!tex || tex.destroyed) continue;
      const res = tex.source?.resource as HTMLCanvasElement | null | undefined;
      tex.destroy(true);
      if (res && 'width' in res) {
        res.width = 0;
        res.height = 0;
      }
    }
    lobbyDynamicTextures.length = 0;
  }
  let roundAnimRef: RoundResult | null = null;
  let roundAnimStartAt = 0;
  let roundAnimSkipped = false;
  let roundResultStage: 'detail' | 'scoreFlow' = 'detail';
  let scoreFlowAnimStartAt = 0;
  let scoreFlowAnimSkipped = false;
  // Portrait state of the result screens; outlives overlay rebuilds (see MahjongOverlayContext).
  const winPortraitFades = new Map<number, number | null>();
  const scoreFlowExpressions = new Map<number, MahjongExpression>();
  let finalAnimRef: MatchResult | null = null;
  let finalAnimStartAt = 0;
  let finalAnimSkipped = false;

  // Serialized transaction queue (prevents colliding with quietAction's waiting lock)
  let actionChain: Promise<void> = Promise.resolve();
  let queuedSaveSnapshot: MahjongMatchSnapshot | null = null;
  let saveLoopScheduled = false;
  let allowSaveAfterDispose = false;
  let lastFlushedMatchRef: MahjongMatch | null = null;
  let lastFlushedEventSeq: number | null = null;

  const initialWorld = opts.getWorld();
  let lastKnownCoins: bigint = typeof initialWorld?.coins === 'bigint' ? initialWorld.coins : 0n;
  let lastKnownDebt: bigint =
    typeof initialWorld?.mahjong?.debt === 'bigint' ? initialWorld.mahjong.debt : 0n;

  type CachedManorTex = { texture: Texture; destroy: () => void };
  const playerAvatarCache = new Map<string, CachedManorTex>();
  const playerFullCache = new Map<string, CachedManorTex>();
  const playerTexturePending = new Set<string>();
  // Full portraits that could not be made: not requested again until the next match or appearance.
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
    return `${base}(${t('mahjong.lobby.youLabel')})`;
  }

  let lastPlayerAppearanceSig: string = getPlayerAppearanceSig(initialWorld);
  let lastPlayerOwnerName: string = rawPlayerOwnerName(initialWorld);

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

  function playerAvatarReady(expr: MahjongExpression): boolean {
    const cached = playerAvatarCache.get(
      manorAppearanceKey(getPlayerAppearance(), mahjongToManorExpression(expr)),
    );
    return Boolean(cached && !cached.texture.destroyed);
  }

  function playerFullPortraitFailed(): boolean {
    return playerFullFailed.has(
      manorAppearanceKey(getPlayerAppearance(), mahjongToManorExpression('happy')),
    );
  }

  function prewarmPlayerPortraits(): void {
    playerAvatarTexture('smile');
    playerFullPortraitTexture('smile');
    playerFullPortraitTexture('happy');
    playerAvatarTexture('happy');
    playerAvatarTexture('sad');
  }

  // Loads every portrait the win and score flow screens of this match can show.
  function prewarmMatchPortraits(): void {
    if (!match) return;
    playerFullFailed.clear();
    const opponents: MahjongCharacterProfile[] = [];
    for (const seat of match.seats) {
      if (!seat.isHuman && seat.profile) opponents.push(seat.profile);
    }
    opts.prewarmPortraits?.(opponents);
    prewarmPlayerPortraits();
  }

  function playerAvatarTexture(expr: MahjongExpression): Texture | undefined {
    const appearance = getPlayerAppearance();
    const manorExpr = mahjongToManorExpression(expr);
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
          if (existing && existing !== created) {
            existing.destroy();
          }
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

  function playerFullPortraitTexture(expr: MahjongExpression = 'happy'): Texture | undefined {
    const appearance = getPlayerAppearance();
    const manorExpr = mahjongToManorExpression(expr);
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
          if (existing && existing !== created) {
            existing.destroy();
          }
          playerFullCache.set(key, created);
          rebuildAll();
          opts.markDirty();
        },
        () => {
          playerTexturePending.delete(pendingKey);
          if (disposed || getPlayerAppearanceSig() !== expectedSig) return;
          // Marked before the rebuild, which then draws the avatar instead of requesting again.
          playerFullFailed.add(key);
          if (screen === 'table') {
            rebuildOverlay();
            opts.markDirty();
          }
        },
      );
    }

    if (manorExpr !== 'smile') {
      const smileKey = manorAppearanceKey(appearance, 'smile');
      const smileCached = playerFullCache.get(smileKey);
      if (smileCached && !smileCached.texture.destroyed) return smileCached.texture;
    }
    if (manorExpr !== 'happy') {
      const happyKey = manorAppearanceKey(appearance, 'happy');
      const happyCached = playerFullCache.get(happyKey);
      if (happyCached && !happyCached.texture.destroyed) return happyCached.texture;
    }
    return undefined;
  }

  // Persistent scroll positions during icon/resize refreshes
  let lobbyScrollY = 0;
  let pickerScrollY = 0;
  let yakuScrollY = 0;

  // Table interaction state
  let selectedTileId: number | null = null;
  let hoveredTileId: number | null = null;
  let riichiSelectMode = false;
  let comboPicker: ComboPickerState = null;
  let winnerTabIndex = 0;
  let tenpaiPanelOpen = false;
  let tenpaiHoldPointerId: number | null = null;
  let tenpaiHoldContext: {
    btnBounds: { x: number; y: number; w: number; h: number };
    waitHints: WaitHint[];
  } | null = null;
  let tenpaiPopupDoraShimmers: DoraShimmerHandle[] = [];
  type TenpaiHoldButtonSpec = {
    x: number;
    y: number;
    width: number;
    height: number;
    label: string;
    fontSize: number;
    furiten: boolean;
  };
  type TenpaiHoldButtonState = {
    root: Container;
    bg: Graphics;
    content: Container;
    labelText: Text | null;
    hovered: boolean;
    spec: TenpaiHoldButtonSpec;
  };
  let tenpaiHoldBtn: TenpaiHoldButtonState | null = null;
  let tenpaiBtnNeedsTextRefresh = false;

  // Persistent table controls mounted on tableControlsLayer (never destroyed across rebuildScreen())
  type ToolbarButtonSpec = {
    x: number;
    y: number;
    width: number;
    height: number;
    radius: number;
    label?: string;
    icon?: Texture;
    iconSize: number;
    skinTexture?: Texture;
    bgColor: number;
    bgHoverColor: number;
    lipColor: number;
    borderColor: number;
    borderWidth: number;
    textColor: number;
    fontSize: number;
    bold: boolean;
    disabled: boolean;
    hitPadLeft: number;
    hitPadRight: number;
    hitPadTop: number;
    hitPadBottom: number;
  };
  type PersistentToolbarButton = {
    root: Container;
    skinSpr: Sprite | null;
    bg: Graphics;
    content: Container;
    iconSpr: Sprite | null;
    labelText: Text | null;
    hovered: boolean;
    pressed: boolean;
    spec: ToolbarButtonSpec | null;
    lastContentKey: string;
    lastIconTex: Texture | undefined;
    redraw: () => void;
    update: (nextSpec: ToolbarButtonSpec, forceTextRefresh: boolean) => void;
    setDisabled: (disabled: boolean) => void;
    resetPointer: () => void;
    hide: () => void;
  };
  type AutoToggleSpec = {
    visible: boolean;
    x: number;
    y: number;
    width: number;
    height: number;
    radius: number;
    label: string;
    fontSize: number;
    active: boolean;
    skinTexture?: Texture;
    dotX: number;
    dotR: number;
    textStartX: number;
    textPadRight: number;
    hitPadLeft: number;
    hitPadRight: number;
    hitPadTop: number;
    hitPadBottom: number;
  };
  type PersistentAutoToggle = {
    root: Container;
    skinSpr: Sprite | null;
    bg: Graphics;
    labelText: Text | null;
    hovered: boolean;
    pressed: boolean;
    spec: AutoToggleSpec | null;
    lastLabelKey: string;
    redraw: () => void;
    update: (nextSpec: AutoToggleSpec, forceTextRefresh: boolean) => void;
    setActive: (active: boolean) => void;
    resetPointer: () => void;
    hide: () => void;
  };
  let rulesControl: PersistentToolbarButton | null = null;
  let abandonControl: PersistentToolbarButton | null = null;
  let exitControl: PersistentToolbarButton | null = null;
  let autoWinControl: PersistentAutoToggle | null = null;
  let autoNoCallControl: PersistentAutoToggle | null = null;
  let autoTsumogiriControl: PersistentAutoToggle | null = null;
  let tableControlsNeedTextRefresh = false;

  // Hand animation state (persists across rebuildScreen() until completion or reset)
  let drawAnim: DrawAnimState | null = null;
  let sortAnim: SortAnimState | null = null;
  let pendingTedashiSort: PendingTedashiSort | null = null;
  let lastObservedDrawnTileId: number | null = null;
  const handTileNodes = new Map<number, HandTileNodeRef>();
  const lastHandTileX = new Map<number, number>();
  let lastHandTileH = 56;
  let lastLiftPx = 12;

  // QoL auto toggles
  let autoWin = false;
  let autoNoCall = false;
  let autoTsumogiri = false;

  // Timing & lively presentation state
  let aiNextStepAt = 0;
  let autoActionAt = 0;
  let lastDiscardRef: { seat: number; discardIndex: number } | null = null;
  let lastHandledEvent: { match: MahjongMatch; seq: number } | null = null;
  const seatExpressions = new Map<number, MahjongExpression>();
  const tempReactionExpressions = new Set<number>();
  const speechBubbles = new Map<number, SpeechBubbleState>();
  const speechBubbleNodes = new Map<number, Container>();
  let cutIn: CutInState | null = null;
  let cutInRefs: CutInAnimRefs | null = null;
  let dealInStrike: DealInStrikeState | null = null;
  let dealInStrikeRefs: DealInStrikeRefs | null = null;
  let roundBanner: RoundBannerState | null = null;
  let roundBannerRefs: RoundBannerAnimRefs | null = null;
  let pulseNodes: Graphics[] = [];
  let pulseFps = graphicsProfile().mahjongPulseFps;
  let lastPulseSlot = -1;
  let doraShimmers: DoraShimmerHandle[] = [];

  function computeTableUiScale(): {
    isPortrait: boolean;
    uiScale: number;
    sc: (v: number) => number;
    fs: (v: number) => number;
  } {
    const W = viewport.width;
    const H = viewport.height;
    const { inset } = viewport;
    const isPortrait = H > W || W < 680;
    const usableW = Math.max(280, W - inset.left - inset.right);
    const usableH = Math.max(280, H - inset.top - inset.bottom);
    const uiScale = isPortrait
      ? Math.max(0.8, Math.min(1.38, Math.min(usableW / 390, usableH / 844)))
      : Math.max(0.76, Math.min(1.65, Math.min(usableW / 1280, usableH / 720)));
    const sc = (v: number): number => Math.round(v * uiScale);
    const fs = (v: number): number => Math.max(9, Math.round(v * uiScale * 10) / 10);
    return { isPortrait, uiScale, sc, fs };
  }

  // Background & decorative art textures (loaded lazily via cachedTexture / loadTexture)
  let parlorBgTex: Texture | undefined = opts.cachedTexture(PARLOR_BG_PATH);
  let tableFeltTex: Texture | undefined = table3d ? undefined : opts.cachedTexture(TABLE_FELT_PATH);
  const artCache = new Map<string, Texture>();
  const artLoading = new Set<string>();

  const getArtTexture = (path: string): Texture | undefined => {
    const cached = artCache.get(path);
    if (cached && !cached.destroyed) return cached;
    const fromHost = opts.cachedTexture(path);
    if (fromHost && !fromHost.destroyed) {
      artCache.set(path, fromHost);
      return fromHost;
    }
    return undefined;
  };

  const ensureBgTextures = () => {
    if (!parlorBgTex) {
      parlorBgTex = opts.cachedTexture(PARLOR_BG_PATH);
      if (!parlorBgTex) {
        void opts.loadTexture(PARLOR_BG_PATH).then((tex) => {
          if (disposed || !tex) return;
          parlorBgTex = tex;
          if (screen === 'lobby') {
            rebuildScreen();
            opts.markDirty();
          }
        });
      }
    }
    if (!table3d && !tableFeltTex) {
      tableFeltTex = opts.cachedTexture(TABLE_FELT_PATH);
      if (!tableFeltTex) {
        void opts.loadTexture(TABLE_FELT_PATH).then((tex) => {
          if (disposed || !tex) return;
          tableFeltTex = tex;
          if (screen === 'table') {
            rebuildScreen();
            opts.markDirty();
          }
        });
      }
    }
    for (let i = 0; i < MAHJONG_ART_PATHS.length; i++) {
      const path = MAHJONG_ART_PATHS[i];
      if (getArtTexture(path) || artLoading.has(path)) continue;
      artLoading.add(path);
      void opts.loadTexture(path).then((tex) => {
        artLoading.delete(path);
        if (disposed || !tex || tex.destroyed) return;
        artCache.set(path, tex);
        rebuildScreen();
        if (roundBanner) rebuildRoundBanner();
        if (cutIn) rebuildCutIn();
        rebuildOverlay();
        opts.markDirty();
      });
    }
  };
  ensureBgTextures();

  function makeOverlayCtx(): MahjongOverlayContext {
    return {
      width: viewport.width,
      height: viewport.height,
      inset: viewport.inset,
      atlas,
      uiIcon: opts.uiIcon,
      portraitTexture: opts.portraitTexture,
      fullPortraitTexture: opts.fullPortraitTexture,
      playerAvatarTexture,
      playerFullPortraitTexture,
      fullPortraitFailed: opts.fullPortraitFailed,
      playerFullPortraitFailed,
      playerAvatarReady,
      winPortraitFades,
      scoreFlowExpressions,
      playerName: playerDisplayName,
      artTexture: getArtTexture,
      markDirty: opts.markDirty,
    };
  }

  function clearContainer(container: Container): void {
    const removed = container.removeChildren();
    for (let i = 0; i < removed.length; i++) {
      removed[i].destroy({ children: true });
    }
  }

  function clearTenpaiHoldPopupLayer(): void {
    tenpaiPopupDoraShimmers = [];
    clearContainer(tenpaiPopupLayer);
  }

  function redrawTenpaiHoldButton(): void {
    if (!tenpaiHoldBtn || tenpaiHoldBtn.root.destroyed) return;
    const { bg, content, hovered, spec } = tenpaiHoldBtn;
    const w = spec.width;
    const h = spec.height;
    const radius = Math.round(h * 0.5);
    const lipOffset = h < 22 ? 1.5 : 2.5;
    const bodyH = Math.max(8, h - lipOffset);
    const baseFill = spec.furiten ? 0x5c1d1d : 0x1c4f36;
    const baseHover = spec.furiten ? 0x732424 : 0x246345;
    const baseLip = spec.furiten ? 0x360e0e : 0x103020;
    const baseBorder = spec.furiten ? 0xd9665c : MJ_PALETTE.goldBright;
    const pressed = tenpaiPanelOpen;
    const fill = pressed
      ? darkenColor(baseFill, 0.07)
      : hovered
        ? baseHover
        : baseFill;
    const pressY = pressed ? lipOffset : 0;

    bg.clear();
    // 1. Solid matte 3D bottom lip
    bg.roundRect(0, lipOffset, w, bodyH, radius).fill({ color: baseLip, alpha: 1 });
    // 2. Solid matte main button face
    bg.roundRect(0, pressY, w, bodyH, radius).fill({ color: fill, alpha: 1 });
    // 3. Crisp outer stroke (single stroke matching createButton with explicit bgColor)
    bg.roundRect(0, pressY, w, bodyH, radius).stroke({ color: baseBorder, width: 1.2 });

    content.y = pressY;
  }

  function updateTenpaiHoldButtonLabel(
    btn: TenpaiHoldButtonState,
    spec: TenpaiHoldButtonSpec,
  ): void {
    if (btn.labelText) {
      if (btn.labelText.parent) {
        btn.labelText.parent.removeChild(btn.labelText);
      }
      btn.labelText.destroy();
      btn.labelText = null;
    }
    const lipOffset = spec.height < 22 ? 1.5 : 2.5;
    const bodyH = Math.max(8, spec.height - lipOffset);
    const labelText = makeText(spec.label, spec.fontSize, 0xfff8eb, { bold: true });
    const maxTextW = Math.max(20, spec.width - 14);
    if (labelText.width > maxTextW) {
      const scale = maxTextW / labelText.width;
      labelText.scale.set(scale);
    }
    btn.content.addChild(labelText);
    const curX = Math.round((spec.width - labelText.width) * 0.5);
    labelText.position.set(curX, Math.round((bodyH - labelText.height) * 0.5));
    btn.labelText = labelText;
  }

  function hideTenpaiHoldButton(): void {
    tenpaiButtonLayer.visible = false;
    if (tenpaiHoldBtn && !tenpaiHoldBtn.root.destroyed) {
      tenpaiHoldBtn.hovered = false;
      tenpaiHoldBtn.root.eventMode = 'none';
    }
  }

  function clearTenpaiHoldButton(): void {
    tenpaiButtonLayer.visible = false;
    tenpaiHoldBtn = null;
    tenpaiBtnNeedsTextRefresh = false;
    clearContainer(tenpaiButtonLayer);
  }

  function syncTenpaiHoldButton(spec: TenpaiHoldButtonSpec): void {
    if (disposed) return;
    if (!tenpaiHoldBtn || tenpaiHoldBtn.root.destroyed) {
      clearContainer(tenpaiButtonLayer);
      const btnRoot = new Container();
      btnRoot.label = 'mahjong-tenpai-hold-btn';
      btnRoot.eventMode = 'static';
      btnRoot.cursor = 'pointer';

      const bg = new Graphics();
      btnRoot.addChild(bg);

      const content = new Container();
      content.eventMode = 'none';
      btnRoot.addChild(content);

      const created: TenpaiHoldButtonState = {
        root: btnRoot,
        bg,
        content,
        labelText: null,
        hovered: false,
        spec: { ...spec },
      };
      tenpaiHoldBtn = created;

      btnRoot.on('pointerover', () => {
        if (disposed || !tenpaiHoldBtn) return;
        if (!tenpaiHoldBtn.hovered) {
          tenpaiHoldBtn.hovered = true;
          redrawTenpaiHoldButton();
          opts.markDirty();
        }
      });
      btnRoot.on('pointerout', () => {
        if (disposed || !tenpaiHoldBtn) return;
        // Only clear hover state on pointerout; never cancel tenpaiPanelOpen or pressed visuals.
        if (tenpaiHoldBtn.hovered) {
          tenpaiHoldBtn.hovered = false;
          redrawTenpaiHoldButton();
          opts.markDirty();
        }
      });
      btnRoot.on('pointerdown', (ev: FederatedPointerEvent) => {
        ev.stopPropagation();
        if (disposed || screen !== 'table' || !match || overlay !== null) return;
        if (!tenpaiHoldContext || tenpaiHoldContext.waitHints.length === 0) return;
        tenpaiPanelOpen = true;
        tenpaiHoldPointerId = ev.pointerId;
        redrawTenpaiHoldButton();
        syncTenpaiHoldPopup();
        opts.markDirty();
      });
      const onTenpaiBtnRelease = (ev: FederatedPointerEvent) => {
        ev.stopPropagation();
        if (disposed || !tenpaiPanelOpen) return;
        if (tenpaiHoldPointerId !== null && ev.pointerId !== tenpaiHoldPointerId) return;
        hideTenpaiHoldPopup();
      };
      btnRoot.on('pointerup', onTenpaiBtnRelease);
      btnRoot.on('pointerupoutside', onTenpaiBtnRelease);
      btnRoot.on('pointercancel', onTenpaiBtnRelease);

      tenpaiButtonLayer.addChild(btnRoot);
      btnRoot.position.set(spec.x, spec.y);
      btnRoot.hitArea = new Rectangle(0, 0, spec.width, spec.height);
      updateTenpaiHoldButtonLabel(created, spec);
      tenpaiBtnNeedsTextRefresh = false;
      tenpaiButtonLayer.visible = true;
      redrawTenpaiHoldButton();
      return;
    }

    const prev = tenpaiHoldBtn.spec;
    const sizeChanged = prev.width !== spec.width || prev.height !== spec.height;
    const textChanged =
      tenpaiBtnNeedsTextRefresh ||
      !tenpaiHoldBtn.labelText ||
      prev.label !== spec.label ||
      prev.fontSize !== spec.fontSize ||
      sizeChanged;

    tenpaiHoldBtn.spec = { ...spec };
    tenpaiHoldBtn.root.position.set(spec.x, spec.y);
    tenpaiHoldBtn.root.eventMode = 'static';
    if (sizeChanged || !tenpaiHoldBtn.root.hitArea) {
      tenpaiHoldBtn.root.hitArea = new Rectangle(0, 0, spec.width, spec.height);
    }
    if (textChanged) {
      updateTenpaiHoldButtonLabel(tenpaiHoldBtn, spec);
      tenpaiBtnNeedsTextRefresh = false;
    }
    tenpaiButtonLayer.visible = true;
    redrawTenpaiHoldButton();
  }

  function createPersistentToolbarButton(
    nodeLabel: string,
    onTap: () => void,
  ): PersistentToolbarButton {
    const btnRoot = new Container();
    btnRoot.label = nodeLabel;
    btnRoot.visible = false;
    btnRoot.eventMode = 'none';

    const bg = new Graphics();
    bg.eventMode = 'none';
    btnRoot.addChild(bg);

    const content = new Container();
    content.eventMode = 'none';
    btnRoot.addChild(content);

    const btn: PersistentToolbarButton = {
      root: btnRoot,
      skinSpr: null,
      bg,
      content,
      iconSpr: null,
      labelText: null,
      hovered: false,
      pressed: false,
      spec: null,
      lastContentKey: '',
      lastIconTex: undefined,
      redraw() {
        const spec = btn.spec;
        if (!spec || btn.root.destroyed) return;
        const skinTex =
          spec.skinTexture && !spec.skinTexture.destroyed ? spec.skinTexture : undefined;
        const hasSkin = Boolean(skinTex);
        const disabled = spec.disabled;
        const lipOffset = spec.height < 22 ? 1.5 : 2.5;
        const bodyH = hasSkin ? spec.height : Math.max(8, spec.height - lipOffset);

        if (hasSkin && skinTex) {
          if (!btn.skinSpr || btn.skinSpr.destroyed) {
            btn.skinSpr = new Sprite({ texture: skinTex, roundPixels: true });
            btn.skinSpr.eventMode = 'none';
            btn.root.addChildAt(btn.skinSpr, 0);
          } else if (btn.skinSpr.texture !== skinTex) {
            btn.skinSpr.texture = skinTex;
          }
          btn.skinSpr.visible = true;
          btn.skinSpr.width = spec.width;
          btn.skinSpr.height = spec.height;
          const pressY = btn.pressed && !disabled ? 2 : 0;
          btn.skinSpr.y = pressY;
          btn.skinSpr.alpha = disabled ? 0.50 : 1;
          btn.skinSpr.tint = disabled
            ? 0xa6a098
            : btn.pressed
              ? 0xe8e0d5
              : btn.hovered
                ? 0xffffff
                : 0xfaf7f2;
          btn.bg.clear();
          btn.bg.visible = false;
          btn.content.alpha = disabled ? 0.65 : 1;
          btn.content.y = pressY;
        } else {
          if (btn.skinSpr && !btn.skinSpr.destroyed) {
            btn.skinSpr.visible = false;
          }
          btn.bg.visible = true;
          btn.bg.clear();
          const fill = disabled
            ? 0xede5d7
            : btn.pressed
              ? darkenColor(spec.bgColor, 0.07)
              : btn.hovered
                ? spec.bgHoverColor
                : spec.bgColor;
          const lipCol = disabled ? 0xd6cbb8 : spec.lipColor;
          const strokeCol = disabled ? 0xc8beac : spec.borderColor;
          const pressY = btn.pressed && !disabled ? lipOffset : 0;

          btn.bg
            .roundRect(0, lipOffset, spec.width, Math.max(8, spec.height - lipOffset), spec.radius)
            .fill({ color: lipCol, alpha: 1 });
          btn.bg
            .roundRect(0, pressY, spec.width, bodyH, spec.radius)
            .fill({ color: fill, alpha: 1 });
          btn.bg
            .roundRect(0, pressY, spec.width, bodyH, spec.radius)
            .stroke({ color: strokeCol, width: spec.borderWidth });
          btn.content.alpha = 1;
          btn.content.y = pressY;
        }
      },
      update(nextSpec: ToolbarButtonSpec, forceTextRefresh: boolean) {
        if (btn.root.destroyed) return;
        const prev = btn.spec;
        const hitChanged =
          !prev ||
          !btn.root.hitArea ||
          prev.width !== nextSpec.width ||
          prev.height !== nextSpec.height ||
          prev.hitPadLeft !== nextSpec.hitPadLeft ||
          prev.hitPadRight !== nextSpec.hitPadRight ||
          prev.hitPadTop !== nextSpec.hitPadTop ||
          prev.hitPadBottom !== nextSpec.hitPadBottom;

        btn.spec = { ...nextSpec };
        btn.root.visible = true;
        btn.root.position.set(nextSpec.x, nextSpec.y);

        if (nextSpec.disabled) {
          btn.hovered = false;
          btn.pressed = false;
          btn.root.eventMode = 'none';
          btn.root.cursor = 'default';
        } else {
          btn.root.eventMode = 'static';
          btn.root.cursor = 'pointer';
          if (hitChanged) {
            btn.root.hitArea = new Rectangle(
              -nextSpec.hitPadLeft,
              -nextSpec.hitPadTop,
              nextSpec.width + nextSpec.hitPadLeft + nextSpec.hitPadRight,
              nextSpec.height + nextSpec.hitPadTop + nextSpec.hitPadBottom,
            );
          }
        }

        const skinTex =
          nextSpec.skinTexture && !nextSpec.skinTexture.destroyed ? nextSpec.skinTexture : undefined;
        const hasSkin = Boolean(skinTex);
        const iconTex = nextSpec.icon && !nextSpec.icon.destroyed ? nextSpec.icon : undefined;
        const lipOffset = nextSpec.height < 22 ? 1.5 : 2.5;
        const bodyH = hasSkin ? nextSpec.height : Math.max(8, nextSpec.height - lipOffset);
        const effectiveTextColor = nextSpec.disabled && !hasSkin ? 0x8c8475 : nextSpec.textColor;
        const contentKey = `${nextSpec.label ?? ''}|${nextSpec.fontSize}|${nextSpec.bold ? 1 : 0}|${effectiveTextColor}|${nextSpec.width}|${bodyH}|${iconTex ? nextSpec.iconSize : 0}`;

        if (
          forceTextRefresh ||
          btn.lastContentKey !== contentKey ||
          btn.lastIconTex !== iconTex ||
          (nextSpec.label && (!btn.labelText || btn.labelText.destroyed))
        ) {
          if (iconTex) {
            if (!btn.iconSpr || btn.iconSpr.destroyed) {
              btn.iconSpr = new Sprite({ texture: iconTex, roundPixels: true });
              btn.iconSpr.eventMode = 'none';
              btn.content.addChild(btn.iconSpr);
            } else if (btn.iconSpr.texture !== iconTex) {
              btn.iconSpr.texture = iconTex;
            }
            btn.iconSpr.visible = true;
            btn.iconSpr.width = nextSpec.iconSize;
            btn.iconSpr.height = nextSpec.iconSize;
          } else if (btn.iconSpr && !btn.iconSpr.destroyed) {
            btn.iconSpr.visible = false;
          }

          if (btn.labelText) {
            if (btn.labelText.parent) btn.labelText.parent.removeChild(btn.labelText);
            btn.labelText.destroy();
            btn.labelText = null;
          }

          const gap = 5;
          const iconW = iconTex ? nextSpec.iconSize : 0;
          let totalW = iconW;

          if (nextSpec.label) {
            const lbl = makeText(nextSpec.label, nextSpec.fontSize, effectiveTextColor, {
              bold: nextSpec.bold,
            });
            const maxTextW = Math.max(20, nextSpec.width - 14 - (iconW > 0 ? iconW + gap : 0));
            if (lbl.width > maxTextW) {
              lbl.scale.set(maxTextW / lbl.width);
            }
            btn.content.addChild(lbl);
            btn.labelText = lbl;
            if (iconW > 0) totalW += gap;
            totalW += lbl.width;
          }

          let curX = Math.round((nextSpec.width - totalW) * 0.5);
          if (btn.iconSpr && iconTex) {
            btn.iconSpr.position.set(curX, Math.round((bodyH - btn.iconSpr.height) * 0.5));
            curX += btn.iconSpr.width + gap;
          }
          if (btn.labelText) {
            btn.labelText.position.set(curX, Math.round((bodyH - btn.labelText.height) * 0.5));
          }

          btn.lastContentKey = contentKey;
          btn.lastIconTex = iconTex;
        }

        btn.redraw();
      },
      setDisabled(disabled: boolean) {
        if (!btn.spec || btn.root.destroyed) return;
        if (btn.spec.disabled === disabled) return;
        btn.update({ ...btn.spec, disabled }, false);
      },
      resetPointer() {
        if (btn.root.destroyed) return;
        if (btn.hovered || btn.pressed) {
          btn.hovered = false;
          btn.pressed = false;
          btn.redraw();
        }
      },
      hide() {
        btn.hovered = false;
        btn.pressed = false;
        if (!btn.root.destroyed) {
          btn.root.visible = false;
          btn.root.eventMode = 'none';
        }
      },
    };

    btnRoot.on('pointerover', () => {
      if (disposed || !btn.spec || btn.spec.disabled) return;
      if (!btn.hovered) {
        btn.hovered = true;
        btn.redraw();
        opts.markDirty();
      }
    });
    btnRoot.on('pointerout', () => {
      if (disposed || !btn.spec) return;
      if (btn.hovered || btn.pressed) {
        btn.hovered = false;
        btn.pressed = false;
        btn.redraw();
        opts.markDirty();
      }
    });
    btnRoot.on('pointerdown', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      if (disposed || !btn.spec || btn.spec.disabled) return;
      if (!btn.pressed) {
        btn.pressed = true;
        btn.redraw();
        opts.markDirty();
      }
    });
    btnRoot.on('pointerup', () => {
      if (disposed || !btn.spec) return;
      if (btn.pressed) {
        btn.pressed = false;
        btn.redraw();
        opts.markDirty();
      }
    });
    btnRoot.on('pointerupoutside', () => {
      if (disposed || !btn.spec) return;
      if (btn.pressed || btn.hovered) {
        btn.pressed = false;
        btn.hovered = false;
        btn.redraw();
        opts.markDirty();
      }
    });
    btnRoot.on('pointercancel', () => {
      if (disposed || !btn.spec) return;
      if (btn.pressed || btn.hovered) {
        btn.pressed = false;
        btn.hovered = false;
        btn.redraw();
        opts.markDirty();
      }
    });
    btnRoot.on('pointertap', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      if (disposed || !btn.spec || btn.spec.disabled) return;
      onTap();
    });

    tableControlsLayer.addChild(btnRoot);
    return btn;
  }

  function createPersistentAutoToggle(
    nodeLabel: string,
    onToggle: () => void,
  ): PersistentAutoToggle {
    const pillRoot = new Container();
    pillRoot.label = nodeLabel;
    pillRoot.visible = false;
    pillRoot.eventMode = 'none';

    const bg = new Graphics();
    bg.eventMode = 'none';
    pillRoot.addChild(bg);

    const syncLabel = (ctrl: PersistentAutoToggle, spec: AutoToggleSpec, forceRefresh: boolean) => {
      const key = `${spec.label}|${spec.fontSize}|${spec.active ? 1 : 0}|${spec.width}|${spec.height}|${spec.textStartX}|${spec.textPadRight}`;
      if (!forceRefresh && ctrl.labelText && !ctrl.labelText.destroyed && ctrl.lastLabelKey === key) {
        return;
      }
      if (ctrl.labelText) {
        if (ctrl.labelText.parent) ctrl.labelText.parent.removeChild(ctrl.labelText);
        ctrl.labelText.destroy();
        ctrl.labelText = null;
      }
      const lbl = makeText(spec.label, spec.fontSize, spec.active ? 0xfff9eb : 0xede0cc, {
        bold: true,
      });
      const maxLblW = Math.max(20, spec.width - spec.textStartX - spec.textPadRight);
      if (lbl.width > maxLblW) lbl.scale.set(maxLblW / lbl.width);
      lbl.position.set(
        spec.textStartX + Math.round((maxLblW - lbl.width) * 0.5),
        Math.round((spec.height - lbl.height) * 0.5),
      );
      ctrl.root.addChild(lbl);
      ctrl.labelText = lbl;
      ctrl.lastLabelKey = key;
    };

    const ctrl: PersistentAutoToggle = {
      root: pillRoot,
      skinSpr: null,
      bg,
      labelText: null,
      hovered: false,
      pressed: false,
      spec: null,
      lastLabelKey: '',
      redraw() {
        const spec = ctrl.spec;
        if (!spec || !spec.visible || ctrl.root.destroyed) return;
        const skinTex =
          spec.skinTexture && !spec.skinTexture.destroyed ? spec.skinTexture : undefined;
        const hasSkin = Boolean(skinTex);

        ctrl.bg.clear();
        if (hasSkin && skinTex) {
          if (!ctrl.skinSpr || ctrl.skinSpr.destroyed) {
            ctrl.skinSpr = new Sprite({ texture: skinTex, roundPixels: true });
            ctrl.skinSpr.eventMode = 'none';
            ctrl.root.addChildAt(ctrl.skinSpr, 0);
          } else if (ctrl.skinSpr.texture !== skinTex) {
            ctrl.skinSpr.texture = skinTex;
          }
          ctrl.skinSpr.visible = true;
          ctrl.skinSpr.width = spec.width;
          ctrl.skinSpr.height = spec.height;
          ctrl.skinSpr.tint = ctrl.pressed
            ? 0xe6dfd6
            : ctrl.hovered
              ? 0xffffff
              : 0xf4efe8;
        } else {
          if (ctrl.skinSpr && !ctrl.skinSpr.destroyed) {
            ctrl.skinSpr.visible = false;
          }
          const fill = spec.active
            ? ctrl.pressed
              ? darkenColor(0x1c4f36, 0.07)
              : ctrl.hovered
                ? 0x246345
                : 0x1c4f36
            : ctrl.pressed
              ? darkenColor(0x261a12, 0.07)
              : ctrl.hovered
                ? 0x36261a
                : 0x261a12;
          const stroke = spec.active ? MJ_PALETTE.goldBright : 0x7d623c;
          ctrl.bg
            .roundRect(0, 1.5, spec.width, spec.height, spec.radius)
            .fill({ color: 0x050302, alpha: 0.34 });
          ctrl.bg
            .roundRect(0, 0, spec.width, spec.height, spec.radius)
            .fill({ color: fill, alpha: 0.95 })
            .stroke({ color: stroke, width: spec.active ? 1.2 : 1, alpha: 0.94 });
        }

        // Left status indicator dot
        const dotX = spec.dotX;
        const dotY = Math.round(spec.height * 0.5);
        const dotR = spec.dotR;
        if (spec.active) {
          ctrl.bg.circle(dotX, dotY, dotR + 2).fill({ color: 0xffe48f, alpha: 0.34 });
          ctrl.bg.circle(dotX, dotY, dotR).fill({ color: 0x5ef5a8, alpha: 1 });
        } else {
          ctrl.bg.circle(dotX, dotY, dotR).fill({ color: 0x7d7265, alpha: 0.92 });
        }
      },
      update(nextSpec: AutoToggleSpec, forceTextRefresh: boolean) {
        if (ctrl.root.destroyed) return;
        if (!nextSpec.visible) {
          ctrl.spec = { ...nextSpec };
          ctrl.hide();
          return;
        }
        const prev = ctrl.spec;
        const hitChanged =
          !prev ||
          !ctrl.root.hitArea ||
          prev.width !== nextSpec.width ||
          prev.height !== nextSpec.height ||
          prev.hitPadLeft !== nextSpec.hitPadLeft ||
          prev.hitPadRight !== nextSpec.hitPadRight ||
          prev.hitPadTop !== nextSpec.hitPadTop ||
          prev.hitPadBottom !== nextSpec.hitPadBottom;

        ctrl.spec = { ...nextSpec };
        ctrl.root.visible = true;
        ctrl.root.position.set(nextSpec.x, nextSpec.y);
        ctrl.root.eventMode = 'static';
        ctrl.root.cursor = 'pointer';
        if (hitChanged) {
          ctrl.root.hitArea = new Rectangle(
            -nextSpec.hitPadLeft,
            -nextSpec.hitPadTop,
            nextSpec.width + nextSpec.hitPadLeft + nextSpec.hitPadRight,
            nextSpec.height + nextSpec.hitPadTop + nextSpec.hitPadBottom,
          );
        }
        syncLabel(ctrl, nextSpec, forceTextRefresh);
        ctrl.redraw();
      },
      setActive(active: boolean) {
        if (!ctrl.spec || ctrl.root.destroyed) return;
        if (ctrl.spec.active === active) return;
        ctrl.spec = {
          ...ctrl.spec,
          active,
          skinTexture: getArtTexture(
            active ? 'art/mahjong/table-btn-active.webp' : 'art/mahjong/table-btn-walnut.webp',
          ),
        };
        if (ctrl.spec.visible) {
          syncLabel(ctrl, ctrl.spec, true);
          ctrl.redraw();
        }
      },
      resetPointer() {
        if (ctrl.root.destroyed) return;
        if (ctrl.hovered || ctrl.pressed) {
          ctrl.hovered = false;
          ctrl.pressed = false;
          ctrl.redraw();
        }
      },
      hide() {
        ctrl.hovered = false;
        ctrl.pressed = false;
        if (!ctrl.root.destroyed) {
          ctrl.root.visible = false;
          ctrl.root.eventMode = 'none';
        }
      },
    };

    pillRoot.on('pointerover', () => {
      if (disposed || !ctrl.spec || !ctrl.spec.visible) return;
      if (!ctrl.hovered) {
        ctrl.hovered = true;
        ctrl.redraw();
        opts.markDirty();
      }
    });
    pillRoot.on('pointerout', () => {
      if (disposed || !ctrl.spec) return;
      if (ctrl.hovered || ctrl.pressed) {
        ctrl.hovered = false;
        ctrl.pressed = false;
        ctrl.redraw();
        opts.markDirty();
      }
    });
    pillRoot.on('pointerdown', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      if (disposed || !ctrl.spec || !ctrl.spec.visible) return;
      if (!ctrl.pressed) {
        ctrl.pressed = true;
        ctrl.redraw();
        opts.markDirty();
      }
    });
    pillRoot.on('pointerup', () => {
      if (disposed || !ctrl.spec) return;
      if (ctrl.pressed) {
        ctrl.pressed = false;
        ctrl.redraw();
        opts.markDirty();
      }
    });
    pillRoot.on('pointerupoutside', () => {
      if (disposed || !ctrl.spec) return;
      if (ctrl.pressed || ctrl.hovered) {
        ctrl.pressed = false;
        ctrl.hovered = false;
        ctrl.redraw();
        opts.markDirty();
      }
    });
    pillRoot.on('pointercancel', () => {
      if (disposed || !ctrl.spec) return;
      if (ctrl.pressed || ctrl.hovered) {
        ctrl.pressed = false;
        ctrl.hovered = false;
        ctrl.redraw();
        opts.markDirty();
      }
    });
    pillRoot.on('pointertap', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      if (disposed || !ctrl.spec || !ctrl.spec.visible) return;
      onToggle();
    });

    tableControlsLayer.addChild(pillRoot);
    return ctrl;
  }

  function ensureTableControls(): void {
    if (disposed) return;
    if (!rulesControl || rulesControl.root.destroyed) {
      rulesControl = createPersistentToolbarButton('mahjong-toolbar-rules-btn', () => {
        if (disposed || screen !== 'table' || !match || overlay !== null) return;
        openOverlay({ kind: 'yaku' });
      });
    }
    if (!abandonControl || abandonControl.root.destroyed) {
      abandonControl = createPersistentToolbarButton('mahjong-toolbar-abandon-btn', () => {
        if (
          disposed ||
          screen !== 'table' ||
          !match ||
          overlay !== null ||
          pendingMatchAction ||
          match.phase === 'match_end'
        ) {
          return;
        }
        openOverlay({ kind: 'quitConfirm' });
      });
    }
    if (!exitControl || exitControl.root.destroyed) {
      exitControl = createPersistentToolbarButton('mahjong-toolbar-exit-btn', () => {
        if (disposed || screen !== 'table' || !match || overlay !== null) return;
        flushBeforeExit();
        opts.onExit();
      });
    }
    if (!autoWinControl || autoWinControl.root.destroyed) {
      autoWinControl = createPersistentAutoToggle('mahjong-toggle-auto-win', () => {
        if (disposed || screen !== 'table' || !match || overlay !== null) return;
        autoWin = !autoWin;
        opts.playSfx?.('select');
        scheduleNextStepFromState(performance.now(), false);
        autoWinControl?.setActive(autoWin);
        opts.markDirty();
      });
    }
    if (!autoNoCallControl || autoNoCallControl.root.destroyed) {
      autoNoCallControl = createPersistentAutoToggle('mahjong-toggle-auto-no-call', () => {
        if (disposed || screen !== 'table' || !match || overlay !== null) return;
        autoNoCall = !autoNoCall;
        opts.playSfx?.('select');
        scheduleNextStepFromState(performance.now(), false);
        autoNoCallControl?.setActive(autoNoCall);
        opts.markDirty();
      });
    }
    if (!autoTsumogiriControl || autoTsumogiriControl.root.destroyed) {
      autoTsumogiriControl = createPersistentAutoToggle('mahjong-toggle-auto-tsumogiri', () => {
        if (disposed || screen !== 'table' || !match || overlay !== null) return;
        autoTsumogiri = !autoTsumogiri;
        opts.playSfx?.('select');
        scheduleNextStepFromState(performance.now(), false);
        autoTsumogiriControl?.setActive(autoTsumogiri);
        opts.markDirty();
      });
    }
  }

  function syncTableToolbarControls(specs: {
    rules: ToolbarButtonSpec;
    abandon: ToolbarButtonSpec;
    exit: ToolbarButtonSpec;
  }): void {
    if (disposed) return;
    ensureTableControls();
    tableControlsLayer.visible = true;
    rulesControl?.update(specs.rules, tableControlsNeedTextRefresh);
    abandonControl?.update(specs.abandon, tableControlsNeedTextRefresh);
    exitControl?.update(specs.exit, tableControlsNeedTextRefresh);
  }

  function syncAutoToggleControls(
    specs: readonly [AutoToggleSpec, AutoToggleSpec, AutoToggleSpec],
  ): void {
    if (disposed) return;
    ensureTableControls();
    tableControlsLayer.visible = true;
    autoWinControl?.update(specs[0], tableControlsNeedTextRefresh);
    autoNoCallControl?.update(specs[1], tableControlsNeedTextRefresh);
    autoTsumogiriControl?.update(specs[2], tableControlsNeedTextRefresh);
  }

  function syncAbandonControlDisabled(): void {
    if (!abandonControl || !abandonControl.spec) return;
    abandonControl.setDisabled(!match || match.phase === 'match_end' || pendingMatchAction);
  }

  function resetTableControlsPointerState(): void {
    rulesControl?.resetPointer();
    abandonControl?.resetPointer();
    exitControl?.resetPointer();
    autoWinControl?.resetPointer();
    autoNoCallControl?.resetPointer();
    autoTsumogiriControl?.resetPointer();
  }

  function hideTableControls(): void {
    tableControlsLayer.visible = false;
    rulesControl?.hide();
    abandonControl?.hide();
    exitControl?.hide();
    autoWinControl?.hide();
    autoNoCallControl?.hide();
    autoTsumogiriControl?.hide();
  }

  function clearTableControls(): void {
    tableControlsLayer.visible = false;
    rulesControl = null;
    abandonControl = null;
    exitControl = null;
    autoWinControl = null;
    autoNoCallControl = null;
    autoTsumogiriControl = null;
    tableControlsNeedTextRefresh = false;
    clearContainer(tableControlsLayer);
  }

  function hideTenpaiHoldPopup(shouldMarkDirty = true): void {
    const hadState =
      tenpaiPanelOpen ||
      tenpaiHoldPointerId !== null ||
      tenpaiPopupLayer.children.length > 0 ||
      tenpaiPopupDoraShimmers.length > 0;
    tenpaiPanelOpen = false;
    tenpaiHoldPointerId = null;
    clearTenpaiHoldPopupLayer();
    if (tenpaiHoldBtn && tenpaiButtonLayer.visible) {
      redrawTenpaiHoldButton();
    }
    if (shouldMarkDirty && hadState && !disposed) {
      opts.markDirty();
    }
  }

  type TenpaiCardAnchor =
    | {
        kind: 'aboveButton';
        btnBounds: { x: number; y: number; w: number; h: number };
        minX: number;
        maxRightX: number;
        minY: number;
      }
    | {
        kind: 'centeredAboveHand';
        fieldX: number;
        fieldW: number;
        bottomY: number;
        minY: number;
      };

  function renderTenpaiWaitCard(cardOpts: {
    targetLayer: Container;
    waitHints: readonly WaitHint[];
    isDoraTileType: (type: TileType) => boolean;
    shimmerOut: DoraShimmerHandle[];
    shimmerPhase: { count: number };
    maxWidth: number;
    anchor: TenpaiCardAnchor;
    interactiveBg: boolean;
  }): { x: number; y: number; w: number; h: number } {
    const {
      targetLayer,
      waitHints,
      isDoraTileType,
      shimmerOut,
      shimmerPhase,
      maxWidth,
      anchor,
      interactiveBg,
    } = cardOpts;
    const { isPortrait, sc, fs } = computeTableUiScale();

    const totalRemaining = waitHints.reduce((acc, h) => acc + h.remaining, 0);
    const anyFuriten = waitHints.some((h) => h.furiten);

    const wtW = sc(isPortrait ? 20 : 24);
    const wtH = Math.round(wtW / MAHJONG_TILE_RATIO);
    const cellW = sc(isPortrait ? 58 : 68);
    const cellH = Math.max(wtH + sc(8), sc(isPortrait ? 38 : 42));
    const gapX = sc(isPortrait ? 5 : 6);
    const gapY = sc(isPortrait ? 5 : 6);
    const padX = sc(10);
    const padTop = sc(4);
    const padBottom = sc(8);
    const headerH = sc(22);
    const headerGap = sc(6);

    const tenpaiTitle = makeText(t('mahjong.table.tenpai'), fs(isPortrait ? 11 : 12), MJ_PALETTE.goldBright, {
      bold: true,
    });
    const totalText = makeText(
      t('mahjong.table.waitTotal', { n: totalRemaining }),
      fs(isPortrait ? 11 : 12),
      totalRemaining > 0 ? MJ_PALETTE.ivory : MJ_PALETTE.muted,
      { bold: true },
    );
    const furitenPill = anyFuriten
      ? createPill(t('mahjong.table.furiten'), MJ_PALETTE.crimson, MJ_PALETTE.ivory, {
          borderColor: MJ_PALETTE.goldBright,
          fontSize: fs(9.5),
          height: sc(17),
          padX: sc(5),
        })
      : null;

    const headerContentW =
      Math.ceil(tenpaiTitle.width) +
      sc(8) +
      Math.ceil(totalText.width) +
      (furitenPill ? sc(10) + furitenPill.width : 0);

    const maxPanelW = Math.min(maxWidth, isPortrait ? maxWidth : Math.min(maxWidth, sc(560)));
    const maxCols = Math.max(2, Math.floor((maxPanelW - padX * 2 + gapX) / (cellW + gapX)));
    const cols = Math.min(waitHints.length, maxCols);
    const rows = Math.ceil(waitHints.length / cols);
    const gridW = cols * cellW + (cols - 1) * gapX;

    const panelW = Math.min(maxWidth, Math.max(gridW + padX * 2, headerContentW + padX * 2));
    const panelH = padTop + headerH + headerGap + rows * cellH + (rows - 1) * gapY + padBottom;

    let panelX: number;
    let panelY: number;
    if (anchor.kind === 'aboveButton') {
      const rawX = anchor.btnBounds.x + anchor.btnBounds.w - panelW;
      const clampedMaxX = Math.max(anchor.minX, anchor.maxRightX - panelW);
      panelX = Math.round(Math.max(anchor.minX, Math.min(clampedMaxX, rawX)));
      panelY = Math.round(Math.max(anchor.minY, anchor.btnBounds.y - sc(8) - panelH));
    } else {
      panelX = Math.round(anchor.fieldX + (anchor.fieldW - panelW) * 0.5);
      panelY = Math.round(Math.max(anchor.minY, anchor.bottomY - panelH));
    }

    const wBg = new Graphics();
    if (!interactiveBg) {
      wBg
        .roundRect(panelX, panelY + sc(3), panelW, panelH, sc(11))
        .fill({ color: 0x050302, alpha: 0.48 });
    }
    wBg
      .roundRect(panelX, panelY, panelW, panelH, sc(11))
      .fill({ color: MJ_PALETTE.panelBg, alpha: 0.96 })
      .stroke({ color: MJ_PALETTE.goldMuted, width: 1.4 });
    wBg
      .rect(panelX + padX, panelY + padTop + headerH + sc(2), panelW - padX * 2, 1)
      .fill({ color: MJ_PALETTE.goldDark, alpha: 0.55 });
    if (interactiveBg) {
      wBg.eventMode = 'static';
      wBg.hitArea = new Rectangle(panelX, panelY, panelW, panelH);
      wBg.on('pointertap', (ev: FederatedPointerEvent) => {
        ev.stopPropagation();
      });
    } else {
      wBg.eventMode = 'none';
    }
    targetLayer.addChild(wBg);

    // Compact header row
    const headerTopY = panelY + padTop;
    tenpaiTitle.position.set(panelX + padX, headerTopY + Math.round((headerH - tenpaiTitle.height) * 0.5));
    targetLayer.addChild(tenpaiTitle);

    const maxTotalW = Math.max(
      sc(36),
      panelW - padX * 2 - Math.ceil(tenpaiTitle.width) - sc(8) - (furitenPill ? furitenPill.width + sc(6) : 0),
    );
    if (totalText.width > maxTotalW) {
      totalText.scale.set(maxTotalW / totalText.width);
    }
    totalText.position.set(
      panelX + padX + Math.ceil(tenpaiTitle.width) + sc(8),
      headerTopY + Math.round((headerH - totalText.height) * 0.5),
    );
    targetLayer.addChild(totalText);

    if (furitenPill) {
      furitenPill.container.position.set(
        panelX + panelW - padX - furitenPill.width,
        headerTopY + Math.round((headerH - furitenPill.height) * 0.5),
      );
      targetLayer.addChild(furitenPill.container);
    }

    // Multi-row wait tile grid (shows all waits without truncation)
    const gridStartX = panelX + Math.round((panelW - gridW) * 0.5);
    const gridStartY = panelY + padTop + headerH + headerGap;

    for (let i = 0; i < waitHints.length; i++) {
      const h = waitHints[i];
      const rowIdx = Math.floor(i / cols);
      const colIdx = i % cols;
      const cxCell = gridStartX + colIdx * (cellW + gapX);
      const cyCell = gridStartY + rowIdx * (cellH + gapY);

      const cellBg = new Graphics();
      cellBg
        .roundRect(cxCell, cyCell, cellW, cellH, sc(6))
        .fill({ color: MJ_PALETTE.panelCard, alpha: h.remaining === 0 ? 0.5 : 0.86 })
        .stroke({ color: MJ_PALETTE.goldDark, width: 0.8, alpha: 0.65 });
      targetLayer.addChild(cellBg);

      const tileX = cxCell + sc(4);
      const tileY = cyCell + Math.round((cellH - wtH) * 0.5);
      const spr = createTileSprite(atlas, h.tile, false, wtW);
      spr.node.position.set(tileX, tileY);
      if (h.remaining === 0) {
        spr.node.alpha = 0.45;
      }
      targetLayer.addChild(spr.node);
      if (isDoraTileType(h.tile)) {
        shimmerOut.push(
          attachDoraShimmer(targetLayer, tileX, tileY, wtW, wtH, shimmerPhase.count++ * 0.18),
        );
      }

      const infoX = tileX + wtW + sc(4);
      const infoW = Math.max(sc(22), cellW - wtW - sc(10));

      const remText = makeText(
        t('mahjong.table.waitRemain', { n: h.remaining }),
        fs(isPortrait ? 9.5 : 10.5),
        h.remaining === 0 ? 0xd9756c : MJ_PALETTE.ivorySoft,
        { bold: true },
      );
      if (remText.width > infoW) {
        remText.scale.set(infoW / remText.width);
      }
      remText.position.set(infoX, cyCell + sc(3));
      targetLayer.addChild(remText);

      let badgeLabel: string;
      let badgeBg: number;
      let badgeTextColor: number = MJ_PALETTE.ivory;
      let badgeBorder: number | undefined;
      if (!h.hasYaku) {
        badgeLabel = t('mahjong.table.waitNoYaku');
        badgeBg = MJ_PALETTE.amber;
      } else if (h.yakumanCount >= 1) {
        badgeLabel = limitTierLabel(h.limitTier) ?? t('mahjong.result.yakumanTag');
        badgeBg = MJ_PALETTE.crimson;
        badgeTextColor = MJ_PALETTE.goldBright;
        badgeBorder = MJ_PALETTE.goldBright;
      } else if (h.limitTier !== 'none') {
        badgeLabel = limitTierLabel(h.limitTier) ?? t('mahjong.table.waitHan', { n: h.han });
        badgeBg = 0x9c6512;
        badgeTextColor = MJ_PALETTE.goldBright;
        badgeBorder = MJ_PALETTE.gold;
      } else if (h.han > 0) {
        badgeLabel = t('mahjong.table.waitHan', { n: h.han });
        badgeBg = MJ_PALETTE.emeraldDark;
      } else {
        badgeLabel = t('mahjong.table.waitHasYaku');
        badgeBg = MJ_PALETTE.emeraldDark;
      }

      const badge = createPill(badgeLabel, badgeBg, badgeTextColor, {
        borderColor: badgeBorder,
        fontSize: fs(isPortrait ? 8.5 : 9.5),
        height: sc(isPortrait ? 15 : 16),
        padX: sc(3),
        maxWidth: Math.max(sc(24), infoW + sc(2)),
      });
      badge.container.position.set(infoX - 1, cyCell + cellH - badge.height - sc(3));
      targetLayer.addChild(badge.container);
    }

    return { x: panelX, y: panelY, w: panelW, h: panelH };
  }

  function syncTenpaiHoldPopup(): void {
    clearTenpaiHoldPopupLayer();
    if (
      disposed ||
      !tenpaiPanelOpen ||
      screen !== 'table' ||
      !match ||
      overlay !== null ||
      !tenpaiHoldContext ||
      tenpaiHoldContext.waitHints.length === 0
    ) {
      const wasOpen = tenpaiPanelOpen || tenpaiHoldPointerId !== null;
      tenpaiPanelOpen = false;
      tenpaiHoldPointerId = null;
      if (wasOpen && tenpaiHoldBtn && tenpaiButtonLayer.visible) {
        redrawTenpaiHoldButton();
      }
      return;
    }

    const { btnBounds, waitHints } = tenpaiHoldContext;
    const W = viewport.width;
    const { inset } = viewport;
    const { sc } = computeTableUiScale();

    const doraTypes = new Set<TileType>();
    for (let i = 0; i < match.doraIndicators.length; i++) {
      doraTypes.add(doraFromIndicator(match.doraIndicators[i], match.mode));
    }
    const isDoraTileType = (type: TileType): boolean =>
      doraTypes.has(type) || (match!.mode === '3p' && type === 30);

    const safeMinX = inset.left + sc(6);
    const safeMaxRightX = W - inset.right - sc(6);
    const maxPopupW = Math.max(sc(120), safeMaxRightX - safeMinX);
    const popupShimmerPhase = { count: 0 };

    renderTenpaiWaitCard({
      targetLayer: tenpaiPopupLayer,
      waitHints,
      isDoraTileType,
      shimmerOut: tenpaiPopupDoraShimmers,
      shimmerPhase: popupShimmerPhase,
      maxWidth: maxPopupW,
      anchor: {
        kind: 'aboveButton',
        btnBounds,
        minX: safeMinX,
        maxRightX: safeMaxRightX,
        minY: inset.top + sc(6),
      },
      interactiveBg: false,
    });
  }

  function clearOverlay(): void {
    if (activeOverlayHandle) {
      activeOverlayHandle.dispose();
      activeOverlayHandle = null;
    }
    clearContainer(overlayLayer);
  }

  function openOverlay(next: Exclude<OverlayState, null>): void {
    hideTenpaiHoldPopup(false);
    resetTableControlsPointerState();
    const wasOpen = overlay !== null;
    overlay = next;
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

  function clearLobbyScroll(): void {
    if (lobbyScrollHandle) {
      lobbyScrollHandle.dispose();
      lobbyScrollHandle = null;
    }
  }

  function resetHandAnimations(syncObservedDrawn = true): void {
    drawAnim = null;
    sortAnim = null;
    pendingTedashiSort = null;
    if (syncObservedDrawn) {
      lastObservedDrawnTileId = match?.seats[0]?.drawnTile?.id ?? null;
    }
  }

  function applyHandAnimations(now: number): boolean {
    let dirty = false;

    if (drawAnim) {
      const ref = handTileNodes.get(drawAnim.tileId);
      const elapsed = Math.max(0, now - drawAnim.startAt);
      if (!ref || ref.container.destroyed || elapsed >= drawAnim.durationMs) {
        if (ref && !ref.container.destroyed) {
          ref.container.position.set(ref.baseX, ref.baseY);
          ref.container.alpha = 1;
        }
        drawAnim = null;
        dirty = true;
      } else {
        const t = elapsed / drawAnim.durationMs;
        const e = easeOutCubic(t);
        const dropOffset = Math.round(lastHandTileH * 0.42) * (1 - e);
        ref.container.position.set(ref.baseX, ref.baseY - dropOffset);
        ref.container.alpha = 0.35 + 0.65 * e;
        dirty = true;
      }
    }

    if (sortAnim) {
      const elapsed = Math.max(0, now - sortAnim.startAt);
      if (elapsed >= sortAnim.durationMs) {
        for (const [tileId] of sortAnim.moves.entries()) {
          const ref = handTileNodes.get(tileId);
          if (ref && !ref.container.destroyed) {
            ref.container.position.set(ref.baseX, ref.baseY);
          }
        }
        sortAnim = null;
        dirty = true;
      } else {
        const t = elapsed / sortAnim.durationMs;
        const e = easeOutCubic(t);
        const arcHeight = Math.min(lastHandTileH * 0.34, lastLiftPx + 10);
        let anyMoved = false;
        for (const [tileId, mv] of sortAnim.moves.entries()) {
          const ref = handTileNodes.get(tileId);
          if (!ref || ref.container.destroyed) continue;
          const curX = mv.fromX + (mv.toX - mv.fromX) * e;
          const arcOffset = mv.arc ? -Math.sin(t * Math.PI) * arcHeight : 0;
          ref.container.position.set(curX, ref.baseY + arcOffset);
          anyMoved = true;
        }
        if (anyMoved) {
          dirty = true;
        } else {
          sortAnim = null;
        }
      }
    }

    return dirty;
  }

  function seatDisplayName(seat: SeatState): string {
    if (seat.isHuman) return playerDisplayName();
    if (seat.profile) return characterName(seat.profile.role, seat.profile.gender);
    return windLabel(seat.seatWind);
  }

  function activeOpponentsForMode(): MahjongCharacterProfile[] {
    const needed = mode === '4p' ? 3 : 2;
    if (selectedOpponents.length < needed) {
      const used = new Set(selectedOpponents.map((o) => o.role));
      for (const ch of roster) {
        if (selectedOpponents.length >= needed) break;
        if (!used.has(ch.role)) {
          selectedOpponents.push(ch);
          used.add(ch.role);
        }
      }
    }
    return selectedOpponents.slice(0, needed);
  }

  function reactionExpression(
    profile: MahjongCharacterProfile,
    kind: 'chi' | 'pon' | 'kan' | 'ankan' | 'kita' | 'riichi',
  ): MahjongExpression {
    if (profile.role === 'robot') {
      return kind === 'kan' || kind === 'ankan' || kind === 'riichi' ? 'sad' : 'smile';
    }
    const key = `${profile.role}:${profile.gender}`;
    switch (key) {
      case 'estate:male':
      case 'fish:female':
      case 'processing:female':
      case 'refining:male':
      case 'orders:female':
      case 'commerce:female':
      case 'field:male':
        return 'angry';
      case 'refining:female':
      case 'warehouse:female':
      case 'mine:male':
      case 'merchant:female':
      case 'research:male':
      case 'construction:female':
        return kind === 'kan' || kind === 'ankan' || kind === 'riichi' ? 'angry' : 'sad';
      default:
        return 'sad';
    }
  }

  function applyTempReactionExpression(
    seatIdx: number,
    kind: 'chi' | 'pon' | 'kan' | 'ankan' | 'kita' | 'riichi',
  ): void {
    const targetSeat = match?.seats[seatIdx];
    if (!targetSeat?.profile) return;
    const rExpr = reactionExpression(targetSeat.profile, kind);
    if (rExpr !== 'smile') {
      seatExpressions.set(seatIdx, rExpr);
      tempReactionExpressions.add(seatIdx);
    } else if (tempReactionExpressions.delete(seatIdx)) {
      seatExpressions.set(seatIdx, 'smile');
    }
  }

  function triggerOtherSeatsReaction(
    actorSeat: number,
    speechEvent: 'reactAnkan' | 'reactKita' | 'reactRiichi',
    exprKind: 'ankan' | 'kita' | 'riichi',
    now: number,
  ): void {
    if (!match) return;
    for (let s = 1; s < match.playerCount; s++) {
      if (s === actorSeat) continue;
      triggerSpeech(s, speechEvent, now);
      applyTempReactionExpression(s, exprKind);
    }
  }

  function clearStaleReactionExpressions(excludeSeats?: readonly number[]): void {
    for (const s of Array.from(tempReactionExpressions)) {
      if (excludeSeats?.includes(s)) continue;
      tempReactionExpressions.delete(s);
      seatExpressions.set(s, 'smile');
    }
  }

  function triggerSpeech(seatIdx: number, event: MahjongSpeechEvent, now: number): void {
    if (!match) return;
    const seat = match.seats[seatIdx];
    if (!seat || seat.isHuman || !seat.profile) return;
    const key = `mahjong.lines.${seat.profile.role}.${seat.profile.gender}.${event}`;
    const line = t(key);
    const charCount = Array.from(line).length;
    const durationMs = Math.min(4400, Math.max(3200, 2400 + charCount * 50));
    speechBubbles.set(seatIdx, {
      seat: seatIdx,
      text: line,
      createdAt: now,
      expiresAt: now + durationMs,
      lastTickAt: now,
      alpha: 1,
    });
  }

  function enqueueAction<T>(fn: () => Promise<T>, allowAfterDispose = false): Promise<T | undefined> {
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

  function queueSave(snapshot: MahjongMatchSnapshot, allowAfterDispose = false): void {
    if (!opts.dispatchAction || snapshot.phase === 'match_end') return;
    if (allowAfterDispose) allowSaveAfterDispose = true;
    queuedSaveSnapshot = snapshot;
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
        await opts.dispatchAction!('saveMahjongMatch', snap);
      }
      allowSaveAfterDispose = false;
    }, true);
  }

  function flushBeforeExit(): void {
    if (screen !== 'table' || !match || match.phase === 'match_end' || pendingMatchAction) return;
    if (lastFlushedMatchRef === match && lastFlushedEventSeq === match.lastEvent?.seq) return;
    lastFlushedMatchRef = match;
    lastFlushedEventSeq = match.lastEvent?.seq ?? null;
    queueSave(match.serialize(), true);
  }

  function extractCutInTiles(m: MahjongMatch, ev: MahjongEvent): TileInstance[] {
    const seat = m.seats[ev.seat];
    if (!seat) return ev.tile ? [ev.tile] : [];
    if (ev.kind === 'chi' || ev.kind === 'pon') {
      for (let i = seat.melds.length - 1; i >= 0; i--) {
        const meld = seat.melds[i];
        if (meld.kind === ev.kind) {
          return sortTiles(meld.tiles);
        }
      }
    } else if (ev.kind === 'kan') {
      for (let i = seat.melds.length - 1; i >= 0; i--) {
        const meld = seat.melds[i];
        if (
          (meld.kind === 'ankan' || meld.kind === 'daiminkan' || meld.kind === 'kakan') &&
          (!ev.tile || meld.tiles.some((tile) => tile.id === ev.tile!.id || tile.type === ev.tile!.type))
        ) {
          return meld.tiles.slice(0, 4);
        }
      }
    } else if (ev.kind === 'tsumo' || ev.kind === 'ron') {
      if (ev.tile) return [ev.tile];
      const winner = m.roundResult?.winners.find((w) => w.seat === ev.seat) ?? m.roundResult?.winners[0];
      if (winner?.winTile) return [winner.winTile];
    }
    return ev.tile ? [ev.tile] : [];
  }

  function finishRoundBanner(): void {
    if (!roundBanner) return;
    roundBanner = null;
    roundBannerRefs = null;
    roundBannerLayer.eventMode = 'none';
    clearContainer(roundBannerLayer);
    opts.markDirty();
  }

  function triggerRoundBanner(now: number): void {
    if (!match) return;
    const dealerSeat = match.seats[match.dealerSeat] ?? match.seats[0];
    roundBanner = {
      roundText: roundLabel(match.roundWind, match.roundNumber),
      honba: match.honba,
      dealerName: seatDisplayName(dealerSeat),
      dealerWind: windLabel(dealerSeat.seatWind),
      isHumanDealer: dealerSeat.isHuman,
      createdAt: now,
      durationMs: 1300,
    };
    rebuildRoundBanner(now);
  }

  function animateRoundBanner(now: number): boolean {
    if (!roundBanner || !roundBannerRefs || screen !== 'table') return false;
    const elapsed = Math.max(0, now - roundBanner.createdAt);
    if (elapsed >= roundBanner.durationMs) {
      finishRoundBanner();
      return true;
    }

    const refs = roundBannerRefs;
    const enterEnd = 220;
    const holdEnd = 1020;

    if (elapsed < enterEnd) {
      const u = elapsed / enterEnd;
      const easeOut = 1 - Math.pow(1 - u, 3);
      refs.bandNode.scale.set(1, Math.max(0.06, easeOut));
      refs.topRule.scale.set(easeOut, 1);
      refs.bottomRule.scale.set(easeOut, 1);

      // Elastic settle from 1.28x -> 1.0x
      const titlePop = 1 + 0.28 * Math.pow(1 - u, 2.4) - 0.03 * Math.sin(u * Math.PI) * (1 - u);
      const ts = refs.titleBaseScale * titlePop;
      refs.titleNode.scale.set(ts, ts);
      refs.titleNode.alpha = Math.min(1, u * 2.4);

      if (refs.splashNode) {
        refs.splashNode.alpha = easeOut * 0.72;
        const ss = 1.18 - 0.18 * easeOut;
        refs.splashNode.scale.set(ss, ss);
      }
      refs.subNode.alpha = Math.max(0, (u - 0.30) / 0.70);
      refs.subNode.y = refs.subBaseY + (1 - easeOut) * 8;
      if (refs.sheenNode) refs.sheenNode.alpha = 0;
      roundBannerLayer.alpha = Math.min(1, u * 2.6);
    } else if (elapsed <= holdEnd) {
      const u = (elapsed - enterEnd) / (holdEnd - enterEnd);
      refs.bandNode.scale.set(1, 1);
      refs.topRule.scale.set(1, 1);
      refs.bottomRule.scale.set(1, 1);
      const breathe = 1 + 0.012 * Math.sin(u * Math.PI * 2);
      const ts = refs.titleBaseScale * breathe;
      refs.titleNode.scale.set(ts, ts);
      refs.titleNode.alpha = 1;
      if (refs.splashNode) {
        refs.splashNode.alpha = 0.72;
        refs.splashNode.scale.set(1, 1);
      }
      refs.subNode.alpha = 1;
      refs.subNode.y = refs.subBaseY;
      roundBannerLayer.alpha = 1;
      if (refs.sheenNode) {
        refs.sheenNode.x = (u - 0.5) * refs.sheenSpan;
        refs.sheenNode.alpha = Math.sin(u * Math.PI) * 0.85;
      }
    } else {
      const u = (elapsed - holdEnd) / Math.max(1, roundBanner.durationMs - holdEnd);
      const easeIn = u * u;
      refs.bandNode.scale.set(1, Math.max(0.08, 1 - easeIn * 0.82));
      const ruleShrink = Math.max(0.05, 1 - easeIn * 0.65);
      refs.topRule.scale.set(ruleShrink, 1);
      refs.bottomRule.scale.set(ruleShrink, 1);
      refs.titleNode.scale.set(
        refs.titleBaseScale * (1 + easeIn * 0.05),
        refs.titleBaseScale * (1 - easeIn * 0.14),
      );
      if (refs.sheenNode) refs.sheenNode.alpha = 0;
      roundBannerLayer.alpha = Math.max(0, 1 - easeIn);
    }

    return true;
  }

  function rebuildRoundBanner(now = performance.now()): void {
    clearContainer(roundBannerLayer);
    roundBannerRefs = null;
    if (!roundBanner || screen !== 'table') {
      roundBannerLayer.eventMode = 'none';
      return;
    }

    const W = viewport.width;
    const H = viewport.height;
    const { isPortrait, sc, fs } = computeTableUiScale();
    const cy = Math.round(H * 0.44);
    const bandH = sc(isPortrait ? 108 : 114);

    roundBannerLayer.eventMode = 'passive';

    // Full-screen subtle dark scrim (tap anywhere to skip smoothly)
    const scrim = new Graphics();
    scrim.rect(0, 0, W, H).fill({ color: 0x070a10, alpha: 0.40 });
    scrim.eventMode = 'static';
    scrim.cursor = 'pointer';
    scrim.hitArea = new Rectangle(0, 0, W, H);
    scrim.on('pointertap', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      finishRoundBanner();
    });
    roundBannerLayer.addChild(scrim);

    // Full-width deep indigo-jade ceremonial band centered at (W * 0.5, cy)
    const bandNode = new Container();
    bandNode.position.set(W * 0.5, cy);
    bandNode.eventMode = 'none';
    roundBannerLayer.addChild(bandNode);

    const bandBg = new Graphics();
    bandBg
      .rect(-W * 0.5, -bandH * 0.5, W, bandH)
      .fill({ color: 0x0a1622, alpha: 0.84 })
      .rect(-W * 0.5, -bandH * 0.34, W, bandH * 0.68)
      .fill({ color: 0x10292b, alpha: 0.54 })
      .rect(-W * 0.28, -bandH * 0.46, W * 0.56, bandH * 0.92)
      .fill({ color: 0x163936, alpha: 0.34 })
      .rect(-W * 0.5, -bandH * 0.5 + sc(5), W, 1)
      .fill({ color: MJ_PALETTE.gold, alpha: 0.26 })
      .rect(-W * 0.5, bandH * 0.5 - sc(5), W, 1)
      .fill({ color: MJ_PALETTE.gold, alpha: 0.26 });
    bandNode.addChild(bandBg);

    // Clipped diagonal golden sheen sweeping across the full-width band
    const sheenMask = new Graphics();
    sheenMask.rect(-W * 0.5, -bandH * 0.5, W, bandH).fill({ color: 0xffffff });
    bandNode.addChild(sheenMask);
    const sheenWrap = new Container();
    sheenWrap.mask = sheenMask;
    bandNode.addChild(sheenWrap);
    const sheenSpan = W + sc(160);
    const sheenNode = new Graphics();
    sheenNode
      .poly(
        [-sc(42), -bandH * 0.55, sc(28), -bandH * 0.55, -sc(18), bandH * 0.55, -sc(88), bandH * 0.55],
        true,
      )
      .fill({ color: MJ_PALETTE.goldBright, alpha: 0.24 })
      .poly(
        [-sc(14), -bandH * 0.55, sc(6), -bandH * 0.55, -sc(40), bandH * 0.55, -sc(60), bandH * 0.55],
        true,
      )
      .fill({ color: 0xfff5d6, alpha: 0.36 });
    sheenNode.alpha = 0;
    sheenWrap.addChild(sheenNode);

    // Top & bottom gilded hairlines expanding gracefully from center outward (scaleX: 0 -> 1)
    const topRule = new Graphics();
    topRule
      .rect(-W * 0.5, -1.1, W, 2.2)
      .fill({ color: MJ_PALETTE.goldBright, alpha: 0.94 })
      .rect(-W * 0.32, -1.8, W * 0.64, 3.6)
      .fill({ color: 0xfff0c2, alpha: 0.28 });
    topRule.position.set(0, -bandH * 0.5);
    bandNode.addChild(topRule);

    const bottomRule = new Graphics();
    bottomRule
      .rect(-W * 0.5, -1.1, W, 2.2)
      .fill({ color: MJ_PALETTE.goldBright, alpha: 0.94 })
      .rect(-W * 0.32, -1.8, W * 0.64, 3.6)
      .fill({ color: 0xfff0c2, alpha: 0.28 });
    bottomRule.position.set(0, bandH * 0.5);
    bandNode.addChild(bottomRule);

    // Soft vermilion ink splash behind center typography
    let splashNode: Container | undefined;
    const splashTex = getArtTexture('art/mahjong/brush-splash-red.webp');
    if (splashTex && !splashTex.destroyed) {
      splashNode = new Container();
      splashNode.position.set(W * 0.5, cy - sc(4));
      splashNode.eventMode = 'none';
      const spr = new Sprite({ texture: splashTex, roundPixels: true });
      spr.anchor.set(0.5, 0.5);
      spr.width = sc(isPortrait ? 236 : 310);
      spr.height = sc(isPortrait ? 92 : 112);
      spr.alpha = 0.68;
      splashNode.addChild(spr);
      roundBannerLayer.addChild(splashNode);
    }

    // Center heavy ivory-gold outlined round title ("东一局")
    const titleNode = new Container();
    titleNode.position.set(W * 0.5, cy - sc(isPortrait ? 13 : 14));
    titleNode.eventMode = 'none';
    roundBannerLayer.addChild(titleNode);

    const titleFontSize = fs(isPortrait ? 38 : 46);
    const titleShadow = makeText(roundBanner.roundText, titleFontSize, 0x160a04, {
      bold: true,
      anchorX: 0.5,
      anchorY: 0.5,
      strokeColor: 0x160a04,
      strokeWidth: 5.5,
    });
    titleShadow.alpha = 0.55;
    titleShadow.position.set(0, sc(2.5));
    titleNode.addChild(titleShadow);

    const roundTitle = makeText(roundBanner.roundText, titleFontSize, 0xfff4d6, {
      bold: true,
      anchorX: 0.5,
      anchorY: 0.5,
      strokeColor: 0x7c4e0e,
      strokeWidth: 4.5,
    });
    titleNode.addChild(roundTitle);

    const safeTitleW = Math.min(W - sc(40), sc(isPortrait ? 300 : 440));
    const titleBaseScale = Math.min(1, roundTitle.width > 0 ? safeTitleW / roundTitle.width : 1);

    // Refined single-line subtitle: "—— 0本场 · 东 露斐 ——" with gilded diamonds & hairlines
    const subBaseY = cy + sc(isPortrait ? 25 : 27);
    const subNode = new Container();
    subNode.position.set(W * 0.5, subBaseY);
    subNode.eventMode = 'none';
    roundBannerLayer.addChild(subNode);

    const subStr = `${t('mahjong.table.honba', { n: roundBanner.honba })} · ${roundBanner.dealerWind} ${roundBanner.dealerName}`;
    const subText = makeText(subStr, fs(isPortrait ? 13 : 14.5), 0xf6e6c2, {
      bold: true,
      anchorX: 0.5,
      anchorY: 0.5,
      strokeColor: 0x0c141d,
      strokeWidth: 2.5,
    });
    const maxSubTextW = Math.max(sc(120), W - sc(isPortrait ? 110 : 180));
    if (subText.width > maxSubTextW) {
      subText.scale.set(maxSubTextW / subText.width);
    }
    subNode.addChild(subText);

    const halfSubW = subText.width * 0.5;
    const ornGap = sc(10);
    const diamondR = Math.max(2.4, sc(3.2));
    const ruleLen = sc(isPortrait ? 26 : 46);
    const subOrnaments = new Graphics();
    const leftDiamondX = -(halfSubW + ornGap + diamondR);
    const rightDiamondX = halfSubW + ornGap + diamondR;
    subOrnaments
      .poly(
        [
          leftDiamondX,
          -diamondR,
          leftDiamondX + diamondR,
          0,
          leftDiamondX,
          diamondR,
          leftDiamondX - diamondR,
          0,
        ],
        true,
      )
      .fill({ color: MJ_PALETTE.goldBright, alpha: 0.92 })
      .rect(leftDiamondX - diamondR - sc(4) - ruleLen, -0.7, ruleLen, 1.4)
      .fill({ color: MJ_PALETTE.goldBright, alpha: 0.78 })
      .poly(
        [
          rightDiamondX,
          -diamondR,
          rightDiamondX + diamondR,
          0,
          rightDiamondX,
          diamondR,
          rightDiamondX - diamondR,
          0,
        ],
        true,
      )
      .fill({ color: MJ_PALETTE.goldBright, alpha: 0.92 })
      .rect(rightDiamondX + diamondR + sc(4), -0.7, ruleLen, 1.4)
      .fill({ color: MJ_PALETTE.goldBright, alpha: 0.78 });
    subNode.addChild(subOrnaments);

    roundBannerRefs = {
      bandNode,
      topRule,
      bottomRule,
      titleNode,
      titleBaseScale,
      splashNode,
      sheenNode,
      sheenSpan,
      subNode,
      subBaseY,
    };

    animateRoundBanner(now);
  }

  function clearDealInStrike(): void {
    dealInStrike = null;
    dealInStrikeRefs = null;
    dealInLayer.eventMode = 'none';
    dealInLayer.alpha = 1;
    dealInLayer.position.set(0, 0);
    clearContainer(dealInLayer);
  }

  function resolveDealInCoordinates(
    fromSeat: number,
    winnerSeat: number,
  ): { originX: number; originY: number; targetX: number; targetY: number } {
    const W = viewport.width;
    const H = viewport.height;
    const { inset } = viewport;
    const { sc } = computeTableUiScale();
    const anchors = table3d?.getSeatAnchors() ?? null;
    const playerCount = match?.playerCount ?? 4;

    const centerX = anchors?.center.visible ? anchors.center.x : W * 0.5;
    const centerY = anchors?.center.visible
      ? anchors.center.y
      : (lastTopReserved + Math.max(lastTopReserved + 120, H - lastBottomReserved)) * 0.5;

    const seatAnchorPoint = (seatIdx: number): { x: number; y: number } => {
      if (seatIdx === 0) {
        return { x: W * 0.5, y: H - lastBottomReserved * 0.5 };
      }
      if (playerCount === 4) {
        if (seatIdx === 1) {
          return anchors?.right.visible
            ? { x: anchors.right.x, y: anchors.right.y }
            : { x: W - inset.right - sc(48), y: centerY };
        }
        if (seatIdx === 2) {
          return anchors?.top?.visible
            ? { x: anchors.top.x, y: anchors.top.y }
            : { x: W * 0.5, y: lastTopReserved + sc(36) };
        }
        return anchors?.left.visible
          ? { x: anchors.left.x, y: anchors.left.y }
          : { x: inset.left + sc(48), y: centerY };
      }
      // 3-player layout: seat 1 = right, seat 2 = left
      if (seatIdx === 1) {
        return anchors?.right.visible
          ? { x: anchors.right.x, y: anchors.right.y }
          : { x: W - inset.right - sc(48), y: centerY };
      }
      return anchors?.left.visible
        ? { x: anchors.left.x, y: anchors.left.y }
        : { x: inset.left + sc(48), y: centerY };
    };

    const lastDiscardAnchor = table3d?.getLastDiscardAnchor?.() ?? null;
    let rawOriginX: number;
    let rawOriginY: number;
    if (lastDiscardAnchor && lastDiscardAnchor.visible) {
      rawOriginX = lastDiscardAnchor.x;
      rawOriginY = lastDiscardAnchor.y;
    } else {
      const fromPt = seatAnchorPoint(fromSeat);
      rawOriginX = centerX + (fromPt.x - centerX) * 0.42;
      rawOriginY = centerY + (fromPt.y - centerY) * 0.42;
    }

    const padX = sc(32);
    const minOriginX = inset.left + padX;
    const maxOriginX = Math.max(minOriginX, W - inset.right - padX);
    const minOriginY = lastTopReserved + sc(26);
    const maxOriginY = Math.max(minOriginY, H - lastBottomReserved - sc(18));
    const originX = Math.max(minOriginX, Math.min(maxOriginX, rawOriginX));
    const originY = Math.max(minOriginY, Math.min(maxOriginY, rawOriginY));

    const targetPt = seatAnchorPoint(winnerSeat);
    return { originX, originY, targetX: targetPt.x, targetY: targetPt.y };
  }

  function finishDealInStrike(): void {
    if (!dealInStrike) return;
    const pending = dealInStrike.pendingCutIn;
    clearDealInStrike();
    if (screen === 'table' && match) {
      opts.playSfx?.('win');
      triggerCutIn(
        pending.seatIdx,
        'ron',
        pending.accentColor,
        pending.focusTiles,
        performance.now(),
        pending.blocksRoundOverlay,
        pending.expression,
      );
    }
    opts.markDirty();
  }

  function triggerDealInStrike(
    tile: TileInstance,
    fromSeat: number,
    winnerSeat: number,
    now: number,
    pendingCutIn: PendingDealInCutIn,
  ): void {
    const coords = resolveDealInCoordinates(fromSeat, winnerSeat);
    dealInStrike = {
      tile,
      fromSeat,
      winnerSeat,
      originX: coords.originX,
      originY: coords.originY,
      targetX: coords.targetX,
      targetY: coords.targetY,
      createdAt: now,
      durationMs: 780,
      pendingCutIn,
    };
    rebuildDealInStrike(now);
  }

  function animateDealInStrike(now: number): boolean {
    if (!dealInStrike || !dealInStrikeRefs || screen !== 'table') return false;
    const elapsed = Math.max(0, now - dealInStrike.createdAt);
    if (elapsed >= dealInStrike.durationMs) {
      finishDealInStrike();
      return true;
    }

    const refs = dealInStrikeRefs;
    const ox = dealInStrike.originX;
    const oy = dealInStrike.originY;

    // 1. Focus dim scrim: instant flash-in, steady dark backdrop, smooth blend into Ron Cut-In
    if (elapsed < 80) {
      refs.scrim.alpha = 0.36 * (elapsed / 80);
    } else if (elapsed < 680) {
      refs.scrim.alpha = 0.36;
    } else {
      refs.scrim.alpha = 0.36 * Math.max(0, 1 - (elapsed - 680) / 100);
    }

    // 2. Beat 1 (0–220ms): High-frequency damped screen shake on explosion layer
    if (elapsed < 220) {
      const decay = Math.pow(1 - elapsed / 220, 1.5);
      const amp = refs.shakeAmp * decay;
      dealInLayer.position.set(
        Math.sin(elapsed * 0.145) * amp,
        Math.cos(elapsed * 0.185) * amp * 0.78,
      );
    } else if (dealInLayer.x !== 0 || dealInLayer.y !== 0) {
      dealInLayer.position.set(0, 0);
    }

    // 3. White-hot detonation flash (0–90ms blinding burst, 90–240ms rapid decay)
    if (elapsed <= 90) {
      const u = elapsed / 90;
      refs.flashCircle.scale.set(0.35 + 1.85 * easeOutCubic(u));
      refs.flashCircle.alpha =
        u < 0.28 ? 0.55 + (u / 0.28) * 0.45 : 1 - ((u - 0.28) / 0.72) * 0.22;
    } else if (elapsed < 240) {
      const u = (elapsed - 90) / 150;
      refs.flashCircle.scale.set(2.2 + 0.55 * u);
      refs.flashCircle.alpha = 0.78 * Math.pow(1 - u, 1.7);
    } else {
      refs.flashCircle.alpha = 0;
    }

    // 4. Dealt-in tile violent pop & tremor (0–110ms blast pop, then blazing hold)
    if (elapsed <= 110) {
      const u = elapsed / 110;
      const e = easeOutCubic(u);
      const popScale = 0.72 + 0.7 * e + Math.sin(u * Math.PI) * 0.14;
      const bounceY = -Math.sin(u * Math.PI) * (refs.shakeAmp * 0.95);
      const shake = (1 - u * 0.25) * 4.8;
      const tileX = ox + Math.sin(elapsed * 0.17) * shake;
      const tileY = oy + bounceY + Math.cos(elapsed * 0.21) * shake * 0.75;
      const tileRot = Math.sin(elapsed * 0.16) * 0.09 * (1 - u * 0.35);
      refs.tileNode.scale.set(popScale);
      refs.tileNode.position.set(tileX, tileY);
      refs.tileNode.rotation = tileRot;
      refs.tileNode.alpha = Math.min(1, u * 4.2);

      refs.tileHalo.position.set(tileX, tileY);
      refs.tileHalo.rotation = tileRot;
      refs.tileHalo.scale.set(popScale * 1.04);
      refs.tileHalo.alpha = 0.45 + 0.55 * e;
    } else {
      const after = elapsed - 110;
      const uHold = Math.min(1, after / 570);
      const tremorDecay = Math.max(0, 1 - after / 200);
      const shake = tremorDecay * 3.2;
      const tileX = ox + Math.sin(elapsed * 0.14) * shake;
      const tileY = oy + Math.cos(elapsed * 0.17) * shake * 0.75;
      const tileRot = Math.sin(elapsed * 0.13) * 0.04 * tremorDecay;
      refs.tileNode.position.set(tileX, tileY);
      refs.tileNode.rotation = tileRot;
      const tileZoom =
        elapsed > 680 ? 1.32 + 0.08 * ((elapsed - 680) / 100) : 1.32 + 0.1 * Math.max(0, 1 - after / 90);
      refs.tileNode.scale.set(tileZoom);
      refs.tileNode.alpha = 1;

      refs.tileHalo.position.set(tileX, tileY);
      refs.tileHalo.rotation = tileRot;
      const haloPulse = tileZoom * (1.04 + 0.04 * Math.sin(after * 0.028));
      refs.tileHalo.scale.set(haloPulse);
      refs.tileHalo.alpha = Math.max(0.24, 0.96 - uHold * 0.45);
    }

    // 5. Beat 2: Multi-layer fireball corona (14-point jagged flame burst) & golden core
    if (elapsed < 60) {
      const u = elapsed / 60;
      const e = easeOutCubic(u);
      refs.fireballCorona.scale.set(0.26 + 0.64 * e);
      refs.fireballCorona.rotation = 0.14 * e;
      refs.fireballCorona.alpha = 0.94 * u;
    } else if (elapsed < 240) {
      const u = (elapsed - 60) / 180;
      const e = easeOutCubic(u);
      refs.fireballCorona.scale.set(0.9 + 1.25 * e);
      refs.fireballCorona.rotation = 0.14 + 0.28 * e;
      refs.fireballCorona.alpha = 0.96;
    } else if (elapsed < 560) {
      const u = (elapsed - 240) / 320;
      const collapse = 2.15 + 0.12 * Math.sin(u * Math.PI) - 0.68 * u * u;
      refs.fireballCorona.scale.set(Math.max(0.4, collapse));
      refs.fireballCorona.rotation = 0.42 + 0.22 * u;
      refs.fireballCorona.alpha = 0.96 * Math.pow(1 - u, 1.45);
    } else {
      refs.fireballCorona.alpha = 0;
    }

    if (elapsed < 55) {
      const u = elapsed / 55;
      refs.fireballMid.scale.set(0.24 + 0.72 * easeOutCubic(u));
      refs.fireballMid.rotation = -0.1 * u;
      refs.fireballMid.alpha = 0.98 * u;
    } else if (elapsed < 210) {
      const u = (elapsed - 55) / 155;
      const e = easeOutCubic(u);
      refs.fireballMid.scale.set(0.96 + 0.88 * e);
      refs.fireballMid.rotation = -0.1 - 0.24 * e;
      refs.fireballMid.alpha = 0.98;
    } else if (elapsed < 500) {
      const u = (elapsed - 210) / 290;
      refs.fireballMid.scale.set(Math.max(0.35, 1.84 - 1.12 * u * u));
      refs.fireballMid.rotation = -0.34 - 0.2 * u;
      refs.fireballMid.alpha = 0.98 * Math.pow(1 - u, 1.5);
    } else {
      refs.fireballMid.alpha = 0;
    }

    // 6. 8 Billowing explosion smoke puffs (scale 0.35 -> 1.85, rising & fading)
    for (let i = 0; i < refs.smokePuffs.length; i++) {
      const puff = refs.smokePuffs[i];
      if (elapsed < puff.delayMs) {
        puff.node.alpha = 0;
        continue;
      }
      const u = Math.min(1, (elapsed - puff.delayMs) / 580);
      if (u >= 1) {
        puff.node.alpha = 0;
        continue;
      }
      const e = easeOutCubic(u);
      puff.node.position.set(
        ox + Math.cos(puff.angle) * puff.speed * e,
        oy + Math.sin(puff.angle) * puff.speed * e - puff.rise * u,
      );
      puff.node.scale.set(0.35 + 1.5 * e);
      puff.node.rotation = puff.spin * u;
      puff.node.alpha =
        u < 0.16
          ? (u / 0.16) * puff.maxAlpha
          : puff.maxAlpha * Math.pow(1 - (u - 0.16) / 0.84, 1.35);
    }

    // 7. Dual blast pressure shockwaves (outer fiery crimson-gold, inner white-orange)
    if (elapsed >= 50) {
      const uOuter = Math.min(1, (elapsed - 50) / 450);
      refs.waveOuter.scale.set(0.45 + 3.15 * easeOutCubic(uOuter));
      refs.waveOuter.alpha = Math.pow(1 - uOuter, 1.15) * 0.96;
    } else {
      refs.waveOuter.alpha = 0;
    }

    if (elapsed >= 60) {
      const uInner = Math.min(1, (elapsed - 60) / 370);
      refs.waveInner.scale.set(0.38 + 2.45 * easeOutCubic(uInner));
      refs.waveInner.alpha = Math.pow(1 - uInner, 1.25) * 0.98;
    } else {
      refs.waveInner.alpha = 0;
    }

    // 8. 24 Radial explosion sparks & ember debris with gravity arc
    if (elapsed >= 60) {
      const uSpark = Math.min(1, (elapsed - 60) / 560);
      const eSpark = easeOutCubic(uSpark);
      const sparkAlpha =
        uSpark < 0.1 ? uSpark / 0.1 : Math.max(0, Math.pow(1 - (uSpark - 0.1) / 0.9, 1.1));
      const sparkScale = Math.max(0.24, 1.16 - 0.82 * uSpark);
      for (let i = 0; i < refs.sparks.length; i++) {
        const sp = refs.sparks[i];
        const dist = sp.speed * eSpark;
        sp.node.position.set(
          ox + Math.cos(sp.angle) * dist,
          oy + Math.sin(sp.angle) * dist + 0.5 * sp.gravity * uSpark * uSpark,
        );
        sp.node.rotation = sp.angle + sp.spin * uSpark;
        sp.node.scale.set(sparkScale);
        sp.node.alpha = sparkAlpha;
      }
    } else {
      for (let i = 0; i < refs.sparks.length; i++) {
        refs.sparks[i].node.alpha = 0;
      }
    }

    // 9. Fiery ember blast trail streaking from blast center toward the Ron winner seat
    if (elapsed >= 110) {
      const uArc = Math.min(1, (elapsed - 110) / 510);
      const headT = easeOutCubic(Math.min(1, uArc * 1.26));
      const tailT = Math.max(0, headT - 0.5);
      const arcFade = uArc > 0.7 ? Math.max(0, 1 - (uArc - 0.7) / 0.3) : 1;
      const segCount = refs.arcSegments.length;
      const x0 = refs.arcOriginX;
      const y0 = refs.arcOriginY;
      const cx = refs.arcCtrlX;
      const cy = refs.arcCtrlY;
      const x2 = refs.arcTargetX;
      const y2 = refs.arcTargetY;

      for (let i = 0; i < segCount; i++) {
        const frac = segCount > 1 ? i / (segCount - 1) : 1;
        const tCurve = tailT + (headT - tailT) * frac;
        const inv = 1 - tCurve;
        const px = inv * inv * x0 + 2 * inv * tCurve * cx + tCurve * tCurve * x2;
        const py = inv * inv * y0 + 2 * inv * tCurve * cy + tCurve * tCurve * y2;
        const dx = 2 * inv * (cx - x0) + 2 * tCurve * (x2 - cx);
        const dy = 2 * inv * (cy - y0) + 2 * tCurve * (y2 - cy);
        const seg = refs.arcSegments[i];
        seg.position.set(px, py);
        seg.rotation = Math.atan2(dy, dx);
        const taper = 0.4 + 0.9 * frac;
        seg.scale.set(0.8 + 0.6 * frac, taper);
        seg.alpha = headT > 0.02 ? (0.28 + 0.72 * frac) * arcFade : 0;
      }

      const hInv = 1 - headT;
      const hx = hInv * hInv * x0 + 2 * hInv * headT * cx + headT * headT * x2;
      const hy = hInv * hInv * y0 + 2 * hInv * headT * cy + headT * headT * y2;
      refs.arcHead.position.set(hx, hy);
      refs.arcHead.scale.set(0.9 + 0.42 * Math.sin(uArc * Math.PI));
      refs.arcHead.alpha = headT > 0.02 ? arcFade : 0;
    } else {
      for (let i = 0; i < refs.arcSegments.length; i++) {
        refs.arcSegments[i].alpha = 0;
      }
      refs.arcHead.alpha = 0;
    }

    // 10. Beat 3 (680–780ms): Residual smoke & glow fade smoothly into Ron Cut-In
    if (elapsed > 680) {
      dealInLayer.alpha = Math.max(0.12, 1 - ((elapsed - 680) / 100) * 0.88);
    } else {
      dealInLayer.alpha = 1;
    }

    return true;
  }

  function rebuildDealInStrike(now = performance.now()): void {
    clearContainer(dealInLayer);
    dealInStrikeRefs = null;
    dealInLayer.position.set(0, 0);
    if (!dealInStrike || screen !== 'table') {
      dealInLayer.eventMode = 'none';
      dealInLayer.alpha = 1;
      return;
    }

    // Refresh projected coordinates on resize / rebuild so VFX stays locked to the dealt-in tile
    const refreshed = resolveDealInCoordinates(dealInStrike.fromSeat, dealInStrike.winnerSeat);
    dealInStrike.originX = refreshed.originX;
    dealInStrike.originY = refreshed.originY;
    dealInStrike.targetX = refreshed.targetX;
    dealInStrike.targetY = refreshed.targetY;

    const W = viewport.width;
    const H = viewport.height;
    const { isPortrait, sc } = computeTableUiScale();
    const ox = dealInStrike.originX;
    const oy = dealInStrike.originY;
    const tx = dealInStrike.targetX;
    const ty = dealInStrike.targetY;
    const shakeAmp = sc(isPortrait ? 9 : 11);

    dealInLayer.eventMode = 'passive';
    dealInLayer.alpha = 1;

    // 1. Oversized focus scrim so screen shake never exposes edges (tap to fast-forward)
    const scrimPad = sc(24);
    const scrim = new Graphics();
    scrim
      .rect(-scrimPad, -scrimPad, W + scrimPad * 2, H + scrimPad * 2)
      .fill({ color: 0x0d0403, alpha: 1 });
    scrim.alpha = 0;
    scrim.eventMode = 'static';
    scrim.cursor = 'pointer';
    scrim.hitArea = new Rectangle(-scrimPad, -scrimPad, W + scrimPad * 2, H + scrimPad * 2);
    scrim.on('pointertap', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      finishDealInStrike();
    });
    dealInLayer.addChild(scrim);

    // 2. 8 pre-allocated dark crimson-brown / warm charcoal smoke puffs
    const smokePuffs: DealInSmokePuff[] = [];
    const smokeCount = 8;
    const smokeColors = [0x3b1912, 0x4b3128, 0x2c1510, 0x56392e];
    for (let i = 0; i < smokeCount; i++) {
      const angle = (i / smokeCount) * Math.PI * 2 + (i % 2 === 0 ? 0.22 : -0.18);
      const baseR = sc(isPortrait ? 20 : 25) * (0.86 + (i % 3) * 0.14);
      const col = smokeColors[i % smokeColors.length];
      const puffNode = new Graphics();
      puffNode.circle(0, 0, baseR).fill({ color: col, alpha: 0.78 });
      puffNode
        .circle(baseR * 0.36, -baseR * 0.24, baseR * 0.72)
        .fill({ color: col, alpha: 0.65 });
      puffNode
        .circle(-baseR * 0.32, baseR * 0.22, baseR * 0.64)
        .fill({ color: 0x23110d, alpha: 0.58 });
      puffNode
        .circle(0, -baseR * 0.08, baseR * 0.42)
        .fill({ color: 0x7c341a, alpha: 0.34 });
      puffNode.position.set(ox, oy);
      puffNode.eventMode = 'none';
      puffNode.alpha = 0;
      dealInLayer.addChild(puffNode);

      smokePuffs.push({
        node: puffNode,
        angle,
        speed: sc(isPortrait ? 52 : 68) * (0.78 + ((i * 29) % 7) * 0.08),
        rise: sc(isPortrait ? 18 : 24) * (0.8 + (i % 3) * 0.22),
        delayMs: 40 + (i % 4) * 16,
        maxAlpha: 0.58 + (i % 3) * 0.05,
        spin: (i % 2 === 0 ? 1 : -1) * (0.5 + (i % 3) * 0.25),
      });
    }

    // 3. Dual blast pressure shockwaves (thick crimson-gold outer, white-orange inner)
    const baseWaveR = sc(isPortrait ? 30 : 37);
    const waveOuter = new Graphics();
    waveOuter.circle(0, 0, baseWaveR).stroke({ color: 0xff3b1f, width: sc(5.8), alpha: 0.95 });
    waveOuter
      .circle(0, 0, baseWaveR - sc(3.2))
      .stroke({ color: 0xffbe38, width: sc(2.2), alpha: 0.92 });
    waveOuter.position.set(ox, oy);
    waveOuter.eventMode = 'none';
    waveOuter.alpha = 0;
    dealInLayer.addChild(waveOuter);

    const waveInner = new Graphics();
    waveInner
      .circle(0, 0, baseWaveR * 0.76)
      .stroke({ color: 0xff7a1a, width: sc(3.6), alpha: 0.92 });
    waveInner
      .circle(0, 0, baseWaveR * 0.72)
      .stroke({ color: 0xfff3cc, width: sc(1.9), alpha: 0.98 });
    waveInner.position.set(ox, oy);
    waveInner.eventMode = 'none';
    waveInner.alpha = 0;
    dealInLayer.addChild(waveInner);

    // 4. 14-point jagged orange-red explosion fireball corona (poly)
    const fireballCorona = new Graphics();
    const coronaTips = 14;
    const coronaOuterBase = sc(isPortrait ? 44 : 55);
    const coronaInnerBase = sc(isPortrait ? 20 : 25);
    const outerPts: number[] = [];
    const innerPts: number[] = [];
    for (let i = 0; i < coronaTips * 2; i++) {
      const a = (i / (coronaTips * 2)) * Math.PI * 2;
      const isPeak = i % 2 === 0;
      const jitter = isPeak
        ? 0.86 + (((i * 19 + 5) % 9) / 9) * 0.36
        : 0.8 + (((i * 13 + 3) % 7) / 7) * 0.28;
      const rOuter = (isPeak ? coronaOuterBase : coronaInnerBase) * jitter;
      outerPts.push(Math.cos(a) * rOuter, Math.sin(a) * rOuter);
      const rInner = rOuter * 0.74;
      innerPts.push(Math.cos(a + 0.08) * rInner, Math.sin(a + 0.08) * rInner);
    }
    fireballCorona.poly(outerPts, true).fill({ color: 0xe62412, alpha: 0.92 });
    fireballCorona.poly(innerPts, true).fill({ color: 0xff6e14, alpha: 0.96 });
    fireballCorona.position.set(ox, oy);
    fireballCorona.eventMode = 'none';
    fireballCorona.alpha = 0;
    dealInLayer.addChild(fireballCorona);

    // 5. Golden-yellow blazing inner fireball
    const fireballMid = new Graphics();
    const midTips = 10;
    const midOuterR = sc(isPortrait ? 28 : 35);
    const midInnerR = sc(isPortrait ? 15 : 19);
    const midPts: number[] = [];
    for (let i = 0; i < midTips * 2; i++) {
      const a = (i / (midTips * 2)) * Math.PI * 2 + 0.16;
      const isPeak = i % 2 === 0;
      const jitter = isPeak ? 0.9 + ((i * 11) % 5) * 0.06 : 0.85 + ((i * 7) % 4) * 0.06;
      const r = (isPeak ? midOuterR : midInnerR) * jitter;
      midPts.push(Math.cos(a) * r, Math.sin(a) * r);
    }
    fireballMid.poly(midPts, true).fill({ color: 0xffaa1d, alpha: 0.94 });
    fireballMid.circle(0, 0, midInnerR * 0.92).fill({ color: 0xffe56b, alpha: 0.96 });
    fireballMid.position.set(ox, oy);
    fireballMid.eventMode = 'none';
    fireballMid.alpha = 0;
    dealInLayer.addChild(fireballMid);

    // 6. Enlarged dealt-in tile + blazing crimson-gold halo frame
    const tileW = sc(isPortrait ? 44 : 52);
    const tileH = Math.round(tileW / MAHJONG_TILE_RATIO);

    const tileHalo = new Graphics();
    tileHalo
      .roundRect(-tileW * 0.5 - sc(9), -tileH * 0.5 - sc(9), tileW + sc(18), tileH + sc(18), sc(10))
      .fill({ color: 0xff4514, alpha: 0.36 })
      .stroke({ color: 0xff3b1f, width: sc(3.4), alpha: 0.95 });
    tileHalo
      .roundRect(-tileW * 0.5 - sc(4), -tileH * 0.5 - sc(4), tileW + sc(8), tileH + sc(8), sc(7))
      .stroke({ color: MJ_PALETTE.goldBright, width: sc(2.2), alpha: 0.98 });
    tileHalo.position.set(ox, oy);
    tileHalo.eventMode = 'none';
    dealInLayer.addChild(tileHalo);

    const tileNode = new Container();
    tileNode.position.set(ox, oy);
    tileNode.eventMode = 'none';
    const tileShadow = new Graphics();
    tileShadow
      .roundRect(-tileW * 0.5 + 2, -tileH * 0.5 + sc(4), tileW, tileH, sc(6))
      .fill({ color: 0x0a0202, alpha: 0.48 });
    tileNode.addChild(tileShadow);
    const tileSpr = createTileSprite(atlas, dealInStrike.tile.type, dealInStrike.tile.red, tileW);
    tileSpr.node.position.set(-Math.round(tileW * 0.5), -Math.round(tileH * 0.5));
    tileNode.addChild(tileSpr.node);
    dealInLayer.addChild(tileNode);

    // 7. Blinding white-hot detonation flash circle (peaks 0–90ms then dissipates)
    const flashCircle = new Graphics();
    const flashR = sc(isPortrait ? 42 : 52);
    flashCircle.circle(0, 0, flashR).fill({ color: 0xff6a1a, alpha: 0.52 });
    flashCircle.circle(0, 0, flashR * 0.7).fill({ color: 0xffe896, alpha: 0.85 });
    flashCircle.circle(0, 0, flashR * 0.44).fill({ color: 0xffffff, alpha: 0.98 });
    flashCircle.position.set(ox, oy);
    flashCircle.eventMode = 'none';
    flashCircle.alpha = 0;
    dealInLayer.addChild(flashCircle);

    // 8. Fiery blast trail streaking toward winner seat (12 pre-allocated flame segments + ember head)
    const dxArc = tx - ox;
    const dyArc = ty - oy;
    const arcDist = Math.hypot(dxArc, dyArc);
    const midX = (ox + tx) * 0.5;
    const midY = (oy + ty) * 0.5;
    let nx = arcDist > 1 ? -dyArc / arcDist : 0;
    let ny = arcDist > 1 ? dxArc / arcDist : -1;
    // Bias arc bow slightly toward upper-center so it reads dynamically across the felt
    if (ny > 0.25) {
      nx = -nx;
      ny = -ny;
    }
    const bow = Math.min(sc(96), Math.max(sc(28), arcDist * 0.22));
    const arcCtrlX = midX + nx * bow;
    const arcCtrlY = midY + ny * bow;

    const arcSegments: Graphics[] = [];
    const segLen = sc(isPortrait ? 17 : 21);
    const segHalfH = sc(isPortrait ? 4.8 : 5.6);
    for (let i = 0; i < 12; i++) {
      const seg = new Graphics();
      seg
        .poly([-segLen, 0, 0, -segHalfH, segLen * 0.82, 0, 0, segHalfH], true)
        .fill({ color: 0xff3b14, alpha: 0.92 });
      seg
        .poly([-segLen * 0.72, 0, 0, -segHalfH * 0.46, segLen * 0.56, 0, 0, segHalfH * 0.46], true)
        .fill({ color: 0xffdc5e, alpha: 0.98 });
      seg.eventMode = 'none';
      seg.alpha = 0;
      dealInLayer.addChild(seg);
      arcSegments.push(seg);
    }

    const arcHead = new Graphics();
    const headR = sc(isPortrait ? 10 : 12);
    arcHead.circle(0, 0, headR * 1.55).fill({ color: 0xff3b14, alpha: 0.58 });
    arcHead.circle(0, 0, headR * 0.92).fill({ color: 0xffcc3b, alpha: 0.96 });
    arcHead.circle(0, 0, headR * 0.48).fill({ color: 0xffffff, alpha: 0.98 });
    arcHead.eventMode = 'none';
    arcHead.alpha = 0;
    dealInLayer.addChild(arcHead);

    // 9. 24 pre-allocated explosion sparks & ember debris with gravity drop
    const sparks: DealInSparkParticle[] = [];
    const sparkCount = 24;
    for (let i = 0; i < sparkCount; i++) {
      const variant = i % 3; // 0: bright orange spark, 1: golden flare, 2: charred-crimson debris
      const angle = (i / sparkCount) * Math.PI * 2 + (((i * 23) % 7) - 3) * 0.06;
      const speed = sc(isPortrait ? 86 : 114) * (0.62 + ((i * 37) % 11) * 0.065);
      const gravity = sc(isPortrait ? 58 : 74) * (0.75 + (i % 4) * 0.22);
      const spin = (i % 2 === 0 ? 1 : -1) * (3.2 + (i % 5) * 0.85);
      const spNode = new Graphics();
      if (variant === 2) {
        // Charred-red explosion debris shard
        const s = sc(isPortrait ? 4.4 : 5.4);
        spNode
          .poly([-s, -s * 0.55, s * 0.75, -s * 0.8, s * 1.05, s * 0.45, -s * 0.45, s * 0.85], true)
          .fill({ color: 0xb82414, alpha: 0.94 })
          .stroke({ color: 0xff8c24, width: 1.1, alpha: 0.9 });
      } else {
        const isGold = variant === 1;
        const len = sc(isGold ? 9.5 : 12.0);
        const wid = sc(isGold ? 3.2 : 3.8);
        spNode
          .poly([len, 0, 0, wid, -len * 0.7, 0, 0, -wid], true)
          .fill({ color: isGold ? 0xffe46b : 0xff5a14, alpha: 0.98 })
          .stroke({ color: isGold ? 0xffffff : 0xffcf4a, width: 1.1, alpha: 0.92 });
      }
      spNode.eventMode = 'none';
      spNode.alpha = 0;
      dealInLayer.addChild(spNode);
      sparks.push({ node: spNode, angle, speed, gravity, spin });
    }

    dealInStrikeRefs = {
      scrim,
      smokePuffs,
      waveOuter,
      waveInner,
      fireballCorona,
      fireballMid,
      flashCircle,
      tileHalo,
      tileNode,
      sparks,
      arcSegments,
      arcHead,
      arcOriginX: ox,
      arcOriginY: oy,
      arcCtrlX,
      arcCtrlY,
      arcTargetX: tx,
      arcTargetY: ty,
      shakeAmp,
    };

    animateDealInStrike(now);
  }

  function finishCutIn(): void {
    const shouldShowRound = Boolean(cutIn?.blocksRoundOverlay) || pendingRoundOverlayAfterCutIn;
    cutIn = null;
    cutInRefs = null;
    pendingRoundOverlayAfterCutIn = false;
    cutInLayer.eventMode = 'none';
    clearContainer(cutInLayer);
    if (shouldShowRound) {
      rebuildOverlay();
    }
    opts.markDirty();
  }

  function triggerCutIn(
    seatIdx: number,
    actionKind: CutInActionKind,
    accentColor: number,
    focusTiles: TileInstance[],
    now: number,
    blocksRoundOverlay: boolean,
    expressionOverride?: MahjongExpression,
  ): void {
    if (!match) return;
    const seat = match.seats[seatIdx];
    if (!seat) return;
    const isWin = actionKind === 'tsumo' || actionKind === 'ron';
    const expression: MahjongExpression =
      expressionOverride ??
      seatExpressions.get(seatIdx) ??
      (isWin || actionKind === 'kan' ? 'happy' : 'smile');
    cutIn = {
      seatIdx,
      isHuman: seat.isHuman,
      actionKind,
      actionText: t(`mahjong.actions.${actionKind}`),
      speaker: seatDisplayName(seat),
      accentColor,
      profile: seat.profile,
      expression,
      seatWind: seat.seatWind,
      focusTiles,
      createdAt: now,
      durationMs: isWin ? 1250 : 960,
      blocksRoundOverlay,
    };
    rebuildCutIn(now);
  }

  function scheduleNextStepFromState(now: number, slowBeat: boolean): void {
    if (!match) return;
    autoActionAt = 0;
    if (match.phase === 'playing') {
      aiNextStepAt = now + (slowBeat ? 1020 : 410);
      return;
    }
    if (match.phase === 'awaiting_player_turn') {
      const turnActions = match.getPlayerTurnActions();
      if (autoWin && turnActions.canTsumo) {
        autoActionAt = now + 220;
      } else if (
        autoTsumogiri &&
        !riichiSelectMode &&
        !turnActions.canTsumo &&
        match.seats[0].drawnTile !== null
      ) {
        autoActionAt = now + 240;
      }
      return;
    }
    if (match.phase === 'awaiting_player_reaction') {
      const react = match.getPlayerReactionActions();
      if (react) {
        if (autoWin && react.canRon) {
          autoActionAt = now + 220;
        } else if (autoNoCall && !react.canRon) {
          autoActionAt = now + 170;
        }
      }
    }
  }

  function handleMatchEvent(
    ev: MahjongEvent | null,
    now: number,
    eventOpts?: { skipAutoSave?: boolean },
  ): void {
    if (!match) return;
    selectedTileId = null;
    hoveredTileId = null;
    riichiSelectMode = false;
    comboPicker = null;
    lastFlushedMatchRef = null;
    lastFlushedEventSeq = null;

    let slowBeat = false;
    const isDuplicateEvent =
      ev !== null &&
      lastHandledEvent !== null &&
      lastHandledEvent.match === match &&
      lastHandledEvent.seq === ev.seq;

    if (ev && !isDuplicateEvent) {
      lastHandledEvent = { match, seq: ev.seq };
      switch (ev.kind) {
        case 'round_start': {
          autoWin = false;
          autoNoCall = false;
          autoTsumogiri = false;
          seatExpressions.clear();
          tempReactionExpressions.clear();
          speechBubbles.clear();
          lastDiscardRef = null;
          winnerTabIndex = 0;
          tenpaiHoldContext = null;
          hideTenpaiHoldButton();
          hideTenpaiHoldPopup(false);
          pendingRoundOverlayAfterCutIn = false;
          roundResultStage = 'detail';
          scoreFlowAnimSkipped = false;
          clearDealInStrike();
          resetHandAnimations(false);
          lastObservedDrawnTileId = null;
          lastHandTileX.clear();
          for (let s = 0; s < match.playerCount; s++) {
            seatExpressions.set(s, 'smile');
          }
          // Have all AI opponents greet at round start
          for (let s = 1; s < match.playerCount; s++) {
            triggerSpeech(s, 'greet', now);
          }
          triggerRoundBanner(now);
          slowBeat = true;
          break;
        }
        case 'discard': {
          opts.playSfx?.('tile');
          if (tempReactionExpressions.delete(ev.seat)) {
            seatExpressions.set(ev.seat, 'smile');
          }
          const dSeat = match.seats[ev.seat];
          if (dSeat && dSeat.discards.length > 0) {
            lastDiscardRef = { seat: ev.seat, discardIndex: dSeat.discards.length - 1 };
          }
          break;
        }
        case 'riichi': {
          opts.playSfx?.('riichi');
          const rSeat = match.seats[ev.seat];
          if (rSeat && rSeat.discards.length > 0) {
            lastDiscardRef = { seat: ev.seat, discardIndex: rSeat.discards.length - 1 };
          }
          seatExpressions.set(ev.seat, 'smile');
          tempReactionExpressions.delete(ev.seat);
          if (ev.seat > 0) {
            triggerSpeech(ev.seat, 'riichi', now);
          }
          triggerOtherSeatsReaction(ev.seat, 'reactRiichi', 'riichi', now);
          triggerCutIn(ev.seat, 'riichi', MJ_PALETTE.crimson, extractCutInTiles(match, ev), now, false, 'smile');
          slowBeat = true;
          break;
        }
        case 'chi':
        case 'pon':
        case 'kan':
        case 'kita': {
          opts.playSfx?.('call');
          lastDiscardRef = null;
          const expr: MahjongExpression = ev.expression ?? (ev.kind === 'kan' ? 'happy' : 'smile');
          seatExpressions.set(ev.seat, expr);
          tempReactionExpressions.delete(ev.seat);
          if (ev.seat > 0) {
            triggerSpeech(ev.seat, 'call', now);
          }
          if (
            ev.kind !== 'kita' &&
            ev.fromSeat !== undefined &&
            ev.fromSeat !== ev.seat &&
            ev.fromSeat > 0
          ) {
            const calledEvent: MahjongSpeechEvent =
              ev.kind === 'chi' ? 'calledChi' : ev.kind === 'pon' ? 'calledPon' : 'calledKan';
            triggerSpeech(ev.fromSeat, calledEvent, now);
            applyTempReactionExpression(ev.fromSeat, ev.kind);
          } else if (ev.kind === 'kan' && ev.fromSeat === undefined) {
            triggerOtherSeatsReaction(ev.seat, 'reactAnkan', 'ankan', now);
          } else if (ev.kind === 'kita') {
            triggerOtherSeatsReaction(ev.seat, 'reactKita', 'kita', now);
          }
          const color =
            ev.kind === 'pon'
              ? MJ_PALETTE.sapphire
              : ev.kind === 'chi'
                ? MJ_PALETTE.teal
                : ev.kind === 'kan'
                  ? MJ_PALETTE.violet
                  : MJ_PALETTE.cyan;
          triggerCutIn(ev.seat, ev.kind, color, extractCutInTiles(match, ev), now, false, expr);
          slowBeat = true;
          break;
        }
        case 'tsumo': {
          opts.playSfx?.('win');
          winnerTabIndex = 0;
          seatExpressions.set(ev.seat, 'happy');
          tempReactionExpressions.delete(ev.seat);
          clearStaleReactionExpressions([ev.seat]);
          if (ev.seat > 0) {
            triggerSpeech(ev.seat, 'win', now);
          }
          const blocks = match.phase === 'round_end';
          pendingRoundOverlayAfterCutIn = blocks;
          triggerCutIn(ev.seat, 'tsumo', MJ_PALETTE.crimson, extractCutInTiles(match, ev), now, blocks, 'happy');
          slowBeat = true;
          break;
        }
        case 'ron': {
          winnerTabIndex = 0;
          seatExpressions.set(ev.seat, 'happy');
          tempReactionExpressions.delete(ev.seat);
          if (ev.seat > 0) {
            triggerSpeech(ev.seat, 'win', now);
          }
          if (ev.fromSeat !== undefined && ev.fromSeat !== ev.seat) {
            seatExpressions.set(ev.fromSeat, 'sad');
            tempReactionExpressions.delete(ev.fromSeat);
            if (ev.fromSeat > 0 && ev.seat === 0) {
              triggerSpeech(ev.fromSeat, 'dealIn', now);
            }
          }
          clearStaleReactionExpressions(
            ev.fromSeat !== undefined ? [ev.seat, ev.fromSeat] : [ev.seat],
          );
          const blocks = match.phase === 'round_end';
          pendingRoundOverlayAfterCutIn = blocks;
          const focusTiles = extractCutInTiles(match, ev);
          const strikeTile = ev.tile ?? focusTiles[0];
          if (strikeTile && ev.fromSeat !== undefined) {
            opts.playSfx?.('dealIn');
            triggerDealInStrike(strikeTile, ev.fromSeat, ev.seat, now, {
              seatIdx: ev.seat,
              accentColor: MJ_PALETTE.crimson,
              focusTiles,
              blocksRoundOverlay: blocks,
              expression: 'happy',
            });
          } else {
            opts.playSfx?.('win');
            triggerCutIn(ev.seat, 'ron', MJ_PALETTE.crimson, focusTiles, now, blocks, 'happy');
          }
          slowBeat = true;
          break;
        }
        case 'draw_round': {
          opts.playSfx?.('draw');
          winnerTabIndex = 0;
          pendingRoundOverlayAfterCutIn = false;
          clearStaleReactionExpressions();
          slowBeat = true;
          break;
        }
        case 'match_end': {
          opts.playSfx?.('matchEnd');
          pendingRoundOverlayAfterCutIn = false;
          slowBeat = true;
          break;
        }
      }
    }

    // Persist match progress or settle completed match via serialized transaction queue
    if (match.phase === 'match_end') {
      if (settledMatchRef !== match) {
        settledMatchRef = match;
        const world = opts.getWorld();
        const worldCoins = typeof world?.coins === 'bigint' ? world.coins : 0n;
        const humanScore = match.seats[0]?.score ?? 0;
        lastSettlement = computeMahjongSettlementPreview(
          worldCoins,
          currentBuyIn,
          humanScore,
          'completed',
          match.mode,
          match.length,
        );
        queuedSaveSnapshot = null;
        if (opts.dispatchAction) {
          const snap = match.serialize();
          pendingMatchAction = true;
          void enqueueAction(async () => {
            try {
              await opts.dispatchAction!('completeMahjongMatch', snap);
            } finally {
              pendingMatchAction = false;
              if (!disposed) {
                rebuildOverlay();
                opts.markDirty();
              }
            }
          }, true);
        }
      }
    } else if (
      !eventOpts?.skipAutoSave &&
      (match.phase === 'awaiting_player_turn' ||
        match.phase === 'awaiting_player_reaction' ||
        match.phase === 'round_end' ||
        ev?.kind === 'round_start')
    ) {
      queueSave(match.serialize());
    }

    // Track player drawn-tile entry animation & converge animations on round/match end
    if (match.phase === 'round_end' || match.phase === 'match_end') {
      resetHandAnimations(true);
    } else {
      const currentDrawnId = match.seats[0]?.drawnTile?.id ?? null;
      if (currentDrawnId !== null && currentDrawnId !== lastObservedDrawnTileId) {
        drawAnim = {
          tileId: currentDrawnId,
          startAt: now,
          durationMs: 220,
        };
        opts.playSfx?.('drawTile');
      } else if (currentDrawnId === null) {
        drawAnim = null;
      }
      lastObservedDrawnTileId = currentDrawnId;
    }

    scheduleNextStepFromState(now, slowBeat);
    rebuildScreen();
    rebuildOverlay();
    opts.markDirty();
  }

  function enterTableForNewMatch(): void {
    if (!match) return;
    clearLobbyScroll();
    clearContainer(screenLayer);
    clearLobbyDynamicTextures();
    screen = 'table';
    const hadOverlay = overlay !== null;
    overlay = null;
    if (hadOverlay) opts.onOverlayChange?.(false);
    autoWin = false;
    autoNoCall = false;
    autoTsumogiri = false;
    tenpaiHoldContext = null;
    hideTenpaiHoldButton();
    hideTenpaiHoldPopup(false);
    lastHandledEvent = null;
    lastSettlement = null;
    settledMatchRef = null;
    pendingRoundOverlayAfterCutIn = false;
    roundAnimRef = null;
    roundAnimSkipped = false;
    roundResultStage = 'detail';
    scoreFlowAnimSkipped = false;
    finalAnimRef = null;
    finalAnimSkipped = false;
    resetHandAnimations(false);
    lastObservedDrawnTileId = null;
    lastHandTileX.clear();
    cutIn = null;
    cutInRefs = null;
    cutInLayer.eventMode = 'none';
    clearContainer(cutInLayer);
    clearDealInStrike();
    roundBanner = null;
    roundBannerRefs = null;
    roundBannerLayer.eventMode = 'none';
    clearContainer(roundBannerLayer);
    prewarmMatchPortraits();
    const now = performance.now();
    handleMatchEvent(match.lastEvent, now, { skipAutoSave: true });
  }

  function startNewMatch(): void {
    if (pendingMatchAction) return;
    const world = opts.getWorld();
    const cost = mahjongEntryCost(world, mode);
    if (!cost.affordable) {
      rebuildScreen();
      rebuildOverlay();
      opts.markDirty();
      return;
    }
    const opponents = activeOpponentsForMode();
    const seed = ((Math.random() * 0x100000000) >>> 0) || 1;
    if (!opts.dispatchAction) {
      match = createMahjongMatch({ mode, length, opponents, seed });
      currentBuyIn = cost.buyIn;
      enterTableForNewMatch();
      return;
    }
    pendingMatchAction = true;
    rebuildScreen();
    rebuildOverlay();
    opts.markDirty();
    void enqueueAction(async () => {
      try {
        const ok = await opts.dispatchAction!('startMahjongMatch', {
          mode,
          length,
          opponents,
          seed,
        });
        if (disposed || !ok) return;
        const active = mahjongActiveMatch(opts.getWorld());
        if (!active) return;
        match = deserializeMahjongMatch(active.snapshot);
        currentBuyIn = active.buyIn;
        enterTableForNewMatch();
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
    queuedSaveSnapshot = null;
    if (!opts.dispatchAction) {
      returnToLobby();
      return;
    }
    const snap = match.serialize();
    pendingMatchAction = true;
    syncAbandonControlDisabled();
    rebuildOverlay();
    opts.markDirty();
    void enqueueAction(async () => {
      try {
        const ok = await opts.dispatchAction!('abandonMahjongMatch', snap);
        if (disposed) return;
        if (ok || !mahjongActiveMatch(opts.getWorld())) {
          returnToLobby();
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

  function returnToLobby(): void {
    match = null;
    screen = 'lobby';
    const hadOverlay = overlay !== null;
    overlay = null;
    if (hadOverlay) opts.onOverlayChange?.(false);
    selectedTileId = null;
    hoveredTileId = null;
    riichiSelectMode = false;
    comboPicker = null;
    tenpaiHoldContext = null;
    hideTenpaiHoldButton();
    hideTenpaiHoldPopup(false);
    hideTableControls();
    autoWin = false;
    autoNoCall = false;
    autoTsumogiri = false;
    lastHandledEvent = null;
    cutIn = null;
    cutInRefs = null;
    pendingRoundOverlayAfterCutIn = false;
    lastSettlement = null;
    settledMatchRef = null;
    roundAnimRef = null;
    roundAnimSkipped = false;
    roundResultStage = 'detail';
    scoreFlowAnimSkipped = false;
    finalAnimRef = null;
    finalAnimSkipped = false;
    resetHandAnimations(false);
    lastObservedDrawnTileId = null;
    handTileNodes.clear();
    lastHandTileX.clear();
    speechBubbles.clear();
    seatExpressions.clear();
    tempReactionExpressions.clear();
    cutInLayer.eventMode = 'none';
    clearContainer(cutInLayer);
    clearDealInStrike();
    roundBanner = null;
    roundBannerRefs = null;
    roundBannerLayer.eventMode = 'none';
    clearContainer(roundBannerLayer);
    rebuildScreen();
    rebuildOverlay();
    opts.markDirty();
  }

  function advanceRound(): void {
    if (!match || match.phase !== 'round_end') return;
    roundResultStage = 'detail';
    scoreFlowAnimSkipped = false;
    const now = performance.now();
    const ev = match.advanceNextRound();
    handleMatchEvent(ev, now);
  }

  function proceedFromRoundDetail(): void {
    if (!match || match.phase !== 'round_end' || !match.roundResult) return;
    const hasScoreDelta = match.roundResult.scoreDeltas.some((d) => d !== 0);
    if (roundResultStage === 'detail' && hasScoreDelta) {
      roundResultStage = 'scoreFlow';
      scoreFlowAnimStartAt = performance.now();
      scoreFlowExpressions.clear();
      scoreFlowAnimSkipped = false;
      rebuildOverlay();
      opts.markDirty();
      return;
    }
    advanceRound();
  }

  // ==========================================================================
  // Dynamic Cut-In VFX Layer
  // ==========================================================================
  function buildSpeedLines(
    gfx: Graphics,
    seeds: readonly CutInSpeedLine[],
    bandH: number,
    skewPx: number,
    W: number,
    elapsedSec: number,
  ): void {
    gfx.clear();
    const span = W + skewPx * 2 + 260;
    for (let i = 0; i < seeds.length; i++) {
      const s = seeds[i];
      const y = (s.yFrac - 0.5) * (bandH - 16);
      const rawX = ((s.phase + elapsedSec * s.speed) % 1) * span - skewPx - 140;
      const x0 = rawX;
      const x1 = rawX + s.len;
      const dxSkew = (s.thick / Math.max(1, bandH)) * skewPx * 2;
      gfx
        .poly(
          [
            x0 + dxSkew,
            y - s.thick * 0.5,
            x1 + dxSkew,
            y - s.thick * 0.5,
            x1 - dxSkew,
            y + s.thick * 0.5,
            x0 - dxSkew,
            y + s.thick * 0.5,
          ],
          true,
        )
        .fill({ color: s.color, alpha: s.alpha });
    }
  }

  function animateCutIn(now: number): boolean {
    if (!cutIn || !cutInRefs || screen !== 'table') return false;
    const elapsed = Math.max(0, now - cutIn.createdAt);
    if (elapsed >= cutIn.durationMs) {
      finishCutIn();
      return true;
    }

    const p = elapsed / cutIn.durationMs;
    const refs = cutInRefs;
    const W = viewport.width;

    // 0%–18%: Elastic band expand + side slide-in + title slam (1.62x -> 1.0x) + impact flash
    if (p < 0.18) {
      const u = p / 0.18;
      const easeOut = 1 - Math.pow(1 - u, 3);
      const c1 = 1.70158;
      const c3 = c1 + 1;
      const easeBack = 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);

      const bandScaleY = Math.max(0.06, easeOut);
      refs.bandNode.scale.set(1, bandScaleY);
      if (refs.portraitMask) refs.portraitMask.y = bandScaleY * refs.portraitBottomY;
      refs.leftNode.x = refs.leftTargetX - (1 - easeOut) * 76;
      refs.tilesNode.x = refs.rightTargetX + (1 - easeOut) * 76;
      refs.tilesNode.y = refs.tilesBaseY;
      const titleScale = Math.max(0.88, 1.62 - 0.62 * easeBack);
      refs.titleNode.scale.set(titleScale);
      if (refs.riichiStickNode) {
        refs.riichiStickNode.x = refs.riichiStickTargetX + (1 - easeOut) * 90;
      }
      refs.flashGfx.alpha =
        u < 0.42 ? (u / 0.42) * 0.54 : Math.max(0, (1 - (u - 0.42) / 0.58) * 0.54);
      cutInLayer.alpha = Math.min(1, u * 2.4);
    } else if (p <= 0.78) {
      // 18%–78%: Speed lines sweep + tile float & sheen sweep
      const u = (p - 0.18) / 0.6;
      refs.bandNode.scale.set(1, 1);
      if (refs.portraitMask) refs.portraitMask.y = refs.portraitBottomY;
      refs.leftNode.x = refs.leftTargetX;
      refs.tilesNode.x = refs.rightTargetX;
      refs.tilesNode.y = refs.tilesBaseY - Math.sin(u * Math.PI) * 5.5;
      const breathe = 1 + 0.025 * Math.sin(u * Math.PI * 3);
      refs.titleNode.scale.set(breathe);
      if (refs.riichiStickNode) {
        refs.riichiStickNode.x = refs.riichiStickTargetX;
      }
      refs.flashGfx.alpha = 0;
      cutInLayer.alpha = 1;
      if (refs.starburstNode) {
        refs.starburstNode.rotation = u * Math.PI * 0.85;
      }
      if (refs.sheenNode) {
        refs.sheenNode.x = (u - 0.5) * refs.sheenSpan;
        refs.sheenNode.alpha = Math.sin(u * Math.PI) * 0.46;
      }
    } else {
      // 78%–100%: Rapid collapse & fade out
      const u = (p - 0.78) / 0.22;
      const easeIn = u * u;
      const bandScaleY = Math.max(0.12, 1 - easeIn * 0.78);
      refs.bandNode.scale.set(1, bandScaleY);
      if (refs.portraitMask) refs.portraitMask.y = bandScaleY * refs.portraitBottomY;
      refs.leftNode.x = refs.leftTargetX - easeIn * 44;
      refs.tilesNode.x = refs.rightTargetX + easeIn * 44;
      refs.titleNode.scale.set(1 + easeIn * 0.08);
      refs.flashGfx.alpha = 0;
      if (refs.sheenNode) refs.sheenNode.alpha = 0;
      cutInLayer.alpha = Math.max(0, 1 - easeIn);
    }

    buildSpeedLines(refs.speedLinesGfx, refs.speedLines, refs.bandH, refs.skewPx, W, elapsed * 0.001);
    return true;
  }

  function rebuildCutIn(now = performance.now()): void {
    clearContainer(cutInLayer);
    cutInRefs = null;
    if (!cutIn || screen !== 'table') {
      cutInLayer.eventMode = 'none';
      return;
    }

    const W = viewport.width;
    const H = viewport.height;
    const { isPortrait, sc, fs } = computeTableUiScale();
    const isWin = cutIn.actionKind === 'tsumo' || cutIn.actionKind === 'ron';
    const bandCy = Math.round(H * 0.44);
    const bandH = sc(isPortrait ? (isWin ? 142 : 122) : isWin ? 176 : 148);
    const skewPx = sc(isPortrait ? 18 : 28);
    const halfH = bandH * 0.5;

    cutInLayer.eventMode = cutIn.blocksRoundOverlay ? 'passive' : 'none';

    // Backdrop scrim (interactive tap-to-skip when blocking round result overlay)
    const scrim = new Graphics();
    scrim.rect(0, 0, W, H).fill({ color: 0x060403, alpha: isWin ? 0.48 : 0.24 });
    if (cutIn.blocksRoundOverlay) {
      scrim.eventMode = 'static';
      scrim.cursor = 'pointer';
      scrim.hitArea = new Rectangle(0, 0, W, H);
      scrim.on('pointertap', (ev: FederatedPointerEvent) => {
        ev.stopPropagation();
        finishCutIn();
      });
    } else {
      scrim.eventMode = 'none';
    }
    cutInLayer.addChild(scrim);

    // Full-width slanted energy band
    const bandNode = new Container();
    bandNode.position.set(0, bandCy);
    bandNode.eventMode = 'none';
    cutInLayer.addChild(bandNode);

    const bandBg = new Graphics();
    bandBg
      .poly([-skewPx, -halfH, W + skewPx, -halfH, W, halfH, -skewPx * 2, halfH], true)
      .fill({ color: MJ_PALETTE.bgDark, alpha: 0.92 });
    // Center theme glow stripe
    bandBg
      .poly([-skewPx, -halfH * 0.52, W + skewPx, -halfH * 0.52, W, halfH * 0.52, -skewPx * 2, halfH * 0.52], true)
      .fill({ color: cutIn.accentColor, alpha: isWin ? 0.42 : 0.32 });
    // Upper & lower double slanted gold + accent trim bars
    const trimH = 5;
    bandBg
      .poly([-skewPx, -halfH, W + skewPx, -halfH, W + skewPx, -halfH + trimH, -skewPx, -halfH + trimH], true)
      .fill({ color: MJ_PALETTE.goldBright, alpha: 0.96 });
    bandBg
      .poly([-skewPx, -halfH + trimH + 2, W + skewPx, -halfH + trimH + 2, W + skewPx, -halfH + trimH * 2 + 2, -skewPx, -halfH + trimH * 2 + 2], true)
      .fill({ color: cutIn.accentColor, alpha: 0.95 });
    bandBg
      .poly([-skewPx, halfH - trimH, W + skewPx, halfH - trimH, W + skewPx, halfH, -skewPx, halfH], true)
      .fill({ color: MJ_PALETTE.goldBright, alpha: 0.96 });
    bandBg
      .poly([-skewPx, halfH - trimH * 2 - 2, W + skewPx, halfH - trimH * 2 - 2, W + skewPx, halfH - trimH - 2, -skewPx, halfH - trimH - 2], true)
      .fill({ color: cutIn.accentColor, alpha: 0.95 });
    bandNode.addChild(bandBg);

    // High-speed slanted speed lines
    const speedLinesGfx = new Graphics();
    speedLinesGfx.eventMode = 'none';
    bandNode.addChild(speedLinesGfx);
    const speedLines: CutInSpeedLine[] = [];
    const lineCount = isWin ? 14 : 10;
    for (let i = 0; i < lineCount; i++) {
      const frac = (i + 0.5) / lineCount;
      speedLines.push({
        yFrac: frac,
        len: 64 + ((i * 53) % 130),
        speed: 1.8 + ((i * 37) % 14) * 0.14,
        phase: (i * 0.19) % 1,
        color: i % 3 === 0 ? MJ_PALETTE.goldBright : i % 3 === 1 ? 0xffffff : cutIn.accentColor,
        alpha: i % 3 === 1 ? 0.34 : 0.44,
        thick: i % 4 === 0 ? 3 : 1.8,
      });
    }

    // Horizontal layout slots (zero collision from 320px portrait to desktop)
    const contentSpan = isPortrait ? Math.max(sc(300), W - sc(16)) : Math.min(sc(720), W - sc(40));
    const contentLeft = Math.round((W - contentSpan) * 0.5);
    const leftSlotW = isPortrait ? Math.round(contentSpan * 0.27) : Math.round(contentSpan * 0.28);
    const rightSlotW = isPortrait ? Math.round(contentSpan * 0.29) : Math.round(contentSpan * 0.30);
    const centerSlotW = Math.max(sc(96), contentSpan - leftSlotW - rightSlotW - sc(8));

    const leftTargetX = Math.round(contentLeft + leftSlotW * 0.5);
    const centerTargetX = Math.round(contentLeft + leftSlotW + sc(4) + centerSlotW * 0.5);
    const rightTargetX = Math.round(contentLeft + contentSpan - rightSlotW * 0.5);

    // Left Anchor: Frameless bust portrait breaking out above the Cut-In band top edge,
    // clipped flush at the inner bottom gold trim (portraitBottomY) via stencil mask
    const leftNode = new Container();
    leftNode.position.set(leftTargetX, bandCy);
    leftNode.eventMode = 'none';
    cutInLayer.addChild(leftNode);

    const portraitBottomY = halfH - trimH;
    const drawH = Math.round(bandH * (isWin ? 1.54 : 1.46));
    const maxInkW = isPortrait
      ? Math.min(W * 0.56, leftSlotW * 2.05)
      : Math.min(W * 0.36, leftSlotW * 1.75);
    const clipH = Math.ceil(halfH + drawH + 160);

    const portraitClipMask = new Graphics();
    portraitClipMask.eventMode = 'none';
    portraitClipMask.rect(-W, -clipH, W * 2, clipH).fill({ color: 0xffffff });
    portraitClipMask.position.set(0, portraitBottomY);
    leftNode.addChild(portraitClipMask);

    const portraitWrap = new Container();
    portraitWrap.eventMode = 'none';
    portraitWrap.mask = portraitClipMask;
    leftNode.addChild(portraitWrap);

    const maxRightShift = Math.max(0, centerTargetX - leftTargetX - sc(isPortrait ? 86 : 120));
    const minLeftScreenX = -sc(12);

    if (!cutIn.isHuman && cutIn.profile) {
      const tex =
        opts.portraitTexture(cutIn.profile.role, cutIn.profile.gender, cutIn.expression) ??
        opts.portraitTexture(cutIn.profile.role, cutIn.profile.gender, 'smile');
      if (tex && !tex.destroyed) {
        const metric = PORTRAIT_METRICS[cutIn.profile.role]?.[cutIn.profile.gender];
        const tw = Math.max(1, metric?.width ?? tex.width ?? 1);
        const th = Math.max(1, metric?.height ?? tex.height ?? 1);
        const faceX = metric?.faceX ?? tw * 0.5;
        const inkLeft = metric?.inkLeft ?? 0;
        const inkRight = metric?.inkRight ?? tw;
        const inkSpan = Math.max(1, inkRight - inkLeft);

        const targetScale = drawH / th;
        const minBreakoutScale = (bandH * 1.32) / th;
        const scale = Math.max(minBreakoutScale, Math.min(targetScale, maxInkW / inkSpan));

        const dispW = Math.round(tw * scale);
        const dispH = Math.round(th * scale);
        const rawLeftScreenX = leftTargetX - (faceX - inkLeft) * scale;
        const needRightShift = Math.max(0, minLeftScreenX - rawLeftScreenX);
        const shiftX = Math.min(maxRightShift, needRightShift);

        const spr = new Sprite({ texture: tex, roundPixels: true });
        spr.eventMode = 'none';
        spr.width = dispW;
        spr.height = dispH;
        spr.x = Math.round(shiftX - faceX * scale);
        spr.y = Math.round(portraitBottomY + 2 - dispH);
        portraitWrap.addChild(spr);
      }
    } else {
      const fullTex = playerFullPortraitTexture(cutIn.expression);
      if (fullTex && !fullTex.destroyed) {
        const tw = Math.max(1, fullTex.width || 470);
        const th = Math.max(1, fullTex.height || 1020);
        const faceFracX = 225 / 470;
        const bustBottomFracY = 0.380;
        const visibleSpan = th * 0.350;
        const inkSpan = tw * 0.56;

        const targetScale = drawH / visibleSpan;
        const minBreakoutScale = (bandH * 1.32) / visibleSpan;
        const scale = Math.max(minBreakoutScale, Math.min(targetScale, maxInkW / Math.max(1, inkSpan)));

        const dispW = Math.round(tw * scale);
        const dispH = Math.round(th * scale);
        const rawLeftScreenX = leftTargetX - (faceFracX - 0.20) * tw * scale;
        const needRightShift = Math.max(0, minLeftScreenX - rawLeftScreenX);
        const shiftX = Math.min(maxRightShift, needRightShift);

        const spr = new Sprite({ texture: fullTex, roundPixels: true });
        spr.eventMode = 'none';
        spr.width = dispW;
        spr.height = dispH;
        spr.x = Math.round(shiftX - faceFracX * tw * scale);
        spr.y = Math.round(portraitBottomY - bustBottomFracY * th * scale);
        portraitWrap.addChild(spr);
      } else {
        const avatarTex = playerAvatarTexture(cutIn.expression);
        if (avatarTex && !avatarTex.destroyed) {
          const avatarDraw = Math.round(bandH * (isWin ? 1.36 : 1.28));
          const rawLeftScreenX = leftTargetX - avatarDraw * 0.5;
          const needRightShift = Math.max(0, minLeftScreenX - rawLeftScreenX);
          const shiftX = Math.min(maxRightShift, needRightShift);

          const spr = new Sprite({ texture: avatarTex, roundPixels: true });
          spr.eventMode = 'none';
          spr.width = avatarDraw;
          spr.height = avatarDraw;
          spr.x = Math.round(shiftX - avatarDraw * 0.5);
          spr.y = Math.round(portraitBottomY + 2 - avatarDraw);
          portraitWrap.addChild(spr);
        }
      }
    }

    // Center: Double-Stroked Calligraphy Action Text + Speaker Subtitle Pill
    const titleNode = new Container();
    titleNode.position.set(centerTargetX, bandCy);
    titleNode.eventMode = 'none';
    cutInLayer.addChild(titleNode);

    const actionFontSize = fs(isPortrait ? (isWin ? 40 : 34) : isWin ? 54 : 46);
    const shadowText = makeText(cutIn.actionText, actionFontSize, cutIn.accentColor, {
      bold: true,
      anchorX: 0.5,
      anchorY: 0.5,
      strokeColor: MJ_PALETTE.inkDark,
      strokeWidth: 7,
    });
    const mainText = makeText(cutIn.actionText, actionFontSize, MJ_PALETTE.goldBright, {
      bold: true,
      anchorX: 0.5,
      anchorY: 0.5,
      strokeColor: MJ_PALETTE.inkDark,
      strokeWidth: 4,
    });
    const maxActionW = Math.max(sc(84), centerSlotW - sc(8));
    if (mainText.width > maxActionW) {
      const k = maxActionW / mainText.width;
      mainText.scale.set(k);
      shadowText.scale.set(k);
    }
    shadowText.position.set(sc(2), -sc(10));
    mainText.position.set(0, -sc(13));
    titleNode.addChild(shadowText);
    titleNode.addChild(mainText);

    const speakerPill = createPill(cutIn.speaker, MJ_PALETTE.panelBg, MJ_PALETTE.ivory, {
      borderColor: MJ_PALETTE.gold,
      fontSize: fs(isPortrait ? 11 : 13),
      height: sc(isPortrait ? 21 : 24),
      padX: sc(10),
      maxWidth: maxActionW,
    });
    speakerPill.container.position.set(
      -Math.round(speakerPill.width * 0.5),
      Math.round(mainText.height * 0.5 - sc(4)),
    );
    titleNode.addChild(speakerPill.container);

    // Right Anchor: Enlarged Focus Tile(s) Showcase
    const tilesNode = new Container();
    const tilesBaseY = bandCy;
    tilesNode.position.set(rightTargetX, tilesBaseY);
    tilesNode.eventMode = 'none';
    cutInLayer.addChild(tilesNode);

    let starburstNode: Graphics | undefined;
    let sheenNode: Graphics | undefined;
    let sheenSpan = sc(80);
    let riichiStickNode: Sprite | undefined;
    let riichiStickTargetX = 0;

    if (isWin) {
      starburstNode = new Graphics();
      const rays = 12;
      const outerR = sc(isPortrait ? 56 : 76);
      for (let i = 0; i < rays; i++) {
        const a0 = (i / rays) * Math.PI * 2;
        const spread = i % 2 === 0 ? 0.11 : 0.08;
        const r = i % 2 === 0 ? outerR : outerR * 0.72;
        starburstNode
          .poly(
            [
              0,
              0,
              Math.cos(a0 - spread) * r,
              Math.sin(a0 - spread) * r,
              Math.cos(a0 + spread) * r,
              Math.sin(a0 + spread) * r,
            ],
            true,
          )
          .fill({ color: i % 2 === 0 ? MJ_PALETTE.goldBright : 0xffffff, alpha: i % 2 === 0 ? 0.36 : 0.24 });
      }
      tilesNode.addChild(starburstNode);
    }

    const focusList = cutIn.focusTiles;
    const count = Math.max(1, focusList.length);
    const maxTilesW = Math.max(sc(64), rightSlotW - sc(8));
    const tileGap = sc(count > 2 ? 2 : 4);
    const desiredW = sc(
      isWin
        ? isPortrait
          ? 48
          : 62
        : count === 1
          ? isPortrait
            ? 42
            : 54
          : count === 3
            ? isPortrait
              ? 28
              : 40
            : isPortrait
              ? 22
              : 32,
    );
    const tileW = Math.max(
      sc(18),
      Math.min(desiredW, Math.floor((maxTilesW - tileGap * (count - 1)) / count)),
    );
    const tileH = Math.round(tileW / MAHJONG_TILE_RATIO);

    if (focusList.length > 0) {
      const totalTilesW = focusList.length * tileW + (focusList.length - 1) * tileGap;
      const tileGlow = new Graphics();
      tileGlow
        .roundRect(-totalTilesW * 0.5 - 5, -tileH * 0.5 - 5, totalTilesW + 10, tileH + 10, 8)
        .fill({ color: isWin ? MJ_PALETTE.goldBright : cutIn.accentColor, alpha: 0.32 })
        .stroke({ color: MJ_PALETTE.goldBright, width: 2 });
      tilesNode.addChild(tileGlow);

      let tx = -totalTilesW * 0.5;
      for (let i = 0; i < focusList.length; i++) {
        const ft = focusList[i];
        const spr = createTileSprite(atlas, ft.type, ft.red, tileW);
        spr.node.position.set(tx, -tileH * 0.5);
        tilesNode.addChild(spr.node);
        tx += tileW + tileGap;
      }

      // Sheen highlight bar clipped/aligned over tiles
      sheenSpan = totalTilesW + 32;
      sheenNode = new Graphics();
      sheenNode
        .poly([-10, -tileH * 0.55, 6, -tileH * 0.55, -2, tileH * 0.55, -18, tileH * 0.55], true)
        .fill({ color: 0xffffff, alpha: 0.75 });
      sheenNode.alpha = 0;
      tilesNode.addChild(sheenNode);
    }

    if (cutIn.actionKind === 'riichi') {
      const rTex = opts.uiIcon('mahjong-riichi');
      if (rTex && !rTex.destroyed) {
        riichiStickNode = new Sprite({ texture: rTex, roundPixels: true });
        riichiStickNode.anchor.set(0.5, 0.5);
        const stickSize = sc(isPortrait ? 34 : 44);
        riichiStickNode.width = stickSize;
        riichiStickNode.height = stickSize;
        riichiStickTargetX = Math.round(tileW * 0.42);
        riichiStickNode.position.set(riichiStickTargetX, Math.round(tileH * 0.32));
        riichiStickNode.rotation = -0.24;
        riichiStickNode.eventMode = 'none';
        tilesNode.addChild(riichiStickNode);
      }
    }

    // Impact white flash overlay across band
    const flashGfx = new Graphics();
    flashGfx.eventMode = 'none';
    flashGfx
      .poly([-skewPx, -halfH, W + skewPx, -halfH, W, halfH, -skewPx * 2, halfH], true)
      .fill({ color: 0xffffff, alpha: 1 });
    flashGfx.position.set(0, bandCy);
    flashGfx.alpha = 0;
    cutInLayer.addChild(flashGfx);

    cutInRefs = {
      bandNode,
      bandH,
      skewPx,
      speedLinesGfx,
      speedLines,
      leftNode,
      leftTargetX,
      titleNode,
      tilesNode,
      rightTargetX,
      tilesBaseY,
      portraitMask: portraitClipMask,
      portraitBottomY,
      starburstNode,
      sheenNode,
      sheenSpan,
      riichiStickNode,
      riichiStickTargetX,
      flashGfx,
    };

    animateCutIn(now);
  }

  // ==========================================================================
  // Overlay Layer
  // ==========================================================================
  function rebuildOverlay(): void {
    clearOverlay();
    const ctx = makeOverlayCtx();

    // Explicit user overlays take top priority (Yaku Reference, Opponent Picker, Quit Confirm)
    if (overlay?.kind === 'pickOpponent') {
      const slotIdx = overlay.slotIndex;
      const seatLabels =
        mode === '4p'
          ? [t('mahjong.lobby.seatRight'), t('mahjong.lobby.seatAcross'), t('mahjong.lobby.seatLeft')]
          : [t('mahjong.lobby.seatRight'), t('mahjong.lobby.seatLeft')];
      const activeList = activeOpponentsForMode();
      const seatedRoles = new Set(activeList.map((o) => o.role));
      const currentRole = activeList[slotIdx]?.role;

      activeOverlayHandle = buildOpponentPickerOverlay(overlayLayer, ctx, {
        characters: roster,
        seatedRoles,
        currentRole,
        seatLabel: seatLabels[slotIdx] ?? '',
        initialScroll: pickerScrollY,
        onScrollChange: (y) => {
          pickerScrollY = y;
        },
        onSelect: (profile) => {
          selectedOpponents[slotIdx] = profile;
          rebuildScreen();
          dismissOverlay(false);
        },
        onClose: () => {
          dismissOverlay(false);
        },
      });
      return;
    }

    if (overlay?.kind === 'yaku') {
      activeOverlayHandle = buildYakuReferenceOverlay(overlayLayer, ctx, {
        initialScroll: yakuScrollY,
        onScrollChange: (y) => {
          yakuScrollY = y;
        },
        onClose: () => {
          dismissOverlay(false);
        },
      });
      return;
    }

    if (overlay?.kind === 'quitConfirm') {
      activeOverlayHandle = buildQuitConfirmOverlay(overlayLayer, ctx, {
        buyIn: currentBuyIn,
        humanScore: match?.seats[0]?.score ?? 0,
        busy: pendingMatchAction,
        onCancel: () => {
          if (pendingMatchAction) return;
          dismissOverlay(false);
        },
        onConfirm: () => {
          abandonCurrentMatch();
        },
      });
      return;
    }

    // Automatic match result overlays when on table
    if (screen === 'table' && match) {
      if (match.phase === 'round_end' && match.roundResult && !pendingRoundOverlayAfterCutIn) {
        if (roundAnimRef !== match.roundResult) {
          roundAnimRef = match.roundResult;
          roundAnimStartAt = performance.now();
          winPortraitFades.clear();
          roundAnimSkipped = false;
          roundResultStage = 'detail';
          scoreFlowAnimSkipped = false;
        }
        if (roundResultStage === 'scoreFlow') {
          activeOverlayHandle = buildScoreFlowOverlay(overlayLayer, ctx, {
            match,
            result: match.roundResult,
            animStartAt: scoreFlowAnimStartAt,
            skipAnimation: scoreFlowAnimSkipped,
            onAnimationSkipped: () => {
              scoreFlowAnimSkipped = true;
            },
            playSfx: opts.playSfx,
            onConfirm: () => {
              advanceRound();
            },
          });
          return;
        }
        activeOverlayHandle = buildRoundResultOverlay(overlayLayer, ctx, {
          match,
          result: match.roundResult,
          winnerTabIndex,
          animStartAt: roundAnimStartAt,
          skipAnimation: roundAnimSkipped,
          onAnimationSkipped: () => {
            roundAnimSkipped = true;
          },
          playSfx: opts.playSfx,
          onSelectWinnerTab: (idx) => {
            // A portrait that arrives while another winner is shown needs no fade on return.
            for (const [seat, fadeAt] of winPortraitFades) {
              if (fadeAt === null) winPortraitFades.delete(seat);
            }
            winnerTabIndex = idx;
            roundAnimSkipped = true;
            rebuildOverlay();
            opts.markDirty();
          },
          onAdvance: () => {
            proceedFromRoundDetail();
          },
        });
        return;
      }

      if (match.phase === 'match_end' && match.matchResult) {
        if (finalAnimRef !== match.matchResult) {
          finalAnimRef = match.matchResult;
          finalAnimStartAt = performance.now();
          finalAnimSkipped = false;
        }
        activeOverlayHandle = buildFinalResultOverlay(overlayLayer, ctx, {
          result: match.matchResult,
          settlement: lastSettlement,
          animStartAt: finalAnimStartAt,
          skipAnimation: finalAnimSkipped,
          onAnimationSkipped: () => {
            finalAnimSkipped = true;
          },
          playSfx: opts.playSfx,
          onBackLobby: () => {
            returnToLobby();
          },
        });
      }
    }
  }

  // ==========================================================================
  // Screen A: Parlor Lobby (2x HD Canvas2D Smooth Gradients — Ref Image 2)
  // ==========================================================================
  function buildLobby(): void {
    table3d?.setVisible(false);
    clearLobbyScroll();
    clearContainer(screenLayer);
    clearLobbyDynamicTextures();
    pulseNodes = [];
    doraShimmers = [];
    speechBubbleNodes.clear();
    handTileNodes.clear();

    const W = viewport.width;
    const H = viewport.height;
    const { inset } = viewport;
    const usableW = Math.max(300, W - inset.left - inset.right);
    const usableH = Math.max(420, H - inset.top - inset.bottom);
    const isLandscape = W >= 720 && W > H;
    const contentW = isLandscape
      ? Math.min(1180, Math.round(usableW * 0.86))
      : Math.min(540, usableW - 18);
    const lobbyScale = isLandscape
      ? Math.max(0.95, Math.min(1.42, Math.min(contentW / 860, (usableH - 64) / 560)))
      : Math.max(0.88, Math.min(1.18, usableW / 390));
    const lsc = (v: number): number => Math.max(1, Math.round(v * lobbyScale));
    const lfs = (v: number): number => Math.max(10, Math.round(v * lobbyScale * 10) / 10);

    // --- 2x HD Canvas2D Texture Helpers (all tracked in lobbyDynamicTextures) ---
    const createLobbyCanvasTex = (
      width: number,
      height: number,
      label: string,
      draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
    ): Texture => {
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
      lobbyDynamicTextures.push(tex);
      return tex;
    };

    const roundedRect2d = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      h: number,
      r: number,
    ): void => {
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
    };

    const PANEL_PAD = 12;

    // (1) Antique-bronze beveled dark walnut panel / elevated subcard
    const makePanelTex = (
      w: number,
      h: number,
      pOpts?: { radius?: number; subCard?: boolean; pad?: number },
    ): { tex: Texture; pad: number } => {
      const pad = pOpts?.pad ?? PANEL_PAD;
      const r = pOpts?.radius ?? lsc(14);
      const subCard = Boolean(pOpts?.subCard);
      const tex = createLobbyCanvasTex(
        w + pad * 2,
        h + pad * 2,
        subCard ? 'mj-lobby-subcard' : 'mj-lobby-panel',
        (ctx) => {
          // Real soft drop shadow
          ctx.save();
          ctx.shadowColor = 'rgba(0, 0, 0, 0.58)';
          ctx.shadowBlur = 14;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 5;
          roundedRect2d(ctx, pad, pad, w, h, r);
          ctx.fillStyle = subCard ? '#261c15' : '#1e1610';
          ctx.fill();
          ctx.restore();

          // Warm dark walnut gradient surface + subtle top warm light
          ctx.save();
          roundedRect2d(ctx, pad, pad, w, h, r);
          ctx.clip();

          const bodyGrad = ctx.createLinearGradient(0, pad, 0, pad + h);
          if (subCard) {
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

          const warmTopGrad = ctx.createLinearGradient(0, pad, 0, pad + Math.min(h * 0.42, 76));
          warmTopGrad.addColorStop(0, 'rgba(255, 228, 175, 0.06)');
          warmTopGrad.addColorStop(1, 'rgba(255, 228, 175, 0)');
          ctx.fillStyle = warmTopGrad;
          ctx.fillRect(pad, pad, w, Math.min(h * 0.42, 76));

          const btmShade = ctx.createLinearGradient(0, pad + h * 0.82, 0, pad + h);
          btmShade.addColorStop(0, 'rgba(0, 0, 0, 0)');
          btmShade.addColorStop(1, 'rgba(0, 0, 0, 0.14)');
          ctx.fillStyle = btmShade;
          ctx.fillRect(pad, pad + h * 0.82, w, h * 0.18);
          ctx.restore();

          // 2.4px thick antique-bronze beveled gradient outer border
          const borderGrad = ctx.createLinearGradient(0, pad, 0, pad + h);
          borderGrad.addColorStop(0, '#c4a166');
          borderGrad.addColorStop(0.5, '#8c6c3c');
          borderGrad.addColorStop(1, '#563f22');
          roundedRect2d(ctx, pad + 1.2, pad + 1.2, w - 2.4, h - 2.4, Math.max(2, r - 1.2));
          ctx.lineWidth = 2.4;
          ctx.strokeStyle = borderGrad;
          ctx.stroke();

          // Subtle top rim highlight along bronze chamfer
          ctx.save();
          const topRimGrad = ctx.createLinearGradient(pad + r, 0, pad + w - r, 0);
          topRimGrad.addColorStop(0, 'rgba(255, 232, 180, 0)');
          topRimGrad.addColorStop(0.5, 'rgba(255, 232, 180, 0.24)');
          topRimGrad.addColorStop(1, 'rgba(255, 232, 180, 0)');
          ctx.beginPath();
          ctx.moveTo(pad + r, pad + 1.6);
          ctx.lineTo(pad + w - r, pad + 1.6);
          ctx.strokeStyle = topRimGrad;
          ctx.lineWidth = 0.9;
          ctx.stroke();
          ctx.restore();

          // 3.5px inset delicate 1px inner groove line
          const grooveInset = 4.7;
          if (w > grooveInset * 2 + 8 && h > grooveInset * 2 + 8) {
            roundedRect2d(
              ctx,
              pad + grooveInset,
              pad + grooveInset,
              w - grooveInset * 2,
              h - grooveInset * 2,
              Math.max(2, r - grooveInset),
            );
            ctx.lineWidth = 1;
            ctx.strokeStyle = 'rgba(184, 148, 92, 0.28)';
            ctx.stroke();
          }

          // Main panels only: four tiny warm-bronze corner studs tucked inside outer bevel
          if (!subCard) {
            const studOffset = 6.8;
            if (w > studOffset * 2 + 12 && h > studOffset * 2 + 12) {
              const studs: Array<[number, number]> = [
                [pad + studOffset, pad + studOffset],
                [pad + w - studOffset, pad + studOffset],
                [pad + studOffset, pad + h - studOffset],
                [pad + w - studOffset, pad + h - studOffset],
              ];
              for (let i = 0; i < studs.length; i++) {
                const [sx, sy] = studs[i];
                ctx.beginPath();
                ctx.arc(sx, sy + 0.4, 2.0, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
                ctx.fill();

                const studGrad = ctx.createRadialGradient(sx - 0.45, sy - 0.45, 0.15, sx, sy, 1.6);
                studGrad.addColorStop(0, '#f0d59e');
                studGrad.addColorStop(0.65, '#b68e50');
                studGrad.addColorStop(1, '#6c5027');
                ctx.beginPath();
                ctx.arc(sx, sy, 1.6, 0, Math.PI * 2);
                ctx.fillStyle = studGrad;
                ctx.fill();
              }
            }
          }
        },
      );
      return { tex, pad };
    };

    // (2) Deep recessed groove slot (dual-button tray / emerald rule strip / economy strips)
    const makeRecessedSlotTex = (
      w: number,
      h: number,
      r: number,
      tint: 'wood' | 'emerald' | 'crimson' = 'wood',
    ): Texture =>
      createLobbyCanvasTex(w, h, `mj-lobby-slot-${tint}`, (ctx) => {
        const bx = 0.75;
        const by = 0.75;
        const bw = w - 1.5;
        const bh = h - 1.5;

        ctx.save();
        roundedRect2d(ctx, bx, by, bw, bh, r);
        ctx.clip();

        const bgGrad = ctx.createLinearGradient(0, by, 0, by + bh);
        if (tint === 'emerald') {
          bgGrad.addColorStop(0, '#133827');
          bgGrad.addColorStop(0.5, '#16402c');
          bgGrad.addColorStop(1, '#1a4732');
        } else if (tint === 'crimson') {
          bgGrad.addColorStop(0, '#4f1412');
          bgGrad.addColorStop(0.55, '#621a17');
          bgGrad.addColorStop(1, '#6f1f1b');
        } else {
          bgGrad.addColorStop(0, '#1a130e');
          bgGrad.addColorStop(0.5, '#1f1711');
          bgGrad.addColorStop(1, '#231a13');
        }
        ctx.fillStyle = bgGrad;
        ctx.fillRect(bx, by, bw, bh);

        // Top 2px recessed inner shadow
        const topSh = ctx.createLinearGradient(0, by, 0, by + 5);
        topSh.addColorStop(0, 'rgba(0, 0, 0, 0.52)');
        topSh.addColorStop(0.45, 'rgba(0, 0, 0, 0.18)');
        topSh.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = topSh;
        ctx.fillRect(bx, by, bw, 5);

        // Subtle bottom inner rim catch-light
        ctx.fillStyle =
          tint === 'emerald' ? 'rgba(130, 224, 175, 0.08)' : 'rgba(255, 224, 176, 0.06)';
        ctx.fillRect(bx + 2, by + bh - 1.2, bw - 4, 1.2);
        ctx.restore();

        // Fine 1px bronze / emerald / crimson border
        const strokeGrad = ctx.createLinearGradient(0, by, 0, by + bh);
        if (tint === 'emerald') {
          strokeGrad.addColorStop(0, '#2e6347');
          strokeGrad.addColorStop(1, '#4a8c69');
        } else if (tint === 'crimson') {
          strokeGrad.addColorStop(0, '#9e2b26');
          strokeGrad.addColorStop(1, '#d14a42');
        } else {
          strokeGrad.addColorStop(0, '#5a4328');
          strokeGrad.addColorStop(1, '#8c6d42');
        }
        roundedRect2d(ctx, bx, by, bw, bh, r);
        ctx.lineWidth = 1;
        ctx.strokeStyle = strokeGrad;
        ctx.stroke();
      });

    // (3) Silky brushed champagne-gold button (zero white crystal block, zero two-tone split)
    const makeGoldMetalBtnTex = (
      w: number,
      h: number,
      r: number,
      state: 'normal' | 'hover' | 'pressed',
    ): Texture =>
      createLobbyCanvasTex(w, h, `mj-lobby-gold-${state}`, (ctx) => {
        const bx = 0.75;
        const bw = w - 1.5;
        const lipH = state === 'pressed' ? 1 : 2.5;
        const faceY = state === 'pressed' ? 2.25 : 0.75;
        const faceH = Math.max(4, h - 1.5 - lipH);

        // Physical bottom dark-bronze lip (#5b3e15)
        roundedRect2d(ctx, bx, faceY + lipH, bw, faceH, r);
        ctx.fillStyle = '#5b3e15';
        ctx.fill();

        // Continuous smooth vertical champagne-gold gradient
        ctx.save();
        roundedRect2d(ctx, bx, faceY, bw, faceH, r);
        ctx.clip();

        const grad = ctx.createLinearGradient(0, faceY, 0, faceY + faceH);
        if (state === 'hover') {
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

        // 20 ultra-subtle horizontal brushed-metal micro-lines (1px, alpha 0.035)
        const lineCount = 20;
        for (let i = 0; i < lineCount; i++) {
          const ly = faceY + ((i + 0.5) / lineCount) * faceH;
          ctx.fillStyle =
            i % 2 === 0 ? 'rgba(255, 244, 210, 0.035)' : 'rgba(72, 46, 10, 0.035)';
          ctx.fillRect(bx, ly, bw, 1);
        }

        // Top 1px subtle warm-gold ridge (no white glare)
        const ridgeGrad = ctx.createLinearGradient(bx + r * 0.4, 0, bx + bw - r * 0.4, 0);
        ridgeGrad.addColorStop(0, 'rgba(255, 236, 185, 0)');
        ridgeGrad.addColorStop(0.18, 'rgba(255, 236, 185, 0.52)');
        ridgeGrad.addColorStop(0.82, 'rgba(255, 236, 185, 0.52)');
        ridgeGrad.addColorStop(1, 'rgba(255, 236, 185, 0)');
        ctx.fillStyle = ridgeGrad;
        ctx.fillRect(bx + 2, faceY + 1, bw - 4, 1);
        ctx.restore();

        // Outer 1.5px antique-gold gradient border
        const borderGrad = ctx.createLinearGradient(0, faceY, 0, faceY + faceH);
        borderGrad.addColorStop(0, '#e8c67e');
        borderGrad.addColorStop(1, '#845c22');
        roundedRect2d(ctx, bx, faceY, bw, faceH, r);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = borderGrad;
        ctx.stroke();
      });

    // (4) Thick tactile matte dark walnut raised button with recessed inner bronze trim
    const makeWalnutBtnTex = (
      w: number,
      h: number,
      r: number,
      state: 'normal' | 'hover' | 'pressed',
    ): Texture =>
      createLobbyCanvasTex(w, h, `mj-lobby-walnut-${state}`, (ctx) => {
        const bx = 0.75;
        const bw = w - 1.5;
        const lipH = state === 'pressed' ? 1 : 2.5;
        const faceY = state === 'pressed' ? 2.25 : 0.75;
        const faceH = Math.max(4, h - 1.5 - lipH);

        // Physical bottom dark-coffee lip (#140e09)
        roundedRect2d(ctx, bx, faceY + lipH, bw, faceH, r);
        ctx.fillStyle = '#140e09';
        ctx.fill();

        // Smooth matte dark walnut gradient
        ctx.save();
        roundedRect2d(ctx, bx, faceY, bw, faceH, r);
        ctx.clip();

        const grad = ctx.createLinearGradient(0, faceY, 0, faceY + faceH);
        if (state === 'hover') {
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

        // Top 1px warm-wood highlight ridge (#856a4f)
        const ridgeGrad = ctx.createLinearGradient(bx + r * 0.4, 0, bx + bw - r * 0.4, 0);
        ridgeGrad.addColorStop(0, 'rgba(133, 106, 79, 0)');
        ridgeGrad.addColorStop(0.18, 'rgba(133, 106, 79, 0.74)');
        ridgeGrad.addColorStop(0.82, 'rgba(133, 106, 79, 0.74)');
        ridgeGrad.addColorStop(1, 'rgba(133, 106, 79, 0)');
        ctx.fillStyle = ridgeGrad;
        ctx.fillRect(bx + 2, faceY + 1, bw - 4, 1);
        ctx.restore();

        // 1.4px antique-bronze gradient outer frame (#b08f5c -> #634b2b)
        const borderGrad = ctx.createLinearGradient(0, faceY, 0, faceY + faceH);
        borderGrad.addColorStop(0, '#b08f5c');
        borderGrad.addColorStop(1, '#634b2b');
        roundedRect2d(ctx, bx, faceY, bw, faceH, r);
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = borderGrad;
        ctx.stroke();

        // 3px inset delicate inner bronze hairline (tactile plaque relief)
        if (bw > 14 && faceH > 12) {
          roundedRect2d(ctx, bx + 3, faceY + 3, bw - 6, faceH - 6, Math.max(2, r - 3));
          ctx.lineWidth = 0.8;
          ctx.strokeStyle = 'rgba(205, 170, 114, 0.24)';
          ctx.stroke();
        }
      });

    // (5) Bottom Start Crest button — exact (w, h) zero-distortion oriental bracket jade-gold plaque
    const drawCrestPath2d = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      h: number,
      tipW: number,
    ): void => {
      const cy = y + h * 0.5;
      const tw = Math.min(tipW, w * 0.32);
      ctx.beginPath();
      // Left rounded-point finial -> concave waist -> top straight edge
      ctx.moveTo(x, cy);
      ctx.bezierCurveTo(
        x + tw * 0.16,
        cy - h * 0.05,
        x + tw * 0.36,
        y + h * 0.24,
        x + tw * 0.48,
        y + h * 0.14,
      );
      ctx.bezierCurveTo(x + tw * 0.6, y + h * 0.04, x + tw * 0.78, y, x + tw, y);
      // Top straight edge -> right concave waist -> right finial
      ctx.lineTo(x + w - tw, y);
      ctx.bezierCurveTo(
        x + w - tw * 0.78,
        y,
        x + w - tw * 0.6,
        y + h * 0.04,
        x + w - tw * 0.48,
        y + h * 0.14,
      );
      ctx.bezierCurveTo(
        x + w - tw * 0.36,
        y + h * 0.24,
        x + w - tw * 0.16,
        cy - h * 0.05,
        x + w,
        cy,
      );
      // Right finial -> bottom concave waist -> bottom straight edge
      ctx.bezierCurveTo(
        x + w - tw * 0.16,
        cy + h * 0.05,
        x + w - tw * 0.36,
        y + h * 0.76,
        x + w - tw * 0.48,
        y + h * 0.86,
      );
      ctx.bezierCurveTo(
        x + w - tw * 0.6,
        y + h * 0.96,
        x + w - tw * 0.78,
        y + h,
        x + w - tw,
        y + h,
      );
      // Bottom straight edge -> left concave waist -> left finial
      ctx.lineTo(x + tw, y + h);
      ctx.bezierCurveTo(
        x + tw * 0.78,
        y + h,
        x + tw * 0.6,
        y + h * 0.96,
        x + tw * 0.48,
        y + h * 0.86,
      );
      ctx.bezierCurveTo(
        x + tw * 0.36,
        y + h * 0.76,
        x + tw * 0.16,
        cy + h * 0.05,
        x,
        cy,
      );
      ctx.closePath();
    };

    const makeStartCrestBtnTex = (
      w: number,
      h: number,
      state: 'normal' | 'hover' | 'pressed' | 'disabled',
    ): { tex: Texture; pad: number } => {
      const pad = 10;
      const tipW = Math.min(h * 0.56, 32);
      const tex = createLobbyCanvasTex(w + pad * 2, h + pad * 2, `mj-lobby-crest-${state}`, (ctx) => {
        const oy = state === 'pressed' ? 1.5 : 0;
        const cx0 = pad + 1.8;
        const cy0 = pad + 1.8 + oy;
        const cw = w - 3.6;
        const ch = h - 3.6;

        // Soft outer drop shadow
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.58)';
        ctx.shadowBlur = state === 'pressed' ? 8 : 13;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = state === 'pressed' ? 2 : 4.5;
        drawCrestPath2d(ctx, cx0, cy0, cw, ch, tipW);
        ctx.fillStyle = state === 'disabled' ? '#292929' : '#0d3627';
        ctx.fill();
        ctx.restore();

        // Pure matte deep jade-emerald smooth vertical gradient (zero plastic glare!)
        ctx.save();
        drawCrestPath2d(ctx, cx0, cy0, cw, ch, tipW);
        ctx.clip();

        const fillGrad = ctx.createLinearGradient(0, cy0, 0, cy0 + ch);
        if (state === 'disabled') {
          fillGrad.addColorStop(0, '#3b3b3b');
          fillGrad.addColorStop(0.55, '#313131');
          fillGrad.addColorStop(1, '#292929');
        } else if (state === 'hover') {
          fillGrad.addColorStop(0, '#2a8061');
          fillGrad.addColorStop(0.52, '#1b5c45');
          fillGrad.addColorStop(1, '#114230');
        } else if (state === 'pressed') {
          fillGrad.addColorStop(0, '#1a5943');
          fillGrad.addColorStop(0.55, '#113f2f');
          fillGrad.addColorStop(1, '#0a2a1e');
        } else {
          fillGrad.addColorStop(0, '#226e53');
          fillGrad.addColorStop(0.52, '#154e3a');
          fillGrad.addColorStop(1, '#0d3627');
        }
        ctx.fillStyle = fillGrad;
        ctx.fillRect(cx0, cy0, cw, ch);

        // Subtle velvet matte center radiance (no specular bubble)
        if (state !== 'disabled') {
          const midGlow = ctx.createRadialGradient(
            cx0 + cw * 0.5,
            cy0 + ch * 0.48,
            4,
            cx0 + cw * 0.5,
            cy0 + ch * 0.5,
            cw * 0.44,
          );
          midGlow.addColorStop(0, state === 'hover' ? 'rgba(72, 184, 138, 0.16)' : 'rgba(56, 162, 120, 0.11)');
          midGlow.addColorStop(1, 'rgba(13, 54, 39, 0)');
          ctx.fillStyle = midGlow;
          ctx.fillRect(cx0, cy0, cw, ch);
        }
        ctx.restore();

        // Outer 0.8px dark crisp contour outline around the 3px gold frame
        drawCrestPath2d(ctx, cx0, cy0, cw, ch, tipW);
        ctx.lineWidth = 4.6;
        ctx.lineJoin = 'round';
        ctx.strokeStyle = 'rgba(16, 10, 4, 0.84)';
        ctx.stroke();

        // 3px 3D champagne-gold gradient outer border (#f8e4ae -> #c69a4f -> #724f1d)
        const borderGrad = ctx.createLinearGradient(0, cy0, 0, cy0 + ch);
        if (state === 'disabled') {
          borderGrad.addColorStop(0, '#8a867c');
          borderGrad.addColorStop(0.52, '#69665e');
          borderGrad.addColorStop(1, '#4a4842');
        } else if (state === 'hover') {
          borderGrad.addColorStop(0, '#ffefc2');
          borderGrad.addColorStop(0.52, '#d4a85a');
          borderGrad.addColorStop(1, '#825b24');
        } else {
          borderGrad.addColorStop(0, '#f8e4ae');
          borderGrad.addColorStop(0.52, '#c69a4f');
          borderGrad.addColorStop(1, '#724f1d');
        }
        drawCrestPath2d(ctx, cx0, cy0, cw, ch, tipW);
        ctx.lineWidth = 3;
        ctx.lineJoin = 'round';
        ctx.strokeStyle = borderGrad;
        ctx.stroke();

        // 3.8px inset delicate 1px fine gold inner line
        const inX = cx0 + 4.4;
        const inY = cy0 + 3.8;
        const inW = cw - 8.8;
        const inH = ch - 7.6;
        const inTipW = Math.max(10, tipW - 3.2);
        if (inW > 28 && inH > 12) {
          drawCrestPath2d(ctx, inX, inY, inW, inH, inTipW);
          ctx.lineWidth = 1;
          ctx.strokeStyle =
            state === 'disabled' ? 'rgba(180, 178, 172, 0.26)' : 'rgba(248, 228, 174, 0.48)';
          ctx.stroke();
        }

        // Left & right symmetric trefoil gold filigree ornaments (main diamond + 2 fine gold beads)
        const rivetY = cy0 + ch * 0.5;
        const rivetInset = Math.max(13, tipW * 0.72);
        const sideConfigs: Array<{ rx: number; dir: number }> = [
          { rx: cx0 + rivetInset, dir: 1 },
          { rx: cx0 + cw - rivetInset, dir: -1 },
        ];
        const rxHalf = 4.5;
        const ryHalf = 3.1;
        const beadR = 1.55;
        const fillCol = state === 'disabled' ? '#8f8d87' : '#fae5ae';
        const strokeCol = state === 'disabled' ? '#4f4e4a' : '#6c4b1a';
        for (let i = 0; i < sideConfigs.length; i++) {
          const { rx, dir } = sideConfigs[i];
          // Main diamond
          ctx.beginPath();
          ctx.moveTo(rx, rivetY - ryHalf);
          ctx.lineTo(rx + rxHalf, rivetY);
          ctx.lineTo(rx, rivetY + ryHalf);
          ctx.lineTo(rx - rxHalf, rivetY);
          ctx.closePath();
          ctx.fillStyle = fillCol;
          ctx.fill();
          ctx.lineWidth = 0.8;
          ctx.strokeStyle = strokeCol;
          ctx.stroke();

          // Upper & lower micro gold beads flanking the diamond inward
          const bx = rx + dir * 4.8;
          const byOffsets = [-5.0, 5.0];
          for (let b = 0; b < byOffsets.length; b++) {
            const by = rivetY + byOffsets[b];
            ctx.beginPath();
            ctx.arc(bx, by, beadR, 0, Math.PI * 2);
            ctx.fillStyle = fillCol;
            ctx.fill();
            ctx.lineWidth = 0.7;
            ctx.strokeStyle = strokeCol;
            ctx.stroke();
          }
        }
      });
      return { tex, pad };
    };

    // (6) Focused jewel-like radial color glow tightly hugging circular avatars
    const makeAvatarGlowTex = (size: number, hexColor: number): Texture => {
      const r = (hexColor >> 16) & 0xff;
      const g = (hexColor >> 8) & 0xff;
      const b = hexColor & 0xff;
      return createLobbyCanvasTex(size, size, `mj-lobby-glow-${hexColor.toString(16)}`, (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = Math.min(cx, cy);
        const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        glow.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.56)`);
        glow.addColorStop(0.62, `rgba(${r}, ${g}, ${b}, 0.56)`);
        glow.addColorStop(0.76, `rgba(${r}, ${g}, ${b}, 0.22)`);
        glow.addColorStop(0.90, `rgba(${r}, ${g}, ${b}, 0.05)`);
        glow.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);
      });
    };

    // Interactive canvas-skinned lobby button helper
    const createLobbyBtn = (bOpts: {
      width: number;
      height: number;
      pad?: number;
      normalTex: Texture;
      hoverTex: Texture;
      pressedTex: Texture;
      disabledTex?: Texture;
      label: string;
      icon?: Texture;
      iconSize?: number;
      fontSize: number;
      textColor: number;
      disabledTextColor?: number;
      textStrokeColor?: number;
      textStrokeWidth?: number;
      disabled?: boolean;
      onTap?: () => void;
    }): Container => {
      const btnRoot = new Container();
      const pad = bOpts.pad ?? 0;
      const disabled = Boolean(bOpts.disabled);

      const bgSpr = new Sprite({
        texture: disabled ? (bOpts.disabledTex ?? bOpts.normalTex) : bOpts.normalTex,
        roundPixels: true,
      });
      bgSpr.width = bOpts.width + pad * 2;
      bgSpr.height = bOpts.height + pad * 2;
      bgSpr.position.set(-pad, -pad);
      bgSpr.eventMode = 'none';
      btnRoot.addChild(bgSpr);

      const content = new Container();
      content.eventMode = 'none';
      btnRoot.addChild(content);

      const hasIcon = Boolean(bOpts.icon && !bOpts.icon.destroyed);
      const iconSz = hasIcon ? (bOpts.iconSize ?? Math.round(bOpts.height * 0.48)) : 0;
      const iconGap = hasIcon ? lsc(6) : 0;

      const labelNode = makeText(
        bOpts.label,
        bOpts.fontSize,
        disabled ? (bOpts.disabledTextColor ?? 0xa59e92) : bOpts.textColor,
        {
          bold: true,
          strokeColor: bOpts.textStrokeColor,
          strokeWidth: bOpts.textStrokeWidth,
        },
      );
      const maxLabelW = Math.max(24, bOpts.width - iconSz - iconGap - lsc(18));
      if (labelNode.width > maxLabelW) {
        labelNode.scale.set(maxLabelW / labelNode.width);
      }

      const totalW = iconSz + iconGap + labelNode.width;
      const startX = Math.round((bOpts.width - totalW) * 0.5);
      const visualShiftY = pad > 0 ? 0 : -1;

      if (hasIcon && bOpts.icon) {
        const iconSpr = new Sprite({ texture: bOpts.icon, roundPixels: true });
        iconSpr.width = iconSz;
        iconSpr.height = iconSz;
        iconSpr.position.set(startX, Math.round((bOpts.height - iconSz) * 0.5) + visualShiftY);
        iconSpr.eventMode = 'none';
        content.addChild(iconSpr);
      }
      labelNode.position.set(
        startX + iconSz + iconGap,
        Math.round((bOpts.height - labelNode.height) * 0.5) + visualShiftY,
      );
      content.addChild(labelNode);

      if (disabled) {
        btnRoot.eventMode = 'none';
        content.alpha = 0.72;
        return btnRoot;
      }

      btnRoot.eventMode = 'static';
      btnRoot.cursor = 'pointer';
      btnRoot.hitArea = new Rectangle(0, 0, bOpts.width, bOpts.height);

      let hovered = false;
      let pressed = false;
      const syncBtnVisual = () => {
        if (btnRoot.destroyed || bgSpr.destroyed) return;
        bgSpr.texture = pressed
          ? bOpts.pressedTex
          : hovered
            ? bOpts.hoverTex
            : bOpts.normalTex;
        content.y = pressed ? 1.5 : 0;
        opts.markDirty();
      };

      btnRoot.on('pointerover', () => {
        if (!hovered) {
          hovered = true;
          syncBtnVisual();
        }
      });
      btnRoot.on('pointerout', () => {
        if (hovered || pressed) {
          hovered = false;
          pressed = false;
          syncBtnVisual();
        }
      });
      btnRoot.on('pointerdown', () => {
        pressed = true;
        syncBtnVisual();
      });
      btnRoot.on('pointerup', () => {
        if (pressed) {
          pressed = false;
          syncBtnVisual();
        }
      });
      btnRoot.on('pointerupoutside', () => {
        if (pressed || hovered) {
          pressed = false;
          hovered = false;
          syncBtnVisual();
        }
      });
      btnRoot.on('pointertap', (ev: FederatedPointerEvent) => {
        ev.stopPropagation();
        pressed = false;
        syncBtnVisual();
        bOpts.onTap?.();
      });

      return btnRoot;
    };

    // 1. Full-bleed sunset tea-house parlor background + warm dark wood atmosphere veil
    const fallbackBg = new Graphics();
    fallbackBg.rect(0, 0, W, H).fill({ color: 0x221710 });
    screenLayer.addChild(fallbackBg);

    if (parlorBgTex && !parlorBgTex.destroyed) {
      const bgSprite = new Sprite({ texture: parlorBgTex, roundPixels: true });
      bgSprite.eventMode = 'none';
      coverSprite(bgSprite, parlorBgTex, W, H);
      screenLayer.addChild(bgSprite);
    }

    const veil = new Graphics();
    veil.rect(0, 0, W, H).fill({ color: 0x140d09, alpha: 0.42 });
    screenLayer.addChild(veil);

    // 2. Smooth 2x Dark Walnut Top Header Bar
    const headerH = lsc(56);
    const headerY = inset.top;
    const headerTotalH = headerY + headerH;
    const headerBarTex = createLobbyCanvasTex(16, headerTotalH + 8, 'mj-lobby-header', (ctx, w) => {
      const grad = ctx.createLinearGradient(0, 0, 0, headerTotalH);
      grad.addColorStop(0, 'rgba(38, 28, 21, 0.96)');
      grad.addColorStop(0.65, 'rgba(29, 21, 15, 0.96)');
      grad.addColorStop(1, 'rgba(23, 16, 11, 0.98)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, headerTotalH);

      // Soft bottom drop shadow
      const shGrad = ctx.createLinearGradient(0, headerTotalH, 0, headerTotalH + 8);
      shGrad.addColorStop(0, 'rgba(0, 0, 0, 0.48)');
      shGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = shGrad;
      ctx.fillRect(0, headerTotalH, w, 8);

      // Antique bronze lower trim
      ctx.fillStyle = '#a8844c';
      ctx.fillRect(0, headerTotalH - 1.6, w, 1.6);
    });
    const headerSpr = new Sprite({ texture: headerBarTex, roundPixels: true });
    headerSpr.width = W;
    headerSpr.height = headerTotalH + 8;
    headerSpr.eventMode = 'none';
    screenLayer.addChild(headerSpr);

    const narrowHeader = usableW < 460;
    const sideBtnW = narrowHeader ? lsc(96) : lsc(132);
    const sideBtnH = lsc(40);
    const sideBtnR = lsc(10);
    const headerSidePad = lsc(14);

    const headerBtnNormal = makeWalnutBtnTex(sideBtnW, sideBtnH, sideBtnR, 'normal');
    const headerBtnHover = makeWalnutBtnTex(sideBtnW, sideBtnH, sideBtnR, 'hover');
    const headerBtnPressed = makeWalnutBtnTex(sideBtnW, sideBtnH, sideBtnR, 'pressed');

    const exitBtn = createLobbyBtn({
      width: sideBtnW,
      height: sideBtnH,
      normalTex: headerBtnNormal,
      hoverTex: headerBtnHover,
      pressedTex: headerBtnPressed,
      label: t('mahjong.exit'),
      icon: opts.uiIcon('house-exit'),
      iconSize: lsc(18),
      fontSize: lfs(narrowHeader ? 13 : 15),
      textColor: 0xf7ebd6,
      onTap: () => opts.onExit(),
    });
    exitBtn.position.set(inset.left + headerSidePad, headerY + Math.round((headerH - sideBtnH) * 0.5));
    screenLayer.addChild(exitBtn);

    const rulesBtn = createLobbyBtn({
      width: sideBtnW,
      height: sideBtnH,
      normalTex: headerBtnNormal,
      hoverTex: headerBtnHover,
      pressedTex: headerBtnPressed,
      label: t('mahjong.rules'),
      icon: opts.uiIcon('mahjong-rules'),
      iconSize: lsc(18),
      fontSize: lfs(narrowHeader ? 13 : 15),
      textColor: 0xf7ebd6,
      onTap: () => {
        openOverlay({ kind: 'yaku' });
      },
    });
    rulesBtn.position.set(
      W - inset.right - sideBtnW - headerSidePad,
      headerY + Math.round((headerH - sideBtnH) * 0.5),
    );
    screenLayer.addChild(rulesBtn);

    // Center Title + Sign icon
    const titleGroup = new Container();
    titleGroup.eventMode = 'none';
    const signTex = opts.uiIcon('mahjong-sign');
    const signSize = lsc(30);
    let titleOffsetX = 0;
    if (signTex && !signTex.destroyed && usableW >= 360) {
      const signSpr = new Sprite({ texture: signTex, roundPixels: true });
      signSpr.width = signSize;
      signSpr.height = signSize;
      signSpr.y = 0;
      titleGroup.addChild(signSpr);
      titleOffsetX = signSize + lsc(8);
    }
    const titleText = makeText(t('mahjong.title'), lfs(narrowHeader ? 18 : 22), MJ_PALETTE.goldBright, {
      bold: true,
      strokeColor: 0x140c06,
      strokeWidth: 2.6,
    });
    const maxCenterW = Math.max(80, usableW - sideBtnW * 2 - headerSidePad * 2 - lsc(24) - titleOffsetX);
    if (titleText.width > maxCenterW) {
      titleText.scale.set(maxCenterW / titleText.width);
    }
    const titleRowH = Math.max(signSize, Math.ceil(titleText.height));
    titleText.position.set(titleOffsetX, Math.round((titleRowH - titleText.height) * 0.5));
    titleGroup.addChild(titleText);
    const totalTitleW = titleOffsetX + titleText.width;
    titleGroup.position.set(
      Math.round(inset.left + (usableW - totalTitleW) * 0.5),
      headerY + Math.round((headerH - titleRowH) * 0.5),
    );
    screenLayer.addChild(titleGroup);

    // 3. Responsive Scrollable Body (with shadow room so 12px drop shadows are never clipped)
    const bodyTop = headerY + headerH;
    const bodyAvailH = Math.max(200, H - bodyTop - inset.bottom);
    const scrollW = Math.min(usableW, contentW + PANEL_PAD * 2);
    const innerW = Math.min(contentW, scrollW - PANEL_PAD * 2);
    const panelX = Math.round((scrollW - innerW) * 0.5);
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
    lobbyScrollHandle = scroll;

    const panelPadX = lsc(18);
    const panelRadius = lsc(14);
    let curY = lsc(10);

    // --- Card 1: Mode, Length & Economy Walnut Panel ---
    const worldNow = opts.getWorld();
    const worldCoins: bigint = typeof worldNow?.coins === 'bigint' ? worldNow.coins : 0n;
    const entryCost = mahjongEntryCost(worldNow, mode);
    const hasDebt = entryCost.debt > 0n;

    const splitSettings = innerW >= lsc(560);
    const topPad = lsc(9);
    const segLabelH = lsc(25);
    const trayPad = 4;
    const segBtnH = lsc(42);
    const trayH = segBtnH + trayPad * 2;
    const segBlockH = segLabelH + trayH;
    const ruleBarH = lsc(31);
    const ecoChipH = lsc(35);
    const ruleBarOffset = splitSettings
      ? topPad + segBlockH + lsc(8)
      : topPad + segBlockH * 2 + lsc(10) + lsc(8);
    const economyRowY = ruleBarOffset + ruleBarH + lsc(6);
    const debtBarH = hasDebt ? (innerW < lsc(360) ? lsc(44) : lsc(34)) : 0;
    const debtGap = hasDebt ? lsc(6) : 0;
    const hintY = economyRowY + ecoChipH + debtGap + debtBarH + lsc(5);
    const settingsCardH = hintY + lsc(21);

    const settingsPanel = makePanelTex(innerW, settingsCardH, { radius: panelRadius });
    const settingsSpr = new Sprite({ texture: settingsPanel.tex, roundPixels: true });
    settingsSpr.position.set(panelX - settingsPanel.pad, curY - settingsPanel.pad);
    settingsSpr.eventMode = 'none';
    scroll.content.addChild(settingsSpr);

    const midGap = lsc(18);
    const segBlockW = splitSettings
      ? Math.floor((innerW - panelPadX * 2 - midGap) * 0.5)
      : innerW - panelPadX * 2;
    const segGap = lsc(8);
    const segBtnW = Math.floor((segBlockW - trayPad * 2 - segGap) * 0.5);
    const segBtnR = lsc(9);

    const segTrayTex = makeRecessedSlotTex(segBlockW, trayH, lsc(11), 'wood');
    const goldSegNormal = makeGoldMetalBtnTex(segBtnW, segBtnH, segBtnR, 'normal');
    const goldSegHover = makeGoldMetalBtnTex(segBtnW, segBtnH, segBtnR, 'hover');
    const goldSegPressed = makeGoldMetalBtnTex(segBtnW, segBtnH, segBtnR, 'pressed');
    const walnutSegNormal = makeWalnutBtnTex(segBtnW, segBtnH, segBtnR, 'normal');
    const walnutSegHover = makeWalnutBtnTex(segBtnW, segBtnH, segBtnR, 'hover');
    const walnutSegPressed = makeWalnutBtnTex(segBtnW, segBtnH, segBtnR, 'pressed');

    const buildSegmentedPair = (
      x: number,
      y: number,
      sectionLabel: string,
      leftLabel: string,
      leftActive: boolean,
      onLeft: () => void,
      rightLabel: string,
      rightActive: boolean,
      onRight: () => void,
    ) => {
      const lbl = makeText(sectionLabel, lfs(16.5), 0xeddcc0, { bold: true });
      lbl.position.set(x + 2, y);
      scroll.content.addChild(lbl);

      const trayY = y + segLabelH;
      const traySpr = new Sprite({ texture: segTrayTex, roundPixels: true });
      traySpr.position.set(x, trayY);
      traySpr.eventMode = 'none';
      scroll.content.addChild(traySpr);

      const btnY = trayY + trayPad;
      const btnL = createLobbyBtn({
        width: segBtnW,
        height: segBtnH,
        normalTex: leftActive ? goldSegNormal : walnutSegNormal,
        hoverTex: leftActive ? goldSegHover : walnutSegHover,
        pressedTex: leftActive ? goldSegPressed : walnutSegPressed,
        label: leftLabel,
        fontSize: lfs(17.5),
        textColor: leftActive ? 0x1e1308 : 0xf7ebd6,
        onTap: onLeft,
      });
      btnL.position.set(x + trayPad, btnY);
      scroll.content.addChild(btnL);

      const btnR = createLobbyBtn({
        width: segBtnW,
        height: segBtnH,
        normalTex: rightActive ? goldSegNormal : walnutSegNormal,
        hoverTex: rightActive ? goldSegHover : walnutSegHover,
        pressedTex: rightActive ? goldSegPressed : walnutSegPressed,
        label: rightLabel,
        fontSize: lfs(17.5),
        textColor: rightActive ? 0x1e1308 : 0xf7ebd6,
        onTap: onRight,
      });
      btnR.position.set(x + trayPad + segBtnW + segGap, btnY);
      scroll.content.addChild(btnR);
    };

    if (splitSettings) {
      buildSegmentedPair(
        panelX + panelPadX,
        curY + topPad,
        t('mahjong.lobby.modeLabel'),
        t('mahjong.lobby.mode4p'),
        mode === '4p',
        () => {
          if (mode !== '4p') {
            mode = '4p';
            rebuildScreen();
            opts.markDirty();
          }
        },
        t('mahjong.lobby.mode3p'),
        mode === '3p',
        () => {
          if (mode !== '3p') {
            mode = '3p';
            rebuildScreen();
            opts.markDirty();
          }
        },
      );

      buildSegmentedPair(
        panelX + panelPadX + segBlockW + midGap,
        curY + topPad,
        t('mahjong.lobby.lengthLabel'),
        t('mahjong.lobby.lengthEast'),
        length === 'east',
        () => {
          if (length !== 'east') {
            length = 'east';
            rebuildScreen();
            opts.markDirty();
          }
        },
        t('mahjong.lobby.lengthSouth'),
        length === 'south',
        () => {
          if (length !== 'south') {
            length = 'south';
            rebuildScreen();
            opts.markDirty();
          }
        },
      );
    } else {
      buildSegmentedPair(
        panelX + panelPadX,
        curY + topPad,
        t('mahjong.lobby.modeLabel'),
        t('mahjong.lobby.mode4p'),
        mode === '4p',
        () => {
          if (mode !== '4p') {
            mode = '4p';
            rebuildScreen();
            opts.markDirty();
          }
        },
        t('mahjong.lobby.mode3p'),
        mode === '3p',
        () => {
          if (mode !== '3p') {
            mode = '3p';
            rebuildScreen();
            opts.markDirty();
          }
        },
      );
      buildSegmentedPair(
        panelX + panelPadX,
        curY + topPad + segBlockH + lsc(10),
        t('mahjong.lobby.lengthLabel'),
        t('mahjong.lobby.lengthEast'),
        length === 'east',
        () => {
          if (length !== 'east') {
            length = 'east';
            rebuildScreen();
            opts.markDirty();
          }
        },
        t('mahjong.lobby.lengthSouth'),
        length === 'south',
        () => {
          if (length !== 'south') {
            length = 'south';
            rebuildScreen();
            opts.markDirty();
          }
        },
      );
    }

    // Rule summary strip: Recessed emerald velvet bar
    const ruleW = innerW - panelPadX * 2;
    const ruleBarY = curY + ruleBarOffset;
    const ruleSlotTex = makeRecessedSlotTex(ruleW, ruleBarH, lsc(9), 'emerald');
    const ruleSlotSpr = new Sprite({ texture: ruleSlotTex, roundPixels: true });
    ruleSlotSpr.position.set(panelX + panelPadX, ruleBarY);
    ruleSlotSpr.eventMode = 'none';
    scroll.content.addChild(ruleSlotSpr);

    const ruleText = makeText(
      mode === '4p' ? t('mahjong.lobby.ruleChips4p') : t('mahjong.lobby.ruleChips3p'),
      lfs(14.5),
      0xfcf4e3,
      { bold: true, anchorX: 0.5 },
    );
    const maxRuleW = ruleW - lsc(20);
    if (ruleText.width > maxRuleW) ruleText.scale.set(maxRuleW / ruleText.width);
    ruleText.position.set(
      panelX + innerW * 0.5,
      ruleBarY + Math.round((ruleBarH - ruleText.height) * 0.5),
    );
    scroll.content.addChild(ruleText);

    // Balance & Entry Fee Row: Recessed dark-walnut strips
    const ecoY = curY + economyRowY;
    const ecoGap = lsc(12);
    const ecoChipW = Math.floor((ruleW - ecoGap) * 0.5);
    const ecoWoodTex = makeRecessedSlotTex(ecoChipW, ecoChipH, lsc(9), 'wood');
    const ecoBalTex = entryCost.affordable
      ? ecoWoodTex
      : makeRecessedSlotTex(ecoChipW, ecoChipH, lsc(9), 'crimson');

    const balSpr = new Sprite({ texture: ecoBalTex, roundPixels: true });
    balSpr.position.set(panelX + panelPadX, ecoY);
    balSpr.eventMode = 'none';
    scroll.content.addChild(balSpr);

    let balTextX = panelX + panelPadX + lsc(12);
    const coinIconTex = opts.uiIcon('coin');
    const coinSz = lsc(19);
    if (coinIconTex && !coinIconTex.destroyed) {
      const cSpr = new Sprite({ texture: coinIconTex, roundPixels: true });
      cSpr.width = coinSz;
      cSpr.height = coinSz;
      cSpr.position.set(balTextX, ecoY + Math.round((ecoChipH - coinSz) * 0.5));
      cSpr.eventMode = 'none';
      scroll.content.addChild(cSpr);
      balTextX += coinSz + lsc(7);
    }
    const balText = makeText(
      t('mahjong.lobby.balance', { amount: formatCoins(worldCoins) }),
      lfs(15),
      entryCost.affordable ? MJ_PALETTE.goldBright : 0xff9b92,
      { bold: true },
    );
    const maxBalW = Math.max(40, panelX + panelPadX + ecoChipW - balTextX - lsc(10));
    if (balText.width > maxBalW) balText.scale.set(maxBalW / balText.width);
    balText.position.set(balTextX, ecoY + Math.round((ecoChipH - balText.height) * 0.5));
    scroll.content.addChild(balText);

    const feeX = panelX + panelPadX + ecoChipW + ecoGap;
    const feeSpr = new Sprite({ texture: ecoWoodTex, roundPixels: true });
    feeSpr.position.set(feeX, ecoY);
    feeSpr.eventMode = 'none';
    scroll.content.addChild(feeSpr);

    const feeText = makeText(
      t('mahjong.lobby.entryFee', { amount: formatCoins(entryCost.buyIn) }),
      lfs(15),
      0xfcf3e3,
      { bold: true, anchorX: 0.5 },
    );
    const maxFeeW = Math.max(40, ecoChipW - lsc(16));
    if (feeText.width > maxFeeW) feeText.scale.set(maxFeeW / feeText.width);
    feeText.position.set(feeX + ecoChipW * 0.5, ecoY + Math.round((ecoChipH - feeText.height) * 0.5));
    scroll.content.addChild(feeText);

    // Prominent Debt Alert Strip (when debt > 0)
    if (hasDebt) {
      const debtY = ecoY + ecoChipH + debtGap;
      const debtW = ruleW;
      const debtSlotTex = makeRecessedSlotTex(debtW, debtBarH, lsc(9), 'crimson');
      const debtSpr = new Sprite({ texture: debtSlotTex, roundPixels: true });
      debtSpr.position.set(panelX + panelPadX, debtY);
      debtSpr.eventMode = 'none';
      scroll.content.addChild(debtSpr);

      const debtStr = t('mahjong.lobby.debtNotice', { amount: formatCoins(entryCost.debt) });
      const totalStr = t('mahjong.lobby.totalCost', { amount: formatCoins(entryCost.total) });
      if (innerW < lsc(360)) {
        const dNode = makeText(debtStr, lfs(12.5), MJ_PALETTE.ivory, { bold: true, anchorX: 0.5 });
        if (dNode.width > debtW - lsc(14)) dNode.scale.set((debtW - lsc(14)) / dNode.width);
        dNode.position.set(panelX + panelPadX + debtW * 0.5, debtY + lsc(4));
        scroll.content.addChild(dNode);

        const tNode = makeText(totalStr, lfs(12.5), MJ_PALETTE.goldBright, { bold: true, anchorX: 0.5 });
        if (tNode.width > debtW - lsc(14)) tNode.scale.set((debtW - lsc(14)) / tNode.width);
        tNode.position.set(panelX + panelPadX + debtW * 0.5, debtY + lsc(22));
        scroll.content.addChild(tNode);
      } else {
        const halfDebtW = Math.floor((debtW - lsc(24)) * 0.5);
        const dNode = makeText(debtStr, lfs(14), MJ_PALETTE.ivory, { bold: true });
        if (dNode.width > halfDebtW) dNode.scale.set(halfDebtW / dNode.width);
        dNode.position.set(
          panelX + panelPadX + lsc(12),
          debtY + Math.round((debtBarH - dNode.height) * 0.5),
        );
        scroll.content.addChild(dNode);

        const tNode = makeText(totalStr, lfs(14), MJ_PALETTE.goldBright, { bold: true, anchorX: 1 });
        if (tNode.width > halfDebtW) tNode.scale.set(halfDebtW / tNode.width);
        tNode.position.set(
          panelX + panelPadX + debtW - lsc(12),
          debtY + Math.round((debtBarH - tNode.height) * 0.5),
        );
        scroll.content.addChild(tNode);
      }
    }

    // Concise settlement rate hint
    const hintText = makeText(t('mahjong.lobby.feeHint'), lfs(13), 0xd4c3a6, { anchorX: 0.5 });
    if (hintText.width > ruleW) hintText.scale.set(ruleW / hintText.width);
    hintText.position.set(panelX + innerW * 0.5, curY + hintY);
    scroll.content.addChild(hintText);

    curY += settingsCardH + lsc(10);

    // --- Card 2: Opponents Walnut Panel + Elevated Subcards ---
    const opponents = activeOpponentsForMode();
    const seatLabels =
      mode === '4p'
        ? [t('mahjong.lobby.seatRight'), t('mahjong.lobby.seatAcross'), t('mahjong.lobby.seatLeft')]
        : [t('mahjong.lobby.seatRight'), t('mahjong.lobby.seatLeft')];
    const seatGlowPalette = [0xb47cff, 0x45dbb5, 0xf2be5c] as const;

    const wideCards = innerW >= lsc(560);
    const oppHeaderH = lsc(44);
    const cardGap = lsc(14);
    const rowH = lsc(104);
    const rowGap = lsc(10);
    const oppBodyH = wideCards ? lsc(228) : opponents.length * rowH + (opponents.length - 1) * rowGap;
    const oppPanelH = oppHeaderH + oppBodyH + lsc(12);

    const oppPanel = makePanelTex(innerW, oppPanelH, { radius: panelRadius });
    const oppPanelSpr = new Sprite({ texture: oppPanel.tex, roundPixels: true });
    oppPanelSpr.position.set(panelX - oppPanel.pad, curY - oppPanel.pad);
    oppPanelSpr.eventMode = 'none';
    scroll.content.addChild(oppPanelSpr);

    const oppTitle = makeText(t('mahjong.lobby.opponentsTitle'), lfs(17), MJ_PALETTE.goldBright, {
      bold: true,
    });
    oppTitle.position.set(panelX + panelPadX, curY + Math.round((oppHeaderH - oppTitle.height) * 0.5));
    scroll.content.addChild(oppTitle);

    const randBtnW = lsc(132);
    const randBtnH = lsc(34);
    const randBtnR = lsc(9);
    const randBtn = createLobbyBtn({
      width: randBtnW,
      height: randBtnH,
      normalTex: makeWalnutBtnTex(randBtnW, randBtnH, randBtnR, 'normal'),
      hoverTex: makeWalnutBtnTex(randBtnW, randBtnH, randBtnR, 'hover'),
      pressedTex: makeWalnutBtnTex(randBtnW, randBtnH, randBtnR, 'pressed'),
      label: t('mahjong.lobby.randomOpponents'),
      icon: opts.uiIcon('mahjong-shuffle'),
      iconSize: lsc(17),
      fontSize: lfs(14),
      textColor: 0xf7ebd6,
      onTap: () => {
        selectedOpponents = pickRandomDistinct(roster, 3);
        rebuildScreen();
        opts.markDirty();
      },
    });
    randBtn.position.set(
      panelX + innerW - panelPadX - randBtnW,
      curY + Math.round((oppHeaderH - randBtnH) * 0.5),
    );
    scroll.content.addChild(randBtn);

    const cardsTopY = curY + oppHeaderH + lsc(2);

    if (wideCards) {
      const cardCount = opponents.length;
      const availCardsW = innerW - panelPadX * 2 - cardGap * (cardCount - 1);
      const singleW =
        cardCount === 2
          ? Math.min(lsc(420), Math.floor(availCardsW / cardCount))
          : Math.floor(availCardsW / cardCount);
      const totalCardsW = singleW * cardCount + cardGap * (cardCount - 1);
      const startX = panelX + Math.round((innerW - totalCardsW) * 0.5);

      const subCard = makePanelTex(singleW, oppBodyH, { radius: lsc(12), subCard: true, pad: 10 });
      const changeBtnW = singleW - lsc(26);
      const changeBtnH = lsc(40);
      const changeBtnR = lsc(9);
      const changeNormal = makeWalnutBtnTex(changeBtnW, changeBtnH, changeBtnR, 'normal');
      const changeHover = makeWalnutBtnTex(changeBtnW, changeBtnH, changeBtnR, 'hover');
      const changePressed = makeWalnutBtnTex(changeBtnW, changeBtnH, changeBtnR, 'pressed');

      opponents.forEach((profile, idx) => {
        const cx = startX + idx * (singleW + cardGap);
        const cy = cardsTopY;
        const styleCol = STYLE_COLORS[profile.style];
        const diffCol = DIFFICULTY_COLORS[profile.difficulty];
        const glowCol = seatGlowPalette[idx % seatGlowPalette.length];

        const cSpr = new Sprite({ texture: subCard.tex, roundPixels: true });
        cSpr.position.set(cx - subCard.pad, cy - subCard.pad);
        cSpr.eventMode = 'none';
        scroll.content.addChild(cSpr);

        const seatPill = createPill(seatLabels[idx], 0x15422e, 0xf5e2a6, {
          borderColor: 0x3f7a5c,
          fontSize: lfs(12.5),
          height: lsc(24),
          padX: lsc(10),
        });
        seatPill.container.position.set(cx + lsc(11), cy + lsc(10));
        scroll.content.addChild(seatPill.container);

        const pSize = lsc(94);
        const pX = cx + Math.round((singleW - pSize) * 0.5);
        const pY = cy + lsc(8);

        // Real radial soft color glow directly behind circular avatar
        const glowSize = Math.round(pSize * 1.46);
        const glowTex = makeAvatarGlowTex(glowSize, glowCol);
        const glowSpr = new Sprite({ texture: glowTex, roundPixels: true });
        glowSpr.position.set(
          Math.round(pX + pSize * 0.5 - glowSize * 0.5),
          Math.round(pY + pSize * 0.5 - glowSize * 0.5),
        );
        glowSpr.eventMode = 'none';
        scroll.content.addChild(glowSpr);

        const portrait = createPortraitFrame({
          size: pSize,
          role: profile.role,
          gender: profile.gender,
          expression: 'smile',
          portraitTexture: opts.portraitTexture,
          shape: 'circle',
          borderColor: brightenColor(glowCol, 0.25),
          borderWidth: 2.2,
          bgColor: 0x1e1610,
        });
        portrait.position.set(pX, pY);
        scroll.content.addChild(portrait);

        const nameY = pY + pSize + lsc(4);
        const nameText = makeText(characterName(profile.role, profile.gender), lfs(20), 0xfff8ec, {
          bold: true,
          anchorX: 0.5,
        });
        if (nameText.width > singleW - lsc(20)) {
          nameText.scale.set((singleW - lsc(20)) / nameText.width);
        }
        nameText.position.set(cx + singleW * 0.5, nameY);
        scroll.content.addChild(nameText);

        const roleY = nameY + lsc(23);
        const roleText = makeText(characterTitle(profile.role), lfs(13), 0xbba98f, { anchorX: 0.5 });
        if (roleText.width > singleW - lsc(20)) {
          roleText.scale.set((singleW - lsc(20)) / roleText.width);
        }
        roleText.position.set(cx + singleW * 0.5, roleY);
        scroll.content.addChild(roleText);

        // Low-saturation smoked dark velvet pills (darkened 55% + 15% brightened border + 0xefe6d5 text)
        const pillH = lsc(26);
        const pillGap = lsc(7);
        const styleFill = darkenColor(styleCol, 0.55);
        const diffFill = darkenColor(diffCol, 0.55);
        const stylePill = createPill(t(`mahjong.styles.${profile.style}`), styleFill, 0xefe6d5, {
          borderColor: brightenColor(styleFill, 0.15),
          fontSize: lfs(13),
          height: pillH,
          padX: lsc(10),
        });
        const diffPill = createPill(
          t(`mahjong.difficulty.d${profile.difficulty}`),
          diffFill,
          0xefe6d5,
          {
            borderColor: brightenColor(diffFill, 0.15),
            fontSize: lfs(13),
            height: pillH,
            padX: lsc(10),
          },
        );
        const pillsRow = new Container();
        pillsRow.eventMode = 'none';
        stylePill.container.position.set(0, 0);
        diffPill.container.position.set(stylePill.width + pillGap, 0);
        pillsRow.addChild(stylePill.container);
        pillsRow.addChild(diffPill.container);

        const rawPillsW = stylePill.width + pillGap + diffPill.width;
        const maxPillsW = singleW - lsc(18);
        let pillsScale = 1;
        if (rawPillsW > maxPillsW) {
          pillsScale = maxPillsW / rawPillsW;
          pillsRow.scale.set(pillsScale);
        }
        const pillY = roleY + lsc(19);
        pillsRow.position.set(
          cx + Math.round((singleW - rawPillsW * pillsScale) * 0.5),
          pillY + Math.round((pillH - pillH * pillsScale) * 0.5),
        );
        scroll.content.addChild(pillsRow);

        const changeBtn = createLobbyBtn({
          width: changeBtnW,
          height: changeBtnH,
          normalTex: changeNormal,
          hoverTex: changeHover,
          pressedTex: changePressed,
          label: t('mahjong.lobby.changeOpponent'),
          fontSize: lfs(15.5),
          textColor: 0xf7ebd6,
          onTap: () => {
            pickerScrollY = 0;
            openOverlay({ kind: 'pickOpponent', slotIndex: idx });
          },
        });
        changeBtn.position.set(cx + lsc(13), cy + oppBodyH - changeBtnH - lsc(9));
        scroll.content.addChild(changeBtn);
      });
    } else {
      // Compact horizontal rows for portrait screens
      const rw = innerW - panelPadX * 2;
      const rowSubCard = makePanelTex(rw, rowH, { radius: lsc(12), subCard: true, pad: 8 });
      const btnW = lsc(74);
      const btnH = lsc(40);
      const btnR = lsc(9);
      const rowChangeNormal = makeWalnutBtnTex(btnW, btnH, btnR, 'normal');
      const rowChangeHover = makeWalnutBtnTex(btnW, btnH, btnR, 'hover');
      const rowChangePressed = makeWalnutBtnTex(btnW, btnH, btnR, 'pressed');

      opponents.forEach((profile, idx) => {
        const ry = cardsTopY + idx * (rowH + rowGap);
        const rx = panelX + panelPadX;
        const styleCol = STYLE_COLORS[profile.style];
        const diffCol = DIFFICULTY_COLORS[profile.difficulty];
        const glowCol = seatGlowPalette[idx % seatGlowPalette.length];

        const rSpr = new Sprite({ texture: rowSubCard.tex, roundPixels: true });
        rSpr.position.set(rx - rowSubCard.pad, ry - rowSubCard.pad);
        rSpr.eventMode = 'none';
        scroll.content.addChild(rSpr);

        const pSize = lsc(70);
        const pX = rx + lsc(10);
        const pY = ry + Math.round((rowH - pSize) * 0.5);

        const glowSize = Math.round(pSize * 1.46);
        const glowTex = makeAvatarGlowTex(glowSize, glowCol);
        const glowSpr = new Sprite({ texture: glowTex, roundPixels: true });
        glowSpr.position.set(
          Math.round(pX + pSize * 0.5 - glowSize * 0.5),
          Math.round(pY + pSize * 0.5 - glowSize * 0.5),
        );
        glowSpr.eventMode = 'none';
        scroll.content.addChild(glowSpr);

        const portrait = createPortraitFrame({
          size: pSize,
          role: profile.role,
          gender: profile.gender,
          expression: 'smile',
          portraitTexture: opts.portraitTexture,
          shape: 'circle',
          borderColor: brightenColor(glowCol, 0.25),
          borderWidth: 2.2,
          bgColor: 0x1e1610,
        });
        portrait.position.set(pX, pY);
        scroll.content.addChild(portrait);

        const infoX = rx + pSize + lsc(22);
        const infoMaxW = Math.max(80, rw - (pSize + lsc(22)) - btnW - lsc(16));

        const seatPill = createPill(seatLabels[idx], 0x15422e, 0xf5e2a6, {
          borderColor: 0x3f7a5c,
          fontSize: lfs(11.5),
          height: lsc(22),
          padX: lsc(8),
        });
        seatPill.container.position.set(infoX, ry + lsc(10));
        scroll.content.addChild(seatPill.container);

        const nameNode = makeText(characterName(profile.role, profile.gender), lfs(18), 0xfff8ec, {
          bold: true,
        });
        const maxNameW = Math.max(40, infoMaxW - seatPill.width - lsc(6));
        if (nameNode.width > maxNameW) nameNode.scale.set(maxNameW / nameNode.width);
        nameNode.position.set(infoX + seatPill.width + lsc(6), ry + lsc(9));
        scroll.content.addChild(nameNode);

        const roleNode = makeText(characterTitle(profile.role), lfs(13), 0xbba98f);
        if (roleNode.width > infoMaxW) roleNode.scale.set(infoMaxW / roleNode.width);
        roleNode.position.set(infoX, ry + lsc(38));
        scroll.content.addChild(roleNode);

        const pillH = lsc(24);
        const styleFill = darkenColor(styleCol, 0.55);
        const diffFill = darkenColor(diffCol, 0.55);
        const stylePill = createPill(t(`mahjong.styles.${profile.style}`), styleFill, 0xefe6d5, {
          borderColor: brightenColor(styleFill, 0.15),
          fontSize: lfs(12),
          height: pillH,
          padX: lsc(8),
        });
        const diffPill = createPill(
          t(`mahjong.difficulty.d${profile.difficulty}`),
          diffFill,
          0xefe6d5,
          {
            borderColor: brightenColor(diffFill, 0.15),
            fontSize: lfs(12),
            height: pillH,
            padX: lsc(8),
          },
        );
        const pillsRow = new Container();
        pillsRow.eventMode = 'none';
        stylePill.container.position.set(0, 0);
        diffPill.container.position.set(stylePill.width + lsc(5), 0);
        pillsRow.addChild(stylePill.container);
        pillsRow.addChild(diffPill.container);
        const rowPillsW = stylePill.width + lsc(5) + diffPill.width;
        let pillsScale = 1;
        if (rowPillsW > infoMaxW) {
          pillsScale = infoMaxW / rowPillsW;
          pillsRow.scale.set(pillsScale);
        }
        pillsRow.position.set(
          infoX,
          ry + rowH - pillH - lsc(10) + Math.round((pillH - pillH * pillsScale) * 0.5),
        );
        scroll.content.addChild(pillsRow);

        const changeBtn = createLobbyBtn({
          width: btnW,
          height: btnH,
          normalTex: rowChangeNormal,
          hoverTex: rowChangeHover,
          pressedTex: rowChangePressed,
          label: t('mahjong.lobby.changeOpponent'),
          fontSize: lfs(14),
          textColor: 0xf7ebd6,
          onTap: () => {
            pickerScrollY = 0;
            openOverlay({ kind: 'pickOpponent', slotIndex: idx });
          },
        });
        changeBtn.position.set(rx + rw - btnW - lsc(10), ry + Math.round((rowH - btnH) * 0.5));
        scroll.content.addChild(changeBtn);
      });
    }

    curY += oppPanelH + lsc(10);

    // --- Primary CTA: Zero-Distortion Matte Jade & Antique Gold Pointed Crest Start Button ---
    const ctaW = Math.min(lsc(368), innerW);
    const ctaH = lsc(56);
    const canStart = entryCost.affordable && !pendingMatchAction;
    const crestNormal = canStart
      ? makeStartCrestBtnTex(ctaW, ctaH, 'normal')
      : makeStartCrestBtnTex(ctaW, ctaH, 'disabled');
    const crestHover = canStart ? makeStartCrestBtnTex(ctaW, ctaH, 'hover') : crestNormal;
    const crestPressed = canStart ? makeStartCrestBtnTex(ctaW, ctaH, 'pressed') : crestNormal;

    const startBtn = createLobbyBtn({
      width: ctaW,
      height: ctaH,
      pad: crestNormal.pad,
      normalTex: crestNormal.tex,
      hoverTex: crestHover.tex,
      pressedTex: crestPressed.tex,
      disabledTex: crestNormal.tex,
      label: entryCost.affordable
        ? t('mahjong.lobby.startMatch')
        : t('mahjong.lobby.insufficientCoins'),
      fontSize: lfs(21),
      textColor: 0xffffff,
      disabledTextColor: 0xb8b4ac,
      textStrokeColor: canStart ? 0x0b261b : 0x222222,
      textStrokeWidth: 2,
      disabled: !canStart,
      onTap: () => startNewMatch(),
    });
    startBtn.position.set(panelX + Math.round((innerW - ctaW) * 0.5), curY);
    scroll.content.addChild(startBtn);

    curY += ctaH + 12;
    scroll.setContentHeight(curY);
    if (curY < bodyAvailH) {
      const extraY = Math.min(lsc(22), Math.round((bodyAvailH - curY) * 0.34));
      if (extraY > 0) {
        scroll.root.y = bodyTop + extraY;
      }
    }
  }

  // ==========================================================================
  // Screen B: Live Riichi Mahjong Table
  // ==========================================================================
  function getHighlightedTileType(): TileType | null {
    if (!match) return null;
    const activeId = selectedTileId ?? hoveredTileId;
    if (activeId === null) return null;
    const seat0 = match.seats[0];
    const found =
      seat0.hand.find((tile) => tile.id === activeId) ??
      (seat0.drawnTile?.id === activeId ? seat0.drawnTile : undefined);
    return found ? found.type : null;
  }

  function buildDiscardRiver(
    seat: SeatState,
    seatIdx: number,
    tileW: number,
    colsPerRow: number,
    highlightType: TileType | null,
    growDirection: 'down' | 'up',
  ): { container: Container; width: number; height: number } {
    const tileH = Math.round(tileW / MAHJONG_TILE_RATIO);
    const container = new Container();
    container.eventMode = 'none';

    const visibleEntries: Array<{ entry: DiscardEntry; origIndex: number; rotated: boolean }> = [];
    let riichiSidewaysDrawn = false;
    for (let i = 0; i < seat.discards.length; i++) {
      const d = seat.discards[i];
      if (d.called) continue;
      let rotated = false;
      if (seat.isRiichi && seat.riichiTurnIndex >= 0 && i >= seat.riichiTurnIndex && !riichiSidewaysDrawn) {
        rotated = true;
        riichiSidewaysDrawn = true;
      }
      visibleEntries.push({ entry: d, origIndex: i, rotated });
    }

    const rowGap = 2;
    const colGap = 1.5;
    const rowStep = tileH + rowGap;
    const totalRows = Math.max(1, Math.ceil(visibleEntries.length / colsPerRow));
    let maxRowWidth = colsPerRow * (tileW + colGap);

    for (let row = 0; row < totalRows; row++) {
      const start = row * colsPerRow;
      const end = Math.min(visibleEntries.length, start + colsPerRow);
      let rx = 0;
      const ry = growDirection === 'down' ? row * rowStep : (totalRows - 1 - row) * rowStep;

      for (let i = start; i < end; i++) {
        const item = visibleEntries[i];
        const { node, visualW, visualH } = createTileSprite(
          atlas,
          item.entry.tile.type,
          item.entry.tile.red,
          tileW,
          item.rotated,
        );
        const drawX = rx;
        const drawY = item.rotated ? ry + (tileH - visualH) : ry;

        if (item.rotated) {
          node.position.set(drawX + visualW * 0.5, drawY + visualH * 0.5);
        } else {
          node.position.set(drawX, drawY);
        }
        container.addChild(node);

        // Matching tile cyan highlight
        if (highlightType !== null && item.entry.tile.type === highlightType) {
          const glow = new Graphics();
          glow
            .roundRect(drawX, drawY, visualW, visualH, 3)
            .fill({ color: MJ_PALETTE.cyanGlow, alpha: 0.25 })
            .stroke({ color: MJ_PALETTE.cyanGlow, width: 1.6 });
          container.addChild(glow);
        }

        // Most recently discarded tile golden pulsing border + pointer
        if (
          lastDiscardRef &&
          lastDiscardRef.seat === seatIdx &&
          lastDiscardRef.discardIndex === item.origIndex
        ) {
          const ring = new Graphics();
          ring
            .roundRect(drawX - 1.5, drawY - 1.5, visualW + 3, visualH + 3, 4)
            .stroke({ color: MJ_PALETTE.goldBright, width: 2.2 });
          const ptrX = drawX + visualW * 0.5;
          const ptrY = drawY - 2;
          ring
            .poly([ptrX - 4, ptrY - 5, ptrX + 4, ptrY - 5, ptrX, ptrY], true)
            .fill({ color: MJ_PALETTE.goldBright });
          container.addChild(ring);
          pulseNodes.push(ring);
        }

        rx += visualW + colGap;
      }
      if (rx > maxRowWidth) maxRowWidth = rx;
    }

    return {
      container,
      width: Math.ceil(maxRowWidth),
      height: totalRows * rowStep,
    };
  }

  function buildOpponentPlate(
    seat: SeatState,
    seatIdx: number,
    isPortrait: boolean,
    compact: boolean,
    highlightType: TileType | null,
    isTurn: boolean,
    portraitSideW?: number,
  ): { container: Container; width: number; height: number } {
    const root = new Container();
    root.eventMode = 'none';
    const profile = seat.profile;
    const expr: MahjongExpression = seatExpressions.get(seatIdx) ?? 'smile';

    const nameStr = seatDisplayName(seat);

    if (compact && isPortrait) {
      // Portrait compact vertical side plate (70–78px wide, centered avatar + wind/name/score stacked)
      const plateW = portraitSideW ?? 74;
      const pSize = 36;
      const hasBadges = seat.isRiichi || seat.kita.length > 0;
      const plateH = hasBadges ? 96 : 79;

      if (isTurn) {
        const turnGlow = new Graphics();
        turnGlow
          .roundRect(-5, -5, plateW + 10, plateH + 10, 14)
          .fill({ color: MJ_PALETTE.goldBright, alpha: 0.13 })
          .roundRect(-2.5, -2.5, plateW + 5, plateH + 5, 11.5)
          .fill({ color: MJ_PALETTE.goldBright, alpha: 0.22 });
        root.addChild(turnGlow);
        pulseNodes.push(turnGlow);
      }

      const bg = new Graphics();
      bg.roundRect(0, 0, plateW, plateH, 9)
        .fill({ color: MJ_PALETTE.panelBg, alpha: 0.90 })
        .stroke({
          color: isTurn ? MJ_PALETTE.goldBright : seat.isRiichi ? MJ_PALETTE.crimson : MJ_PALETTE.goldMuted,
          width: isTurn ? 2 : 1.2,
        });
      root.addChild(bg);

      if (profile) {
        const portrait = createPortraitFrame({
          size: pSize,
          role: profile.role,
          gender: profile.gender,
          expression: expr,
          portraitTexture: opts.portraitTexture,
          shape: 'rounded',
          borderColor: isTurn ? MJ_PALETTE.goldBright : seat.isRiichi ? MJ_PALETTE.crimson : STYLE_COLORS[profile.style],
          borderWidth: 1.8,
        });
        portrait.position.set(Math.round((plateW - pSize) * 0.5), 5);
        root.addChild(portrait);
      }

      const wPill = createPill(
        windLabel(seat.seatWind),
        seat.seatWind === 0 ? MJ_PALETTE.crimsonDark : MJ_PALETTE.goldDark,
        MJ_PALETTE.goldBright,
        { borderColor: MJ_PALETTE.gold, fontSize: 9, height: 15, padX: 4 },
      );
      const nameNode = makeText(nameStr, 10, MJ_PALETTE.ivory, { bold: true });
      const maxNameW = Math.max(24, plateW - wPill.width - 11);
      if (nameNode.width > maxNameW) nameNode.scale.set(maxNameW / nameNode.width);
      const row1W = wPill.width + 3 + nameNode.width;
      const row1X = Math.max(4, Math.round((plateW - row1W) * 0.5));
      wPill.container.position.set(row1X, 44);
      nameNode.position.set(row1X + wPill.width + 3, 44 + Math.round((15 - nameNode.height) * 0.5));
      root.addChild(wPill.container);
      root.addChild(nameNode);

      const scoreNode = makeText(formatPoints(seat.score), 10.5, MJ_PALETTE.goldBright, {
        bold: true,
        anchorX: 0.5,
      });
      if (scoreNode.width > plateW - 8) scoreNode.scale.set((plateW - 8) / scoreNode.width);
      scoreNode.position.set(plateW * 0.5, 62);
      root.addChild(scoreNode);

      if (hasBadges) {
        let bx = 4;
        const by = 78;
        if (seat.isRiichi) {
          const rPill = createPill(t('mahjong.table.riichiBadge'), MJ_PALETTE.crimson, MJ_PALETTE.goldBright, {
            fontSize: 8.5,
            height: 14,
            padX: 4,
            maxWidth: seat.kita.length > 0 ? Math.floor((plateW - 10) * 0.52) : plateW - 8,
          });
          rPill.container.position.set(bx, by);
          root.addChild(rPill.container);
          bx += rPill.width + 2;
        }
        if (seat.kita.length > 0 && bx + 20 <= plateW - 2) {
          const kPill = createPill(
            `${t('mahjong.table.kita')}×${seat.kita.length}`,
            MJ_PALETTE.cyan,
            MJ_PALETTE.ivory,
            { fontSize: 8.5, height: 14, padX: 3, maxWidth: Math.max(20, plateW - bx - 4) },
          );
          kPill.container.position.set(bx, by);
          root.addChild(kPill.container);
        }
      }

      // Condensed hand backs + open melds directly beneath plate
      let extraY = plateH + 3;
      const miniW = 11;
      const miniH = Math.round(miniW / MAHJONG_TILE_RATIO);
      const backCount = Math.min(7, Math.ceil((seat.hand.length + (seat.drawnTile ? 1 : 0)) * 0.5));
      if (backCount > 0) {
        const backStep = Math.max(7, Math.floor((plateW - miniW) / Math.max(1, backCount - 1)));
        const step = Math.min(miniW - 1, backStep);
        const totalBackW = (backCount - 1) * step + miniW;
        const backStartX = Math.round((plateW - totalBackW) * 0.5);
        for (let i = 0; i < backCount; i++) {
          const spr = createTileSprite(atlas, -1, false, miniW);
          spr.node.position.set(backStartX + i * step, extraY);
          root.addChild(spr.node);
        }
        extraY += miniH + 3;
      }

      for (const meld of seat.melds) {
        const strip = buildMeldStrip(atlas, meld, 13, highlightType);
        const scale = strip.width > plateW ? plateW / strip.width : 1;
        strip.container.scale.set(scale);
        strip.container.position.set(Math.round((plateW - strip.width * scale) * 0.5), extraY);
        root.addChild(strip.container);
        extraY += Math.ceil(strip.height * scale) + 2;
      }

      return { container: root, width: plateW, height: extraY };
    }

    const plateW = compact ? 124 : isPortrait ? 190 : 230;
    const plateH = compact ? 98 : isPortrait ? 50 : 58;

    if (isTurn) {
      const turnGlow = new Graphics();
      turnGlow
        .roundRect(-5, -5, plateW + 10, plateH + 10, 15)
        .fill({ color: MJ_PALETTE.goldBright, alpha: 0.13 })
        .roundRect(-2.5, -2.5, plateW + 5, plateH + 5, 12.5)
        .fill({ color: MJ_PALETTE.goldBright, alpha: 0.22 });
      root.addChild(turnGlow);
      pulseNodes.push(turnGlow);
    }

    const bg = new Graphics();
    bg.roundRect(0, 0, plateW, plateH, 10)
      .fill({ color: MJ_PALETTE.panelBg, alpha: 0.88 })
      .stroke({
        color: isTurn ? MJ_PALETTE.goldBright : seat.isRiichi ? MJ_PALETTE.crimson : MJ_PALETTE.goldMuted,
        width: isTurn ? 2.2 : 1.3,
      });
    root.addChild(bg);

    const pSize = compact ? 44 : isPortrait ? 38 : 46;
    if (profile) {
      const portrait = createPortraitFrame({
        size: pSize,
        role: profile.role,
        gender: profile.gender,
        expression: expr,
        portraitTexture: opts.portraitTexture,
        shape: 'rounded',
        borderColor: isTurn ? MJ_PALETTE.goldBright : seat.isRiichi ? MJ_PALETTE.crimson : STYLE_COLORS[profile.style],
        borderWidth: 2,
      });
      portrait.position.set(6, compact ? 6 : Math.round((plateH - pSize) * 0.5));
      root.addChild(portrait);
    }

    const wPill = createPill(
      windLabel(seat.seatWind),
      seat.seatWind === 0 ? MJ_PALETTE.crimsonDark : MJ_PALETTE.goldDark,
      MJ_PALETTE.goldBright,
      { borderColor: MJ_PALETTE.gold, fontSize: 10, height: 18, padX: 5 },
    );

    if (compact) {
      // Side seats (Left / Right)
      const rightX = 6 + pSize + 5;
      const rightW = Math.max(30, plateW - rightX - 4);
      wPill.container.position.set(rightX, 6);
      root.addChild(wPill.container);

      const nameNode = makeText(nameStr, isPortrait ? 11 : 12, MJ_PALETTE.ivory, { bold: true });
      if (nameNode.width > rightW) nameNode.scale.set(rightW / nameNode.width);
      nameNode.position.set(rightX, 27);
      root.addChild(nameNode);

      const scoreNode = makeText(formatPoints(seat.score), isPortrait ? 11 : 12, MJ_PALETTE.goldBright, {
        bold: true,
      });
      scoreNode.position.set(6, pSize + 10);
      root.addChild(scoreNode);

      // Compact badges row (Riichi / Kita / Style)
      let bx = 6;
      const by = plateH - 20;
      if (seat.isRiichi) {
        const rPill = createPill(t('mahjong.table.riichiBadge'), MJ_PALETTE.crimson, MJ_PALETTE.goldBright, {
          fontSize: 9,
          height: 16,
          padX: 5,
        });
        rPill.container.position.set(bx, by);
        root.addChild(rPill.container);
        bx += rPill.width + 3;
        const rTex = opts.uiIcon('mahjong-riichi');
        if (rTex && !rTex.destroyed && bx + 14 <= plateW - 4) {
          const rIcon = new Sprite({ texture: rTex, roundPixels: true });
          rIcon.width = 14;
          rIcon.height = 14;
          rIcon.position.set(bx, by + 1);
          rIcon.eventMode = 'none';
          root.addChild(rIcon);
          bx += 16;
        }
      } else if (profile && !isPortrait) {
        const sPill = createPill(
          t(`mahjong.styles.${profile.style}`),
          STYLE_COLORS[profile.style],
          MJ_PALETTE.ivory,
          { fontSize: 9, height: 16, padX: 5, maxWidth: plateW - 12 },
        );
        sPill.container.position.set(bx, by);
        root.addChild(sPill.container);
        bx += sPill.width + 3;
      }
      if (seat.kita.length > 0 && bx + 32 <= plateW) {
        const kPill = createPill(
          `${t('mahjong.table.kita')}×${seat.kita.length}`,
          MJ_PALETTE.cyan,
          MJ_PALETTE.ivory,
          { fontSize: 9, height: 16, padX: 4 },
        );
        kPill.container.position.set(bx, by);
        root.addChild(kPill.container);
      }

      // Open melds + concealed mini tile backs stacked cleanly below the plate
      let extraY = plateH + 4;
      const miniW = isPortrait ? 13 : 17;
      const miniH = Math.round(miniW / MAHJONG_TILE_RATIO);

      // Concealed hand tile backs (condensed row of up to 7 mini backs)
      const backCount = Math.min(7, Math.ceil((seat.hand.length + (seat.drawnTile ? 1 : 0)) * 0.5));
      if (backCount > 0) {
        const backStep = Math.max(8, Math.floor((plateW - miniW) / Math.max(1, backCount - 1)));
        for (let i = 0; i < backCount; i++) {
          const spr = createTileSprite(atlas, -1, false, miniW);
          spr.node.position.set(i * Math.min(miniW - 1, backStep), extraY);
          root.addChild(spr.node);
        }
        extraY += miniH + 3;
      }

      // Open Melds
      for (const meld of seat.melds) {
        const strip = buildMeldStrip(atlas, meld, isPortrait ? 14 : 18, highlightType);
        const scale = strip.width > plateW ? plateW / strip.width : 1;
        strip.container.scale.set(scale);
        strip.container.position.set(0, extraY);
        root.addChild(strip.container);
        extraY += Math.ceil(strip.height * scale) + 3;
      }

      return { container: root, width: plateW, height: extraY };
    }

    // Top seat (Across — horizontal plate + hand backs + open melds)
    const infoX = 6 + pSize + 8;
    wPill.container.position.set(infoX, 7);
    root.addChild(wPill.container);

    const nameNode = makeText(nameStr, 13, MJ_PALETTE.ivory, { bold: true });
    nameNode.position.set(infoX + wPill.width + 6, 7);
    root.addChild(nameNode);

    const scoreNode = makeText(formatPoints(seat.score), 13, MJ_PALETTE.goldBright, { bold: true });
    scoreNode.position.set(infoX, 29);
    root.addChild(scoreNode);

    let tagX = infoX + scoreNode.width + 8;
    if (seat.isRiichi) {
      const rPill = createPill(t('mahjong.table.riichiBadge'), MJ_PALETTE.crimson, MJ_PALETTE.goldBright, {
        fontSize: 10,
        height: 18,
        padX: 6,
      });
      rPill.container.position.set(tagX, 28);
      root.addChild(rPill.container);
      tagX += rPill.width + 4;
    } else if (profile) {
      const sPill = createPill(
        t(`mahjong.styles.${profile.style}`),
        STYLE_COLORS[profile.style],
        MJ_PALETTE.ivory,
        { fontSize: 10, height: 18, padX: 6, maxWidth: Math.max(40, plateW - tagX - 6) },
      );
      if (tagX + sPill.width <= plateW - 4) {
        sPill.container.position.set(tagX, 28);
        root.addChild(sPill.container);
      }
    }

    // Concealed tile backs + Open melds right beneath Top plate
    const topTileW = isPortrait ? 13 : 17;
    const topTileH = Math.round(topTileW / MAHJONG_TILE_RATIO);
    const handRow = new Container();
    handRow.eventMode = 'none';
    let hx = 0;
    const concealedCount = seat.hand.length + (seat.drawnTile ? 1 : 0);
    for (let i = 0; i < concealedCount; i++) {
      const spr = createTileSprite(atlas, -1, false, topTileW);
      spr.node.position.set(hx, 0);
      handRow.addChild(spr.node);
      hx += topTileW + 0.5;
    }
    for (const meld of seat.melds) {
      hx += 5;
      const strip = buildMeldStrip(atlas, meld, topTileW, highlightType);
      strip.container.position.set(hx, topTileH - strip.height);
      handRow.addChild(strip.container);
      hx += strip.width;
    }
    const maxRowW = Math.min(viewport.width - 28, isPortrait ? 250 : 380);
    const rScale = hx > maxRowW ? maxRowW / hx : 1;
    handRow.scale.set(rScale);
    handRow.position.set(Math.round((plateW - hx * rScale) * 0.5), plateH + 4);
    root.addChild(handRow);

    return { container: root, width: plateW, height: plateH + 4 + Math.ceil(topTileH * rScale) };
  }

  type SpeechBubbleLayout = {
    x: number;
    y: number;
    align: 'left' | 'right' | 'center';
    tailDir?: 'up' | 'down' | 'left' | 'right';
    tailTargetX?: number;
    tailTargetY?: number;
    maxW?: number;
  };

  function buildSpeechBubble(
    seatIdx: number,
    text: string,
    layout: SpeechBubbleLayout,
    isPortrait: boolean,
    clampMinY: number,
    clampMaxY: number,
    uiScale = 1,
  ): Container {
    const bubble = new Container();
    bubble.eventMode = 'none';

    const fontSize = Math.max(12, Math.round((isPortrait ? 14 : 15.5) * uiScale * 10) / 10);
    const padX = Math.max(8, Math.round((isPortrait ? 11 : 13) * uiScale));
    const padY = Math.max(6, Math.round((isPortrait ? 7 : 8) * uiScale));
    const maxW = Math.max(
      Math.round(96 * uiScale),
      layout.maxW ?? Math.round((isPortrait ? 204 : 248) * uiScale),
    );

    const txt = makeText(text, fontSize, 0xfff5e4, {
      wordWrapWidth: Math.max(56, maxW - padX * 2),
      bold: false,
    });
    const bw = Math.max(44, Math.min(maxW, Math.ceil(txt.width + padX * 2)));
    const bh = Math.max(28, Math.ceil(txt.height + padY * 2));

    const rawBx =
      layout.align === 'left'
        ? layout.x
        : layout.align === 'right'
          ? layout.x - bw
          : Math.round(layout.x - bw * 0.5);
    const minX = viewport.inset.left + 8;
    const maxX = Math.max(minX, viewport.width - viewport.inset.right - bw - 8);
    const bx = Math.max(minX, Math.min(maxX, rawBx));

    const minY = clampMinY;
    const maxY = Math.max(minY, clampMaxY - bh);
    const by = Math.max(minY, Math.min(maxY, layout.y));

    bubble.position.set(bx, by);

    const r = Math.min(10, bw * 0.5, bh * 0.5);
    const tailLen = Math.max(6, Math.round(7 * uiScale));
    const tailHalf = Math.max(4.5, Math.round(5.5 * uiScale * 10) / 10);

    // Pre-clamped tail anchors guaranteed strictly inside the straight edge between rounded corners
    const horizTailHalf = Math.min(tailHalf, Math.max(0, (bw - 2 * r) * 0.48));
    const vertTailHalf = Math.min(tailHalf, Math.max(0, (bh - 2 * r) * 0.48));
    const rawTx =
      layout.tailTargetX !== undefined ? Math.round(layout.tailTargetX - bx) : Math.round(bw * 0.5);
    const rawTy =
      layout.tailTargetY !== undefined ? Math.round(layout.tailTargetY - by) : Math.round(bh * 0.5);
    const tx = Math.max(r + horizTailHalf, Math.min(bw - r - horizTailHalf, rawTx));
    const ty = Math.max(r + vertTailHalf, Math.min(bh - r - vertTailHalf, rawTy));

    // Pre-composite unified silhouette + soft shadow on a single 2x HD offscreen CanvasSource
    // so container alpha fade-out never exposes tail-base seams or layered shadow ghosting.
    const shadowPad = 10;
    const padL = shadowPad + (layout.tailDir === 'left' ? tailLen : 0);
    const padR = shadowPad + (layout.tailDir === 'right' ? tailLen : 0);
    const padT = shadowPad + (layout.tailDir === 'up' ? tailLen : 0);
    const padB = shadowPad + 3 + (layout.tailDir === 'down' ? tailLen : 0);
    const texW = Math.ceil(bw + padL + padR);
    const texH = Math.ceil(bh + padT + padB);

    const res = 2;
    const source = new CanvasSource({
      width: texW,
      height: texH,
      resolution: res,
      transparent: true,
      scaleMode: 'linear',
      label: `mj-speech-bubble-${seatIdx}`,
    });
    const ctx = source.context2D;
    ctx.save();
    ctx.scale(res, res);
    ctx.clearRect(0, 0, texW, texH);

    const ox = padL;
    const oy = padT;
    ctx.beginPath();
    ctx.moveTo(ox + r, oy);
    // Top edge
    if (layout.tailDir === 'up' && horizTailHalf >= 1.5) {
      ctx.lineTo(ox + tx - horizTailHalf, oy);
      ctx.lineTo(ox + tx, oy - tailLen);
      ctx.lineTo(ox + tx + horizTailHalf, oy);
    }
    ctx.lineTo(ox + bw - r, oy);
    ctx.quadraticCurveTo(ox + bw, oy, ox + bw, oy + r);

    // Right edge
    if (layout.tailDir === 'right' && vertTailHalf >= 1.5) {
      ctx.lineTo(ox + bw, oy + ty - vertTailHalf);
      ctx.lineTo(ox + bw + tailLen, oy + ty);
      ctx.lineTo(ox + bw, oy + ty + vertTailHalf);
    }
    ctx.lineTo(ox + bw, oy + bh - r);
    ctx.quadraticCurveTo(ox + bw, oy + bh, ox + bw - r, oy + bh);

    // Bottom edge
    if (layout.tailDir === 'down' && horizTailHalf >= 1.5) {
      ctx.lineTo(ox + tx + horizTailHalf, oy + bh);
      ctx.lineTo(ox + tx, oy + bh + tailLen);
      ctx.lineTo(ox + tx - horizTailHalf, oy + bh);
    }
    ctx.lineTo(ox + r, oy + bh);
    ctx.quadraticCurveTo(ox, oy + bh, ox, oy + bh - r);

    // Left edge
    if (layout.tailDir === 'left' && vertTailHalf >= 1.5) {
      ctx.lineTo(ox, oy + ty + vertTailHalf);
      ctx.lineTo(ox - tailLen, oy + ty);
      ctx.lineTo(ox, oy + ty - vertTailHalf);
    }
    ctx.lineTo(ox, oy + r);
    ctx.quadraticCurveTo(ox, oy, ox + r, oy);
    ctx.closePath();

    // Single pass fill with soft drop shadow along the unified closed silhouette
    ctx.save();
    ctx.shadowColor = 'rgba(5, 3, 2, 0.42)';
    ctx.shadowBlur = 7;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = 'rgba(36, 24, 16, 0.92)';
    ctx.fill();
    ctx.restore();

    // Crisp warm brass outer border along the exact same unified path
    ctx.strokeStyle = 'rgba(158, 125, 75, 0.94)';
    ctx.lineWidth = 1.3;
    ctx.lineJoin = 'round';
    ctx.stroke();

    ctx.restore();
    source.update();

    const bgTex = new Texture({ source, label: `mj-speech-bubble-${seatIdx}` });
    lobbyDynamicTextures.push(bgTex);

    const bgSpr = new Sprite({ texture: bgTex, roundPixels: true });
    bgSpr.width = texW;
    bgSpr.height = texH;
    bgSpr.position.set(-padL, -padT);
    bgSpr.eventMode = 'none';
    bubble.addChild(bgSpr);

    txt.position.set(padX, padY);
    bubble.addChild(txt);

    speechBubbleNodes.set(seatIdx, bubble);
    return bubble;
  }

  function executePlayerDiscard(tileId: number): void {
    if (!match || match.phase !== 'awaiting_player_turn' || match.turnSeat !== 0) return;
    const now = performance.now();
    const seat0 = match.seats[0];
    const isTedashiWithDrawn = seat0.drawnTile !== null && seat0.drawnTile.id !== tileId;
    let tedashiSnapshot: PendingTedashiSort | null = null;
    if (isTedashiWithDrawn && seat0.drawnTile) {
      const prevXMap = new Map<number, number>();
      for (const [id, x] of lastHandTileX.entries()) {
        prevXMap.set(id, x);
      }
      tedashiSnapshot = {
        prevXMap,
        insertedId: seat0.drawnTile.id,
        startAt: now,
      };
    }
    const ev = riichiSelectMode ? match.playerRiichi(tileId) : match.playerDiscard(tileId);
    if (ev) {
      pendingTedashiSort = tedashiSnapshot;
      handleMatchEvent(ev, now);
    }
  }

  function syncTable3D(now = performance.now()): void {
    if (!table3d || screen !== 'table' || !match) return;
    const seats: MahjongTable3DSeatSnapshot[] = match.seats.map((seat, idx) => ({
      seat: idx,
      seatWind: seat.seatWind,
      score: seat.score,
      concealedCount: seat.hand.length,
      hasDrawnTile: seat.drawnTile !== null,
      isRiichi: seat.isRiichi,
      melds: seat.melds,
      discards: seat.discards,
      kita: seat.kita,
    }));
    const state: MahjongTable3DState = {
      playerCount: match.playerCount === 3 ? 3 : 4,
      roundWind: match.roundWind,
      roundNumber: match.roundNumber,
      roundText: roundLabel(match.roundWind, match.roundNumber),
      wallText: t('mahjong.table.wallLeft', { n: match.liveWallRemaining }),
      windLabels: [windLabel(0), windLabel(1), windLabel(2), windLabel(3)],
      turnSeat: match.turnSeat,
      riichiSticks: match.riichiSticks,
      seats,
      lastDiscard: lastDiscardRef,
      highlightType: getHighlightedTileType(),
    };
    table3d.syncState(state, now);
  }

  function build3DSeatPlate(
    seat: SeatState,
    seatIdx: number,
    isPortrait: boolean,
    isTurn: boolean,
    uiScale = 1,
    seatArrowDir?: 'left' | 'right' | 'top',
    avatarSizeOverride?: number,
  ): {
    container: Container;
    width: number;
    height: number;
    avatarX: number;
    avatarY: number;
    avatarSize: number;
    avatarCenterX: number;
    avatarCenterY: number;
  } {
    const root = new Container();
    root.eventMode = 'none';
    const profile = seat.profile;
    const expr: MahjongExpression = seatExpressions.get(seatIdx) ?? 'smile';
    const nameStr = seat.isHuman ? playerDisplayName() : seatDisplayName(seat);

    // Minimalist frameless 3D seat badge (shared by opponents and portrait self player):
    // - Default: refined thin gold portrait border
    // - isTurn: warm-gold breathing glow ring around avatar frame
    // - seat.isRiichi: soft crimson thin border on avatar frame
    const defaultPSize = Math.round((isPortrait ? 54 : 68) * uiScale);
    const pSize =
      avatarSizeOverride !== undefined
        ? Math.max(Math.round(36 * uiScale), Math.round(avatarSizeOverride))
        : defaultPSize;
    const arrowBase = Math.round(Math.max(12, Math.min(18, pSize * 0.30)));
    const arrowDepth = Math.round(Math.max(8, Math.min(12, pSize * 0.20)));
    const hasSideArrow = seatArrowDir === 'left' || seatArrowDir === 'right';
    const hasTopArrow = seatArrowDir === 'top';
    const defaultBasePlateW = Math.round((isPortrait ? 72 : 88) * uiScale);
    const basePlateW =
      avatarSizeOverride !== undefined
        ? Math.min(defaultBasePlateW, Math.max(Math.round(62 * uiScale), pSize + Math.round(16 * uiScale)))
        : defaultBasePlateW;
    const plateW = hasSideArrow ? Math.max(basePlateW, pSize + (arrowDepth + 4) * 2) : basePlateW;
    const avatarX = Math.round((plateW - pSize) * 0.5);
    const baseAvatarY = Math.max(2, Math.round(2 * uiScale));
    const avatarY = hasTopArrow ? baseAvatarY + arrowDepth + 2 : baseAvatarY;
    const nameGap = Math.max(2, Math.round((isPortrait ? 2.5 : 3.5) * uiScale));
    const nameFont = isPortrait
      ? Math.max(10, Math.round(12.5 * uiScale * 10) / 10)
      : Math.max(10.5, Math.round(13.5 * uiScale * 10) / 10);
    const avatarRadius = Math.round((isPortrait ? 10 : 12) * uiScale);

    const softCrimson = 0xe04a42;
    const avatarBorderCol = seat.isRiichi
      ? softCrimson
      : isTurn
        ? MJ_PALETTE.goldBright
        : MJ_PALETTE.gold;
    const avatarBorderW = isTurn
      ? isPortrait
        ? 2.2
        : 2.5
      : seat.isRiichi
        ? isPortrait
          ? 2.0
          : 2.3
        : isPortrait
          ? 1.9
          : 2.1;

    if (isTurn) {
      const turnGlow = new Graphics();
      const outerPad = Math.max(4, Math.round(5.5 * uiScale));
      const innerPad = Math.max(2, Math.round(3 * uiScale));
      turnGlow
        .roundRect(
          avatarX - outerPad,
          avatarY - outerPad,
          pSize + outerPad * 2,
          pSize + outerPad * 2,
          avatarRadius + outerPad,
        )
        .fill({ color: MJ_PALETTE.goldBright, alpha: 0.14 })
        .roundRect(
          avatarX - innerPad,
          avatarY - innerPad,
          pSize + innerPad * 2,
          pSize + innerPad * 2,
          avatarRadius + innerPad,
        )
        .fill({ color: MJ_PALETTE.goldBright, alpha: 0.24 });
      root.addChild(turnGlow);
      pulseNodes.push(turnGlow);
    }

    if (seat.isHuman || profile) {
      const avatarShadow = new Graphics();
      avatarShadow
        .roundRect(avatarX - 1, avatarY + 1, pSize + 2, pSize + 2, avatarRadius)
        .fill({ color: 0x060b08, alpha: 0.36 });
      root.addChild(avatarShadow);

      const portrait = seat.isHuman
        ? createPlayerAvatarFrame({
            size: pSize,
            playerAvatarTexture,
            expression: expr,
            playerName: nameStr,
            shape: 'rounded',
            borderColor: avatarBorderCol,
            borderWidth: avatarBorderW,
          })
        : createPortraitFrame({
            size: pSize,
            role: profile!.role,
            gender: profile!.gender,
            expression: expr,
            portraitTexture: opts.portraitTexture,
            shape: 'rounded',
            borderColor: avatarBorderCol,
            borderWidth: avatarBorderW,
          });
      portrait.position.set(avatarX, avatarY);
      root.addChild(portrait);
    }

    if (seatArrowDir) {
      const arrowGfx = new Graphics();
      const acx = avatarX + pSize * 0.5;
      const acy = avatarY + pSize * 0.5;
      const hb = arrowBase * 0.5;
      const edgeGap = 1;
      const pts =
        seatArrowDir === 'left'
          ? [avatarX - edgeGap - arrowDepth, acy, avatarX - edgeGap, acy - hb, avatarX - edgeGap, acy + hb]
          : seatArrowDir === 'right'
            ? [
                avatarX + pSize + edgeGap + arrowDepth,
                acy,
                avatarX + pSize + edgeGap,
                acy - hb,
                avatarX + pSize + edgeGap,
                acy + hb,
              ]
            : [acx, avatarY - edgeGap - arrowDepth, acx - hb, avatarY - edgeGap, acx + hb, avatarY - edgeGap];
      arrowGfx
        .poly(pts, true)
        .fill({ color: MJ_PALETTE.goldBright, alpha: 1 })
        .stroke({ color: MJ_PALETTE.inkDark, width: Math.max(1.4, 1.6 * uiScale) });
      root.addChild(arrowGfx);
    }

    const nameNode = makeText(nameStr, nameFont, MJ_PALETTE.ivory, {
      bold: true,
      anchorX: 0.5,
      strokeColor: 0x120b05,
      strokeWidth: 2.5,
    });
    const maxNameW = Math.round((isPortrait ? 70 : 86) * uiScale);
    if (nameNode.width > maxNameW) {
      nameNode.scale.set(maxNameW / nameNode.width);
    }
    const namePadX = Math.max(5, Math.round(6.5 * uiScale));
    const maxPillW = Math.max(plateW, Math.round((isPortrait ? 78 : 96) * uiScale));
    const namePillW = Math.min(maxPillW, Math.ceil(nameNode.width + namePadX * 2));
    const namePillH = Math.ceil(nameNode.height + Math.max(3, Math.round(4.5 * uiScale)));
    const nameY = avatarY + pSize + nameGap;

    const namePillBg = new Graphics();
    namePillBg
      .roundRect(Math.round((plateW - namePillW) * 0.5), nameY, namePillW, namePillH, Math.round(namePillH * 0.45))
      .fill({ color: 0x1e150e, alpha: 0.88 })
      .stroke({ color: isTurn ? MJ_PALETTE.goldBright : MJ_PALETTE.goldMuted, width: isTurn ? 1.3 : 0.9, alpha: 0.88 });
    root.addChild(namePillBg);

    nameNode.position.set(plateW * 0.5, nameY + Math.round((namePillH - nameNode.height) * 0.5));
    root.addChild(nameNode);

    const plateH = Math.ceil(nameY + namePillH);

    return {
      container: root,
      width: plateW,
      height: plateH,
      avatarX,
      avatarY,
      avatarSize: pSize,
      avatarCenterX: Math.round(avatarX + pSize * 0.5),
      avatarCenterY: Math.round(avatarY + pSize * 0.5),
    };
  }

  function buildTable(): void {
    clearLobbyScroll();
    clearContainer(screenLayer);
    clearLobbyDynamicTextures();
    pulseNodes = [];
    doraShimmers = [];
    speechBubbleNodes.clear();
    handTileNodes.clear();

    if (!match) {
      tenpaiHoldContext = null;
      hideTenpaiHoldButton();
      hideTenpaiHoldPopup(false);
      hideTableControls();
      return;
    }

    const W = viewport.width;
    const H = viewport.height;
    const { inset } = viewport;
    const { isPortrait, uiScale, sc, fs } = computeTableUiScale();
    const highlightType = getHighlightedTileType();
    const seat0 = match.seats[0];

    const doraTypes = new Set<TileType>();
    for (let i = 0; i < match.doraIndicators.length; i++) {
      doraTypes.add(doraFromIndicator(match.doraIndicators[i], match.mode));
    }
    const isDoraTile = (tile: TileInstance): boolean =>
      Boolean(tile.red) || doraTypes.has(tile.type) || (match!.mode === '3p' && tile.type === 30);
    const isDoraTileType = (type: TileType): boolean =>
      doraTypes.has(type) || (match!.mode === '3p' && type === 30);
    const shimmerPhase = { count: 0 };

    // 1. Transparent Hit Backdrop (3D mode) OR 2D Felt Background Fallback
    if (table3d) {
      const hitBackdrop = new Container();
      hitBackdrop.eventMode = 'static';
      hitBackdrop.hitArea = new Rectangle(0, 0, W, H);
      hitBackdrop.on('pointertap', () => {
        if (selectedTileId !== null || comboPicker !== null) {
          selectedTileId = null;
          comboPicker = null;
          rebuildScreen();
          opts.markDirty();
        }
        if (tenpaiPanelOpen) {
          hideTenpaiHoldPopup();
        }
      });
      screenLayer.addChild(hitBackdrop);
    } else {
      const feltBase = new Graphics();
      feltBase.rect(0, 0, W, H).fill({ color: MJ_PALETTE.jadeFelt });
      feltBase.eventMode = 'static';
      feltBase.hitArea = new Rectangle(0, 0, W, H);
      feltBase.on('pointertap', () => {
        if (selectedTileId !== null || comboPicker !== null) {
          selectedTileId = null;
          comboPicker = null;
          rebuildScreen();
          opts.markDirty();
        }
        if (tenpaiPanelOpen) {
          hideTenpaiHoldPopup();
        }
      });
      screenLayer.addChild(feltBase);

      if (tableFeltTex && !tableFeltTex.destroyed) {
        const feltSpr = new Sprite({ texture: tableFeltTex, roundPixels: true });
        feltSpr.eventMode = 'none';
        coverSprite(feltSpr, tableFeltTex, W, H);
        screenLayer.addChild(feltSpr);
      }

      const vignette = new Graphics();
      vignette.eventMode = 'none';
      vignette.rect(0, 0, W, H).stroke({ color: 0x26160b, width: 10, alpha: 0.78 });
      vignette.rect(6, 6, W - 12, H - 12).stroke({ color: MJ_PALETTE.gold, width: 1.2, alpha: 0.28 });
      screenLayer.addChild(vignette);
    }

    // 2. Top HUD Bar (Unified single-row layout for portrait & landscape)
    // - Top-left: Dora box (label + 5 dora indicator tiles)
    // - Top-right: 3 compact toolbar buttons (Yaku / Abandon / Exit) on the same row
    // - 3D mode pot strip: only shown when honba > 0 or riichiSticks > 0 (inline right of Dora box,
    //   or tucked directly underneath on the left if space is tight)
    // - 2D fallback: retains full status pill (round, honba, wallLeft, riichiSticks)
    const riichiIconTex = opts.uiIcon('mahjong-riichi');
    const topY = inset.top + sc(6);
    const compactToolbar = W < 620;
    const doraTileW = sc(W < 360 ? 16 : isPortrait ? 18 : 22);
    const doraTileH = Math.round(doraTileW / MAHJONG_TILE_RATIO);
    const hudH = Math.max(sc(34), doraTileH + sc(8));
    const toolBtnH = sc(34);
    const toolBtnY = topY + Math.round((hudH - toolBtnH) * 0.5);
    const toolGap = sc(compactToolbar ? 5 : 6);
    const exitBtnW = sc(compactToolbar ? 36 : 92);
    const abandonBtnW = sc(compactToolbar ? 36 : 82);
    const rulesBtnW = sc(compactToolbar ? 36 : 92);
    const toolIconSize = sc(18);
    const toolRadius = Math.round(toolBtnH * 0.5);
    const exitBtnX = W - inset.right - exitBtnW - sc(8);
    const abandonBtnX = exitBtnX - abandonBtnW - toolGap;
    const rulesBtnX = abandonBtnX - rulesBtnW - toolGap;
    const toolHitPadX = Math.floor(toolGap * 0.5);
    const toolHitPadY = Math.max(2, sc(3));

    syncTableToolbarControls({
      rules: {
        x: rulesBtnX,
        y: toolBtnY,
        width: rulesBtnW,
        height: toolBtnH,
        radius: toolRadius,
        label: compactToolbar ? undefined : t('mahjong.rules'),
        icon: opts.uiIcon('mahjong-rules'),
        iconSize: toolIconSize,
        skinTexture: getArtTexture('art/mahjong/table-btn-walnut.webp'),
        bgColor: 0x2b1d14,
        bgHoverColor: 0x3a281c,
        lipColor: 0x170f0a,
        borderColor: 0x9e7d4b,
        borderWidth: 1.3,
        textColor: 0xfff5e4,
        fontSize: fs(12),
        bold: true,
        disabled: false,
        hitPadLeft: toolHitPadX,
        hitPadRight: toolHitPadX,
        hitPadTop: toolHitPadY,
        hitPadBottom: toolHitPadY,
      },
      abandon: {
        x: abandonBtnX,
        y: toolBtnY,
        width: abandonBtnW,
        height: toolBtnH,
        radius: toolRadius,
        label: compactToolbar ? undefined : t('mahjong.table.abandon'),
        icon: opts.uiIcon('mahjong-abandon'),
        iconSize: toolIconSize,
        skinTexture: getArtTexture('art/mahjong/table-btn-forfeit.webp'),
        bgColor: 0x421c1c,
        bgHoverColor: 0x542424,
        lipColor: 0x290e0e,
        borderColor: 0xa6534b,
        borderWidth: 1.3,
        textColor: 0xfff0e6,
        fontSize: fs(12),
        bold: true,
        disabled: match.phase === 'match_end' || pendingMatchAction,
        hitPadLeft: toolHitPadX,
        hitPadRight: toolHitPadX,
        hitPadTop: toolHitPadY,
        hitPadBottom: toolHitPadY,
      },
      exit: {
        x: exitBtnX,
        y: toolBtnY,
        width: exitBtnW,
        height: toolBtnH,
        radius: toolRadius,
        label: compactToolbar ? undefined : t('mahjong.exit'),
        icon: opts.uiIcon('house-exit'),
        iconSize: toolIconSize,
        skinTexture: getArtTexture('art/mahjong/table-btn-walnut.webp'),
        bgColor: 0x2b1d14,
        bgHoverColor: 0x3a281c,
        lipColor: 0x170f0a,
        borderColor: 0x9e7d4b,
        borderWidth: 1.3,
        textColor: 0xfff5e4,
        fontSize: fs(12),
        bold: true,
        disabled: false,
        hitPadLeft: toolHitPadX,
        hitPadRight: toolHitPadX,
        hitPadTop: toolHitPadY,
        hitPadBottom: toolHitPadY,
      },
    });

    // Top-left Dora Box (hand-painted deep walnut & brass frame with procedural fallback before load)
    const doraLabel = makeText(t('mahjong.table.dora'), fs(isPortrait ? 10 : 11), 0xfff5e4, {
      bold: true,
    });
    const doraGap = Math.max(2, sc(2));
    const doraTilesSpan = 5 * doraTileW + 4 * doraGap;
    const maxDoraLabelW = Math.max(sc(24), rulesBtnX - (inset.left + sc(8)) - sc(6) - doraTilesSpan - sc(22));
    if (doraLabel.width > maxDoraLabelW) {
      doraLabel.scale.set(maxDoraLabelW / doraLabel.width);
    }
    const doraBoxW = Math.ceil(doraLabel.width) + sc(14) + doraTilesSpan + sc(8);
    const doraBox = new Graphics();
    doraBox
      .roundRect(inset.left + sc(8), topY, doraBoxW, hudH, sc(9))
      .fill({ color: MJ_PALETTE.panelBg, alpha: 0.88 })
      .stroke({ color: MJ_PALETTE.goldMuted, width: 1.2 });
    screenLayer.addChild(doraBox);

    doraLabel.position.set(inset.left + sc(15), topY + Math.round((hudH - doraLabel.height) * 0.5));
    screenLayer.addChild(doraLabel);

    let doraX = inset.left + sc(15) + Math.ceil(doraLabel.width) + sc(7);
    const doraTileY = topY + Math.round((hudH - doraTileH) * 0.5);
    for (let i = 0; i < 5; i++) {
      const indType = i < match.doraIndicators.length ? match.doraIndicators[i] : -1;
      const spr = createTileSprite(atlas, indType, false, doraTileW);
      spr.node.position.set(doraX, doraTileY);
      screenLayer.addChild(spr.node);
      if (indType >= 0 && highlightType !== null && indType === highlightType) {
        const g = new Graphics();
        g.roundRect(doraX, doraTileY, doraTileW, doraTileH, 2)
          .fill({ color: MJ_PALETTE.cyanGlow, alpha: 0.25 })
          .stroke({ color: MJ_PALETTE.cyanGlow, width: 1.4 });
        screenLayer.addChild(g);
      }
      doraX += doraTileW + doraGap;
    }

    const toolbarBottom = topY + Math.max(hudH, toolBtnH);
    let topHudBottom = toolbarBottom;

    if (table3d) {
      if (match.honba > 0 || match.riichiSticks > 0) {
        const potFont = fs(isPortrait ? 10 : 11);
        const potIconSize = sc(14);
        const hasRiichiIcon = match.riichiSticks > 0 && Boolean(riichiIconTex && !riichiIconTex.destroyed);
        const riichiCountNode =
          match.riichiSticks > 0
            ? makeText(
                hasRiichiIcon
                  ? `×${match.riichiSticks}`
                  : t('mahjong.table.riichiSticks', { n: match.riichiSticks }),
                potFont,
                MJ_PALETTE.goldBright,
                { bold: true },
              )
            : null;
        const sepNode =
          match.riichiSticks > 0 && match.honba > 0
            ? makeText('·', potFont, MJ_PALETTE.goldMuted, { bold: true })
            : null;
        const honbaNode =
          match.honba > 0
            ? makeText(t('mahjong.table.honba', { n: match.honba }), potFont, MJ_PALETTE.ivorySoft, {
                bold: true,
              })
            : null;

        let potContentW = 0;
        if (hasRiichiIcon) potContentW += potIconSize + sc(3);
        if (riichiCountNode) potContentW += Math.ceil(riichiCountNode.width);
        if (sepNode) potContentW += sc(5) + Math.ceil(sepNode.width) + sc(5);
        if (honbaNode) potContentW += Math.ceil(honbaNode.width);

        const potPillW = potContentW + sc(14);
        const inlinePotX = inset.left + sc(8) + doraBoxW + sc(6);
        const canInlinePot = inlinePotX + potPillW <= rulesBtnX - sc(6);
        const potPillH = sc(canInlinePot ? 24 : 20);
        const potPillX = canInlinePot ? inlinePotX : inset.left + sc(8);
        const potPillY = canInlinePot ? topY + Math.round((hudH - potPillH) * 0.5) : topY + hudH + sc(4);

        const potBg = new Graphics();
        potBg
          .roundRect(potPillX, potPillY + 1.5, potPillW, potPillH, Math.round(potPillH * 0.5))
          .fill({ color: 0x060402, alpha: 0.36 });
        potBg
          .roundRect(potPillX, potPillY, potPillW, potPillH, Math.round(potPillH * 0.5))
          .fill({ color: 0x2b1d14, alpha: 0.94 })
          .stroke({ color: 0x9e7d4b, width: 1.2, alpha: 0.9 });
        screenLayer.addChild(potBg);

        let px = potPillX + sc(7);
        if (hasRiichiIcon && riichiIconTex) {
          const rSpr = new Sprite({ texture: riichiIconTex, roundPixels: true });
          rSpr.width = potIconSize;
          rSpr.height = potIconSize;
          rSpr.position.set(px, potPillY + Math.round((potPillH - potIconSize) * 0.5));
          rSpr.eventMode = 'none';
          screenLayer.addChild(rSpr);
          px += potIconSize + sc(3);
        }
        if (riichiCountNode) {
          riichiCountNode.position.set(
            px,
            potPillY + Math.round((potPillH - riichiCountNode.height) * 0.5),
          );
          screenLayer.addChild(riichiCountNode);
          px += Math.ceil(riichiCountNode.width);
        }
        if (sepNode) {
          px += sc(5);
          sepNode.position.set(px, potPillY + Math.round((potPillH - sepNode.height) * 0.5));
          screenLayer.addChild(sepNode);
          px += Math.ceil(sepNode.width) + sc(5);
        }
        if (honbaNode) {
          honbaNode.position.set(px, potPillY + Math.round((potPillH - honbaNode.height) * 0.5));
          screenLayer.addChild(honbaNode);
        }

        if (!canInlinePot) {
          topHudBottom = potPillY + potPillH;
        }
      }
    } else {
      const statusParts = [
        roundLabel(match.roundWind, match.roundNumber),
        t('mahjong.table.honba', { n: match.honba }),
        t('mahjong.table.wallLeft', { n: match.liveWallRemaining }),
      ];
      if (match.riichiSticks > 0) {
        statusParts.push(t('mahjong.table.riichiSticks', { n: match.riichiSticks }));
      }
      const statusPillText = makeText(statusParts.join(' · '), fs(isPortrait ? 10 : 11), MJ_PALETTE.ivorySoft, {
        bold: true,
      });
      const stIconSize = sc(14);
      const hasRiichiIcon = match.riichiSticks > 0 && riichiIconTex && !riichiIconTex.destroyed;
      const statusPillW = Math.ceil(statusPillText.width) + sc(18) + (hasRiichiIcon ? stIconSize + sc(4) : 0);
      const statusPillH = sc(24);
      const inlineStatusX = inset.left + sc(8) + doraBoxW + sc(8);
      const canInlineStatus = inlineStatusX + statusPillW < rulesBtnX - sc(8);
      const statusPillX = canInlineStatus ? inlineStatusX : inset.left + sc(8);
      const statusPillY = canInlineStatus ? topY + Math.round((hudH - statusPillH) * 0.5) : topY + hudH + sc(4);

      const statusPillBg = new Graphics();
      statusPillBg
        .roundRect(statusPillX, statusPillY, statusPillW, statusPillH, sc(8))
        .fill({ color: MJ_PALETTE.panelBg, alpha: 0.84 })
        .stroke({ color: MJ_PALETTE.goldDark, width: 1 });
      screenLayer.addChild(statusPillBg);

      let stTextX = statusPillX + sc(9);
      if (hasRiichiIcon && riichiIconTex) {
        const rSpr = new Sprite({ texture: riichiIconTex, roundPixels: true });
        rSpr.width = stIconSize;
        rSpr.height = stIconSize;
        rSpr.position.set(stTextX, statusPillY + Math.round((statusPillH - stIconSize) * 0.5));
        rSpr.eventMode = 'none';
        screenLayer.addChild(rSpr);
        stTextX += stIconSize + sc(4);
      }
      statusPillText.position.set(stTextX, statusPillY + Math.round((statusPillH - statusPillText.height) * 0.5));
      screenLayer.addChild(statusPillText);

      topHudBottom = canInlineStatus ? toolbarBottom : statusPillY + statusPillH;
    }

    // 3. Bottom Human Player Area (Hand, Melds, Status Bar, Auto Toggles)
    const safeBottom = H - inset.bottom - sc(8);
    const handAvailW = Math.max(280, W - inset.left - inset.right - sc(16));

    const closedHand = sortTiles(seat0.hand);
    // Always reserve the right-side drawn-tile slot so the hand never jumps horizontally on draw/discard
    const closedSlots = closedHand.length + 1.38;

    // Decide whether open melds sit inline to the right of hand or on a clean compact shelf above-right
    const meldUnits = seat0.melds.reduce((acc, m) => acc + m.tiles.length + 0.5, 0) + seat0.kita.length * 0.9;
    const inlineMelds = meldUnits > 0 && handAvailW / Math.max(14.5, closedSlots + meldUnits * 0.88) >= sc(32);
    const effectiveSlots = inlineMelds ? Math.max(14.5, closedSlots + meldUnits * 0.88) : Math.max(14.4, closedSlots);

    const maxScaledHandW = Math.max(20, sc(52));
    const minScaledHandW = Math.max(18, sc(20));
    const handTileW = Math.max(
      minScaledHandW,
      Math.min(maxScaledHandW, Math.floor((handAvailW - sc(14)) / effectiveSlots)),
    );
    const handTileH = Math.round(handTileW / MAHJONG_TILE_RATIO);
    const liftPx = Math.max(sc(9), Math.round(handTileH * 0.21));
    lastHandTileH = handTileH;
    lastLiftPx = liftPx;
    const handY = safeBottom - handTileH;

    // Player status bar directly above lifted hand + tenpai indicator arrow space
    const statusBarH = sc(table3d ? 24 : 26);
    const statusBarY = handY - liftPx - statusBarH - sc(8);

    // Pre-measure human open melds & kita so 3D viewport bottomReserved accounts for shelf height
    const meldTileW = Math.max(sc(18), Math.round(handTileW * (inlineMelds ? 0.82 : 0.72)));
    const builtMelds = seat0.melds.map((m) =>
      buildMeldStrip(atlas, m, meldTileW, highlightType, isDoraTile, doraShimmers, shimmerPhase),
    );
    const kitaTileW = Math.max(sc(16), Math.round(meldTileW * 0.92));
    const meldGap = sc(6);
    const meldsTotalW =
      builtMelds.reduce((acc, m) => acc + m.width + meldGap, 0) +
      (seat0.kita.length > 0 ? seat0.kita.length * (kitaTileW + 1) + meldGap : 0);

    // 4. Playfield Bounds (3D Perspective Table + 2D Minimalist Avatars OR 2D Fallback)
    const topReserved = topHudBottom + sc(6);
    const bottomReserved =
      H -
      (statusBarY -
        (inlineMelds || meldsTotalW === 0 ? sc(6) : Math.round(meldTileW / MAHJONG_TILE_RATIO) + sc(12)));
    const playTopY = topReserved;
    const playBottomY = statusBarY - sc(6);
    const fieldX = inset.left + sc(8);
    const fieldW = W - inset.left - inset.right - sc(16);
    const fieldH = Math.max(180, playBottomY - playTopY);
    const cx = Math.round(fieldX + fieldW * 0.5);
    const leftSeatIdx = match.playerCount === 4 ? 3 : 2;
    const bubbleAnchors = new Map<number, SpeechBubbleLayout>();

    if (table3d) {
      // Sync 3D perspective table viewport & state first so projected seat anchors match this frame
      table3d.setVisible(true);
      lastTopReserved = topReserved;
      lastBottomReserved = bottomReserved;
      table3d.resize({
        width: W,
        height: H,
        topReserved,
        bottomReserved,
        leftInset: inset.left,
        rightInset: inset.right,
      });
      syncTable3D(performance.now());
      const anchors: MahjongTable3DAnchors = table3d.getSeatAnchors();

      if (isPortrait) {
        // Portrait 45° pinwheel empty-corner anchors directly from table3d.getSeatAnchors():
        // Left (上家) → upper-left, Across (4P 对家) → upper-right, Right (下家) → lower-right, Self (自家) → lower-left
        const minX = inset.left + sc(4);
        const minY = topReserved + sc(2);
        const cornerBubbleMaxW = Math.min(sc(204), Math.floor(fieldW * 0.50));

        // Left Opponent (上家): upper-left 45° empty felt pocket
        {
          const plate = build3DSeatPlate(
            match.seats[leftSeatIdx],
            leftSeatIdx,
            true,
            match.turnSeat === leftSeatIdx,
            uiScale,
            'left',
          );
          const maxX = Math.max(minX, W - inset.right - sc(4) - plate.width);
          const maxY = Math.max(minY, H - bottomReserved - plate.height - sc(2));
          const ax = anchors.left.visible ? anchors.left.x : inset.left + sc(32);
          const ay = anchors.left.visible ? anchors.left.y : topReserved + sc(34);
          const px = Math.max(minX, Math.min(maxX, Math.round(ax - plate.avatarCenterX)));
          const py = Math.max(minY, Math.min(maxY, Math.round(ay - plate.height * 0.5)));
          plate.container.position.set(px, py);
          screenLayer.addChild(plate.container);
          bubbleAnchors.set(leftSeatIdx, {
            x: px + plate.avatarX + plate.avatarSize + sc(8),
            y: py + sc(2),
            align: 'left',
            tailDir: 'left',
            tailTargetY: py + plate.avatarCenterY,
            maxW: cornerBubbleMaxW,
          });
        }

        // Across Opponent (对家, 4P only): upper-right 45° empty felt pocket
        if (match.playerCount === 4) {
          const plate = build3DSeatPlate(
            match.seats[2],
            2,
            true,
            match.turnSeat === 2,
            uiScale,
            'top',
          );
          const maxX = Math.max(minX, W - inset.right - sc(4) - plate.width);
          const maxY = Math.max(minY, H - bottomReserved - plate.height - sc(2));
          const ax = anchors.top?.visible ? anchors.top.x : W - inset.right - sc(32);
          const ay = anchors.top?.visible ? anchors.top.y : topReserved + sc(34);
          const px = Math.max(minX, Math.min(maxX, Math.round(ax - plate.avatarCenterX)));
          const py = Math.max(minY, Math.min(maxY, Math.round(ay - plate.height * 0.5)));
          plate.container.position.set(px, py);
          screenLayer.addChild(plate.container);
          const acrossBelow = speechBubbles.has(leftSeatIdx) && speechBubbles.has(2);
          bubbleAnchors.set(
            2,
            acrossBelow
              ? {
                  x: Math.min(W - inset.right - sc(6), px + plate.width),
                  y: py + plate.height + sc(6),
                  align: 'right',
                  tailDir: 'up',
                  tailTargetX: px + plate.avatarCenterX,
                  maxW: cornerBubbleMaxW,
                }
              : {
                  x: px + plate.avatarX - sc(8),
                  y: py + sc(2),
                  align: 'right',
                  tailDir: 'right',
                  tailTargetY: py + plate.avatarCenterY,
                  maxW: cornerBubbleMaxW,
                },
          );
        }

        // Right Opponent (下家): lower-right 45° empty felt pocket
        {
          const plate = build3DSeatPlate(
            match.seats[1],
            1,
            true,
            match.turnSeat === 1,
            uiScale,
            'right',
          );
          const maxX = Math.max(minX, W - inset.right - sc(4) - plate.width);
          const maxY = Math.max(minY, H - bottomReserved - plate.height - sc(2));
          const ax = anchors.right.visible ? anchors.right.x : W - inset.right - sc(32);
          const ay = anchors.right.visible ? anchors.right.y : H - bottomReserved - sc(36);
          const px = Math.max(minX, Math.min(maxX, Math.round(ax - plate.avatarCenterX)));
          const py = Math.max(minY, Math.min(maxY, Math.round(ay - plate.height * 0.5)));
          plate.container.position.set(px, py);
          screenLayer.addChild(plate.container);
          bubbleAnchors.set(1, {
            x: px + plate.avatarX - sc(8),
            y: py + sc(2),
            align: 'right',
            tailDir: 'right',
            tailTargetY: py + plate.avatarCenterY,
            maxW: cornerBubbleMaxW,
          });
        }
      } else {
        // Landscape minimalist layout centered directly on 3D seat anchors (clamped to safe viewport bounds)
        const safeMinX = fieldX;
        const safeRightMaxX = fieldX + fieldW;
        const safeTopClearY = toolbarBottom + sc(6);
        let topPlateBounds: { x: number; y: number; w: number; h: number } | null = null;
        const landBubbleMaxW = sc(248);

        // Top Opponent (4P only): upper-right felt pocket beside across standing hand
        if (match.playerCount === 4) {
          const topPlate = build3DSeatPlate(
            match.seats[2],
            2,
            false,
            match.turnSeat === 2,
            uiScale,
          );
          const ax = anchors.top?.visible ? anchors.top.x : safeRightMaxX - sc(110);
          const ay = anchors.top?.visible ? anchors.top.y : safeTopClearY + topPlate.avatarCenterY + sc(6);
          const px = Math.max(
            safeMinX,
            Math.min(safeRightMaxX - topPlate.width, Math.round(ax - topPlate.avatarCenterX)),
          );
          const minY =
            px + topPlate.width > rulesBtnX - sc(6)
              ? safeTopClearY
              : Math.max(topReserved + sc(2), safeTopClearY);
          const maxY = Math.max(minY, statusBarY - topPlate.height - sc(6));
          const py = Math.max(minY, Math.min(maxY, Math.round(ay - topPlate.avatarCenterY)));
          topPlate.container.position.set(px, py);
          screenLayer.addChild(topPlate.container);
          topPlateBounds = { x: px, y: py, w: topPlate.width, h: topPlate.height };
          bubbleAnchors.set(2, {
            x: px + topPlate.avatarCenterX,
            y: py + topPlate.height + sc(7),
            align: 'center',
            tailDir: 'up',
            tailTargetX: px + topPlate.avatarCenterX,
            maxW: landBubbleMaxW,
          });
        }

        // Left Opponent (Seat 3 in 4P / Seat 2 in 3P): directly centered on anchors.left
        {
          const plate = build3DSeatPlate(
            match.seats[leftSeatIdx],
            leftSeatIdx,
            false,
            match.turnSeat === leftSeatIdx,
            uiScale,
          );
          const ax = anchors.left.visible ? anchors.left.x : safeMinX + plate.avatarCenterX;
          const ay = anchors.left.visible
            ? anchors.left.y
            : anchors.center.visible
              ? anchors.center.y
              : (topReserved + statusBarY) * 0.5;
          const px = Math.max(
            safeMinX,
            Math.min(safeRightMaxX - plate.width, Math.round(ax - plate.avatarCenterX)),
          );
          const minY = topReserved + sc(4);
          const maxY = Math.max(minY, statusBarY - plate.height - sc(6));
          const py = Math.max(minY, Math.min(maxY, Math.round(ay - plate.avatarCenterY)));
          plate.container.position.set(px, py);
          screenLayer.addChild(plate.container);
          bubbleAnchors.set(leftSeatIdx, {
            x: px + plate.avatarX + plate.avatarSize + sc(8),
            y: py + plate.avatarY + sc(4),
            align: 'left',
            tailDir: 'left',
            tailTargetY: py + plate.avatarCenterY,
            maxW: landBubbleMaxW,
          });
        }

        // Right Opponent (Seat 1): directly centered on anchors.right
        {
          const plate = build3DSeatPlate(
            match.seats[1],
            1,
            false,
            match.turnSeat === 1,
            uiScale,
          );
          const ax = anchors.right.visible ? anchors.right.x : safeRightMaxX - plate.avatarCenterX;
          const ay = anchors.right.visible
            ? anchors.right.y
            : anchors.center.visible
              ? anchors.center.y
              : (topReserved + statusBarY) * 0.5;
          const px = Math.max(
            safeMinX,
            Math.min(safeRightMaxX - plate.width, Math.round(ax - plate.avatarCenterX)),
          );
          const overlapsTopX =
            topPlateBounds !== null &&
            px < topPlateBounds.x + topPlateBounds.w + sc(4) &&
            px + plate.width > topPlateBounds.x - sc(4);
          const minY = overlapsTopX
            ? Math.max(safeTopClearY, topPlateBounds!.y + topPlateBounds!.h + sc(6))
            : safeTopClearY;
          const maxY = Math.max(minY, statusBarY - plate.height - sc(6));
          const py = Math.max(minY, Math.min(maxY, Math.round(ay - plate.avatarCenterY)));
          plate.container.position.set(px, py);
          screenLayer.addChild(plate.container);
          bubbleAnchors.set(1, {
            x: px + plate.avatarX - sc(8),
            y: py + plate.avatarY + sc(4),
            align: 'right',
            tailDir: 'right',
            tailTargetY: py + plate.avatarCenterY,
            maxW: landBubbleMaxW,
          });
        }
      }
    } else {
      // 2D Fallback Mode (when host / uiCanvas is unavailable)
      const topPlate =
        match.playerCount === 4
          ? buildOpponentPlate(match.seats[2], 2, isPortrait, false, highlightType, match.turnSeat === 2)
          : null;

      const midTop = topPlate ? playTopY + topPlate.height + 6 : playTopY + 4;
      const midBottom = playBottomY;
      const midH = Math.max(140, midBottom - midTop);
      const midCy = Math.round((midTop + midBottom) * 0.5);

      const portraitSideW = isPortrait ? Math.max(70, Math.min(78, Math.round(fieldW * 0.21))) : 124;
      const innerW = Math.max(136, fieldW - portraitSideW * 2 - 8);

      const compassW = isPortrait
        ? innerW < 180
          ? Math.max(76, Math.round(innerW * 0.44))
          : Math.max(86, Math.min(108, Math.round(innerW * 0.46)))
        : Math.max(146, Math.min(188, Math.round(Math.min(fieldW * 0.23, fieldH * 0.46))));
      const compassH = isPortrait
        ? Math.max(76, Math.min(92, Math.round(midH * 0.23)))
        : Math.max(106, Math.min(134, Math.round(midH * 0.34)));
      const compX = Math.round(cx - compassW * 0.5);
      const compY = Math.round(midCy - compassH * 0.5);

      const compass = new Container();
      compass.position.set(compX, compY);
      compass.eventMode = 'none';
      screenLayer.addChild(compass);

      const compBg = new Graphics();
      compBg
        .roundRect(0, 0, compassW, compassH, 12)
        .fill({ color: MJ_PALETTE.jadeDark, alpha: 0.94 })
        .stroke({ color: MJ_PALETTE.gold, width: 2 });
      compBg
        .roundRect(4, 4, compassW - 8, compassH - 8, 9)
        .stroke({ color: MJ_PALETTE.goldMuted, width: 1, alpha: 0.5 });
      compass.addChild(compBg);

      const centerRound = makeText(
        roundLabel(match.roundWind, match.roundNumber),
        isPortrait ? (compassW < 92 ? 11.5 : 12.5) : 15,
        MJ_PALETTE.goldBright,
        { bold: true, anchorX: 0.5, anchorY: 0.5 },
      );
      if (centerRound.width > compassW - 26) {
        centerRound.scale.set((compassW - 26) / centerRound.width);
      }
      centerRound.position.set(compassW * 0.5, compassH * 0.5 - 8);
      compass.addChild(centerRound);

      const centerWall = makeText(
        t('mahjong.table.wallLeft', { n: match.liveWallRemaining }),
        isPortrait ? 9.5 : 11,
        MJ_PALETTE.ivorySoft,
        { bold: true, anchorX: 0.5, anchorY: 0.5 },
      );
      if (centerWall.width > compassW - 26) {
        centerWall.scale.set((compassW - 26) / centerWall.width);
      }
      centerWall.position.set(compassW * 0.5, compassH * 0.5 + 8);
      compass.addChild(centerWall);

      const drawCompassEdge = (seatIdx: number, edge: 'bottom' | 'right' | 'top' | 'left') => {
        const seat = match!.seats[seatIdx];
        if (!seat) return;
        const isActive = match!.turnSeat === seatIdx;
        const labelStr = `${windLabel(seat.seatWind)} ${formatPoints(seat.score)}`;
        const edgeText = makeText(
          labelStr,
          isPortrait ? 8.5 : 10,
          isActive ? MJ_PALETTE.goldBright : MJ_PALETTE.ivorySoft,
          { bold: isActive, anchorX: 0.5, anchorY: 0.5 },
        );

        const bar = new Graphics();
        if (edge === 'bottom') {
          if (edgeText.width > compassW - 14) edgeText.scale.set((compassW - 14) / edgeText.width);
          edgeText.position.set(compassW * 0.5, compassH - 10);
          if (isActive) {
            bar.roundRect(14, compassH - 4, compassW - 28, 3, 2).fill({ color: MJ_PALETTE.goldBright });
            pulseNodes.push(bar);
          }
        } else if (edge === 'top') {
          if (edgeText.width > compassW - 14) edgeText.scale.set((compassW - 14) / edgeText.width);
          edgeText.position.set(compassW * 0.5, 10);
          if (isActive) {
            bar.roundRect(14, 1, compassW - 28, 3, 2).fill({ color: MJ_PALETTE.goldBright });
            pulseNodes.push(bar);
          }
        } else if (edge === 'right') {
          edgeText.text = windLabel(seat.seatWind);
          edgeText.position.set(compassW - 10, compassH * 0.5);
          if (isActive) {
            bar.roundRect(compassW - 4, 14, 3, compassH - 28, 2).fill({ color: MJ_PALETTE.goldBright });
            pulseNodes.push(bar);
          }
        } else {
          edgeText.text = windLabel(seat.seatWind);
          edgeText.position.set(10, compassH * 0.5);
          if (isActive) {
            bar.roundRect(1, 14, 3, compassH - 28, 2).fill({ color: MJ_PALETTE.goldBright });
            pulseNodes.push(bar);
          }
        }
        compass.addChild(bar);
        compass.addChild(edgeText);
      };

      drawCompassEdge(0, 'bottom');
      drawCompassEdge(1, 'right');
      if (match.playerCount === 4) {
        drawCompassEdge(2, 'top');
        drawCompassEdge(3, 'left');
      } else {
        drawCompassEdge(2, 'left');
      }

      const discCols = 6;
      const portraitSideRoom = Math.max(32, Math.floor((innerW - compassW - 8) * 0.5));
      const sideAvailW = isPortrait ? portraitSideRoom : Math.max(40, compX - fieldX - portraitSideW - 10);
      const discW = isPortrait
        ? Math.max(12, Math.min(18, Math.floor((innerW - 8) / 6.6)))
        : Math.max(17, Math.min(26, Math.floor(Math.min(sideAvailW / 6.6, midH / 12))));
      const sideCols = isPortrait ? (portraitSideRoom >= 58 ? 4 : 3) : 6;
      const sideDiscW = isPortrait
        ? Math.max(10, Math.min(16, Math.floor((portraitSideRoom - 3) / (sideCols + 0.35))))
        : discW;

      const r0 = buildDiscardRiver(seat0, 0, discW, discCols, highlightType, 'down');
      const r0MaxH = Math.max(24, midBottom - (compY + compassH + 6));
      const r0Scale = r0.height > r0MaxH ? r0MaxH / r0.height : 1;
      if (r0Scale < 1) r0.container.scale.set(r0Scale);
      r0.container.position.set(Math.round(cx - r0.width * r0Scale * 0.5), compY + compassH + 6);
      screenLayer.addChild(r0.container);

      if (match.playerCount === 4) {
        const rTop = buildDiscardRiver(match.seats[2], 2, discW, discCols, highlightType, 'up');
        const rTopMaxH = Math.max(24, compY - 6 - (midTop + 2));
        const rTopScale = rTop.height > rTopMaxH ? rTopMaxH / rTop.height : 1;
        if (rTopScale < 1) rTop.container.scale.set(rTopScale);
        rTop.container.position.set(
          Math.round(cx - rTop.width * rTopScale * 0.5),
          Math.max(midTop + 2, Math.round(compY - rTop.height * rTopScale - 6)),
        );
        screenLayer.addChild(rTop.container);
      }

      const sideGap = isPortrait ? 4 : 6;
      const rRight = buildDiscardRiver(match.seats[1], 1, sideDiscW, sideCols, highlightType, 'down');
      const rRightScale =
        isPortrait && rRight.width > portraitSideRoom ? portraitSideRoom / rRight.width : 1;
      if (rRightScale < 1) rRight.container.scale.set(rRightScale);
      const rRightH = rRight.height * rRightScale;
      const rRightY = Math.max(midTop + 2, Math.min(midBottom - rRightH - 2, Math.round(midCy - rRightH * 0.5)));
      rRight.container.position.set(compX + compassW + sideGap, rRightY);
      screenLayer.addChild(rRight.container);

      const rLeft = buildDiscardRiver(match.seats[leftSeatIdx], leftSeatIdx, sideDiscW, sideCols, highlightType, 'down');
      const rLeftScale =
        isPortrait && rLeft.width > portraitSideRoom ? portraitSideRoom / rLeft.width : 1;
      if (rLeftScale < 1) rLeft.container.scale.set(rLeftScale);
      const rLeftW = rLeft.width * rLeftScale;
      const rLeftH = rLeft.height * rLeftScale;
      const rLeftY = Math.max(midTop + 2, Math.min(midBottom - rLeftH - 2, Math.round(midCy - rLeftH * 0.5)));
      rLeft.container.position.set(
        Math.max(fieldX + portraitSideW + 4, Math.round(compX - rLeftW - sideGap)),
        rLeftY,
      );
      screenLayer.addChild(rLeft.container);

      if (topPlate) {
        const px = Math.round(cx - topPlate.width * 0.5);
        const py = playTopY;
        topPlate.container.position.set(px, py);
        screenLayer.addChild(topPlate.container);
        bubbleAnchors.set(2, {
          x: px + topPlate.width * 0.5,
          y: py + topPlate.height + 6,
          align: 'center',
          tailDir: 'up',
          tailTargetX: px + topPlate.width * 0.5,
          maxW: isPortrait ? 168 : 200,
        });
      }

      {
        const lSeat = match.seats[leftSeatIdx];
        const plate = buildOpponentPlate(
          lSeat,
          leftSeatIdx,
          isPortrait,
          true,
          highlightType,
          match.turnSeat === leftSeatIdx,
          portraitSideW,
        );
        const px = fieldX;
        const py = Math.max(midTop, Math.min(midBottom - plate.height, Math.round(midCy - plate.height * 0.5)));
        plate.container.position.set(px, py);
        screenLayer.addChild(plate.container);
        bubbleAnchors.set(leftSeatIdx, {
          x: px + plate.width + 8,
          y: py + 4,
          align: 'left',
          tailDir: 'left',
          tailTargetY: py + 24,
          maxW: isPortrait ? 156 : 200,
        });
      }

      {
        const rSeat = match.seats[1];
        const plate = buildOpponentPlate(
          rSeat,
          1,
          isPortrait,
          true,
          highlightType,
          match.turnSeat === 1,
          portraitSideW,
        );
        const px = fieldX + fieldW - plate.width;
        const py = Math.max(midTop, Math.min(midBottom - plate.height, Math.round(midCy - plate.height * 0.5)));
        plate.container.position.set(px, py);
        screenLayer.addChild(plate.container);
        bubbleAnchors.set(1, {
          x: px - 8,
          y: py + 4,
          align: 'right',
          tailDir: 'right',
          tailTargetY: py + 24,
          maxW: isPortrait ? 156 : 200,
        });
      }
    }

    // Render active speech bubbles above plates (clamped inside safe visible area)
    const bubbleClampMinY = topHudBottom + sc(4);
    const bubbleClampMaxY = statusBarY - sc(10);
    for (const [sIdx, sb] of speechBubbles.entries()) {
      if (sb.alpha <= 0) continue;
      const anchor = bubbleAnchors.get(sIdx);
      if (!anchor) continue;
      const bubble = buildSpeechBubble(
        sIdx,
        sb.text,
        anchor,
        isPortrait,
        bubbleClampMinY,
        bubbleClampMaxY,
        uiScale,
      );
      bubble.alpha = sb.alpha;
      screenLayer.addChild(bubble);
    }

    // 5. Human Player Status Bar (2D mode gets avatar + warm-wood bevel bar; 3D mode places player avatar badge after hand geometry)
    let sx = fieldX + sc(4);
    if (table3d) {
      // 3D mode player avatar plate & furiten badge are placed cleanly after handBaseX is computed
    } else {
      const stBg = new Graphics();
      stBg
        .roundRect(fieldX, statusBarY + 1.5, fieldW, statusBarH, sc(8))
        .fill({ color: 0x060402, alpha: 0.38 });
      stBg
        .roundRect(fieldX, statusBarY, fieldW, statusBarH, sc(8))
        .fill({ color: 0x241a12, alpha: 0.93 })
        .stroke({
          color: match.turnSeat === 0 ? MJ_PALETTE.goldBright : MJ_PALETTE.gold,
          width: match.turnSeat === 0 ? 1.8 : 1.2,
        });
      screenLayer.addChild(stBg);

      sx = fieldX + sc(6);
      const p0AvatarSize = Math.max(sc(20), statusBarH - sc(4));
      const p0Avatar = createPlayerAvatarFrame({
        size: p0AvatarSize,
        playerAvatarTexture,
        expression: seatExpressions.get(0) ?? 'smile',
        playerName: playerDisplayName(),
        shape: 'rounded',
        borderColor: match.turnSeat === 0 ? MJ_PALETTE.goldBright : MJ_PALETTE.gold,
        borderWidth: 1.6,
      });
      p0Avatar.position.set(sx, statusBarY + Math.round((statusBarH - p0AvatarSize) * 0.5));
      screenLayer.addChild(p0Avatar);
      sx += p0AvatarSize + sc(5);

      const p0Wind = createPill(
        windLabel(seat0.seatWind),
        seat0.seatWind === 0 ? MJ_PALETTE.crimsonDark : MJ_PALETTE.goldDark,
        MJ_PALETTE.goldBright,
        { borderColor: MJ_PALETTE.gold, fontSize: fs(11), height: sc(20), padX: sc(6) },
      );
      p0Wind.container.position.set(sx, statusBarY + Math.round((statusBarH - p0Wind.height) * 0.5));
      screenLayer.addChild(p0Wind.container);
      sx += p0Wind.width + sc(6);

      const youName = makeText(playerDisplayName(), fs(12), MJ_PALETTE.ivory, { bold: true });
      const maxYouNameW = Math.max(sc(40), Math.min(sc(130), Math.floor(fieldW * 0.28)));
      if (youName.width > maxYouNameW) youName.scale.set(maxYouNameW / youName.width);
      youName.position.set(sx, statusBarY + Math.round((statusBarH - youName.height) * 0.5));
      screenLayer.addChild(youName);
      sx += Math.ceil(youName.width) + sc(6);

      const p0Score = makeText(formatPoints(seat0.score), fs(12), MJ_PALETTE.goldBright, { bold: true });
      p0Score.position.set(sx, statusBarY + Math.round((statusBarH - p0Score.height) * 0.5));
      screenLayer.addChild(p0Score);
      sx += p0Score.width + sc(6);

      if (seat0.isRiichi) {
        const rp = createPill(t('mahjong.table.riichiBadge'), MJ_PALETTE.crimson, MJ_PALETTE.goldBright, {
          fontSize: fs(10),
          height: sc(19),
          padX: sc(6),
        });
        rp.container.position.set(sx, statusBarY + Math.round((statusBarH - rp.height) * 0.5));
        screenLayer.addChild(rp.container);
        sx += rp.width + sc(4);
      }
      if (seat0.furiten) {
        const fp = createPill(t('mahjong.table.furiten'), MJ_PALETTE.crimson, MJ_PALETTE.ivory, {
          borderColor: MJ_PALETTE.goldBright,
          fontSize: fs(10),
          height: sc(19),
          padX: sc(6),
        });
        fp.container.position.set(sx, statusBarY + Math.round((statusBarH - fp.height) * 0.5));
        screenLayer.addChild(fp.container);
        sx += fp.width + sc(4);
      }
      if (seat0.kita.length > 0) {
        const kp = createPill(
          `${t('mahjong.table.kita')}×${seat0.kita.length}`,
          MJ_PALETTE.cyan,
          MJ_PALETTE.ivory,
          { fontSize: fs(10), height: sc(19), padX: sc(5) },
        );
        kp.container.position.set(sx, statusBarY + Math.round((statusBarH - kp.height) * 0.5));
        screenLayer.addChild(kp.container);
        sx += kp.width + sc(4);
      }
    }

    // 6. Human Player Hand Row (+ Open Melds & Kita)
    const isHumanTurn = match.phase === 'awaiting_player_turn' && match.turnSeat === 0;
    const turnActions: PlayerTurnActions = isHumanTurn
      ? match.getPlayerTurnActions()
      : {
          canTsumo: false,
          riichiDiscards: [],
          ankanTypes: [],
          kakanTiles: [],
          canKita: false,
          canKyuushu: false,
          kuikaeDisallowed: [],
        };
    const riichiSet = new Set<TileType>(turnActions.riichiDiscards);
    const kuikaeSet = new Set<TileType>(turnActions.kuikaeDisallowed);

    const tileGap = handTileW >= sc(34) ? Math.max(2, sc(2)) : Math.max(1, sc(1));
    const drawnGap = Math.max(sc(8), Math.round(handTileW * 0.36));

    const isTileDiscardable = (tile: TileInstance, isDrawn: boolean): boolean => {
      if (!isHumanTurn) return false;
      if (riichiSelectMode) return riichiSet.has(tile.type);
      if (seat0.isRiichi) return isDrawn;
      return !kuikaeSet.has(tile.type);
    };

    // Tenpai indicator arrows above legal hand tiles that reach tenpai on discard
    const discardTenpaiMap: Map<TileType, WaitHint[]> | null =
      isHumanTurn && (!seat0.isRiichi || riichiSelectMode)
        ? match.getDiscardTenpaiHints(0, riichiSelectMode)
        : null;

    // Measure total hand (always reserving fixed right-side drawn slot) + optional inline melds width
    const closedRowW =
      closedHand.length > 0
        ? closedHand.length * handTileW + (closedHand.length - 1) * tileGap
        : 0;
    const closedTotalW = closedRowW + drawnGap + handTileW;

    const inlineMeldGap = sc(10);
    const totalBottomW = inlineMelds
      ? closedTotalW + (meldsTotalW > 0 ? inlineMeldGap + meldsTotalW : 0)
      : closedTotalW;
    const handBaseX = Math.round(fieldX + (fieldW - totalBottomW) * 0.5);

    // Build tedashi auto-sort animation moves if a tedashi discard just completed
    if (pendingTedashiSort !== null) {
      const pending = pendingTedashiSort;
      pendingTedashiSort = null;
      const moves = new Map<number, SortAnimMove>();
      for (let i = 0; i < closedHand.length; i++) {
        const tile = closedHand[i];
        const toX = handBaseX + i * (handTileW + tileGap);
        const fromX = pending.prevXMap.get(tile.id);
        if (fromX !== undefined && Math.abs(fromX - toX) > 0.5) {
          moves.set(tile.id, {
            fromX,
            toX,
            arc: tile.id === pending.insertedId,
          });
        }
      }
      if (moves.size > 0) {
        sortAnim = {
          startAt: pending.startAt,
          durationMs: 300,
          moves,
        };
        if (match.phase === 'playing') {
          aiNextStepAt = Math.max(aiNextStepAt, pending.startAt + 440);
        }
      } else {
        sortAnim = null;
      }
    }

    // Identify any arcing tile in active sortAnim so it renders above sibling hand tiles
    let activeArcTileId: number | null = null;
    if (sortAnim) {
      for (const [tid, mv] of sortAnim.moves.entries()) {
        if (mv.arc) {
          activeArcTileId = tid;
          break;
        }
      }
    }

    const handLayer = new Container();
    screenLayer.addChild(handLayer);
    const arcHolders: Container[] = [];

    const renderHandTile = (tile: TileInstance, x: number, isDrawn: boolean) => {
      const legal = isTileDiscardable(tile, isDrawn);
      const isSelected = selectedTileId === tile.id && legal;
      const isHovered = hoveredTileId === tile.id && legal && !isSelected;
      const tileLift = isSelected ? liftPx : isHovered ? Math.round(liftPx * 0.28) : 0;
      const y = handY - tileLift;

      const holder = new Container();
      holder.position.set(x, y);
      if (tile.id === activeArcTileId) {
        arcHolders.push(holder);
      } else {
        handLayer.addChild(holder);
      }

      handTileNodes.set(tile.id, {
        container: holder,
        baseX: x,
        baseY: y,
        isDrawn,
      });

      // Soft bottom drop shadow under a fully selected (floating) tile — no gold outline box
      if (isSelected) {
        const dropShadow = new Graphics();
        const shadowY = handTileH + Math.max(1, Math.round(liftPx * 0.22));
        dropShadow
          .roundRect(1, shadowY, handTileW - 2, Math.max(5, sc(7)), Math.max(3, sc(4)))
          .fill({ color: 0x050907, alpha: 0.16 });
        dropShadow
          .roundRect(3, shadowY + 1, handTileW - 6, Math.max(4, sc(5)), Math.max(2, sc(3)))
          .fill({ color: 0x050907, alpha: 0.28 });
        holder.addChild(dropShadow);
      }

      const { node } = createTileSprite(atlas, tile.type, tile.red, handTileW);
      holder.addChild(node);

      if (isDoraTile(tile)) {
        doraShimmers.push(
          attachDoraShimmer(holder, 0, 0, handTileW, handTileH, shimmerPhase.count++ * 0.18),
        );
      }

      // Dim illegal tiles (e.g. non-Riichi discards in riichiSelectMode, kuikae, or locked Riichi hand)
      if (isHumanTurn && !legal) {
        const dim = new Graphics();
        dim.roundRect(0, 0, handTileW, handTileH, Math.max(3, sc(4))).fill({ color: 0x0b0a08, alpha: 0.56 });
        holder.addChild(dim);
      }

      // Mahjong Soul style downward tenpai indicator arrow above legal discardable tenpai tiles
      if (legal && discardTenpaiMap) {
        const tileWaits = discardTenpaiMap.get(tile.type);
        if (tileWaits && tileWaits.length > 0) {
          const hasAnyYakuWait = tileWaits.some((w) => w.hasYaku);
          const arrow = new Graphics();
          const ax = handTileW * 0.5;
          const tipY = -Math.max(2, sc(3));
          const topArrowY = -Math.max(6, sc(8));
          const halfW = Math.max(3.5, 4.5 * uiScale);
          arrow.poly([ax - halfW, topArrowY, ax + halfW, topArrowY, ax, tipY], true);
          if (hasAnyYakuWait) {
            arrow
              .fill({ color: 0x52e09b, alpha: 0.96 })
              .stroke({ color: 0x0b4a2c, width: 1.2 });
          } else {
            arrow
              .fill({ color: 0x261a0c, alpha: 0.65 })
              .stroke({ color: 0xf0a842, width: 1.5 });
          }
          holder.addChild(arrow);
        }
      }

      if (legal) {
        holder.eventMode = 'static';
        holder.cursor = 'pointer';
        // Generous hitArea extending downward when lifted so pointer stays inside cleanly
        holder.hitArea = new Rectangle(-1, -4, handTileW + 2, handTileH + liftPx + 6);
        holder.on('pointerover', (ev: FederatedPointerEvent) => {
          if (ev.pointerType !== 'mouse') return;
          if (hoveredTileId !== tile.id) {
            hoveredTileId = tile.id;
            rebuildScreen();
            opts.markDirty();
          }
        });
        holder.on('pointerout', (ev: FederatedPointerEvent) => {
          if (ev.pointerType !== 'mouse') return;
          if (hoveredTileId === tile.id) {
            hoveredTileId = null;
            rebuildScreen();
            opts.markDirty();
          }
        });
        holder.on('pointertap', (ev: FederatedPointerEvent) => {
          ev.stopPropagation();
          if (selectedTileId === tile.id) {
            executePlayerDiscard(tile.id);
          } else {
            selectedTileId = tile.id;
            opts.playSfx?.('select');
            rebuildScreen();
            opts.markDirty();
          }
        });
      }
    };

    for (let i = 0; i < closedHand.length; i++) {
      renderHandTile(closedHand[i], handBaseX + i * (handTileW + tileGap), false);
    }
    if (seat0.drawnTile) {
      const drawnX = handBaseX + closedRowW + drawnGap;
      renderHandTile(seat0.drawnTile, drawnX, true);
    }
    for (let i = 0; i < arcHolders.length; i++) {
      handLayer.addChild(arcHolders[i]);
    }

    // Snapshot resting X positions for subsequent tedashi sort animations
    lastHandTileX.clear();
    for (const [id, ref] of handTileNodes.entries()) {
      lastHandTileX.set(id, ref.baseX);
    }

    // Immediately apply active draw/sort animation offsets so rebuildScreen() never flickers
    if (drawAnim || sortAnim) {
      applyHandAnimations(performance.now());
    }

    // Pre-build portrait 3D self seat plate so melds & floating action bars can avoid overlapping it
    let portraitPlayerPlateTopY: number | null = null;
    let portraitPlayerPlateRightX: number | null = null;
    let portraitSelfPlate: ReturnType<typeof build3DSeatPlate> | null = null;
    if (table3d && isPortrait) {
      const portraitSelfAvSize = Math.min(
        sc(52),
        Math.max(sc(40), Math.floor(fieldW * 0.19)),
        Math.max(sc(40), Math.floor(fieldH * 0.15)),
      );
      portraitSelfPlate = build3DSeatPlate(
        seat0,
        0,
        true,
        match.turnSeat === 0,
        uiScale,
        undefined,
        portraitSelfAvSize,
      );
      portraitPlayerPlateTopY = Math.max(
        playTopY + sc(4),
        statusBarY + statusBarH - portraitSelfPlate.height,
      );
      portraitPlayerPlateRightX = fieldX + portraitSelfPlate.width;
    }

    // Render Human Open Melds & Kita
    let meldTopY: number | null = null;
    if (meldsTotalW > 0) {
      let mx = inlineMelds ? handBaseX + closedTotalW + inlineMeldGap : fieldX + fieldW - meldsTotalW;
      let myBase = inlineMelds ? handY + handTileH : statusBarY - sc(6);
      if (
        !inlineMelds &&
        portraitPlayerPlateTopY !== null &&
        portraitPlayerPlateRightX !== null &&
        mx < portraitPlayerPlateRightX + sc(6)
      ) {
        myBase = Math.min(myBase, portraitPlayerPlateTopY - sc(4));
      }
      for (const m of builtMelds) {
        const topY = myBase - m.height;
        if (meldTopY === null || topY < meldTopY) meldTopY = topY;
        m.container.position.set(mx, topY);
        screenLayer.addChild(m.container);
        mx += m.width + meldGap;
      }
      for (const kt of seat0.kita) {
        const spr = createTileSprite(atlas, kt.type, kt.red, kitaTileW);
        const topY = myBase - spr.visualH;
        if (meldTopY === null || topY < meldTopY) meldTopY = topY;
        spr.node.position.set(mx, topY);
        screenLayer.addChild(spr.node);
        if (isDoraTile(kt)) {
          doraShimmers.push(
            attachDoraShimmer(
              screenLayer,
              mx,
              topY,
              spr.visualW,
              spr.visualH,
              shimmerPhase.count++ * 0.18,
            ),
          );
        }
        mx += spr.visualW + 1;
      }
    }

    // 6a. 3D Mode Player Manor Avatar (portrait uses shared 3D seat plate above-left of hand; landscape places beside hand / status bar)
    if (table3d) {
      if (isPortrait && portraitSelfPlate && portraitPlayerPlateTopY !== null) {
        const px = fieldX;
        const py = portraitPlayerPlateTopY;
        portraitSelfPlate.container.position.set(px, py);
        screenLayer.addChild(portraitSelfPlate.container);
        sx = px + portraitSelfPlate.width + sc(6);
      } else {
        const leftPocketW = handBaseX - (fieldX + sc(6));
        const isPlayerTurn = match.turnSeat === 0;
        if (leftPocketW >= sc(56)) {
          // Minimalist manor emblem + clean single-line name anchored bottom-left beside hand
          const yName = makeText(playerDisplayName(), fs(13.5), MJ_PALETTE.ivory, {
            bold: true,
            anchorX: 0.5,
            strokeColor: 0x120b05,
            strokeWidth: 2.5,
          });
          const maxNW = Math.max(sc(36), leftPocketW - sc(6));
          if (yName.width > maxNW) yName.scale.set(maxNW / yName.width);
          const nameGap = Math.max(2, sc(3));
          const maxAvHByStatusBar = Math.max(
            sc(36),
            safeBottom - sc(2) - (statusBarY + statusBarH + sc(2)) - nameGap - Math.ceil(yName.height),
          );
          const avatarSize = Math.min(
            sc(68),
            leftPocketW - sc(6),
            Math.max(sc(42), Math.round(handTileH * 1.05)),
            maxAvHByStatusBar,
          );
          const slotW = Math.min(leftPocketW - sc(4), Math.max(avatarSize + sc(6), Math.ceil(yName.width) + sc(6)));
          const totalH = avatarSize + nameGap + Math.ceil(yName.height);
          const avatarX = fieldX + Math.round((slotW - avatarSize) * 0.5);
          const avatarY = safeBottom - totalH - sc(2);
          const acx = avatarX + avatarSize * 0.5;
          const avatarR = Math.round(avatarSize * 0.22);

          const avatarShadow = new Graphics();
          avatarShadow
            .roundRect(avatarX, avatarY + 2, avatarSize, avatarSize, avatarR)
            .fill({ color: 0x060b08, alpha: 0.36 });
          screenLayer.addChild(avatarShadow);

          if (isPlayerTurn) {
            const pad = Math.max(2, sc(2.5));
            const turnGlow = new Graphics();
            turnGlow
              .roundRect(avatarX - pad, avatarY - pad, avatarSize + pad * 2, avatarSize + pad * 2, avatarR + pad)
              .stroke({ color: MJ_PALETTE.goldBright, width: 2.2, alpha: 0.85 });
            screenLayer.addChild(turnGlow);
            pulseNodes.push(turnGlow);
          }

          const pAvatar = createPlayerAvatarFrame({
            size: avatarSize,
            playerAvatarTexture,
            expression: seatExpressions.get(0) ?? 'smile',
            playerName: playerDisplayName(),
            shape: 'rounded',
            borderColor: isPlayerTurn ? MJ_PALETTE.goldBright : MJ_PALETTE.warmBorder,
            borderWidth: 2.1,
          });
          pAvatar.position.set(avatarX, avatarY);
          screenLayer.addChild(pAvatar);

          yName.position.set(acx, avatarY + avatarSize + nameGap);
          screenLayer.addChild(yName);
        } else {
          // Compact rounded-square player avatar + name on statusBarY left (tight landscape width)
          const pAvatarSize = Math.max(sc(26), statusBarH + sc(2));
          const ax = fieldX;
          const ay = statusBarY + Math.round((statusBarH - pAvatarSize) * 0.5);
          const pAvatarR = Math.round(pAvatarSize * 0.22);

          const avatarShadow = new Graphics();
          avatarShadow
            .roundRect(ax, ay + 1.5, pAvatarSize, pAvatarSize, pAvatarR)
            .fill({ color: 0x060b08, alpha: 0.34 });
          screenLayer.addChild(avatarShadow);

          if (isPlayerTurn) {
            const pad = Math.max(1.5, sc(2));
            const turnGlow = new Graphics();
            turnGlow
              .roundRect(ax - pad, ay - pad, pAvatarSize + pad * 2, pAvatarSize + pad * 2, pAvatarR + pad)
              .stroke({ color: MJ_PALETTE.goldBright, width: 1.8, alpha: 0.85 });
            screenLayer.addChild(turnGlow);
            pulseNodes.push(turnGlow);
          }

          const pAvatar = createPlayerAvatarFrame({
            size: pAvatarSize,
            playerAvatarTexture,
            expression: seatExpressions.get(0) ?? 'smile',
            playerName: playerDisplayName(),
            shape: 'rounded',
            borderColor: isPlayerTurn ? MJ_PALETTE.goldBright : MJ_PALETTE.warmBorder,
            borderWidth: 1.8,
          });
          pAvatar.position.set(ax, ay);
          screenLayer.addChild(pAvatar);

          const yName = makeText(playerDisplayName(), fs(12), MJ_PALETTE.ivory, {
            bold: true,
            strokeColor: 0x120b05,
            strokeWidth: 2.5,
          });
          const maxNW = Math.max(sc(24), Math.floor(fieldW * 0.28));
          if (yName.width > maxNW) yName.scale.set(maxNW / yName.width);
          yName.position.set(ax + pAvatarSize + sc(5), statusBarY + Math.round((statusBarH - yName.height) * 0.5));
          screenLayer.addChild(yName);

          sx = ax + pAvatarSize + sc(5) + Math.ceil(yName.width) + sc(8);
        }
      }

      if (seat0.furiten) {
        const fp = createPill(t('mahjong.table.furiten'), MJ_PALETTE.crimson, MJ_PALETTE.ivory, {
          borderColor: MJ_PALETTE.goldBright,
          fontSize: fs(10),
          height: sc(20),
          padX: sc(8),
        });
        fp.container.position.set(sx, statusBarY + Math.round((statusBarH - fp.height) * 0.5));
        screenLayer.addChild(fp.container);
        sx += fp.width + sc(6);
      }
    }

    // 6b. QoL Auto Toggles (autoWin / autoNoCall / autoTsumogiri) — persistent on tableControlsLayer
    // Prefer bottom-right corner beside player hand whenever space permits; otherwise fall back to status bar right.
    const toggleDefs: readonly [
      { label: string; active: boolean },
      { label: string; active: boolean },
      { label: string; active: boolean },
    ] = [
      { label: t('mahjong.table.autoWin'), active: autoWin },
      { label: t('mahjong.table.autoNoCall'), active: autoNoCall },
      { label: t('mahjong.table.autoTsumogiri'), active: autoTsumogiri },
    ];

    const toggleFont = fs(isPortrait ? 9.5 : table3d ? 10.5 : 10);
    const pillH = sc(table3d ? 22 : 20);
    const pillGap = sc(4);
    const maxToggleW = sc(table3d ? (isPortrait ? 78 : 96) : isPortrait ? 68 : 88);
    const dotReserve = sc(12);
    const toggleWidths = toggleDefs.map((item) => {
      const probe = makeText(item.label, toggleFont, 0xede0cc, { bold: true });
      const tw = Math.min(maxToggleW, Math.ceil(probe.width + dotReserve + sc(table3d ? 16 : 12)));
      probe.destroy();
      return tw;
    });
    const maxPillW = Math.max(...toggleWidths);
    const totalToggleRowW = toggleWidths.reduce((a, b) => a + b, 0) + pillGap * (toggleDefs.length - 1);
    const stackedToggleH = toggleDefs.length * pillH + (toggleDefs.length - 1) * pillGap;

    const toggleDotX = sc(9);
    const toggleDotR = Math.max(2.5, sc(3));
    const toggleTextStartX = sc(16);
    const toggleTextPadRight = sc(6);
    const toggleRadius = Math.round(pillH * 0.5);
    const halfPillGap = Math.floor(pillGap * 0.5);

    const toggleSpecs: [AutoToggleSpec, AutoToggleSpec, AutoToggleSpec] = [
      {
        visible: false,
        x: 0,
        y: 0,
        width: 0,
        height: pillH,
        radius: toggleRadius,
        label: toggleDefs[0].label,
        fontSize: toggleFont,
        active: toggleDefs[0].active,
        skinTexture: getArtTexture(
          toggleDefs[0].active
            ? 'art/mahjong/table-btn-active.webp'
            : 'art/mahjong/table-btn-walnut.webp',
        ),
        dotX: toggleDotX,
        dotR: toggleDotR,
        textStartX: toggleTextStartX,
        textPadRight: toggleTextPadRight,
        hitPadLeft: 0,
        hitPadRight: 0,
        hitPadTop: 0,
        hitPadBottom: 0,
      },
      {
        visible: false,
        x: 0,
        y: 0,
        width: 0,
        height: pillH,
        radius: toggleRadius,
        label: toggleDefs[1].label,
        fontSize: toggleFont,
        active: toggleDefs[1].active,
        skinTexture: getArtTexture(
          toggleDefs[1].active
            ? 'art/mahjong/table-btn-active.webp'
            : 'art/mahjong/table-btn-walnut.webp',
        ),
        dotX: toggleDotX,
        dotR: toggleDotR,
        textStartX: toggleTextStartX,
        textPadRight: toggleTextPadRight,
        hitPadLeft: 0,
        hitPadRight: 0,
        hitPadTop: 0,
        hitPadBottom: 0,
      },
      {
        visible: false,
        x: 0,
        y: 0,
        width: 0,
        height: pillH,
        radius: toggleRadius,
        label: toggleDefs[2].label,
        fontSize: toggleFont,
        active: toggleDefs[2].active,
        skinTexture: getArtTexture(
          toggleDefs[2].active
            ? 'art/mahjong/table-btn-active.webp'
            : 'art/mahjong/table-btn-walnut.webp',
        ),
        dotX: toggleDotX,
        dotR: toggleDotR,
        textStartX: toggleTextStartX,
        textPadRight: toggleTextPadRight,
        hitPadLeft: 0,
        hitPadRight: 0,
        hitPadTop: 0,
        hitPadBottom: 0,
      },
    ];

    const handRowRightX = handBaseX + totalBottomW;
    const rightEdgeX = W - inset.right - sc(8);
    const availRightW = rightEdgeX - (handRowRightX + sc(10));
    let autoToggleBounds: { x: number; y: number; w: number; h: number } | null = null;

    if (availRightW >= maxPillW) {
      if (availRightW >= totalToggleRowW && handTileH < stackedToggleH) {
        // Single horizontal row anchored to bottom-right beside hand
        const rowY = handY + handTileH - pillH;
        const padY = Math.max(2, sc(3));
        let rx = rightEdgeX;
        for (let i = toggleDefs.length - 1; i >= 0; i--) {
          const tw = toggleWidths[i];
          rx -= tw;
          const sp = toggleSpecs[i];
          sp.visible = true;
          sp.x = rx;
          sp.y = rowY;
          sp.width = tw;
          sp.hitPadLeft = halfPillGap;
          sp.hitPadRight = halfPillGap;
          sp.hitPadTop = padY;
          sp.hitPadBottom = padY;
          rx -= pillGap;
        }
        autoToggleBounds = { x: rightEdgeX - totalToggleRowW, y: rowY, w: totalToggleRowW, h: pillH };
      } else {
        // Compact 3-row vertical stack anchored to bottom-right beside hand
        const stackW = Math.min(availRightW, maxPillW);
        const stackX = rightEdgeX - stackW;
        const stackTopY = handY + handTileH - stackedToggleH;
        const padX = Math.max(2, sc(3));
        for (let i = 0; i < toggleDefs.length; i++) {
          const sp = toggleSpecs[i];
          sp.visible = true;
          sp.x = stackX;
          sp.y = stackTopY + i * (pillH + pillGap);
          sp.width = stackW;
          sp.hitPadLeft = padX;
          sp.hitPadRight = padX;
          sp.hitPadTop = halfPillGap;
          sp.hitPadBottom = halfPillGap;
        }
        autoToggleBounds = { x: stackX, y: stackTopY, w: stackW, h: stackedToggleH };
      }
    } else {
      // Fallback: place on right side of status bar when bottom-right lacks space (e.g. narrow portrait)
      let tx = fieldX + fieldW - sc(4);
      const toggleBtnY = statusBarY + Math.round((statusBarH - pillH) * 0.5);
      const padY = Math.max(1, sc(2));
      for (let i = toggleDefs.length - 1; i >= 0; i--) {
        const tw = toggleWidths[i];
        if (tx - tw < sx + sc(4)) break;
        tx -= tw;
        const sp = toggleSpecs[i];
        sp.visible = true;
        sp.x = tx;
        sp.y = toggleBtnY;
        sp.width = tw;
        sp.hitPadLeft = halfPillGap;
        sp.hitPadRight = halfPillGap;
        sp.hitPadTop = padY;
        sp.hitPadBottom = padY;
        tx -= pillGap;
      }
    }

    syncAutoToggleControls(toggleSpecs);
    tableControlsNeedTextRefresh = false;

    // 7. Mahjong Soul Style Tenpai UI:
    // - Mode A: Floating "听 · 共N枚" Hold-to-View Button -> Top-layer popup directly above button (tenpaiPopupLayer)
    // - Mode B: Discard-preview wait card above player's hand while choosing a tile to discard (screenLayer)
    const canShowCurrentTenpai =
      (!isHumanTurn || seat0.isRiichi) &&
      match.phase !== 'round_end' &&
      match.phase !== 'match_end';
    const currentWaitHints: WaitHint[] = canShowCurrentTenpai
      ? match.getCurrentWaitHints(0)
      : [];

    const activePreviewId = selectedTileId ?? hoveredTileId;
    const discardPreviewHints: WaitHint[] =
      isHumanTurn && activePreviewId !== null
        ? match.getWaitHintsForDiscard(0, activePreviewId, riichiSelectMode)
        : [];

    let floatBarBottomY = statusBarY - sc(8);
    if (!inlineMelds && meldsTotalW > 0) {
      floatBarBottomY -= Math.round(meldTileW / MAHJONG_TILE_RATIO) + sc(6);
      if (meldTopY !== null) {
        floatBarBottomY = Math.min(floatBarBottomY, meldTopY - sc(6));
      }
    }
    if (portraitPlayerPlateTopY !== null) {
      floatBarBottomY = Math.min(floatBarBottomY, portraitPlayerPlateTopY - sc(6));
    }

    // Persistent floating "听 · 共N枚" badge button above-right of status bar (hold to view waits, release to hide)
    let tenpaiBtnBounds: { x: number; y: number; w: number; h: number } | null = null;
    if (canShowCurrentTenpai && currentWaitHints.length > 0) {
      const totalCurRem = currentWaitHints.reduce((acc, h) => acc + h.remaining, 0);
      const curAnyFuriten = currentWaitHints.some((h) => h.furiten);
      const badgeLabel = `${t('mahjong.table.tenpaiBadge')} · ${t('mahjong.table.waitTotal', { n: totalCurRem })}`;
      const tbFont = fs(isPortrait ? 10 : 11);
      const probe = makeText(badgeLabel, tbFont, MJ_PALETTE.goldBright, { bold: true });
      const tbW = Math.min(Math.max(sc(88), Math.floor(fieldW * 0.48)), Math.ceil(probe.width + sc(18)));
      probe.destroy();
      const tbH = sc(24);
      const tbX = fieldX + fieldW - tbW;
      let tbY = floatBarBottomY - tbH;
      if (
        autoToggleBounds !== null &&
        tbX + tbW > autoToggleBounds.x - sc(4) &&
        tbY + tbH > autoToggleBounds.y - sc(6)
      ) {
        tbY = autoToggleBounds.y - sc(6) - tbH;
      }

      tenpaiBtnBounds = { x: tbX, y: tbY, w: tbW, h: tbH };
      tenpaiHoldContext = {
        btnBounds: tenpaiBtnBounds,
        waitHints: currentWaitHints,
      };
      syncTenpaiHoldButton({
        x: tbX,
        y: tbY,
        width: tbW,
        height: tbH,
        label: badgeLabel,
        fontSize: tbFont,
        furiten: curAnyFuriten,
      });
      if (tenpaiPanelOpen) {
        syncTenpaiHoldPopup();
      } else if (tenpaiPopupLayer.children.length > 0) {
        clearTenpaiHoldPopupLayer();
      }
    } else {
      tenpaiHoldContext = null;
      hideTenpaiHoldButton();
      if (
        tenpaiPanelOpen ||
        tenpaiHoldPointerId !== null ||
        tenpaiPopupLayer.children.length > 0
      ) {
        hideTenpaiHoldPopup(false);
      }
    }

    if (discardPreviewHints.length > 0 && comboPicker === null) {
      const panelBottomY = tenpaiBtnBounds
        ? Math.min(floatBarBottomY, tenpaiBtnBounds.y - sc(6))
        : floatBarBottomY;
      const previewCardBounds = renderTenpaiWaitCard({
        targetLayer: screenLayer,
        waitHints: discardPreviewHints,
        isDoraTileType,
        shimmerOut: doraShimmers,
        shimmerPhase,
        maxWidth: fieldW,
        anchor: {
          kind: 'centeredAboveHand',
          fieldX,
          fieldW,
          bottomY: panelBottomY,
          minY: playTopY + sc(4),
        },
        interactiveBg: true,
      });
      floatBarBottomY = previewCardBounds.y - sc(8);
    }

    // 8. Riichi Selection Banner OR Contextual Action Call Bar
    // Centered directly above the player's own closed hand so calls are never missed.
    const handCenterX = handBaseX + closedTotalW * 0.5;
    const centerAboveHandX = (barW: number): number => {
      const minX = fieldX + sc(4);
      const maxX = Math.max(minX, fieldX + fieldW - barW - sc(4));
      return Math.max(minX, Math.min(maxX, Math.round(handCenterX - barW * 0.5)));
    };

    if (riichiSelectMode && isHumanTurn) {
      const banH = sc(42);
      const banW = Math.min(sc(340), fieldW - sc(8));
      const banX = centerAboveHandX(banW);
      const collidesTenpaiBtn =
        tenpaiBtnBounds !== null &&
        floatBarBottomY > tenpaiBtnBounds.y - sc(6) &&
        banX + banW > tenpaiBtnBounds.x - sc(6) &&
        banX < tenpaiBtnBounds.x + tenpaiBtnBounds.w + sc(6);
      const banY = Math.max(
        playTopY + sc(4),
        (collidesTenpaiBtn ? tenpaiBtnBounds!.y - sc(6) : floatBarBottomY) - banH,
      );

      const bg = new Graphics();
      bg.roundRect(banX, banY, banW, banH, sc(12))
        .fill({ color: MJ_PALETTE.crimsonDark, alpha: 0.95 })
        .stroke({ color: MJ_PALETTE.goldBright, width: 1.8 });
      screenLayer.addChild(bg);

      const cancelW = sc(72);
      const cancelH = sc(30);
      const prompt = makeText(t('mahjong.table.selectRiichiTile'), fs(13), MJ_PALETTE.goldBright, { bold: true });
      const maxPromptW = Math.max(sc(80), banW - cancelW - sc(30));
      if (prompt.width > maxPromptW) prompt.scale.set(maxPromptW / prompt.width);
      prompt.position.set(banX + sc(14), banY + Math.round((banH - prompt.height) * 0.5));
      screenLayer.addChild(prompt);

      const cancelBtn = createButton({
        width: cancelW,
        height: cancelH,
        label: t('mahjong.actions.cancel'),
        bgColor: 0x2b1d14,
        bgHoverColor: 0x3a281c,
        lipColor: 0x170f0a,
        borderColor: 0x9e7d4b,
        borderWidth: 1.2,
        textColor: 0xfff5e4,
        fontSize: fs(12),
        radius: Math.round(cancelH * 0.5),
        onTap: () => {
          riichiSelectMode = false;
          selectedTileId = null;
          rebuildScreen();
          opts.markDirty();
        },
        markDirty: opts.markDirty,
      });
      cancelBtn.position.set(banX + banW - cancelW - sc(8), banY + Math.round((banH - cancelH) * 0.5));
      screenLayer.addChild(cancelBtn);
    } else if (match.phase === 'awaiting_player_turn' || match.phase === 'awaiting_player_reaction') {
      type ActionSpec = {
        label: string;
        bgColor: number;
        bgHoverColor: number;
        lipColor: number;
        borderColor: number;
        onTap: () => void;
      };
      const actions: ActionSpec[] = [];

      if (match.phase === 'awaiting_player_turn') {
        if (turnActions.canTsumo) {
          actions.push({
            label: t('mahjong.actions.tsumo'),
            bgColor: 0x8f2420,
            bgHoverColor: 0xa62d28,
            lipColor: 0x5c1310,
            borderColor: 0xe6b65c,
            onTap: () => {
              const now = performance.now();
              handleMatchEvent(match!.playerTsumo(), now);
            },
          });
        }
        if (turnActions.riichiDiscards.length > 0) {
          actions.push({
            label: t('mahjong.actions.riichi'),
            bgColor: 0x8f2420,
            bgHoverColor: 0xa62d28,
            lipColor: 0x5c1310,
            borderColor: 0xe6b65c,
            onTap: () => {
              riichiSelectMode = true;
              selectedTileId = null;
              comboPicker = null;
              rebuildScreen();
              opts.markDirty();
            },
          });
        }
        const kanOpts: Array<
          | { kind: 'ankan'; type: TileType }
          | { kind: 'kakan'; tile: TileInstance }
        > = [
          ...turnActions.ankanTypes.map((type) => ({ kind: 'ankan' as const, type })),
          ...turnActions.kakanTiles.map((tile) => ({ kind: 'kakan' as const, tile })),
        ];
        if (kanOpts.length > 0) {
          actions.push({
            label: t('mahjong.actions.kan'),
            bgColor: 0x4e2d73,
            bgHoverColor: 0x60388c,
            lipColor: 0x321c4a,
            borderColor: 0x9e7d4b,
            onTap: () => {
              if (kanOpts.length === 1) {
                const only = kanOpts[0];
                const now = performance.now();
                handleMatchEvent(
                  only.kind === 'ankan' ? match!.playerAnkan(only.type) : match!.playerKakan(only.tile.id),
                  now,
                );
              } else {
                comboPicker = { kind: 'kan', options: kanOpts };
                rebuildScreen();
                opts.markDirty();
              }
            },
          });
        }
        if (turnActions.canKita) {
          actions.push({
            label: t('mahjong.actions.kita'),
            bgColor: 0x1b5c73,
            bgHoverColor: 0x23708c,
            lipColor: 0x103b4a,
            borderColor: 0x9e7d4b,
            onTap: () => {
              const now = performance.now();
              handleMatchEvent(match!.playerKita(), now);
            },
          });
        }
        if (turnActions.canKyuushu) {
          actions.push({
            label: t('mahjong.actions.kyuushu'),
            bgColor: 0x7a541b,
            bgHoverColor: 0x916522,
            lipColor: 0x4d330e,
            borderColor: 0xdba544,
            onTap: () => {
              const now = performance.now();
              handleMatchEvent(match!.playerKyuushu(), now);
            },
          });
        }
      } else if (match.phase === 'awaiting_player_reaction') {
        const react: PlayerReactionActions | null = match.getPlayerReactionActions();
        if (react) {
          if (react.canRon) {
            actions.push({
              label: t('mahjong.actions.ron'),
              bgColor: 0x8f2420,
              bgHoverColor: 0xa62d28,
              lipColor: 0x5c1310,
              borderColor: 0xe6b65c,
              onTap: () => {
                const now = performance.now();
                handleMatchEvent(match!.playerRon(), now);
              },
            });
          }
          if (react.canPon) {
            actions.push({
              label: t('mahjong.actions.pon'),
              bgColor: 0x1f4978,
              bgHoverColor: 0x285a91,
              lipColor: 0x132e4d,
              borderColor: 0x9e7d4b,
              onTap: () => {
                if (react.ponCombos.length <= 1) {
                  const now = performance.now();
                  handleMatchEvent(
                    match!.playerPon(react.ponCombos[0]?.map((x) => x.id)),
                    now,
                  );
                } else {
                  comboPicker = { kind: 'pon', targetTile: react.targetTile, combos: react.ponCombos };
                  rebuildScreen();
                  opts.markDirty();
                }
              },
            });
          }
          if (react.chiCombos.length > 0) {
            actions.push({
              label: t('mahjong.actions.chi'),
              bgColor: 0x195e4c,
              bgHoverColor: 0x21735e,
              lipColor: 0x0f3d31,
              borderColor: 0x9e7d4b,
              onTap: () => {
                if (react.chiCombos.length === 1) {
                  const now = performance.now();
                  handleMatchEvent(
                    match!.playerChi(react.chiCombos[0].map((x) => x.id)),
                    now,
                  );
                } else {
                  comboPicker = { kind: 'chi', targetTile: react.targetTile, combos: react.chiCombos };
                  rebuildScreen();
                  opts.markDirty();
                }
              },
            });
          }
          if (react.canDaiminkan) {
            actions.push({
              label: t('mahjong.actions.kan'),
              bgColor: 0x4e2d73,
              bgHoverColor: 0x60388c,
              lipColor: 0x321c4a,
              borderColor: 0x9e7d4b,
              onTap: () => {
                const now = performance.now();
                handleMatchEvent(match!.playerDaiminkan(), now);
              },
            });
          }
          actions.push({
            label: t('mahjong.actions.pass'),
            bgColor: 0x2b1d14,
            bgHoverColor: 0x3a281c,
            lipColor: 0x170f0a,
            borderColor: 0x9e7d4b,
            onTap: () => {
              const now = performance.now();
              handleMatchEvent(match!.playerPassReaction(), now);
            },
          });
        }
      }

      if (actions.length > 0) {
        const btnH = sc(40);
        const btnGap = sc(8);
        const barPadX = sc(10);
        const barPadY = sc(6);
        const maxBtnW = sc(isPortrait ? 72 : 88);
        const availRowW = Math.max(sc(120), fieldW - sc(8) - barPadX * 2);
        const btnW = Math.min(maxBtnW, Math.floor((availRowW - btnGap * (actions.length - 1)) / actions.length));
        const totalRowW = actions.length * btnW + (actions.length - 1) * btnGap;
        const capsuleW = totalRowW + barPadX * 2;
        const capsuleH = btnH + barPadY * 2;
        const capsuleX = centerAboveHandX(capsuleW);
        const collidesTenpaiBtn =
          tenpaiBtnBounds !== null &&
          floatBarBottomY > tenpaiBtnBounds.y - sc(6) &&
          capsuleX + capsuleW > tenpaiBtnBounds.x - sc(6) &&
          capsuleX < tenpaiBtnBounds.x + tenpaiBtnBounds.w + sc(6);
        const barBottomY = collidesTenpaiBtn ? tenpaiBtnBounds!.y - sc(6) : floatBarBottomY;
        const capsuleY = Math.max(playTopY + sc(4), barBottomY - capsuleH);

        // Deep walnut & warm brass capsule backdrop (Ref Image 4)
        const barRadius = Math.round(capsuleH * 0.5);
        const capsuleBg = new Graphics();
        capsuleBg
          .roundRect(capsuleX, capsuleY + sc(3), capsuleW, capsuleH, barRadius)
          .fill({ color: 0x050302, alpha: 0.48 });
        capsuleBg
          .roundRect(capsuleX, capsuleY, capsuleW, capsuleH, barRadius)
          .fill({ color: 0x231710, alpha: 0.94 })
          .stroke({ color: 0x9e7d4b, width: 1.5, alpha: 0.94 });
        capsuleBg.eventMode = 'static';
        capsuleBg.hitArea = new Rectangle(capsuleX, capsuleY, capsuleW, capsuleH);
        capsuleBg.on('pointertap', (ev: FederatedPointerEvent) => {
          ev.stopPropagation();
        });
        screenLayer.addChild(capsuleBg);

        const startX = capsuleX + barPadX;
        const barY = capsuleY + barPadY;
        const actRadius = Math.round(btnH * 0.48);
        const actionSealTex = getArtTexture('art/mahjong/action-seal.webp');
        actions.forEach((act, idx) => {
          const btn = createButton({
            width: btnW,
            height: btnH,
            label: act.label,
            sealTexture: actionSealTex,
            bgColor: act.bgColor,
            bgHoverColor: act.bgHoverColor,
            lipColor: act.lipColor,
            borderColor: act.borderColor,
            borderWidth: 1.3,
            textColor: 0xfff8eb,
            fontSize: fs(isPortrait ? 13 : 15),
            radius: actRadius,
            bold: true,
            onTap: act.onTap,
            markDirty: opts.markDirty,
          });
          btn.position.set(startX + idx * (btnW + btnGap), barY);
          screenLayer.addChild(btn);
        });

        floatBarBottomY = capsuleY - sc(8);
      }
    }

    // 9. Inline Combo Picker (for multiple Chi / Pon / Kan options)
    if (comboPicker !== null) {
      const cTileW = sc(isPortrait ? 26 : 32);
      const cTileH = Math.round(cTileW / MAHJONG_TILE_RATIO);
      const choicePad = sc(8);
      const choiceGap = sc(8);
      const choiceTileGap = Math.max(2, sc(2));
      const choiceTilesCount = comboPicker.kind === 'kan' ? 4 : 3;
      const choiceW = choiceTilesCount * (cTileW + choiceTileGap) + choicePad * 2;
      const choiceH = cTileH + sc(14);
      const count = comboPicker.kind === 'kan' ? comboPicker.options.length : comboPicker.combos.length;

      const cancelW = sc(68);
      const cancelH = sc(32);
      const panelW = Math.min(fieldW - sc(8), count * (choiceW + choiceGap) + cancelW + sc(24));
      const panelH = choiceH + sc(34);
      const px = centerAboveHandX(panelW);
      const collidesTenpaiBtn =
        tenpaiBtnBounds !== null &&
        floatBarBottomY > tenpaiBtnBounds.y - sc(6) &&
        px + panelW > tenpaiBtnBounds.x - sc(6) &&
        px < tenpaiBtnBounds.x + tenpaiBtnBounds.w + sc(6);
      const py = Math.max(
        playTopY + sc(4),
        (collidesTenpaiBtn ? tenpaiBtnBounds!.y - sc(6) : floatBarBottomY) - panelH,
      );

      const pBg = new Graphics();
      pBg
        .roundRect(px, py, panelW, panelH, sc(12))
        .fill({ color: MJ_PALETTE.panelBg, alpha: 0.96 })
        .stroke({ color: MJ_PALETTE.goldBright, width: 1.8 });
      pBg.eventMode = 'static';
      pBg.hitArea = new Rectangle(px, py, panelW, panelH);
      pBg.on('pointertap', (ev: FederatedPointerEvent) => {
        ev.stopPropagation();
      });
      screenLayer.addChild(pBg);

      const headerLbl = makeText(t('mahjong.table.chooseMeld'), fs(12), MJ_PALETTE.goldBright, { bold: true });
      headerLbl.position.set(px + sc(12), py + sc(7));
      screenLayer.addChild(headerLbl);

      let cxOpt = px + sc(10);
      const cyOpt = py + sc(26);

      if (comboPicker.kind === 'chi' || comboPicker.kind === 'pon') {
        const pickerKind = comboPicker.kind;
        const target = comboPicker.targetTile;
        for (const combo of comboPicker.combos) {
          const previewTiles = sortTiles([target, ...combo]);
          const optBtn = new Container();
          optBtn.position.set(cxOpt, cyOpt);
          optBtn.eventMode = 'static';
          optBtn.cursor = 'pointer';
          optBtn.hitArea = new Rectangle(0, 0, choiceW, choiceH);
          const obg = new Graphics();
          obg
            .roundRect(0, 0, choiceW, choiceH, sc(8))
            .fill({ color: MJ_PALETTE.panelCard })
            .stroke({ color: MJ_PALETTE.gold, width: 1.4 });
          optBtn.addChild(obg);
          previewTiles.forEach((pt, idx) => {
            const spr = createTileSprite(atlas, pt.type, pt.red, cTileW);
            spr.node.position.set(choicePad + idx * (cTileW + choiceTileGap), sc(7));
            optBtn.addChild(spr.node);
          });
          optBtn.on('pointertap', (ev: FederatedPointerEvent) => {
            ev.stopPropagation();
            const now = performance.now();
            const ids = combo.map((x) => x.id);
            handleMatchEvent(pickerKind === 'chi' ? match!.playerChi(ids) : match!.playerPon(ids), now);
          });
          screenLayer.addChild(optBtn);
          cxOpt += choiceW + choiceGap;
        }
      } else {
        for (const kOpt of comboPicker.options) {
          const kType = kOpt.kind === 'ankan' ? kOpt.type : kOpt.tile.type;
          const optBtn = new Container();
          optBtn.position.set(cxOpt, cyOpt);
          optBtn.eventMode = 'static';
          optBtn.cursor = 'pointer';
          optBtn.hitArea = new Rectangle(0, 0, choiceW, choiceH);
          const obg = new Graphics();
          obg
            .roundRect(0, 0, choiceW, choiceH, sc(8))
            .fill({ color: MJ_PALETTE.panelCard })
            .stroke({ color: MJ_PALETTE.gold, width: 1.4 });
          optBtn.addChild(obg);
          for (let i = 0; i < 4; i++) {
            const spr = createTileSprite(atlas, kType, false, cTileW);
            spr.node.position.set(choicePad + i * (cTileW + choiceTileGap), sc(7));
            optBtn.addChild(spr.node);
          }
          optBtn.on('pointertap', (ev: FederatedPointerEvent) => {
            ev.stopPropagation();
            const now = performance.now();
            handleMatchEvent(
              kOpt.kind === 'ankan' ? match!.playerAnkan(kOpt.type) : match!.playerKakan(kOpt.tile.id),
              now,
            );
          });
          screenLayer.addChild(optBtn);
          cxOpt += choiceW + choiceGap;
        }
      }

      const cancelBtn = createButton({
        width: cancelW,
        height: cancelH,
        label: t('mahjong.actions.cancel'),
        bgColor: 0x2b1d14,
        bgHoverColor: 0x3a281c,
        lipColor: 0x170f0a,
        borderColor: 0x9e7d4b,
        borderWidth: 1.2,
        textColor: 0xfff5e4,
        fontSize: fs(12),
        radius: Math.round(cancelH * 0.5),
        onTap: () => {
          comboPicker = null;
          rebuildScreen();
          opts.markDirty();
        },
        markDirty: opts.markDirty,
      });
      cancelBtn.position.set(px + panelW - cancelW - sc(10), cyOpt + Math.round((choiceH - cancelH) * 0.5));
      screenLayer.addChild(cancelBtn);
    }
  }

  function rebuildScreen(): void {
    if (screen === 'lobby') {
      tenpaiHoldContext = null;
      hideTenpaiHoldButton();
      hideTenpaiHoldPopup(false);
      hideTableControls();
      buildLobby();
    } else {
      clearContainer(screenLayer);
      clearLobbyDynamicTextures();
      buildTable();
    }
  }

  function rebuildAll(): void {
    rebuildScreen();
    rebuildRoundBanner();
    rebuildDealInStrike();
    rebuildCutIn();
    rebuildOverlay();
  }

  // Keyboard shortcuts (Space/Enter skips round banner / deal-in strike / win Cut-In or advances round result)
  const onKeyDown = (ev: KeyboardEvent) => {
    if (disposed) return;
    if (ev.key === ' ' || ev.key === 'Enter') {
      if (screen === 'table' && overlay === null) {
        if (roundBanner) {
          ev.preventDefault();
          finishRoundBanner();
          return;
        }
        if (dealInStrike) {
          ev.preventDefault();
          finishDealInStrike();
          return;
        }
        if (cutIn?.blocksRoundOverlay) {
          ev.preventDefault();
          finishCutIn();
          return;
        }
        if (match?.phase === 'round_end' && !pendingRoundOverlayAfterCutIn) {
          ev.preventDefault();
          proceedFromRoundDetail();
        }
      }
    }
  };
  const onGlobalTenpaiRelease = (ev: PointerEvent) => {
    if (disposed || !tenpaiPanelOpen) return;
    if (tenpaiHoldPointerId !== null && ev.pointerId !== tenpaiHoldPointerId) return;
    hideTenpaiHoldPopup();
  };
  const onGlobalTenpaiBlur = () => {
    if (disposed || !tenpaiPanelOpen) return;
    hideTenpaiHoldPopup();
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerup', onGlobalTenpaiRelease, true);
    window.addEventListener('pointercancel', onGlobalTenpaiRelease, true);
    window.addEventListener('blur', onGlobalTenpaiBlur);
  }

  const offLocale = onLocaleChange(() => {
    if (disposed) return;
    tenpaiBtnNeedsTextRefresh = true;
    tableControlsNeedTextRefresh = true;
    rebuildAll();
    opts.markDirty();
  });

  const offGraphics = onGraphicsChange(() => {
    pulseFps = graphicsProfile().mahjongPulseFps;
  });

  // Auto-resume saved active match on mount if present
  const savedActiveMatch = mahjongActiveMatch(initialWorld);
  if (savedActiveMatch) {
    try {
      const restored = deserializeMahjongMatch(savedActiveMatch.snapshot);
      match = restored;
      mode = restored.mode;
      length = restored.length;
      currentBuyIn = savedActiveMatch.buyIn;
      screen = 'table';
      overlay = null;
      lastSettlement = null;
      settledMatchRef = null;
      pendingRoundOverlayAfterCutIn = false;
      const restoredOpps: MahjongCharacterProfile[] = [];
      for (let s = 1; s < restored.playerCount; s++) {
        const prof = restored.seats[s]?.profile;
        if (prof) restoredOpps.push(prof);
      }
      if (restoredOpps.length > 0) {
        selectedOpponents = restoredOpps.slice();
      }
      seatExpressions.clear();
      tempReactionExpressions.clear();
      for (let s = 0; s < restored.playerCount; s++) {
        seatExpressions.set(s, 'smile');
      }
      if (
        restored.lastEvent &&
        (restored.lastEvent.kind === 'discard' || restored.lastEvent.kind === 'riichi')
      ) {
        const dSeat = restored.seats[restored.lastEvent.seat];
        if (dSeat && dSeat.discards.length > 0) {
          lastDiscardRef = { seat: restored.lastEvent.seat, discardIndex: dSeat.discards.length - 1 };
        }
      }
      // Static restore from saved match should not trigger draw-entry animation or replay saved event
      lastHandledEvent = restored.lastEvent ? { match: restored, seq: restored.lastEvent.seq } : null;
      lastObservedDrawnTileId = restored.seats[0]?.drawnTile?.id ?? null;
      scheduleNextStepFromState(performance.now(), false);
    } catch (err) {
      console.error('[mahjong-parlor] failed to restore active match:', err);
      match = null;
      screen = 'lobby';
    }
  }

  // Prewarm manor owner 2D avatar (and all result portraits if resuming directly onto a table)
  playerAvatarTexture('smile');
  if (screen === 'table') {
    prewarmMatchPortraits();
  }

  // Initial mount render
  rebuildAll();

  return {
    resize(nextViewport: MahjongParlorViewport) {
      if (disposed) return;
      viewport = {
        width: nextViewport.width,
        height: nextViewport.height,
        inset: { ...nextViewport.inset },
      };
      resetHandAnimations(true);
      lastHandTileX.clear();
      if (table3d && screen === 'lobby') {
        table3d.resize({
          width: viewport.width,
          height: viewport.height,
          topReserved: lastTopReserved,
          bottomReserved: lastBottomReserved,
          leftInset: viewport.inset.left,
          rightInset: viewport.inset.right,
        });
      }
      rebuildAll();
      opts.markDirty();
    },

    update(now: number, active: boolean): boolean {
      if (disposed) return false;
      if (!active) {
        if (screen === 'table') table3d?.update(now, false);
        return false;
      }
      let dirty = false;

      if (screen === 'lobby') {
        if (lobbyScrollHandle?.update(now)) {
          dirty = true;
        }
      } else if (screen === 'table' && match) {
        let stepped = false;

        // 1. Step AI turn when timer elapses (pause while Yaku/Quit modal, Round Banner, Deal-In Strike, or Cut-In is active)
        if (
          overlay === null &&
          !cutIn &&
          !dealInStrike &&
          !roundBanner &&
          match.phase === 'playing' &&
          now >= aiNextStepAt
        ) {
          const ev = match.stepAi();
          handleMatchEvent(ev, now);
          dirty = true;
          stepped = true;
        }

        // 2. Execute QoL auto-actions (autoWin / autoNoCall / autoTsumogiri)
        if (
          !stepped &&
          overlay === null &&
          !cutIn &&
          !dealInStrike &&
          !roundBanner &&
          autoActionAt > 0 &&
          now >= autoActionAt
        ) {
          autoActionAt = 0;
          if (match.phase === 'awaiting_player_turn') {
            const turnActs = match.getPlayerTurnActions();
            if (autoWin && turnActs.canTsumo) {
              handleMatchEvent(match.playerTsumo(), now);
              dirty = true;
              stepped = true;
            } else if (autoTsumogiri && !riichiSelectMode && !turnActs.canTsumo && match.seats[0].drawnTile) {
              handleMatchEvent(match.playerDiscard(match.seats[0].drawnTile.id), now);
              dirty = true;
              stepped = true;
            }
          } else if (match.phase === 'awaiting_player_reaction') {
            const react = match.getPlayerReactionActions();
            if (react) {
              if (autoWin && react.canRon) {
                handleMatchEvent(match.playerRon(), now);
                dirty = true;
                stepped = true;
              } else if (autoNoCall && !react.canRon) {
                handleMatchEvent(match.playerPassReaction(), now);
                dirty = true;
                stepped = true;
              }
            }
          }
        }

        // 3. Animate & expire speech bubbles (runs every frame including stepped frames to avoid fade-out flicker)
        const FADE_MS = 400;
        const speechPaused =
          roundBanner !== null ||
          dealInStrike !== null ||
          cutIn !== null ||
          overlay !== null ||
          activeOverlayHandle !== null;
        let bubblesExpired = false;
        let exprRestored = false;
        for (const [seatIdx, sb] of speechBubbles.entries()) {
          const prevTick = sb.lastTickAt ?? now;
          const dt = Math.min(120, Math.max(0, now - prevTick));
          sb.lastTickAt = now;
          const remaining = sb.expiresAt - now;
          if (speechPaused && sb.alpha >= 1 && remaining >= FADE_MS) {
            sb.expiresAt += dt;
            continue;
          }
          if (remaining <= 0) {
            sb.alpha = 0;
            speechBubbles.delete(seatIdx);
            const node = speechBubbleNodes.get(seatIdx);
            if (node && !node.destroyed) {
              node.alpha = 0;
              node.visible = false;
            }
            speechBubbleNodes.delete(seatIdx);
            if (tempReactionExpressions.delete(seatIdx)) {
              seatExpressions.set(seatIdx, 'smile');
              exprRestored = true;
            }
            bubblesExpired = true;
          } else if (remaining < FADE_MS || sb.alpha < 1) {
            const nextAlpha = Math.min(sb.alpha, Math.max(0, remaining / FADE_MS));
            sb.alpha = nextAlpha;
            const node = speechBubbleNodes.get(seatIdx);
            if (node && !node.destroyed && node.alpha !== nextAlpha) {
              node.alpha = nextAlpha;
              dirty = true;
            }
          }
        }
        if (exprRestored) {
          rebuildScreen();
          dirty = true;
        } else if (bubblesExpired) {
          dirty = true;
        }

        if (!stepped) {
          // 4. Animate & expire Round Start Banner, Deal-In Strike & Dynamic Cut-In VFX
          if (roundBanner) {
            if (animateRoundBanner(now)) {
              dirty = true;
            }
          }
          if (dealInStrike) {
            if (animateDealInStrike(now)) {
              dirty = true;
            }
          }
          if (cutIn) {
            if (animateCutIn(now)) {
              dirty = true;
            }
          }

          // 4b. Animate player hand draw-entry & tedashi auto-sort insertion
          if (drawAnim || sortAnim) {
            if (applyHandAnimations(now)) {
              dirty = true;
            }
          }

          // 5. Subtle turn & last-discard pulse
          if (
            pulseNodes.length > 0 &&
            overlay === null &&
            (match.phase === 'playing' ||
              match.phase === 'awaiting_player_turn' ||
              match.phase === 'awaiting_player_reaction')
          ) {
            const pulseSlot = mahjongPulseSlot(now, pulseFps);
            if (pulseFps === 0 || pulseSlot !== lastPulseSlot) {
              lastPulseSlot = pulseSlot;
              const pulseAlpha = pulseFps > 0 ? 0.55 + 0.45 * Math.sin(now * 0.006) : 1;
              for (let i = 0; i < pulseNodes.length; i++) {
                const node = pulseNodes[i];
                if (!node.destroyed && node.alpha !== pulseAlpha) {
                  node.alpha = pulseAlpha;
                  dirty = true;
                }
              }
            }
          }

          // 5b. Continuous dora shimmer on table tiles (zero per-frame allocation)
          if (
            (doraShimmers.length > 0 || tenpaiPopupDoraShimmers.length > 0) &&
            overlay === null &&
            match.phase !== 'round_end' &&
            match.phase !== 'match_end'
          ) {
            for (let i = 0; i < doraShimmers.length; i++) {
              doraShimmers[i].update(now);
            }
            for (let i = 0; i < tenpaiPopupDoraShimmers.length; i++) {
              tenpaiPopupDoraShimmers[i].update(now);
            }
            dirty = true;
          }
        }

        // Render 3D scene independently without forcing 2D gl-ui full-screen markDirty()
        table3d?.update(now, active);
      }

      // 6. Animate active overlay (opponent picker / yaku / round_end / match_end) in both lobby & table
      if (activeOverlayHandle?.update?.(now)) {
        dirty = true;
      }

      return dirty;
    },

    sync(world: any) {
      if (disposed) return;
      const nextRoster = getActiveManorCharacters(world);
      const byRole = new Map<string, MahjongCharacterProfile>();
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

      const nextCoins: bigint = typeof world?.coins === 'bigint' ? world.coins : 0n;
      const nextDebt: bigint = typeof world?.mahjong?.debt === 'bigint' ? world.mahjong.debt : 0n;
      const economyChanged = nextCoins !== lastKnownCoins || nextDebt !== lastKnownDebt;
      lastKnownCoins = nextCoins;
      lastKnownDebt = nextDebt;

      const nextAppearanceSig = getPlayerAppearanceSig(world);
      const nextOwnerName = rawPlayerOwnerName(world);
      const appearanceChanged = nextAppearanceSig !== lastPlayerAppearanceSig;
      const ownerNameChanged = nextOwnerName !== lastPlayerOwnerName;
      lastPlayerAppearanceSig = nextAppearanceSig;
      lastPlayerOwnerName = nextOwnerName;

      if (appearanceChanged) {
        clearPlayerTextureCaches();
        scoreFlowExpressions.delete(0);
        playerAvatarTexture('smile');
      }

      // If activeMatch was externally cleared (e.g. farm sale) while sitting on an active table, return to lobby
      if (
        screen === 'table' &&
        match &&
        match.phase !== 'match_end' &&
        !pendingMatchAction &&
        opts.dispatchAction &&
        !mahjongActiveMatch(world)
      ) {
        returnToLobby();
        return;
      }

      if (appearanceChanged && screen === 'table') {
        prewarmPlayerPortraits();
      }

      if (appearanceChanged || ownerNameChanged) {
        rebuildAll();
        opts.markDirty();
        return;
      }

      if ((rosterChanged || economyChanged) && screen === 'lobby') {
        rebuildScreen();
        if (overlay?.kind === 'pickOpponent') {
          rebuildOverlay();
        }
        opts.markDirty();
      } else if (economyChanged && screen === 'table' && match?.phase === 'match_end') {
        rebuildOverlay();
        opts.markDirty();
      }
    },

    handleBack(): boolean {
      if (disposed) return false;
      if (overlay !== null) {
        if (pendingMatchAction) return true;
        dismissOverlay(false);
        return true;
      }
      if (screen === 'table') {
        if (roundBanner) {
          finishRoundBanner();
          return true;
        }
        if (dealInStrike) {
          finishDealInStrike();
          return true;
        }
        if (cutIn?.blocksRoundOverlay) {
          finishCutIn();
          return true;
        }
        if (comboPicker !== null) {
          comboPicker = null;
          rebuildScreen();
          opts.markDirty();
          return true;
        }
        if (riichiSelectMode) {
          riichiSelectMode = false;
          selectedTileId = null;
          rebuildScreen();
          opts.markDirty();
          return true;
        }
        if (tenpaiPanelOpen) {
          hideTenpaiHoldPopup();
          return true;
        }
        // Leave parlor to estate map without abandoning the match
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
      dismissOverlay(true);
    },

    flushBeforeExit() {
      flushBeforeExit();
    },

    releaseBackgroundResources() {
      if (disposed) return;
      table3d?.releaseBackgroundResources();
    },

    onIconsLoaded() {
      if (disposed) return;
      playerFullFailed.clear();
      ensureBgTextures();
      rebuildAll();
      opts.markDirty();
    },

    dispose() {
      if (disposed) return;
      disposed = true;
      offLocale();
      offGraphics();
      if (typeof window !== 'undefined') {
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('pointerup', onGlobalTenpaiRelease, true);
        window.removeEventListener('pointercancel', onGlobalTenpaiRelease, true);
        window.removeEventListener('blur', onGlobalTenpaiBlur);
      }
      table3d?.dispose();
      clearLobbyScroll();
      clearOverlay();
      clearDealInStrike();
      tenpaiHoldContext = null;
      hideTenpaiHoldPopup(false);
      clearTenpaiHoldButton();
      clearTableControls();
      clearContainer(roundBannerLayer);
      clearContainer(cutInLayer);
      clearContainer(screenLayer);
      clearLobbyDynamicTextures();
      clearPlayerTextureCaches();
      atlas.dispose();
      if (root.parent) {
        root.parent.removeChild(root);
      }
      root.destroy({ children: true });
    },
  };
}
