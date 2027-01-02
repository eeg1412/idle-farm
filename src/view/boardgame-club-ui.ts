import {
  Container,
  Graphics,
  Rectangle,
  Sprite,
  Texture,
  type FederatedPointerEvent,
} from '../gl-ui/index.ts';
import {
  boardGameActiveMatch,
  getActiveLudoCharacters,
  seatColorIndexFor,
  type BoardGameId,
  type BoardGameMatchSnapshot,
  type LudoCharacterProfile,
} from '../game/boardgame/index.ts';
import { onLocaleChange, t } from '../i18n/index.ts';
import { graphicsProfile, onGraphicsChange } from '../platform/graphics.ts';
import { preloadImage } from '../harbor/asset-texture.ts';
import { IdlePulse } from '../harbor/idle-pulse.ts';
import {
  createMatchActionQueue,
  createPlayerPortraits,
  runMatchAction,
  tapTargetRects,
} from './entertainment-session.ts';
import type { OccupiedRect } from './cloud-save-indicator.ts';
import {
  brightenColor,
  buildEntertainmentConfirm,
  characterName,
  clearContainer,
  clearDynamicTextures,
  coverSprite,
  createDynamicCanvasTex,
  createEntertainmentModal,
  createPill,
  createPortraitFrame,
  createPortraitRim,
  createScrollContainer,
  createSelectBox,
  createTextureButton,
  darkenColor,
  makeButtonTex,
  makePanelTex,
  keepPunctuationOffLineStart,
  makeText,
  pickRandomDistinct,
  roundedRect2d,
  type ButtonState,
  type ButtonTexTriplet,
  type ScrollContainerHandle,
  type SelectBoxHandle,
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
} from './entertainment-lobby.ts';
import { buildEntertainmentResultStage } from './entertainment-result-stage.ts';
import {
  buildEntertainmentStatsModal,
  type EntertainmentStatsPage,
} from './entertainment-stats.ts';
import { createTablePresentation } from './boardgame/presentation.ts';
import { BOARD_GAMES, gameEntry } from './boardgame/registry.ts';
import {
  ART_DICE_PAD,
  BG_PALETTE,
  clamp,
  TEAM_STYLES,
  teamStyleOf,
  type BoardGameClub,
  type BoardGameClubOptions,
  type BoardGameClubViewport,
  type BoardGameTable,
  type OverlayState,
  type ReadyBoardGameMatch,
} from './boardgame/shared.ts';
import { createTableKit } from './boardgame/table-kit.ts';
import { createTableToolbar } from './boardgame/table-toolbar.ts';

export type { BoardGameSfxKind } from '../platform/farm-audio.ts';
export type { BoardGameClubOptions, BoardGameClubViewport } from './boardgame/shared.ts';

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
const ART_SETTLEMENT_BOARD = 'art/boardgame/settlement-board.webp';

const BOARDGAME_ART_PATHS = [
  CLUB_BG_PATH,
  ART_DICE_PAD,
  ART_SETTLEMENT_BOARD,
] as const;

// ── Main entry point ─────────────────────────────────────────────────────────

export function mountBoardGameClub(
  parent: Container,
  opts: BoardGameClubOptions,
): BoardGameClubController {
  // Root layer stack
  const root = new Container();
  root.label = 'boardgame-club-root';
  parent.addChild(root);

  const screenLayer = new Container();
  screenLayer.label = 'boardgame-screen-layer';
  root.addChild(screenLayer);

  const tableControlsLayer = new Container();
  tableControlsLayer.label = 'boardgame-table-controls-layer';
  tableControlsLayer.visible = false;
  root.addChild(tableControlsLayer);

  const presentationLayer = new Container();
  presentationLayer.label = 'boardgame-presentation-layer';
  presentationLayer.eventMode = 'none';
  root.addChild(presentationLayer);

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

  function releaseUnusedScreenBtnTextures(): void {
    const stale: Texture[] = [];
    for (const [key, tex] of screenBtnTextures) {
      if (usedScreenBtnKeys.has(key)) continue;
      screenBtnTextures.delete(key);
      stale.push(tex);
    }
    clearDynamicTextures(stale);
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

  function ensureArtTextures(paths: readonly string[] = BOARDGAME_ART_PATHS): void {
    for (const path of paths) {
      if (getArtTexture(path) || artLoading.has(path)) continue;
      artLoading.add(path);
      void opts.loadTexture(path).then((tex) => {
        artLoading.delete(path);
        if (club.disposed || !tex || tex.destroyed) return;
        artCache.set(path, tex);
        rebuildAll();
        opts.markDirty();
      });
    }
  }

  // ── Manor Owner 2D avatar & full portrait cache (shared with the mahjong parlor) ─

  const playerPortraits = createPlayerPortraits({
    getWorld: opts.getWorld,
    isDisposed: () => club.disposed,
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
      if (club.overlay?.kind !== 'finalResult') return;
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
  let selectedOpponents: LudoCharacterProfile[] = pickRandomDistinct(roster, 3);

  // Pulse clock of the golden breathing rings
  const pulse = new IdlePulse();
  let pulseAlpha = 1;
  // Time spent under a dialog is left out of the pulse clock, so it resumes at the phase it held.
  let pulsePausedMs = 0;
  let lastPulseTickAt = 0;
  const newPulseAlpha = (): number => (club.pulseFps > 0 ? pulseAlpha : 1);

  // Scroll containers & persisted scroll positions
  const activeScrollHandles: ScrollContainerHandle[] = [];
  let lobbyScrollY = 0;
  let pickerScrollY = 0;
  let rulesScrollY = 0;
  let statsScrollY = 0;

  // Drop-down lists of the lobby and the statistics dialog; an open one is reopened by a rebuild.
  let lobbySelect: SelectBoxHandle | null = null;
  let statsSelect: SelectBoxHandle | null = null;
  let openList: 'lobby' | 'stats' | null = null;

  // Serialized save/action transaction queue
  const matchQueue = createMatchActionQueue<BoardGameMatchSnapshot>({
    isDisposed: () => club.disposed,
    save: opts.dispatchAction
      ? (snapshot) => opts.dispatchAction!('saveBoardGameMatch', snapshot)
      : undefined,
  });
  let lastFlushedSeq: number | null = null;

  // ── Shared state, table parts and the tables themselves ──────────────────

  const club: BoardGameClub = {
    opts,
    tables: [],
    activeTable: null,
    disposed: false,
    viewport: {
      width: opts.initialViewport.width,
      height: opts.initialViewport.height,
      inset: { ...opts.initialViewport.inset },
    },
    selectedGame: 'ludo',
    playerCount: 4,
    screen: 'lobby',
    overlay: null,
    pendingMatchAction: false,
    speedMultiplier: 1,
    autoPlay: false,
    nextStepAt: 0,
    tableBubbleRects: [],
    lastTableSeat0Bounds: null,
    lastTableSeat3Bounds: null,
    tableRects: [],
    seatExpressions: new Map(),
    activeSpeeches: new Map(),
    activeSpeechNodes: new Map(),
    openingAnim: null,
    victoryCue: null,
    finalResultHandle: null,
    finalResultAnimStartAt: 0,
    finalResultAnimSkipped: false,
    finalResultRevealedRanks: new Set(),
    pulseNodes: [],
    pulseFps: graphicsProfile().mahjongPulseFps,
    screenLayer,
    presentationLayer,
    tableControlsLayer,
    lobbyDynamicTextures,
    presentationDynamicTextures,
    playerPortraits,
    matchQueue,
    getArtTexture,
    ensureArtTextures,
    makeBtnTriplet,
    newPulseAlpha,
    hasActiveMatch,
    isMatchEnded,
    queueSave,
    flushBeforeExit,
    openOverlay,
    syncTableControls: () => syncTableControls(),
    rebuildScreen,
    rebuildOverlay,
    activateTable,
    hideOtherBoards,
    resetTableRuntimeState,
    prewarmMatchPortraits,
    syncSelectedOpponentsFromSeats,
  };
  const {
    tableRects,
    seatExpressions,
    activeSpeeches,
    activeSpeechNodes,
    finalResultRevealedRanks,
  } = club;

  const kit = createTableKit(club);
  const { computeLayoutMetrics, syncTable3dViewport } = kit;
  const stage = createTablePresentation(club, kit);
  const {
    clearAllPresentations,
    applyOpeningPresentationFrame,
    finishOpeningPresentation,
    applyVictoryCueFrame,
    finishVictoryCue,
    rebuildPresentation,
  } = stage;
  const { resetTableControlsPointerState, syncTableControls, disposeTableControls } =
    createTableToolbar(club, kit, stage);
  for (const game of BOARD_GAMES) club.tables.push(game.createTable(club, kit, stage));

  function hasActiveMatch(): boolean {
    return club.activeTable !== null;
  }

  function isMatchEnded(): boolean {
    return club.activeTable !== null && club.activeTable.getSnapshot().phase === 'match_end';
  }

  /** The table holding the match, or the one of the game chosen in the lobby. */
  function currentTable(): BoardGameTable {
    return club.activeTable ?? club.tables.find((table) => table.gameId === club.selectedGame)!;
  }

  function activateTable(table: BoardGameTable): void {
    closeOpenList();
    for (const other of club.tables) if (other !== table) other.clearMatch();
    club.activeTable = table;
  }

  function hideOtherBoards(table: BoardGameTable): void {
    for (const other of club.tables) if (other !== table) other.hideBoard();
  }

  function queueSave(snapshot: BoardGameMatchSnapshot, allowAfterDispose = false): void {
    if (matchQueue.queueSave(snapshot, allowAfterDispose)) lastFlushedSeq = snapshot.eventSeq;
  }

  function flushBeforeExit(): void {
    if (club.screen !== 'table' || club.pendingMatchAction || !club.activeTable) return;
    const snap = club.activeTable.getSnapshot();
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

  // ── Drop-down lists ──────────────────────────────────────────────────────

  function onListOpenChange(list: 'lobby' | 'stats', open: boolean): void {
    openList = open ? list : null;
    if (open) opts.playSfx?.('click');
    // The list of the dialog shares the dialog's Back step.
    if (list === 'lobby') opts.onOverlayChange?.(open);
  }

  /** Closes the open list without a choice; false when there is none. */
  function closeOpenList(fromRoute = false): boolean {
    if (openList === null) return false;
    const list = openList;
    openList = null;
    lobbySelect?.close();
    statsSelect?.close();
    if (list === 'lobby' && !fromRoute) opts.onOverlayChange?.(false);
    return true;
  }

  // ── Opponent roster helpers ──────────────────────────────────────────────

  function activeOpponentsForMode(): LudoCharacterProfile[] {
    const needed = currentTable().lobbySeats() === 4 ? 3 : 1;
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

  // ── Overlay lifecycle ────────────────────────────────────────────────────

  function openOverlay(next: Exclude<OverlayState, null>): void {
    if (club.openingAnim !== null) {
      finishOpeningPresentation(performance.now());
    }
    // The dialog takes over the Back step of an open lobby list.
    const wasOpen = club.overlay !== null || openList === 'lobby';
    closeOpenList(true);
    club.overlay = next;
    club.activeTable?.closePicker?.();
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
    if (club.overlay === null) return;
    club.overlay = null;
    syncTableControls();
    rebuildOverlay();
    opts.markDirty();
    if (!fromRoute) opts.onOverlayChange?.(false);
  }

  // ── Match lifecycle actions ──────────────────────────────────────────────

  function resetTableRuntimeState(): void {
    club.autoPlay = false;
    for (const table of club.tables) table.resetRuntime();
    club.nextStepAt = 0;
    seatExpressions.clear();
    activeSpeeches.clear();
    activeSpeechNodes.clear();
    club.lastTableSeat0Bounds = null;
    club.lastTableSeat3Bounds = null;
    lastFlushedSeq = null;
    clearAllPresentations(true);
  }

  function syncSelectedOpponentsFromSeats(
    seats: readonly { profile?: LudoCharacterProfile }[],
    keepRest = false,
  ): void {
    const matchOpps: LudoCharacterProfile[] = [];
    for (let i = 1; i < seats.length; i++) {
      const prof = seats[i]?.profile;
      if (prof) matchOpps.push(prof);
    }
    if (matchOpps.length > 0) {
      const used = new Set(matchOpps.map((o) => o.role));
      const filled = matchOpps.slice();
      for (const ch of keepRest ? [...selectedOpponents, ...roster] : roster) {
        if (filled.length >= 3) break;
        if (!used.has(ch.role)) {
          filled.push(ch);
          used.add(ch.role);
        }
      }
      selectedOpponents = filled;
    }
  }

  function setMatchActionPending(pending: boolean): void {
    club.pendingMatchAction = pending;
  }

  function refreshMatchViews(): void {
    rebuildScreen();
    rebuildOverlay();
    opts.markDirty();
  }

  function startNewMatch(): void {
    if (club.pendingMatchAction) return;
    opts.playSfx?.('click');
    for (const table of club.tables) {
      const board = table.board();
      board?.stopOpeningAnimation();
      board?.stopVictoryCelebration();
    }
    const opponents = activeOpponentsForMode();
    const seed = ((Math.random() * 0x100000000) >>> 0) || 1;
    const table = currentTable();
    const prepared = table.prepareMatch(opponents, seed);

    if (!opts.dispatchAction) {
      const created = prepared.create();
      dismissOverlay(false);
      created.enter(true);
      return;
    }

    runMatchAction({
      queue: matchQueue,
      isDisposed: () => club.disposed,
      setPending: setMatchActionPending,
      before: refreshMatchViews,
      action: async () => {
        const ok = await opts.dispatchAction!('startBoardGameMatch', prepared.config());
        if (club.disposed || !ok) return;
        const created = table.loadMatch(boardGameActiveMatch(opts.getWorld())) ?? prepared.create();
        if (club.overlay !== null) {
          club.overlay = null;
          opts.onOverlayChange?.(false);
        }
        created.enter(true);
      },
      after: refreshMatchViews,
    });
  }

  function abandonCurrentMatch(): void {
    if (!hasActiveMatch() || club.pendingMatchAction) return;
    opts.playSfx?.('click');
    matchQueue.dropQueuedSave();

    if (!opts.dispatchAction) {
      returnToLobby(false);
      return;
    }

    // The match as shown, which may be ahead of the last saved snapshot.
    const snap = club.activeTable.getSnapshot();
    runMatchAction({
      queue: matchQueue,
      isDisposed: () => club.disposed,
      setPending: setMatchActionPending,
      before: () => {
        syncTableControls();
        rebuildOverlay();
        opts.markDirty();
      },
      action: async () => {
        const ok = await opts.dispatchAction!('abandonBoardGameMatch', snap);
        if (club.disposed) return;
        if (ok || !boardGameActiveMatch(opts.getWorld())) {
          returnToLobby(false);
        }
      },
      after: refreshMatchViews,
    });
  }

  function returnToLobby(fromRoute = false): void {
    for (const table of club.tables) table.clearMatch();
    club.activeTable = null;
    club.screen = 'lobby';
    club.autoPlay = false;
    resetTableRuntimeState();
    for (const table of club.tables) table.hideBoard();

    const hadOverlay = club.overlay !== null;
    club.overlay = null;
    if (hadOverlay && !fromRoute) {
      opts.onOverlayChange?.(false);
    }

    rebuildAll();
    opts.markDirty();
  }

  // ── Build Lobby Screen (Airy, Single-Column Flow, Mahjong Parlor Material System) ─

  function buildLobbyScreen(): void {
    const layout = computeEntertainmentLobbyLayout(club.viewport);
    const { W, H, lsc, lfs, sizes, innerW, panelX, wide } = layout;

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
      onStats: () => openStats(club.selectedGame),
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

    // ── (1) Game Switcher Groove Bar (tabs in landscape, a drop-down in portrait) ──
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

    const selectGame = (id: BoardGameId) => {
      if (club.selectedGame !== id) applySetting(() => { club.selectedGame = id; });
    };
    if (layout.isLandscape) {
      const tabW = Math.floor(
        (innerW - sizes.optionTrayPad * 2 - sizes.optionBtnGap * (BOARD_GAMES.length - 1)) /
          BOARD_GAMES.length,
      );
      BOARD_GAMES.forEach((game, idx) => {
        const active = club.selectedGame === game.id;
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
          label: t(game.labelKey),
          icon: opts.uiIcon(game.icon),
          iconSize: lsc(24),
          fontSize: sizes.optionFont,
          textColor: active ? BG_PALETTE.inkGoldBtn : BG_PALETTE.ivory,
          onTap: () => selectGame(game.id),
        });
        tabBtn.position.set(
          panelX + sizes.optionTrayPad + idx * (tabW + sizes.optionBtnGap),
          curY + sizes.optionTrayPad,
        );
        scroll.content.addChild(tabBtn);
      });
    } else {
      const boxW = innerW - sizes.optionTrayPad * 2;
      lobbySelect = createSelectBox({
        width: boxW,
        height: sizes.optionBtnH,
        textures: makeBtnTriplet(
          lobbyDynamicTextures,
          'walnut',
          boxW,
          sizes.optionBtnH,
          sizes.optionBtnR,
        ),
        options: BOARD_GAMES.map((game) => ({
          label: t(game.labelKey),
          icon: opts.uiIcon(game.icon),
          active: club.selectedGame === game.id,
          onSelect: () => selectGame(game.id),
        })),
        iconSize: lsc(26),
        fontSize: sizes.optionFont,
        rowHeight: lsc(48),
        hitPad: sizes.optionTrayPad,
        listLayer: screenLayer,
        viewport: club.viewport,
        onOpenChange: (open) => onListOpenChange('lobby', open),
        markDirty: opts.markDirty,
      });
      lobbySelect.root.position.set(panelX + sizes.optionTrayPad, curY + sizes.optionTrayPad);
      scroll.content.addChild(lobbySelect.root);
    }

    curY += sizes.optionTrayH + sizes.sectionGap;

    // ── (2) Card 1: Match Settings (each game brings its own options) ───
    const table = currentTable();
    const options = table.lobbyOptions(applySetting);

    // Three options share one row when their button labels still fit; a single option centers at two-column width on wide screens.
    const optionCols = !wide || options.length === 1 ? 1 : options.length === 3 && innerW >= lsc(680) ? 3 : 2;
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

    const singleWideOption = wide && options.length === 1;
    const optionW = singleWideOption
      ? lobbyOptionBlockWidth(layout, 2)
      : lobbyOptionBlockWidth(layout, optionCols);
    const optionStartX = singleWideOption
      ? panelX + Math.round((innerW - optionW) * 0.5)
      : panelX + panelPadX;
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
        x: optionStartX + (idx % optionCols) * (optionW + sizes.optionColGap),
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
    const pillsOf = table.lobbyOpponentPills;
    const widePillH = lsc(24);
    const widePillsExtra = pillsOf ? widePillH + lsc(8) : 0;
    // Avatar, name, optional style/skill pills, and change button.
    const cardH =
      lsc(12) +
      sizes.cardAvatar +
      lsc(4) +
      cardNameH +
      widePillsExtra +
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
      const tStyle =
        table.lobbySeatStyle?.(i + 1) ?? teamStyleOf(seatColorIndexFor(table.lobbySeats(), i + 1));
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
      if (tStyle.outline !== undefined) {
        const rim = createPortraitRim(avSize, tStyle.outline);
        rim.position.set(avX, avY);
        scroll.content.addChild(rim);
      }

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
      const oppPills = pillsOf ? pillsOf(opp) : [];
      const hasOppPills = oppPills.length > 0;
      nameNode.position.set(
        wide ? cx + Math.round((cardW - nameNode.width) * 0.5) : rowNameX,
        wide
          ? avY + avSize + lsc(4) + Math.round((cardNameH - nameNode.height) * 0.5)
          : hasOppPills
            ? cy + lsc(20)
            : cy + Math.round((rowH - nameNode.height) * 0.5),
      );
      scroll.content.addChild(nameNode);

      if (hasOppPills) {
        const pillH = wide ? widePillH : lsc(22);
        const pillGap = lsc(6);
        const pillFont = lfs(wide ? 12.5 : 11.5);
        const pillPadX = lsc(wide ? 9 : 8);
        const pillsRow = new Container();
        pillsRow.eventMode = 'none';
        let cursorX = 0;
        for (const badge of oppPills) {
          const fill = darkenColor(badge.color, 0.55);
          const pill = createPill(badge.label, fill, 0xefe6d5, {
            borderColor: brightenColor(fill, 0.15),
            fontSize: pillFont,
            height: pillH,
            padX: pillPadX,
          });
          pill.container.position.set(cursorX, 0);
          pillsRow.addChild(pill.container);
          cursorX += pill.width + pillGap;
        }
        const rawPillsW = Math.max(0, cursorX - pillGap);
        const maxPillsW = Math.max(40, wide ? cardW - lsc(18) : maxNameW);
        let pillScale = 1;
        if (rawPillsW > maxPillsW) {
          pillScale = maxPillsW / rawPillsW;
          pillsRow.scale.set(pillScale);
        }
        const pillY = wide ? avY + avSize + lsc(4) + cardNameH + lsc(5) : cy + lsc(54);
        pillsRow.position.set(
          wide ? cx + Math.round((cardW - rawPillsW * pillScale) * 0.5) : rowNameX,
          pillY + Math.round((pillH - pillH * pillScale) * 0.5),
        );
        scroll.content.addChild(pillsRow);
      }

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
      icon: opts.uiIcon(gameEntry(club.selectedGame).icon),
      iconSize: lsc(26),
      fontSize: sizes.startFont,
      textColor: BG_PALETTE.inkGoldBtn,
      disabled: club.pendingMatchAction,
      onTap: startNewMatch,
    });
    startBtn.position.set(panelX + Math.round((innerW - sizes.startW) * 0.5), curY);
    scroll.content.addChild(startBtn);

    curY += sizes.startH + 12;
    settleLobbyScroll(layout, scroll, curY);
    if (openList === 'lobby') lobbySelect?.open();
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
      busy: club.pendingMatchAction,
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
    const pillsOf = currentTable().lobbyOpponentPills;
    const hasPickerPills = Boolean(pillsOf);

    const innerW = frame.bodyW - 6;
    const cols = innerW >= 340 ? 2 : 1;
    const gap = 8;
    const cellW = cols === 2 ? Math.floor((innerW - gap) * 0.5) : innerW;
    const cellH = hasPickerPills ? 74 : 58;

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

      const avSize = hasPickerPills ? 48 : 42;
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
        pill.container.position.set(
          cellW - pill.width - 8,
          hasPickerPills ? 11 : Math.round((cellH - pill.height) * 0.5),
        );
        item.addChild(pill.container);
        badgeW = pill.width + 12;
      }

      const nameX = 8 + avSize + 10;
      const maxNameW = Math.max(48, cellW - nameX - badgeW - 8);
      const nameNode = makeText(characterName(ch.role, ch.gender), 14, BG_PALETTE.ivoryBright, {
        bold: true,
      });
      if (nameNode.width > maxNameW) nameNode.scale.set(maxNameW / nameNode.width);
      nameNode.position.set(
        nameX,
        hasPickerPills ? 12 : Math.round((cellH - nameNode.height) * 0.5),
      );
      item.addChild(nameNode);

      if (pillsOf) {
        const badges = pillsOf(ch);
        if (badges.length > 0) {
          const pillsRow = new Container();
          pillsRow.eventMode = 'none';
          let cursorX = 0;
          for (const badge of badges) {
            const fill = darkenColor(badge.color, 0.55);
            const pill = createPill(badge.label, fill, 0xefe6d5, {
              borderColor: brightenColor(fill, 0.15),
              fontSize: 10,
              height: 20,
              padX: 7,
            });
            pill.container.position.set(cursorX, 0);
            pillsRow.addChild(pill.container);
            cursorX += pill.width + 5;
          }
          const rawPillsW = Math.max(0, cursorX - 5);
          const maxPillsW = Math.max(40, cellW - nameX - 8);
          const pillScale = rawPillsW > maxPillsW ? maxPillsW / rawPillsW : 1;
          pillsRow.scale.set(pillScale);
          pillsRow.position.set(nameX, cellH - 28 + Math.round((20 - 20 * pillScale) * 0.5));
          item.addChild(pillsRow);
        }
      }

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

  // ── Modal 2: Rules Reference (Recessed Dark Walnut Cards) ─────────────────

  function buildRulesModal(): void {
    const { isLandscape } = computeLayoutMetrics();
    const { rules } = currentTable();
    const frame = createEntertainmentModal(overlayLayer, {
      viewport: modalViewport(),
      textures: overlayDynamicTextures,
      busy: club.pendingMatchAction,
      markDirty: opts.markDirty,
      maxWidth: isLandscape ? 540 : 370,
      maxHeight: isLandscape ? 480 : 520,
      title: t(rules.titleKey),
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

    const { sections } = rules;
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
      keepPunctuationOffLineStart(bodyNode.text, bodyNode.style);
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
    const stats = buildEntertainmentStatsModal(overlayLayer, {
      viewport: modalViewport(),
      textures: overlayDynamicTextures,
      uiIcon: opts.uiIcon,
      portraitTexture: opts.portraitTexture,
      tabs: BOARD_GAMES.map((game) => ({
        label: t(game.labelKey),
        icon: opts.uiIcon(game.icon),
        active: game.id === tab,
        onSelect: (kept) => openStats(game.id, kept),
      })),
      view: gameEntry(tab).statsView(world),
      page,
      onPage: (next) => openStats(tab, next),
      initialScroll: statsScrollY,
      onScrollChange: (y) => {
        statsScrollY = y;
      },
      onModeListOpenChange: (open) => onListOpenChange('stats', open),
      onClose: () => {
        opts.playSfx?.('click');
        dismissOverlay(false);
      },
      markDirty: opts.markDirty,
    });
    overlayScrollHandles.push(stats);
    statsSelect = stats.modeSelect ?? null;
    if (openList === 'stats') statsSelect?.open();
  }

  // ── Modal 3: Quit Confirmation (Shared Entertainment Confirm Dialog) ──────

  function buildQuitConfirmModal(): void {
    buildEntertainmentConfirm(overlayLayer, {
      viewport: modalViewport(),
      textures: overlayDynamicTextures,
      title: t('boardgame.table.quitConfirmTitle'),
      body: t(currentTable().quitConfirmBodyKey),
      cancelLabel: t('common.cancel'),
      confirmLabel: t('boardgame.table.quitConfirmOk'),
      busy: club.pendingMatchAction,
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

    const {
      title = t('boardgame.result.finalTitle'),
      backdropPath = ART_SETTLEMENT_BOARD,
      subtitle,
      isTwoPlayer,
      entries,
      champInfo,
    } = club.activeTable.finalResult();
    ensureArtTextures([backdropPath]);

    club.finalResultHandle = buildEntertainmentResultStage(overlayLayer, {
      width: W,
      height: H,
      inset,
      maxStageWidth: isTwoPlayer ? 940 : 980,
      maxStageHeight: isTwoPlayer ? 460 : 540,
      maxPortraitStageHeight: isTwoPlayer ? 430 : 530,
      backdropTexture: getArtTexture(backdropPath),
      showTitleSplash: false,
      titleIcon: opts.uiIcon('boardgame-trophy'),
      title,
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
          disabled: club.pendingMatchAction,
          onTap: () => {
            opts.playSfx?.('click');
            returnToLobby(false);
          },
        },
        {
          label: t('boardgame.result.playAgain'),
          tone: 'gold',
          disabled: club.pendingMatchAction,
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
      reduceMotion: club.pulseFps === 0,
      animStartAt: club.finalResultAnimStartAt || performance.now(),
      skipAnimation: club.finalResultAnimSkipped,
      revealedRanks: finalResultRevealedRanks,
      onRowReveal: () => opts.playSfx?.('rankReveal'),
      onAnimationSkipped: () => {
        club.finalResultAnimSkipped = true;
      },
      markDirty: opts.markDirty,
    });
  }

  // ── Rebuild orchestration ────────────────────────────────────────────────

  function rebuildScreen(): void {
    if (club.disposed) return;
    clearScrollHandles();
    lobbySelect?.dispose();
    lobbySelect = null;
    clearContainer(screenLayer);
    clearDynamicTextures(lobbyDynamicTextures);
    usedScreenBtnKeys.clear();
    club.pulseNodes = [];
    activeSpeechNodes.clear();
    tableRects.length = 0;

    if (club.screen === 'lobby') {
      buildLobbyScreen();
      syncTableControls();
    } else {
      club.activeTable?.buildScreen();
    }
    // Skipped when a build throws: the partial screen still shows these textures.
    releaseUnusedScreenBtnTextures();
  }

  function rebuildOverlay(): void {
    if (club.disposed) return;
    club.finalResultHandle?.dispose();
    club.finalResultHandle = null;
    clearOverlayScrollHandles();
    statsSelect = null;
    clearContainer(overlayLayer);
    clearDynamicTextures(overlayDynamicTextures);
    if (openList === 'stats' && club.overlay?.kind !== 'stats') openList = null;
    if (!club.overlay) return;

    if (club.overlay.kind === 'opponentPicker') {
      buildOpponentPickerModal(club.overlay.slotIndex);
    } else if (club.overlay.kind === 'rules') {
      buildRulesModal();
    } else if (club.overlay.kind === 'stats') {
      buildStatsModal(club.overlay.tab, club.overlay.page);
    } else if (club.overlay.kind === 'quitConfirm') {
      buildQuitConfirmModal();
    } else if (club.overlay.kind === 'finalResult') {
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
    if (club.disposed || club.screen !== 'table' || club.pendingMatchAction) {
      return;
    }
    const target = ev.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
      return;
    }
    if (ev.code === 'Escape' && club.overlay === null && club.activeTable?.closePicker?.()) {
      ev.preventDefault();
      syncTableControls();
      opts.markDirty();
      return;
    }

    if (ev.code !== 'Space') return;

    const now = performance.now();
    if (club.openingAnim !== null && club.overlay === null) {
      ev.preventDefault();
      finishOpeningPresentation(now);
      return;
    }
    if (club.victoryCue !== null && club.overlay === null) {
      ev.preventDefault();
      finishVictoryCue(now);
      return;
    }
    if (club.overlay?.kind === 'finalResult') {
      if (club.finalResultHandle?.skipAnimation?.()) {
        ev.preventDefault();
      }
      return;
    }

    const table = club.activeTable;
    if (club.overlay !== null || !table?.isIdle()) return;

    table.onSpaceKey(ev, now);
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', onKeyDown);
  }

  const offLocale = onLocaleChange(() => {
    if (club.disposed) return;
    rebuildAll();
    opts.markDirty();
  });

  const offGraphics = onGraphicsChange(() => {
    if (club.disposed) return;
    club.pulseFps = graphicsProfile().mahjongPulseFps;
    pulse.reset();
    if (club.openingAnim !== null || club.victoryCue !== null) {
      rebuildPresentation();
    }
    if (club.overlay?.kind === 'finalResult') {
      rebuildOverlay();
    }
    opts.markDirty();
  });

  // ── Initial mount & auto-resume check ────────────────────────────────────

  if (opts.host && opts.uiCanvas) {
    // A direct link reaches the lobby before anything has attached the shared 3D canvas.
    opts.host.mountCanvas(opts.uiCanvas);
    // The boards load their images only when built, after a match has opened. Ludo and Sugoroku share this wood.
    preloadImage('art/boardgame/table-wood.webp');
    for (const game of BOARD_GAMES) game.preloadArt?.forEach(preloadImage);
  }
  ensureArtTextures();
  playerPortraits.avatarTexture('smile');

  const existingActive = boardGameActiveMatch(initialWorld);
  let resumed: ReadyBoardGameMatch | null = null;
  for (const table of club.tables) {
    if (!existingActive?.snapshot) break;
    try {
      resumed = table.loadMatch(existingActive);
    } catch {
      resumed = null;
    }
    if (resumed) break;
  }

  if (resumed) {
    resumed.enter(false);
  } else {
    rebuildAll();
    opts.markDirty();
  }

  // ── Exported Controller ──────────────────────────────────────────────────

  return {
    resize(nextViewport: BoardGameClubViewport) {
      if (club.disposed) return;
      // Every redraw of the page passes the viewport again, so only a change closes an open list.
      const { width, height, inset } = club.viewport;
      if (
        width !== nextViewport.width ||
        height !== nextViewport.height ||
        inset.top !== nextViewport.inset.top ||
        inset.bottom !== nextViewport.inset.bottom ||
        inset.left !== nextViewport.inset.left ||
        inset.right !== nextViewport.inset.right
      ) {
        closeOpenList();
      }
      club.viewport = {
        width: nextViewport.width,
        height: nextViewport.height,
        inset: { ...nextViewport.inset },
      };
      if (club.screen === 'table') {
        syncTable3dViewport();
      }
      rebuildAll();
      opts.markDirty();
    },

    bottomControls(): OccupiedRect[] {
      if (club.disposed) return [];
      return [...tableRects, ...tapTargetRects(root, [screenLayer, tableControlsLayer], club.viewport)];
    },

    update(now: number, active: boolean): boolean {
      if (club.disposed) return false;
      let dirty = false;
      if (club.overlay !== null) pulsePausedMs += now - lastPulseTickAt;
      lastPulseTickAt = now;

      for (let i = 0; i < activeScrollHandles.length; i++) {
        if (activeScrollHandles[i].update(now)) dirty = true;
      }
      for (let i = 0; i < overlayScrollHandles.length; i++) {
        if (overlayScrollHandles[i].update(now)) dirty = true;
      }
      if (lobbySelect?.update(now)) dirty = true;

      if (club.screen === 'table' && hasActiveMatch()) {
        const table = club.activeTable;
        const active3d = table.board();
        if (active3d) {
          const needs3d = active3d.update(now, club.overlay !== null);
          if (active && needs3d) {
            active3d.render();
          }
        }

        if (club.openingAnim !== null) {
          applyOpeningPresentationFrame(now);
          dirty = true;
        } else if (club.victoryCue !== null) {
          if (club.overlay !== null) {
            const dt = Math.min(120, Math.max(0, now - club.victoryCue.lastTickAt));
            club.victoryCue.startedAt += dt;
            club.victoryCue.lastTickAt = now;
          } else {
            applyVictoryCueFrame(now);
            dirty = true;
          }
        }

        if (club.overlay?.kind === 'finalResult' && club.finalResultHandle?.update?.(now)) {
          dirty = true;
        }

        if (table.update(now)) dirty = true;

        if (activeSpeeches.size > 0) {
          const FADE_MS = 400;
          let needsRebuild = false;
          let expiredAny = false;

          for (const [seatIdx, speech] of activeSpeeches) {
            const prevTick = speech.lastTickAt ?? now;
            const dt = Math.min(120, Math.max(0, now - prevTick));
            speech.lastTickAt = now;
            const remaining = speech.expiresAt - now;

            if (club.overlay !== null && speech.alpha >= 1 && remaining >= FADE_MS) {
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
          if (expiredAny) table.onSpeechesExpired?.();

          if (needsRebuild) {
            rebuildScreen();
          }
        }

        if (
          club.pulseNodes.length > 0 &&
          club.overlay === null &&
          club.openingAnim === null &&
          club.victoryCue === null
        ) {
          const pulseNow = now - pulsePausedMs;
          if (club.pulseFps === 0 || pulse.due(pulseNow, club.pulseFps)) {
            pulse.commit(pulseNow, club.pulseFps);
            pulseAlpha = club.pulseFps > 0 ? 0.56 + 0.44 * Math.sin(pulseNow * 0.006) : 1;
            for (let i = 0; i < club.pulseNodes.length; i++) {
              const node = club.pulseNodes[i];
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
      if (club.disposed) return;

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
        if (club.screen === 'table') {
          playerPortraits.fullTexture('happy');
        }
        for (const table of club.tables) table.onPlayerAppearanceChange?.(world);
      }

      if (
        club.screen === 'table' &&
        hasActiveMatch() &&
        !isMatchEnded() &&
        !club.pendingMatchAction &&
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

      if (rosterChanged && club.screen === 'lobby') {
        rebuildScreen();
        if (club.overlay?.kind === 'opponentPicker') {
          rebuildOverlay();
        }
        opts.markDirty();
      }
    },

    handleBack(): boolean {
      if (club.disposed) return false;
      if (closeOpenList()) return true;
      if (club.overlay !== null) {
        if (club.pendingMatchAction) return true;
        if (club.overlay.kind === 'finalResult') {
          returnToLobby(false);
          return true;
        }
        dismissOverlay(false);
        return true;
      }
      if (club.activeTable?.closePicker?.()) {
        syncTableControls();
        opts.markDirty();
        return true;
      }
      if (club.screen === 'table') {
        clearAllPresentations(true);
        flushBeforeExit();
        return false;
      }
      return false;
    },

    hasOverlay(): boolean {
      return !club.disposed && (club.overlay !== null || openList !== null);
    },

    isOverlayBusy(): boolean {
      return !club.disposed && club.pendingMatchAction;
    },

    closeOverlayFromBack(): void {
      if (club.disposed) return;
      if (openList !== null) {
        const overDialog = openList === 'stats';
        closeOpenList(true);
        // Back used up the dialog's step and the dialog stays open.
        if (overDialog) opts.onOverlayChange?.(true);
        return;
      }
      if (club.overlay === null || club.pendingMatchAction) return;
      if (club.overlay.kind === 'finalResult') {
        returnToLobby(true);
        return;
      }
      dismissOverlay(true);
    },

    onIconsLoaded(): void {
      if (club.disposed) return;
      playerPortraits.clearFailed();
      ensureArtTextures();
      rebuildAll();
      opts.markDirty();
    },

    releaseBackgroundResources(): void {
      if (club.disposed) return;
      for (const table of club.tables) table.board()?.releaseBackgroundResources();
    },

    dispose(): void {
      if (club.disposed) return;
      club.disposed = true;
      offLocale();
      offGraphics();
      if (typeof window !== 'undefined') {
        window.removeEventListener('keydown', onKeyDown);
      }
      clearAllPresentations(true);
      for (const table of club.tables) table.disposeBoard();
      clearScrollHandles();
      clearOverlayScrollHandles();
      lobbySelect?.dispose();
      clearContainer(overlayLayer);
      disposeTableControls();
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
