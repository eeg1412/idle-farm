import {
  Container,
  Graphics,
  Rectangle,
  Sprite,
  Texture,
  type FederatedPointerEvent,
} from '../gl-ui/index.ts';
import {
  MAHJONG_BUY_IN_4P,
  computeMahjongSettlementPreview,
  createMahjongMatch,
  deserializeMahjongMatch,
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
  type PlayerReactionActions,
  type PlayerTurnActions,
  type SeatState,
  type TileInstance,
  type TileType,
  type WaitHint,
} from '../game/mahjong/index.ts';
import { onLocaleChange, t } from '../i18n/index.ts';
import {
  MAHJONG_TILE_RATIO,
  createMahjongTileAtlas,
  type MahjongTileAtlas,
} from './mahjong-tiles.ts';
import {
  DIFFICULTY_COLORS,
  MJ_PALETTE,
  STYLE_COLORS,
  buildFinalResultOverlay,
  buildMeldStrip,
  buildOpponentPickerOverlay,
  buildQuitConfirmOverlay,
  buildRoundResultOverlay,
  buildYakuReferenceOverlay,
  characterName,
  characterTitle,
  createButton,
  createPill,
  createPortraitFrame,
  createScrollContainer,
  createTileSprite,
  difficultyStars,
  formatCoins,
  formatPoints,
  limitTierLabel,
  makeText,
  roundLabel,
  windLabel,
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

export type MahjongSfxKind = 'tile' | 'call' | 'riichi' | 'win' | 'draw';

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
  playSfx?: (kind: MahjongSfxKind) => void;
  uiIcon: (id: string) => Texture | undefined;
  cachedTexture: (path: string) => Texture | undefined;
  loadTexture: (path: string) => Promise<Texture | undefined>;
  portraitTexture: (role: string, gender: string, expression: string) => Texture | undefined;
  initialViewport: MahjongParlorViewport;
};

export type MahjongParlorController = {
  resize(viewport: MahjongParlorViewport): void;
  update(now: number, active: boolean): boolean;
  sync(world: any): void;
  handleBack(): boolean;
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
  haloNode?: Graphics;
  sealRingNode?: Graphics;
  starburstNode?: Graphics;
  sheenNode?: Graphics;
  sheenSpan: number;
  riichiStickNode?: Sprite;
  riichiStickTargetX: number;
  flashGfx: Graphics;
  skipNode?: Container;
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

const PARLOR_BG_PATH = 'art/mahjong/parlor-bg.webp';
const TABLE_FELT_PATH = 'art/mahjong/table-felt.webp';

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
  const seatExpressions = new Map<number, MahjongExpression>();
  const speechBubbles = new Map<number, SpeechBubbleState>();
  const speechBubbleNodes = new Map<number, Container>();
  let cutIn: CutInState | null = null;
  let cutInRefs: CutInAnimRefs | null = null;
  let pulseNodes: Graphics[] = [];

  // Background textures (loaded lazily via cachedTexture / loadTexture)
  let parlorBgTex: Texture | undefined = opts.cachedTexture(PARLOR_BG_PATH);
  let tableFeltTex: Texture | undefined = table3d ? undefined : opts.cachedTexture(TABLE_FELT_PATH);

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
      markDirty: opts.markDirty,
    };
  }

  function clearContainer(container: Container): void {
    const removed = container.removeChildren();
    for (let i = 0; i < removed.length; i++) {
      removed[i].destroy({ children: true });
    }
  }

  function clearOverlay(): void {
    if (activeOverlayHandle) {
      activeOverlayHandle.dispose();
      activeOverlayHandle = null;
    }
    clearContainer(overlayLayer);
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
    if (seat.isHuman) return t('mahjong.lobby.youLabel');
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

  function triggerSpeech(seatIdx: number, event: MahjongSpeechEvent, now: number): void {
    if (!match) return;
    const seat = match.seats[seatIdx];
    if (!seat || seat.isHuman || !seat.profile) return;
    const key = `mahjong.lines.${seat.profile.role}.${seat.profile.gender}.${event}`;
    const line = t(key);
    speechBubbles.set(seatIdx, {
      seat: seatIdx,
      text: line,
      createdAt: now,
      expiresAt: now + 2800,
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
      (isWin ? 'happy' : actionKind === 'riichi' || actionKind === 'kan' ? 'angry' : 'smile');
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

    if (ev) {
      switch (ev.kind) {
        case 'round_start': {
          seatExpressions.clear();
          speechBubbles.clear();
          lastDiscardRef = null;
          winnerTabIndex = 0;
          tenpaiPanelOpen = false;
          pendingRoundOverlayAfterCutIn = false;
          resetHandAnimations(false);
          lastObservedDrawnTileId = null;
          lastHandTileX.clear();
          for (let s = 1; s < match.playerCount; s++) {
            seatExpressions.set(s, 'smile');
          }
          // Have an opponent greet at round start (dealer if AI, else seat 1)
          const greeter = ev.seat > 0 ? ev.seat : 1;
          if (greeter < match.playerCount) {
            triggerSpeech(greeter, 'greet', now);
          }
          slowBeat = true;
          break;
        }
        case 'discard': {
          opts.playSfx?.('tile');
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
          if (ev.seat > 0) {
            seatExpressions.set(ev.seat, 'angry');
            triggerSpeech(ev.seat, 'riichi', now);
          }
          triggerCutIn(ev.seat, 'riichi', MJ_PALETTE.crimson, extractCutInTiles(match, ev), now, false, 'angry');
          slowBeat = true;
          break;
        }
        case 'chi':
        case 'pon':
        case 'kan':
        case 'kita': {
          opts.playSfx?.('call');
          lastDiscardRef = null;
          const expr: MahjongExpression = ev.expression ?? (ev.kind === 'kan' ? 'angry' : 'smile');
          if (ev.seat > 0) {
            seatExpressions.set(ev.seat, expr);
            triggerSpeech(ev.seat, 'call', now);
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
          if (ev.seat > 0) {
            seatExpressions.set(ev.seat, 'happy');
            triggerSpeech(ev.seat, 'win', now);
          }
          const blocks = match.phase === 'round_end';
          pendingRoundOverlayAfterCutIn = blocks;
          triggerCutIn(ev.seat, 'tsumo', MJ_PALETTE.crimson, extractCutInTiles(match, ev), now, blocks, 'happy');
          slowBeat = true;
          break;
        }
        case 'ron': {
          opts.playSfx?.('win');
          winnerTabIndex = 0;
          if (ev.seat > 0) {
            seatExpressions.set(ev.seat, 'happy');
            triggerSpeech(ev.seat, 'win', now);
          }
          if (ev.fromSeat !== undefined && ev.fromSeat > 0 && ev.fromSeat !== ev.seat) {
            seatExpressions.set(ev.fromSeat, 'sad');
            if (ev.seat === 0) {
              triggerSpeech(ev.fromSeat, 'dealIn', now);
            }
          }
          const blocks = match.phase === 'round_end';
          pendingRoundOverlayAfterCutIn = blocks;
          triggerCutIn(ev.seat, 'ron', MJ_PALETTE.crimson, extractCutInTiles(match, ev), now, blocks, 'happy');
          slowBeat = true;
          break;
        }
        case 'draw_round': {
          opts.playSfx?.('draw');
          winnerTabIndex = 0;
          pendingRoundOverlayAfterCutIn = false;
          slowBeat = true;
          break;
        }
        case 'match_end': {
          opts.playSfx?.('win');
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
    screen = 'table';
    overlay = null;
    autoWin = false;
    autoNoCall = false;
    autoTsumogiri = false;
    tenpaiPanelOpen = false;
    lastSettlement = null;
    settledMatchRef = null;
    pendingRoundOverlayAfterCutIn = false;
    resetHandAnimations(false);
    lastObservedDrawnTileId = null;
    lastHandTileX.clear();
    cutIn = null;
    cutInRefs = null;
    cutInLayer.eventMode = 'none';
    clearContainer(cutInLayer);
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
    overlay = null;
    selectedTileId = null;
    hoveredTileId = null;
    riichiSelectMode = false;
    comboPicker = null;
    tenpaiPanelOpen = false;
    cutIn = null;
    cutInRefs = null;
    pendingRoundOverlayAfterCutIn = false;
    lastSettlement = null;
    settledMatchRef = null;
    resetHandAnimations(false);
    lastObservedDrawnTileId = null;
    handTileNodes.clear();
    lastHandTileX.clear();
    speechBubbles.clear();
    seatExpressions.clear();
    cutInLayer.eventMode = 'none';
    clearContainer(cutInLayer);
    rebuildScreen();
    rebuildOverlay();
    opts.markDirty();
  }

  function advanceRound(): void {
    if (!match || match.phase !== 'round_end') return;
    const now = performance.now();
    const ev = match.advanceNextRound();
    handleMatchEvent(ev, now);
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

      refs.bandNode.scale.set(1, Math.max(0.06, easeOut));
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
      // 18%–78%: Speed lines sweep + halo pulse + tile float & sheen sweep
      const u = (p - 0.18) / 0.6;
      refs.bandNode.scale.set(1, 1);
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
      if (refs.haloNode) {
        refs.haloNode.alpha = 0.52 + 0.38 * Math.sin(u * Math.PI * 5);
      }
      if (refs.sealRingNode) {
        refs.sealRingNode.rotation = u * Math.PI * 1.15;
      }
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
      refs.bandNode.scale.set(1, Math.max(0.12, 1 - easeIn * 0.78));
      refs.leftNode.x = refs.leftTargetX - easeIn * 44;
      refs.tilesNode.x = refs.rightTargetX + easeIn * 44;
      refs.titleNode.scale.set(1 + easeIn * 0.08);
      refs.flashGfx.alpha = 0;
      if (refs.sheenNode) refs.sheenNode.alpha = 0;
      cutInLayer.alpha = Math.max(0, 1 - easeIn);
    }

    if (refs.skipNode) {
      refs.skipNode.alpha = 0.65 + 0.35 * Math.sin(elapsed * 0.008);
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
    const isPortrait = H > W || W < 680;
    const isWin = cutIn.actionKind === 'tsumo' || cutIn.actionKind === 'ron';
    const bandCy = Math.round(H * 0.44);
    const bandH = isPortrait ? (isWin ? 142 : 122) : isWin ? 176 : 148;
    const skewPx = isPortrait ? 18 : 28;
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
    const contentSpan = isPortrait ? Math.max(300, W - 16) : Math.min(720, W - 40);
    const contentLeft = Math.round((W - contentSpan) * 0.5);
    const leftSlotW = isPortrait ? Math.round(contentSpan * 0.27) : Math.round(contentSpan * 0.28);
    const rightSlotW = isPortrait ? Math.round(contentSpan * 0.29) : Math.round(contentSpan * 0.30);
    const centerSlotW = Math.max(96, contentSpan - leftSlotW - rightSlotW - 8);

    const leftTargetX = Math.round(contentLeft + leftSlotW * 0.5);
    const centerTargetX = Math.round(contentLeft + leftSlotW + 4 + centerSlotW * 0.5);
    const rightTargetX = Math.round(contentLeft + contentSpan - rightSlotW * 0.5);

    // Left Anchor: NPC Portrait OR Human Wind Gold Seal
    const leftNode = new Container();
    leftNode.position.set(leftTargetX, bandCy);
    leftNode.eventMode = 'none';
    cutInLayer.addChild(leftNode);

    let haloNode: Graphics | undefined;
    let sealRingNode: Graphics | undefined;

    if (!cutIn.isHuman && cutIn.profile) {
      const pSize = Math.min(leftSlotW - 6, isPortrait ? (isWin ? 92 : 84) : isWin ? 132 : 116);
      haloNode = new Graphics();
      haloNode
        .roundRect(-pSize * 0.5 - 6, -pSize * 0.5 - 6, pSize + 12, pSize + 12, Math.round(pSize * 0.25))
        .fill({ color: cutIn.accentColor, alpha: 0.45 })
        .stroke({ color: MJ_PALETTE.goldBright, width: 2.4, alpha: 0.9 });
      leftNode.addChild(haloNode);

      const portrait = createPortraitFrame({
        size: pSize,
        role: cutIn.profile.role,
        gender: cutIn.profile.gender,
        expression: cutIn.expression,
        portraitTexture: opts.portraitTexture,
        shape: 'rounded',
        borderColor: isWin ? MJ_PALETTE.goldBright : cutIn.accentColor,
        borderWidth: 3,
      });
      portrait.position.set(-pSize * 0.5, -pSize * 0.5);
      leftNode.addChild(portrait);
    } else {
      // Human Player (no portrait): Imperial Self-Wind Gold Seal + Parlor Emblem Watermark
      const sealSize = Math.min(leftSlotW - 6, isPortrait ? 80 : 104);
      const signTex = opts.uiIcon('mahjong-sign');
      if (signTex && !signTex.destroyed) {
        const wm = new Sprite({ texture: signTex, roundPixels: true });
        wm.anchor.set(0.5, 0.5);
        wm.width = Math.round(sealSize * 1.28);
        wm.height = Math.round(sealSize * 1.28);
        wm.alpha = 0.24;
        wm.rotation = -0.14;
        wm.eventMode = 'none';
        leftNode.addChild(wm);
      }

      sealRingNode = new Graphics();
      const ringR = sealSize * 0.58;
      sealRingNode.circle(0, 0, ringR).stroke({ color: MJ_PALETTE.goldBright, width: 1.8, alpha: 0.72 });
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const r0 = ringR - 3;
        const r1 = ringR + 5;
        sealRingNode
          .moveTo(Math.cos(ang) * r0, Math.sin(ang) * r0)
          .lineTo(Math.cos(ang) * r1, Math.sin(ang) * r1)
          .stroke({ color: MJ_PALETTE.goldBright, width: 2.2, alpha: 0.9 });
      }
      leftNode.addChild(sealRingNode);

      haloNode = new Graphics();
      haloNode
        .roundRect(-sealSize * 0.5 - 4, -sealSize * 0.5 - 4, sealSize + 8, sealSize + 8, 16)
        .fill({ color: cutIn.accentColor, alpha: 0.35 });
      leftNode.addChild(haloNode);

      const sealBg = new Graphics();
      sealBg
        .roundRect(-sealSize * 0.5, -sealSize * 0.5, sealSize, sealSize, 14)
        .fill({ color: MJ_PALETTE.crimsonDark, alpha: 0.96 })
        .stroke({ color: MJ_PALETTE.goldBright, width: 2.6 });
      sealBg
        .roundRect(-sealSize * 0.5 + 5, -sealSize * 0.5 + 5, sealSize - 10, sealSize - 10, 10)
        .stroke({ color: MJ_PALETTE.gold, width: 1.3, alpha: 0.85 });
      leftNode.addChild(sealBg);

      const windGlyph = makeText(
        windLabel(cutIn.seatWind),
        Math.round(sealSize * 0.46),
        MJ_PALETTE.goldBright,
        {
          bold: true,
          anchorX: 0.5,
          anchorY: 0.5,
          strokeColor: MJ_PALETTE.inkDark,
          strokeWidth: 3.5,
        },
      );
      windGlyph.position.set(0, -Math.round(sealSize * 0.08));
      leftNode.addChild(windGlyph);

      const youPill = createPill(t('mahjong.lobby.youLabel'), MJ_PALETTE.gold, MJ_PALETTE.inkDark, {
        fontSize: isPortrait ? 10 : 11,
        height: isPortrait ? 17 : 19,
        padX: 7,
        bold: true,
      });
      youPill.container.position.set(-Math.round(youPill.width * 0.5), Math.round(sealSize * 0.5 - youPill.height * 0.6));
      leftNode.addChild(youPill.container);
    }

    // Center: Double-Stroked Calligraphy Action Text + Speaker Subtitle Pill
    const titleNode = new Container();
    titleNode.position.set(centerTargetX, bandCy);
    titleNode.eventMode = 'none';
    cutInLayer.addChild(titleNode);

    const actionFontSize = isPortrait ? (isWin ? 40 : 34) : isWin ? 54 : 46;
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
    const maxActionW = Math.max(84, centerSlotW - 8);
    if (mainText.width > maxActionW) {
      const sc = maxActionW / mainText.width;
      mainText.scale.set(sc);
      shadowText.scale.set(sc);
    }
    shadowText.position.set(2, -10);
    mainText.position.set(0, -13);
    titleNode.addChild(shadowText);
    titleNode.addChild(mainText);

    const speakerPill = createPill(cutIn.speaker, MJ_PALETTE.panelBg, MJ_PALETTE.ivory, {
      borderColor: MJ_PALETTE.gold,
      fontSize: isPortrait ? 11 : 13,
      height: isPortrait ? 21 : 24,
      padX: 10,
      maxWidth: maxActionW,
    });
    speakerPill.container.position.set(
      -Math.round(speakerPill.width * 0.5),
      Math.round(mainText.height * 0.5 - 4),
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
    let sheenSpan = 80;
    let riichiStickNode: Sprite | undefined;
    let riichiStickTargetX = 0;

    if (isWin) {
      starburstNode = new Graphics();
      const rays = 12;
      const outerR = isPortrait ? 56 : 76;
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
    const maxTilesW = Math.max(64, rightSlotW - 8);
    const tileGap = count > 2 ? 2 : 4;
    const desiredW =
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
              : 32;
    const tileW = Math.max(
      18,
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
        const stickSize = isPortrait ? 34 : 44;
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

    // Optional tap-to-skip hint below band for Win Cut-Ins
    let skipNode: Container | undefined;
    if (cutIn.blocksRoundOverlay) {
      const skipPill = createPill(t('mahjong.table.cutInSkip'), MJ_PALETTE.bgDark, MJ_PALETTE.ivorySoft, {
        borderColor: MJ_PALETTE.goldMuted,
        fontSize: 11,
        height: 22,
        padX: 10,
      });
      skipPill.container.position.set(
        Math.round((W - skipPill.width) * 0.5),
        Math.min(H - viewport.inset.bottom - 30, Math.round(bandCy + halfH + 12)),
      );
      cutInLayer.addChild(skipPill.container);
      skipNode = skipPill.container;
    }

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
      haloNode,
      sealRingNode,
      starburstNode,
      sheenNode,
      sheenSpan,
      riichiStickNode,
      riichiStickTargetX,
      flashGfx,
      skipNode,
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
          overlay = null;
          rebuildScreen();
          rebuildOverlay();
          opts.markDirty();
        },
        onClose: () => {
          overlay = null;
          rebuildOverlay();
          opts.markDirty();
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
          overlay = null;
          rebuildOverlay();
          opts.markDirty();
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
          overlay = null;
          rebuildOverlay();
          opts.markDirty();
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
        activeOverlayHandle = buildRoundResultOverlay(overlayLayer, ctx, {
          match,
          result: match.roundResult,
          winnerTabIndex,
          onSelectWinnerTab: (idx) => {
            winnerTabIndex = idx;
            rebuildOverlay();
            opts.markDirty();
          },
          onAdvance: () => {
            advanceRound();
          },
        });
        return;
      }

      if (match.phase === 'match_end' && match.matchResult) {
        const nextCost = mahjongEntryCost(opts.getWorld(), mode);
        activeOverlayHandle = buildFinalResultOverlay(overlayLayer, ctx, {
          result: match.matchResult,
          settlement: lastSettlement,
          canPlayAgain: nextCost.affordable && !pendingMatchAction,
          playAgainDisabledLabel: t('mahjong.lobby.insufficientCoins'),
          onPlayAgain: () => {
            startNewMatch();
          },
          onBackLobby: () => {
            returnToLobby();
          },
        });
      }
    }
  }

  // ==========================================================================
  // Screen A: Parlor Lobby
  // ==========================================================================
  function buildLobby(): void {
    table3d?.setVisible(false);
    clearLobbyScroll();
    clearContainer(screenLayer);
    pulseNodes = [];
    speechBubbleNodes.clear();
    handTileNodes.clear();

    const W = viewport.width;
    const H = viewport.height;
    const { inset } = viewport;
    const isLandscape = W >= 720 && W > H;

    // 1. Full-bleed background + translucent warm dark veil
    const fallbackBg = new Graphics();
    fallbackBg.rect(0, 0, W, H).fill({ color: 0x241810 });
    screenLayer.addChild(fallbackBg);

    if (parlorBgTex && !parlorBgTex.destroyed) {
      const bgSprite = new Sprite({ texture: parlorBgTex, roundPixels: true });
      bgSprite.eventMode = 'none';
      coverSprite(bgSprite, parlorBgTex, W, H);
      screenLayer.addChild(bgSprite);
    }

    const veil = new Graphics();
    veil.rect(0, 0, W, H).fill({ color: MJ_PALETTE.bgDark, alpha: 0.42 });
    screenLayer.addChild(veil);

    // 2. Top Header Bar
    const headerH = 54;
    const headerY = inset.top;
    const headerBg = new Graphics();
    headerBg.rect(0, 0, W, headerY + headerH).fill({ color: MJ_PALETTE.bgDark, alpha: 0.80 });
    headerBg.rect(0, headerY + headerH - 1.5, W, 1.5).fill({ color: MJ_PALETTE.gold, alpha: 0.7 });
    screenLayer.addChild(headerBg);

    const narrowHeader = W < 440;
    const sideBtnW = narrowHeader ? 84 : 106;
    const exitBtn = createButton({
      width: sideBtnW,
      height: 36,
      label: t('mahjong.exit'),
      icon: opts.uiIcon('house-exit'),
      iconSize: 18,
      bgColor: MJ_PALETTE.panelCard,
      borderColor: MJ_PALETTE.goldMuted,
      fontSize: narrowHeader ? 12 : 13,
      radius: 10,
      onTap: () => opts.onExit(),
      markDirty: opts.markDirty,
    });
    exitBtn.position.set(inset.left + 10, headerY + Math.round((headerH - 36) * 0.5));
    screenLayer.addChild(exitBtn);

    const rulesBtn = createButton({
      width: sideBtnW,
      height: 36,
      label: t('mahjong.rules'),
      icon: opts.uiIcon('mahjong-rules'),
      iconSize: 18,
      bgColor: MJ_PALETTE.jadeDark,
      borderColor: MJ_PALETTE.gold,
      fontSize: narrowHeader ? 12 : 13,
      radius: 10,
      onTap: () => {
        overlay = { kind: 'yaku' };
        rebuildOverlay();
        opts.markDirty();
      },
      markDirty: opts.markDirty,
    });
    rulesBtn.position.set(W - inset.right - sideBtnW - 10, headerY + Math.round((headerH - 36) * 0.5));
    screenLayer.addChild(rulesBtn);

    // Center Title + Sign icon
    const titleGroup = new Container();
    titleGroup.eventMode = 'none';
    const signTex = opts.uiIcon('mahjong-sign');
    let titleOffsetX = 0;
    if (signTex && !signTex.destroyed && W >= 380) {
      const signSpr = new Sprite({ texture: signTex, roundPixels: true });
      signSpr.width = 26;
      signSpr.height = 26;
      signSpr.y = 0;
      titleGroup.addChild(signSpr);
      titleOffsetX = 32;
    }
    const titleText = makeText(t('mahjong.title'), narrowHeader ? 16 : 20, MJ_PALETTE.goldBright, {
      bold: true,
    });
    const maxCenterW = Math.max(80, W - (inset.left + inset.right) - sideBtnW * 2 - 36 - titleOffsetX);
    if (titleText.width > maxCenterW) {
      titleText.scale.set(maxCenterW / titleText.width);
    }
    titleText.position.set(titleOffsetX, Math.round((26 - titleText.height) * 0.5));
    titleGroup.addChild(titleText);
    const totalTitleW = titleOffsetX + titleText.width;
    titleGroup.position.set(
      Math.round((W - totalTitleW) * 0.5),
      headerY + Math.round((headerH - 26) * 0.5),
    );
    screenLayer.addChild(titleGroup);

    // 3. Responsive Scrollable Body
    const bodyTop = headerY + headerH + 8;
    const bodyAvailH = Math.max(200, H - bodyTop - inset.bottom - 8);
    const availW = Math.max(296, W - inset.left - inset.right - 20);
    const colW = isLandscape ? Math.min(860, availW) : Math.min(540, availW);
    const colX = Math.round(inset.left + (W - inset.left - inset.right - colW) * 0.5);

    const scroll = createScrollContainer({
      width: colW,
      height: bodyAvailH,
      initialScroll: lobbyScrollY,
      onScrollChange: (y) => {
        lobbyScrollY = y;
      },
      markDirty: opts.markDirty,
    });
    scroll.root.position.set(colX, bodyTop);
    screenLayer.addChild(scroll.root);
    lobbyScrollHandle = scroll;

    const innerW = colW - 8;
    let curY = 4;

    // --- Card 1: Mode, Length & Coin Fee Panel ---
    const worldNow = opts.getWorld();
    const worldCoins: bigint = typeof worldNow?.coins === 'bigint' ? worldNow.coins : 0n;
    const entryCost = mahjongEntryCost(worldNow, mode);
    const hasDebt = entryCost.debt > 0n;

    const splitSettings = innerW >= 580;
    const ruleBarOffset = splitSettings ? 84 : 148;
    const economyRowY = ruleBarOffset + 30;
    const debtBarH = hasDebt ? (innerW < 340 ? 40 : 28) : 0;
    const debtGap = hasDebt ? 6 : 0;
    const hintY = economyRowY + 28 + debtGap + debtBarH + 5;
    const settingsCardH = hintY + 22;

    const settingsCard = new Graphics();
    settingsCard
      .roundRect(0, curY, innerW, settingsCardH, 14)
      .fill({ color: MJ_PALETTE.panelBg, alpha: 0.90 })
      .stroke({ color: MJ_PALETTE.gold, width: 1.5, alpha: 0.85 });
    scroll.content.addChild(settingsCard);

    const buildSegmentedPair = (
      x: number,
      y: number,
      w: number,
      sectionLabel: string,
      leftLabel: string,
      leftActive: boolean,
      onLeft: () => void,
      rightLabel: string,
      rightActive: boolean,
      onRight: () => void,
    ) => {
      const lbl = makeText(sectionLabel, 13, MJ_PALETTE.ivorySoft, { bold: true });
      lbl.position.set(x, y);
      scroll.content.addChild(lbl);

      const segGap = 8;
      const segW = Math.floor((w - segGap) * 0.5);
      const segY = y + 22;

      const btnL = createButton({
        width: segW,
        height: 40,
        label: leftLabel,
        bgColor: leftActive ? MJ_PALETTE.gold : MJ_PALETTE.panelCard,
        bgHoverColor: leftActive ? MJ_PALETTE.goldBright : MJ_PALETTE.panelCardHover,
        borderColor: leftActive ? MJ_PALETTE.goldBright : MJ_PALETTE.goldDark,
        textColor: leftActive ? MJ_PALETTE.inkDark : MJ_PALETTE.ivory,
        fontSize: 14,
        bold: true,
        highlightTop: leftActive,
        onTap: onLeft,
        markDirty: opts.markDirty,
      });
      btnL.position.set(x, segY);
      scroll.content.addChild(btnL);

      const btnR = createButton({
        width: segW,
        height: 40,
        label: rightLabel,
        bgColor: rightActive ? MJ_PALETTE.gold : MJ_PALETTE.panelCard,
        bgHoverColor: rightActive ? MJ_PALETTE.goldBright : MJ_PALETTE.panelCardHover,
        borderColor: rightActive ? MJ_PALETTE.goldBright : MJ_PALETTE.goldDark,
        textColor: rightActive ? MJ_PALETTE.inkDark : MJ_PALETTE.ivory,
        fontSize: 14,
        bold: true,
        highlightTop: rightActive,
        onTap: onRight,
        markDirty: opts.markDirty,
      });
      btnR.position.set(x + segW + segGap, segY);
      scroll.content.addChild(btnR);
    };

    if (splitSettings) {
      const halfW = Math.floor((innerW - 44) * 0.5);
      buildSegmentedPair(
        14,
        curY + 12,
        halfW,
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
        14 + halfW + 16,
        curY + 12,
        halfW,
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
        12,
        curY + 10,
        innerW - 24,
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
        12,
        curY + 78,
        innerW - 24,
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

    // Rule summary strip
    const ruleText = makeText(
      mode === '4p' ? t('mahjong.lobby.ruleChips4p') : t('mahjong.lobby.ruleChips3p'),
      12,
      MJ_PALETTE.goldBright,
      { anchorX: 0.5 },
    );
    const maxRuleW = innerW - 28;
    if (ruleText.width > maxRuleW) ruleText.scale.set(maxRuleW / ruleText.width);
    const ruleBarY = curY + ruleBarOffset;
    const ruleBg = new Graphics();
    ruleBg
      .roundRect(12, ruleBarY, innerW - 24, 24, 8)
      .fill({ color: MJ_PALETTE.jadeDark, alpha: 0.9 })
      .stroke({ color: MJ_PALETTE.jadeBorder, width: 1 });
    scroll.content.addChild(ruleBg);
    ruleText.position.set(innerW * 0.5, ruleBarY + Math.round((24 - ruleText.height) * 0.5));
    scroll.content.addChild(ruleText);

    // Balance & Entry Fee Row
    const ecoY = curY + economyRowY;
    const ecoGap = 8;
    const ecoChipW = Math.floor((innerW - 24 - ecoGap) * 0.5);
    const ecoChipH = 26;

    const balBg = new Graphics();
    balBg
      .roundRect(12, ecoY, ecoChipW, ecoChipH, 8)
      .fill({ color: MJ_PALETTE.panelCard, alpha: 0.96 })
      .stroke({ color: entryCost.affordable ? MJ_PALETTE.goldMuted : MJ_PALETTE.crimson, width: 1.2 });
    scroll.content.addChild(balBg);

    let balTextX = 18;
    const coinIconTex = opts.uiIcon('coin');
    if (coinIconTex && !coinIconTex.destroyed) {
      const cSpr = new Sprite({ texture: coinIconTex, roundPixels: true });
      cSpr.width = 15;
      cSpr.height = 15;
      cSpr.position.set(balTextX, ecoY + Math.round((ecoChipH - 15) * 0.5));
      cSpr.eventMode = 'none';
      scroll.content.addChild(cSpr);
      balTextX += 19;
    }
    const balText = makeText(
      t('mahjong.lobby.balance', { amount: formatCoins(worldCoins) }),
      12,
      entryCost.affordable ? MJ_PALETTE.goldBright : 0xff8a80,
      { bold: true },
    );
    const maxBalW = Math.max(40, 12 + ecoChipW - balTextX - 6);
    if (balText.width > maxBalW) balText.scale.set(maxBalW / balText.width);
    balText.position.set(balTextX, ecoY + Math.round((ecoChipH - balText.height) * 0.5));
    scroll.content.addChild(balText);

    const feeX = 12 + ecoChipW + ecoGap;
    const feeBg = new Graphics();
    feeBg
      .roundRect(feeX, ecoY, ecoChipW, ecoChipH, 8)
      .fill({ color: MJ_PALETTE.panelCard, alpha: 0.96 })
      .stroke({ color: MJ_PALETTE.goldMuted, width: 1.2 });
    scroll.content.addChild(feeBg);

    const feeText = makeText(
      t('mahjong.lobby.entryFee', { amount: formatCoins(entryCost.buyIn) }),
      12,
      MJ_PALETTE.ivory,
      { bold: true, anchorX: 0.5 },
    );
    const maxFeeW = Math.max(40, ecoChipW - 12);
    if (feeText.width > maxFeeW) feeText.scale.set(maxFeeW / feeText.width);
    feeText.position.set(feeX + ecoChipW * 0.5, ecoY + Math.round((ecoChipH - feeText.height) * 0.5));
    scroll.content.addChild(feeText);

    // Prominent Debt Alert Strip (when debt > 0)
    if (hasDebt) {
      const debtY = ecoY + ecoChipH + 6;
      const debtW = innerW - 24;
      const debtBg = new Graphics();
      debtBg
        .roundRect(12, debtY, debtW, debtBarH, 8)
        .fill({ color: MJ_PALETTE.crimsonDark, alpha: 0.94 })
        .stroke({ color: MJ_PALETTE.crimson, width: 1.5 });
      scroll.content.addChild(debtBg);

      const debtStr = t('mahjong.lobby.debtNotice', { amount: formatCoins(entryCost.debt) });
      const totalStr = t('mahjong.lobby.totalCost', { amount: formatCoins(entryCost.total) });
      if (innerW < 340) {
        const dNode = makeText(debtStr, 11, MJ_PALETTE.ivory, { bold: true, anchorX: 0.5 });
        if (dNode.width > debtW - 14) dNode.scale.set((debtW - 14) / dNode.width);
        dNode.position.set(12 + debtW * 0.5, debtY + 4);
        scroll.content.addChild(dNode);

        const tNode = makeText(totalStr, 11, MJ_PALETTE.goldBright, { bold: true, anchorX: 0.5 });
        if (tNode.width > debtW - 14) tNode.scale.set((debtW - 14) / tNode.width);
        tNode.position.set(12 + debtW * 0.5, debtY + 21);
        scroll.content.addChild(tNode);
      } else {
        const halfDebtW = Math.floor((debtW - 24) * 0.5);
        const dNode = makeText(debtStr, 12, MJ_PALETTE.ivory, { bold: true });
        if (dNode.width > halfDebtW) dNode.scale.set(halfDebtW / dNode.width);
        dNode.position.set(20, debtY + Math.round((debtBarH - dNode.height) * 0.5));
        scroll.content.addChild(dNode);

        const tNode = makeText(totalStr, 12, MJ_PALETTE.goldBright, { bold: true, anchorX: 1 });
        if (tNode.width > halfDebtW) tNode.scale.set(halfDebtW / tNode.width);
        tNode.position.set(12 + debtW - 10, debtY + Math.round((debtBarH - tNode.height) * 0.5));
        scroll.content.addChild(tNode);
      }
    }

    // Concise settlement rate hint
    const hintText = makeText(t('mahjong.lobby.feeHint'), 11, MJ_PALETTE.ivorySoft, { anchorX: 0.5 });
    if (hintText.width > innerW - 24) hintText.scale.set((innerW - 24) / hintText.width);
    hintText.position.set(innerW * 0.5, curY + hintY);
    scroll.content.addChild(hintText);

    curY += settingsCardH + 12;

    // --- Card 2: Opponents Panel ---
    const opponents = activeOpponentsForMode();
    const seatLabels =
      mode === '4p'
        ? [t('mahjong.lobby.seatRight'), t('mahjong.lobby.seatAcross'), t('mahjong.lobby.seatLeft')]
        : [t('mahjong.lobby.seatRight'), t('mahjong.lobby.seatLeft')];

    const wideCards = innerW >= 580;
    const oppHeaderH = 44;
    const cardGap = 10;
    const oppBodyH = wideCards ? 210 : opponents.length * 86 + (opponents.length - 1) * 8;
    const oppPanelH = oppHeaderH + oppBodyH + 16;

    const oppPanelBg = new Graphics();
    oppPanelBg
      .roundRect(0, curY, innerW, oppPanelH, 14)
      .fill({ color: MJ_PALETTE.panelBg, alpha: 0.90 })
      .stroke({ color: MJ_PALETTE.gold, width: 1.5, alpha: 0.85 });
    scroll.content.addChild(oppPanelBg);

    const oppTitle = makeText(t('mahjong.lobby.opponentsTitle'), 15, MJ_PALETTE.goldBright, { bold: true });
    oppTitle.position.set(14, curY + 13);
    scroll.content.addChild(oppTitle);

    const randBtn = createButton({
      width: 112,
      height: 30,
      label: t('mahjong.lobby.randomOpponents'),
      icon: opts.uiIcon('mahjong-shuffle'),
      iconSize: 16,
      bgColor: MJ_PALETTE.panelCard,
      borderColor: MJ_PALETTE.gold,
      fontSize: 12,
      radius: 8,
      onTap: () => {
        selectedOpponents = pickRandomDistinct(roster, 3);
        rebuildScreen();
        opts.markDirty();
      },
      markDirty: opts.markDirty,
    });
    randBtn.position.set(innerW - 124, curY + 8);
    scroll.content.addChild(randBtn);

    const cardsTopY = curY + oppHeaderH + 4;

    if (wideCards) {
      const cardCount = opponents.length;
      const singleW = Math.min(265, Math.floor((innerW - 28 - cardGap * (cardCount - 1)) / cardCount));
      const totalCardsW = singleW * cardCount + cardGap * (cardCount - 1);
      const startX = Math.round((innerW - totalCardsW) * 0.5);

      opponents.forEach((profile, idx) => {
        const cx = startX + idx * (singleW + cardGap);
        const cy = cardsTopY;
        const cBg = new Graphics();
        cBg.roundRect(cx, cy, singleW, oppBodyH, 12)
          .fill({ color: MJ_PALETTE.panelCard, alpha: 0.96 })
          .stroke({ color: MJ_PALETTE.goldMuted, width: 1.3 });
        scroll.content.addChild(cBg);

        const seatPill = createPill(seatLabels[idx], MJ_PALETTE.jadeDark, MJ_PALETTE.goldBright, {
          borderColor: MJ_PALETTE.jadeBorder,
          fontSize: 11,
          height: 21,
          padX: 8,
        });
        seatPill.container.position.set(cx + 10, cy + 8);
        scroll.content.addChild(seatPill.container);

        const pSize = 76;
        const portrait = createPortraitFrame({
          size: pSize,
          role: profile.role,
          gender: profile.gender,
          expression: 'smile',
          portraitTexture: opts.portraitTexture,
          shape: 'circle',
          borderColor: STYLE_COLORS[profile.style],
          borderWidth: 2.5,
        });
        portrait.position.set(cx + Math.round((singleW - pSize) * 0.5), cy + 16);
        scroll.content.addChild(portrait);

        const nameText = makeText(characterName(profile.role, profile.gender), 16, MJ_PALETTE.ivory, {
          bold: true,
          anchorX: 0.5,
        });
        nameText.position.set(cx + singleW * 0.5, cy + 98);
        scroll.content.addChild(nameText);

        const roleText = makeText(characterTitle(profile.role), 11, MJ_PALETTE.muted, { anchorX: 0.5 });
        if (roleText.width > singleW - 16) roleText.scale.set((singleW - 16) / roleText.width);
        roleText.position.set(cx + singleW * 0.5, cy + 120);
        scroll.content.addChild(roleText);

        const stylePill = createPill(
          t(`mahjong.styles.${profile.style}`),
          STYLE_COLORS[profile.style],
          MJ_PALETTE.ivory,
          { fontSize: 10, height: 21, padX: 7 },
        );
        const diffPill = createPill(
          `${t(`mahjong.difficulty.d${profile.difficulty}`)} ${difficultyStars(profile.difficulty)}`,
          DIFFICULTY_COLORS[profile.difficulty],
          MJ_PALETTE.goldBright,
          { fontSize: 10, height: 21, padX: 7 },
        );
        const pillsW = stylePill.width + 6 + diffPill.width;
        const pillStartX = cx + Math.round((singleW - pillsW) * 0.5);
        stylePill.container.position.set(pillStartX, cy + 140);
        diffPill.container.position.set(pillStartX + stylePill.width + 6, cy + 140);
        scroll.content.addChild(stylePill.container);
        scroll.content.addChild(diffPill.container);

        const changeBtn = createButton({
          width: singleW - 24,
          height: 32,
          label: t('mahjong.lobby.changeOpponent'),
          bgColor: MJ_PALETTE.panelBgAlt,
          borderColor: MJ_PALETTE.goldMuted,
          fontSize: 13,
          radius: 8,
          onTap: () => {
            pickerScrollY = 0;
            overlay = { kind: 'pickOpponent', slotIndex: idx };
            rebuildOverlay();
            opts.markDirty();
          },
          markDirty: opts.markDirty,
        });
        changeBtn.position.set(cx + 12, cy + oppBodyH - 40);
        scroll.content.addChild(changeBtn);
      });
    } else {
      // Compact horizontal rows for portrait phones (320px+)
      const rowH = 86;
      opponents.forEach((profile, idx) => {
        const ry = cardsTopY + idx * (rowH + 8);
        const rx = 10;
        const rw = innerW - 20;

        const rBg = new Graphics();
        rBg.roundRect(rx, ry, rw, rowH, 12)
          .fill({ color: MJ_PALETTE.panelCard, alpha: 0.96 })
          .stroke({ color: MJ_PALETTE.goldMuted, width: 1.2 });
        scroll.content.addChild(rBg);

        const pSize = 62;
        const portrait = createPortraitFrame({
          size: pSize,
          role: profile.role,
          gender: profile.gender,
          expression: 'smile',
          portraitTexture: opts.portraitTexture,
          shape: 'rounded',
          borderColor: STYLE_COLORS[profile.style],
          borderWidth: 2,
        });
        portrait.position.set(rx + 10, ry + Math.round((rowH - pSize) * 0.5));
        scroll.content.addChild(portrait);

        const btnW = 62;
        const infoX = rx + pSize + 20;
        const infoMaxW = Math.max(80, rw - (pSize + 20) - btnW - 14);

        const seatPill = createPill(seatLabels[idx], MJ_PALETTE.jadeDark, MJ_PALETTE.goldBright, {
          fontSize: 10,
          height: 19,
          padX: 6,
        });
        seatPill.container.position.set(infoX, ry + 10);
        scroll.content.addChild(seatPill.container);

        const nameNode = makeText(characterName(profile.role, profile.gender), 15, MJ_PALETTE.ivory, {
          bold: true,
        });
        const maxNameW = Math.max(40, infoMaxW - seatPill.width - 6);
        if (nameNode.width > maxNameW) nameNode.scale.set(maxNameW / nameNode.width);
        nameNode.position.set(infoX + seatPill.width + 6, ry + 10);
        scroll.content.addChild(nameNode);

        const roleNode = makeText(characterTitle(profile.role), 11, MJ_PALETTE.muted);
        if (roleNode.width > infoMaxW) roleNode.scale.set(infoMaxW / roleNode.width);
        roleNode.position.set(infoX, ry + 34);
        scroll.content.addChild(roleNode);

        const stylePill = createPill(
          t(`mahjong.styles.${profile.style}`),
          STYLE_COLORS[profile.style],
          MJ_PALETTE.ivory,
          { fontSize: 10, height: 20, padX: 6 },
        );
        stylePill.container.position.set(infoX, ry + 56);
        scroll.content.addChild(stylePill.container);

        const diffPill = createPill(
          `${t(`mahjong.difficulty.d${profile.difficulty}`)} ${difficultyStars(profile.difficulty)}`,
          DIFFICULTY_COLORS[profile.difficulty],
          MJ_PALETTE.goldBright,
          { fontSize: 10, height: 20, padX: 6 },
        );
        if (stylePill.width + 5 + diffPill.width <= infoMaxW + 8) {
          diffPill.container.position.set(infoX + stylePill.width + 5, ry + 56);
          scroll.content.addChild(diffPill.container);
        }

        const changeBtn = createButton({
          width: btnW,
          height: 34,
          label: t('mahjong.lobby.changeOpponent'),
          bgColor: MJ_PALETTE.panelBgAlt,
          borderColor: MJ_PALETTE.goldMuted,
          fontSize: 12,
          radius: 8,
          onTap: () => {
            pickerScrollY = 0;
            overlay = { kind: 'pickOpponent', slotIndex: idx };
            rebuildOverlay();
            opts.markDirty();
          },
          markDirty: opts.markDirty,
        });
        changeBtn.position.set(rx + rw - btnW - 10, ry + Math.round((rowH - 34) * 0.5));
        scroll.content.addChild(changeBtn);
      });
    }

    curY += oppPanelH + 16;

    // --- Primary CTA: Start Match ---
    const ctaW = Math.min(320, innerW);
    const ctaH = 50;
    const canStart = entryCost.affordable && !pendingMatchAction;
    const startBtn = createButton({
      width: ctaW,
      height: ctaH,
      label: entryCost.affordable
        ? t('mahjong.lobby.startMatch')
        : t('mahjong.lobby.insufficientCoins'),
      bgColor: MJ_PALETTE.gold,
      bgHoverColor: MJ_PALETTE.goldBright,
      borderColor: MJ_PALETTE.goldBright,
      textColor: MJ_PALETTE.inkDark,
      fontSize: 18,
      radius: 14,
      bold: true,
      disabled: !canStart,
      highlightTop: true,
      onTap: () => startNewMatch(),
      markDirty: opts.markDirty,
    });
    startBtn.position.set(Math.round((innerW - ctaW) * 0.5), curY);
    scroll.content.addChild(startBtn);

    curY += ctaH + 16;
    scroll.setContentHeight(curY);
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

      const bg = new Graphics();
      bg.roundRect(0, 0, plateW, plateH, 9)
        .fill({ color: MJ_PALETTE.panelBg, alpha: 0.90 })
        .stroke({
          color: isTurn ? MJ_PALETTE.goldBright : seat.isRiichi ? MJ_PALETTE.crimson : MJ_PALETTE.goldMuted,
          width: isTurn ? 2 : 1.2,
        });
      root.addChild(bg);

      if (isTurn) {
        const turnPulse = new Graphics();
        turnPulse
          .roundRect(-2, -2, plateW + 4, plateH + 4, 11)
          .stroke({ color: MJ_PALETTE.goldBright, width: 2, alpha: 0.72 });
        root.addChild(turnPulse);
        pulseNodes.push(turnPulse);
      }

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

    const bg = new Graphics();
    bg.roundRect(0, 0, plateW, plateH, 10)
      .fill({ color: MJ_PALETTE.panelBg, alpha: 0.88 })
      .stroke({
        color: isTurn ? MJ_PALETTE.goldBright : seat.isRiichi ? MJ_PALETTE.crimson : MJ_PALETTE.goldMuted,
        width: isTurn ? 2.2 : 1.3,
      });
    root.addChild(bg);

    if (isTurn) {
      const turnPulse = new Graphics();
      turnPulse
        .roundRect(-2, -2, plateW + 4, plateH + 4, 12)
        .stroke({ color: MJ_PALETTE.goldBright, width: 2, alpha: 0.7 });
      root.addChild(turnPulse);
      pulseNodes.push(turnPulse);
    }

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
    tailDir?: 'up' | 'left' | 'right';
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
  ): Container {
    const bubble = new Container();
    bubble.eventMode = 'none';

    const fontSize = isPortrait ? 11 : 12;
    const padX = isPortrait ? 9 : 10;
    const padY = isPortrait ? 5 : 6;
    const maxW = Math.max(76, layout.maxW ?? (isPortrait ? 180 : 200));

    const txt = makeText(text, fontSize, MJ_PALETTE.bubbleInk, {
      wordWrapWidth: Math.max(48, maxW - padX * 2),
      bold: false,
    });
    const bw = Math.max(36, Math.min(maxW, Math.ceil(txt.width + padX * 2)));
    const bh = Math.max(24, Math.ceil(txt.height + padY * 2));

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

    const radius = 9;
    const bg = new Graphics();
    // Subtle grounding shadow
    bg.roundRect(0, 1.5, bw, bh, radius).fill({ color: 0x0d0804, alpha: 0.18 });
    // Soft ivory body + warm pale-gold border
    bg.roundRect(0, 0, bw, bh, radius)
      .fill({ color: MJ_PALETTE.bubbleBg, alpha: 0.94 })
      .stroke({ color: MJ_PALETTE.bubbleBorder, width: 1.4, alpha: 0.92 });

    // Delicate triangular pointer aimed at the speaker's avatar
    const tailLen = 6;
    const tailHalf = 4.5;
    if (layout.tailDir === 'up') {
      const minTx = Math.min(bw * 0.5, radius + tailHalf);
      const maxTx = Math.max(bw * 0.5, bw - radius - tailHalf);
      const rawTx =
        layout.tailTargetX !== undefined ? Math.round(layout.tailTargetX - bx) : Math.round(bw * 0.5);
      const tx = Math.max(minTx, Math.min(maxTx, rawTx));
      bg.poly([tx - tailHalf, 1.4, tx + tailHalf, 1.4, tx, -tailLen], true).fill({
        color: MJ_PALETTE.bubbleBg,
        alpha: 0.94,
      });
      bg.moveTo(tx - tailHalf, 0)
        .lineTo(tx, -tailLen)
        .lineTo(tx + tailHalf, 0)
        .stroke({ color: MJ_PALETTE.bubbleBorder, width: 1.4, alpha: 0.92 });
    } else if (layout.tailDir === 'left') {
      const minTy = Math.min(bh * 0.5, radius + tailHalf);
      const maxTy = Math.max(bh * 0.5, bh - radius - tailHalf);
      const rawTy =
        layout.tailTargetY !== undefined ? Math.round(layout.tailTargetY - by) : Math.round(bh * 0.5);
      const ty = Math.max(minTy, Math.min(maxTy, rawTy));
      bg.poly([1.4, ty - tailHalf, 1.4, ty + tailHalf, -tailLen, ty], true).fill({
        color: MJ_PALETTE.bubbleBg,
        alpha: 0.94,
      });
      bg.moveTo(0, ty - tailHalf)
        .lineTo(-tailLen, ty)
        .lineTo(0, ty + tailHalf)
        .stroke({ color: MJ_PALETTE.bubbleBorder, width: 1.4, alpha: 0.92 });
    } else if (layout.tailDir === 'right') {
      const minTy = Math.min(bh * 0.5, radius + tailHalf);
      const maxTy = Math.max(bh * 0.5, bh - radius - tailHalf);
      const rawTy =
        layout.tailTargetY !== undefined ? Math.round(layout.tailTargetY - by) : Math.round(bh * 0.5);
      const ty = Math.max(minTy, Math.min(maxTy, rawTy));
      bg.poly([bw - 1.4, ty - tailHalf, bw - 1.4, ty + tailHalf, bw + tailLen, ty], true).fill({
        color: MJ_PALETTE.bubbleBg,
        alpha: 0.94,
      });
      bg.moveTo(bw, ty - tailHalf)
        .lineTo(bw + tailLen, ty)
        .lineTo(bw, ty + tailHalf)
        .stroke({ color: MJ_PALETTE.bubbleBorder, width: 1.4, alpha: 0.92 });
    }

    bubble.addChild(bg);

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

  function build3DOpponentPlate(
    seat: SeatState,
    seatIdx: number,
    isPortrait: boolean,
    isTurn: boolean,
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
    const nameStr = seatDisplayName(seat);

    // Minimalist frameless 3D opponent badge (no heavy dark box, no redundant score/wind/riichi pills):
    // - Default: refined thin gold portrait border
    // - isTurn: warm-gold breathing glow ring around avatar frame
    // - seat.isRiichi: soft crimson thin border on avatar frame
    const pSize = isPortrait ? 42 : 52;
    const plateW = isPortrait ? 60 : 72;
    const avatarX = Math.round((plateW - pSize) * 0.5);
    const avatarY = 2;
    const nameGap = isPortrait ? 2 : 3;
    const nameFont = isPortrait ? 11 : 12;

    const softCrimson = 0xe04a42;
    const avatarBorderCol = seat.isRiichi
      ? softCrimson
      : isTurn
        ? MJ_PALETTE.goldBright
        : MJ_PALETTE.gold;
    const avatarBorderW = isTurn
      ? isPortrait
        ? 2.2
        : 2.4
      : seat.isRiichi
        ? isPortrait
          ? 2.0
          : 2.2
        : isPortrait
          ? 1.8
          : 2.0;

    if (isTurn) {
      const turnPulse = new Graphics();
      turnPulse
        .roundRect(avatarX - 3, avatarY - 3, pSize + 6, pSize + 6, isPortrait ? 10.5 : 12.5)
        .stroke({ color: MJ_PALETTE.goldBright, width: isPortrait ? 2.2 : 2.5, alpha: 0.9 });
      root.addChild(turnPulse);
      pulseNodes.push(turnPulse);
    }

    if (profile) {
      const avatarShadow = new Graphics();
      avatarShadow
        .roundRect(avatarX - 1, avatarY + 1, pSize + 2, pSize + 2, isPortrait ? 9 : 11)
        .fill({ color: 0x060b08, alpha: 0.36 });
      root.addChild(avatarShadow);

      const portrait = createPortraitFrame({
        size: pSize,
        role: profile.role,
        gender: profile.gender,
        expression: expr,
        portraitTexture: opts.portraitTexture,
        shape: 'rounded',
        borderColor: avatarBorderCol,
        borderWidth: avatarBorderW,
      });
      portrait.position.set(avatarX, avatarY);
      root.addChild(portrait);
    }

    const nameNode = makeText(nameStr, nameFont, MJ_PALETTE.ivory, {
      bold: true,
      anchorX: 0.5,
      strokeColor: 0x120b05,
      strokeWidth: 3,
    });
    const maxNameW = isPortrait ? 64 : 78;
    if (nameNode.width > maxNameW) {
      nameNode.scale.set(maxNameW / nameNode.width);
    }
    const nameY = avatarY + pSize + nameGap;
    nameNode.position.set(plateW * 0.5, nameY);
    root.addChild(nameNode);

    const plateH = Math.ceil(nameY + nameNode.height);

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
    pulseNodes = [];
    speechBubbleNodes.clear();
    handTileNodes.clear();

    if (!match) return;

    const W = viewport.width;
    const H = viewport.height;
    const { inset } = viewport;
    const isPortrait = H > W || W < 680;
    const highlightType = getHighlightedTileType();
    const seat0 = match.seats[0];

    // 1. Transparent Hit Backdrop (3D mode) OR 2D Felt Background Fallback
    if (table3d) {
      const hitBackdrop = new Container();
      hitBackdrop.eventMode = 'static';
      hitBackdrop.hitArea = new Rectangle(0, 0, W, H);
      hitBackdrop.on('pointertap', () => {
        if (selectedTileId !== null || comboPicker !== null || tenpaiPanelOpen) {
          selectedTileId = null;
          comboPicker = null;
          tenpaiPanelOpen = false;
          rebuildScreen();
          opts.markDirty();
        }
      });
      screenLayer.addChild(hitBackdrop);
    } else {
      const feltBase = new Graphics();
      feltBase.rect(0, 0, W, H).fill({ color: MJ_PALETTE.jadeFelt });
      feltBase.eventMode = 'static';
      feltBase.hitArea = new Rectangle(0, 0, W, H);
      feltBase.on('pointertap', () => {
        if (selectedTileId !== null || comboPicker !== null || tenpaiPanelOpen) {
          selectedTileId = null;
          comboPicker = null;
          tenpaiPanelOpen = false;
          rebuildScreen();
          opts.markDirty();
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
    const topY = inset.top + 6;
    const compactToolbar = W < 620;
    const doraTileW = W < 360 ? 16 : isPortrait ? 18 : 22;
    const doraTileH = Math.round(doraTileW / MAHJONG_TILE_RATIO);
    const hudH = Math.max(34, doraTileH + 8);
    const toolBtnH = 34;
    const toolBtnY = topY + Math.round((hudH - toolBtnH) * 0.5);
    const toolGap = compactToolbar ? 5 : 6;
    const exitBtnW = compactToolbar ? 36 : 92;
    const abandonBtnW = compactToolbar ? 48 : 66;
    const rulesBtnW = compactToolbar ? 36 : 92;

    const exitBtn = createButton({
      width: exitBtnW,
      height: toolBtnH,
      label: compactToolbar ? undefined : t('mahjong.exit'),
      icon: opts.uiIcon('house-exit'),
      iconSize: 18,
      bgColor: MJ_PALETTE.panelBg,
      borderColor: MJ_PALETTE.goldMuted,
      fontSize: 12,
      radius: 9,
      onTap: () => {
        flushBeforeExit();
        opts.onExit();
      },
      markDirty: opts.markDirty,
    });
    exitBtn.position.set(W - inset.right - exitBtnW - 8, toolBtnY);
    screenLayer.addChild(exitBtn);

    const abandonBtn = createButton({
      width: abandonBtnW,
      height: toolBtnH,
      label: t('mahjong.table.abandon'),
      bgColor: MJ_PALETTE.crimsonDark,
      bgHoverColor: MJ_PALETTE.crimson,
      borderColor: 0xe68a3e,
      textColor: MJ_PALETTE.goldBright,
      fontSize: compactToolbar ? 11 : 12,
      bold: true,
      disabled: match.phase === 'match_end' || pendingMatchAction,
      radius: 9,
      onTap: () => {
        overlay = { kind: 'quitConfirm' };
        rebuildOverlay();
        opts.markDirty();
      },
      markDirty: opts.markDirty,
    });
    abandonBtn.position.set(exitBtn.x - abandonBtnW - toolGap, toolBtnY);
    screenLayer.addChild(abandonBtn);

    const rulesBtn = createButton({
      width: rulesBtnW,
      height: toolBtnH,
      label: compactToolbar ? undefined : t('mahjong.rules'),
      icon: opts.uiIcon('mahjong-rules'),
      iconSize: 18,
      bgColor: MJ_PALETTE.jadeDark,
      borderColor: MJ_PALETTE.gold,
      fontSize: 12,
      radius: 9,
      onTap: () => {
        overlay = { kind: 'yaku' };
        rebuildOverlay();
        opts.markDirty();
      },
      markDirty: opts.markDirty,
    });
    rulesBtn.position.set(abandonBtn.x - rulesBtnW - toolGap, toolBtnY);
    screenLayer.addChild(rulesBtn);

    // Top-left Dora Box
    const doraLabel = makeText(t('mahjong.table.dora'), isPortrait ? 10 : 11, MJ_PALETTE.goldBright, { bold: true });
    const doraTilesSpan = 5 * doraTileW + 4 * 2;
    const maxDoraLabelW = Math.max(24, rulesBtn.x - (inset.left + 8) - 6 - doraTilesSpan - 22);
    if (doraLabel.width > maxDoraLabelW) {
      doraLabel.scale.set(maxDoraLabelW / doraLabel.width);
    }
    const doraBoxW = Math.ceil(doraLabel.width) + 14 + doraTilesSpan + 8;
    const doraBox = new Graphics();
    doraBox
      .roundRect(inset.left + 8, topY, doraBoxW, hudH, 9)
      .fill({ color: MJ_PALETTE.panelBg, alpha: 0.88 })
      .stroke({ color: MJ_PALETTE.goldMuted, width: 1.2 });
    screenLayer.addChild(doraBox);

    doraLabel.position.set(inset.left + 15, topY + Math.round((hudH - doraLabel.height) * 0.5));
    screenLayer.addChild(doraLabel);

    let doraX = inset.left + 15 + Math.ceil(doraLabel.width) + 7;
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
      doraX += doraTileW + 2;
    }

    const toolbarBottom = topY + Math.max(hudH, toolBtnH);
    let topHudBottom = toolbarBottom;

    if (table3d) {
      if (match.honba > 0 || match.riichiSticks > 0) {
        const potFont = isPortrait ? 10 : 11;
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
        if (hasRiichiIcon) potContentW += 14 + 3;
        if (riichiCountNode) potContentW += Math.ceil(riichiCountNode.width);
        if (sepNode) potContentW += 5 + Math.ceil(sepNode.width) + 5;
        if (honbaNode) potContentW += Math.ceil(honbaNode.width);

        const potPillW = potContentW + 14;
        const inlinePotX = inset.left + 8 + doraBoxW + 6;
        const canInlinePot = inlinePotX + potPillW <= rulesBtn.x - 6;
        const potPillH = canInlinePot ? 24 : 20;
        const potPillX = canInlinePot ? inlinePotX : inset.left + 8;
        const potPillY = canInlinePot ? topY + Math.round((hudH - potPillH) * 0.5) : topY + hudH + 4;

        const potBg = new Graphics();
        potBg
          .roundRect(potPillX, potPillY, potPillW, potPillH, 7)
          .fill({ color: MJ_PALETTE.panelBg, alpha: 0.84 })
          .stroke({ color: MJ_PALETTE.goldDark, width: 1, alpha: 0.88 });
        screenLayer.addChild(potBg);

        let px = potPillX + 7;
        if (hasRiichiIcon && riichiIconTex) {
          const rSpr = new Sprite({ texture: riichiIconTex, roundPixels: true });
          rSpr.width = 14;
          rSpr.height = 14;
          rSpr.position.set(px, potPillY + Math.round((potPillH - 14) * 0.5));
          rSpr.eventMode = 'none';
          screenLayer.addChild(rSpr);
          px += 17;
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
          px += 5;
          sepNode.position.set(px, potPillY + Math.round((potPillH - sepNode.height) * 0.5));
          screenLayer.addChild(sepNode);
          px += Math.ceil(sepNode.width) + 5;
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
      const statusPillText = makeText(statusParts.join(' · '), isPortrait ? 10 : 11, MJ_PALETTE.ivorySoft, {
        bold: true,
      });
      const hasRiichiIcon = match.riichiSticks > 0 && riichiIconTex && !riichiIconTex.destroyed;
      const statusPillW = Math.ceil(statusPillText.width) + 18 + (hasRiichiIcon ? 18 : 0);
      const statusPillH = 24;
      const inlineStatusX = inset.left + 8 + doraBoxW + 8;
      const canInlineStatus = inlineStatusX + statusPillW < rulesBtn.x - 8;
      const statusPillX = canInlineStatus ? inlineStatusX : inset.left + 8;
      const statusPillY = canInlineStatus ? topY + Math.round((hudH - statusPillH) * 0.5) : topY + hudH + 4;

      const statusPillBg = new Graphics();
      statusPillBg
        .roundRect(statusPillX, statusPillY, statusPillW, statusPillH, 8)
        .fill({ color: MJ_PALETTE.panelBg, alpha: 0.84 })
        .stroke({ color: MJ_PALETTE.goldDark, width: 1 });
      screenLayer.addChild(statusPillBg);

      let stTextX = statusPillX + 9;
      if (hasRiichiIcon && riichiIconTex) {
        const rSpr = new Sprite({ texture: riichiIconTex, roundPixels: true });
        rSpr.width = 14;
        rSpr.height = 14;
        rSpr.position.set(stTextX, statusPillY + 5);
        rSpr.eventMode = 'none';
        screenLayer.addChild(rSpr);
        stTextX += 18;
      }
      statusPillText.position.set(stTextX, statusPillY + Math.round((statusPillH - statusPillText.height) * 0.5));
      screenLayer.addChild(statusPillText);

      topHudBottom = canInlineStatus ? toolbarBottom : statusPillY + statusPillH;
    }

    // 3. Bottom Human Player Area (Hand, Melds, Status Bar, Auto Toggles)
    const safeBottom = H - inset.bottom - 8;
    const handAvailW = Math.max(296, W - inset.left - inset.right - 16);

    const closedHand = sortTiles(seat0.hand);
    // Always reserve the right-side drawn-tile slot so the hand never jumps horizontally on draw/discard
    const closedSlots = closedHand.length + 1.38;

    // Decide whether open melds sit inline to the right of hand or on a clean compact shelf above-right
    const meldUnits = seat0.melds.reduce((acc, m) => acc + m.tiles.length + 0.5, 0) + seat0.kita.length * 0.9;
    const inlineMelds = meldUnits > 0 && handAvailW / Math.max(14.5, closedSlots + meldUnits * 0.88) >= 32;
    const effectiveSlots = inlineMelds ? Math.max(14.5, closedSlots + meldUnits * 0.88) : Math.max(14.4, closedSlots);

    const handTileW = Math.max(20, Math.min(52, Math.floor((handAvailW - 14) / effectiveSlots)));
    const handTileH = Math.round(handTileW / MAHJONG_TILE_RATIO);
    const liftPx = Math.max(9, Math.round(handTileH * 0.21));
    lastHandTileH = handTileH;
    lastLiftPx = liftPx;
    const handY = safeBottom - handTileH;

    // Player status bar directly above lifted hand + tenpai indicator arrow space
    const statusBarH = table3d ? 24 : 26;
    const statusBarY = handY - liftPx - statusBarH - 8;

    // Pre-measure human open melds & kita so 3D viewport bottomReserved accounts for shelf height
    const meldTileW = Math.max(18, Math.round(handTileW * (inlineMelds ? 0.82 : 0.72)));
    const builtMelds = seat0.melds.map((m) => buildMeldStrip(atlas, m, meldTileW, highlightType));
    const kitaTileW = Math.max(16, Math.round(meldTileW * 0.92));
    const meldsTotalW =
      builtMelds.reduce((acc, m) => acc + m.width + 6, 0) +
      (seat0.kita.length > 0 ? seat0.kita.length * (kitaTileW + 1) + 6 : 0);

    // 4. Playfield Bounds (3D Perspective Table + 2D Minimalist Avatars OR 2D Fallback)
    const topReserved = topHudBottom + 6;
    const bottomReserved =
      H - (statusBarY - (inlineMelds || meldsTotalW === 0 ? 6 : Math.round(meldTileW / MAHJONG_TILE_RATIO) + 12));
    const playTopY = topReserved;
    const playBottomY = statusBarY - 6;
    const fieldX = inset.left + 8;
    const fieldW = W - inset.left - inset.right - 16;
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
        // Left (上家) → upper-left corner, Across (4P 对家) → upper-right corner, Right (下家) → lower-right corner
        const minX = inset.left + 4;
        const minY = topReserved + 2;
        const cornerBubbleMaxW = Math.min(168, Math.floor(fieldW * 0.44));

        // Left Opponent (上家): upper-left 45° empty felt pocket
        {
          const plate = build3DOpponentPlate(
            match.seats[leftSeatIdx],
            leftSeatIdx,
            true,
            match.turnSeat === leftSeatIdx,
          );
          const maxX = Math.max(minX, W - inset.right - 4 - plate.width);
          const maxY = Math.max(minY, H - bottomReserved - plate.height - 2);
          const ax = anchors.left.visible ? anchors.left.x : inset.left + 32;
          const ay = anchors.left.visible ? anchors.left.y : topReserved + 34;
          const px = Math.max(minX, Math.min(maxX, Math.round(ax - plate.avatarCenterX)));
          const py = Math.max(minY, Math.min(maxY, Math.round(ay - plate.height * 0.5)));
          plate.container.position.set(px, py);
          screenLayer.addChild(plate.container);
          bubbleAnchors.set(leftSeatIdx, {
            x: px + plate.avatarX + plate.avatarSize + 8,
            y: py + 2,
            align: 'left',
            tailDir: 'left',
            tailTargetY: py + plate.avatarCenterY,
            maxW: cornerBubbleMaxW,
          });
        }

        // Across Opponent (对家, 4P only): upper-right 45° empty felt pocket
        if (match.playerCount === 4) {
          const plate = build3DOpponentPlate(
            match.seats[2],
            2,
            true,
            match.turnSeat === 2,
          );
          const maxX = Math.max(minX, W - inset.right - 4 - plate.width);
          const maxY = Math.max(minY, H - bottomReserved - plate.height - 2);
          const ax = anchors.top?.visible ? anchors.top.x : W - inset.right - 32;
          const ay = anchors.top?.visible ? anchors.top.y : topReserved + 34;
          const px = Math.max(minX, Math.min(maxX, Math.round(ax - plate.avatarCenterX)));
          const py = Math.max(minY, Math.min(maxY, Math.round(ay - plate.height * 0.5)));
          plate.container.position.set(px, py);
          screenLayer.addChild(plate.container);
          bubbleAnchors.set(2, {
            x: px + plate.avatarX - 8,
            y: py + 2,
            align: 'right',
            tailDir: 'right',
            tailTargetY: py + plate.avatarCenterY,
            maxW: cornerBubbleMaxW,
          });
        }

        // Right Opponent (下家): lower-right 45° empty felt pocket
        {
          const plate = build3DOpponentPlate(
            match.seats[1],
            1,
            true,
            match.turnSeat === 1,
          );
          const maxX = Math.max(minX, W - inset.right - 4 - plate.width);
          const maxY = Math.max(minY, H - bottomReserved - plate.height - 2);
          const ax = anchors.right.visible ? anchors.right.x : W - inset.right - 32;
          const ay = anchors.right.visible ? anchors.right.y : H - bottomReserved - 36;
          const px = Math.max(minX, Math.min(maxX, Math.round(ax - plate.avatarCenterX)));
          const py = Math.max(minY, Math.min(maxY, Math.round(ay - plate.height * 0.5)));
          plate.container.position.set(px, py);
          screenLayer.addChild(plate.container);
          bubbleAnchors.set(1, {
            x: px + plate.avatarX - 8,
            y: py + 2,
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
        const safeTopClearY = toolbarBottom + 6;
        let topPlateBounds: { x: number; y: number; w: number; h: number } | null = null;

        // Top Opponent (4P only): upper-right felt pocket beside across standing hand
        if (match.playerCount === 4) {
          const topPlate = build3DOpponentPlate(
            match.seats[2],
            2,
            false,
            match.turnSeat === 2,
          );
          const ax = anchors.top?.visible ? anchors.top.x : safeRightMaxX - 110;
          const ay = anchors.top?.visible ? anchors.top.y : safeTopClearY + topPlate.avatarCenterY + 6;
          const px = Math.max(
            safeMinX,
            Math.min(safeRightMaxX - topPlate.width, Math.round(ax - topPlate.avatarCenterX)),
          );
          const minY =
            px + topPlate.width > rulesBtn.x - 6
              ? safeTopClearY
              : Math.max(topReserved + 2, safeTopClearY);
          const maxY = Math.max(minY, statusBarY - topPlate.height - 6);
          const py = Math.max(minY, Math.min(maxY, Math.round(ay - topPlate.avatarCenterY)));
          topPlate.container.position.set(px, py);
          screenLayer.addChild(topPlate.container);
          topPlateBounds = { x: px, y: py, w: topPlate.width, h: topPlate.height };
          bubbleAnchors.set(2, {
            x: px + topPlate.avatarCenterX,
            y: py + topPlate.height + 7,
            align: 'center',
            tailDir: 'up',
            tailTargetX: px + topPlate.avatarCenterX,
            maxW: 200,
          });
        }

        // Left Opponent (Seat 3 in 4P / Seat 2 in 3P): directly centered on anchors.left
        {
          const plate = build3DOpponentPlate(
            match.seats[leftSeatIdx],
            leftSeatIdx,
            false,
            match.turnSeat === leftSeatIdx,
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
          const minY = topReserved + 4;
          const maxY = Math.max(minY, statusBarY - plate.height - 6);
          const py = Math.max(minY, Math.min(maxY, Math.round(ay - plate.avatarCenterY)));
          plate.container.position.set(px, py);
          screenLayer.addChild(plate.container);
          bubbleAnchors.set(leftSeatIdx, {
            x: px + plate.avatarX + plate.avatarSize + 8,
            y: py + plate.avatarY + 4,
            align: 'left',
            tailDir: 'left',
            tailTargetY: py + plate.avatarCenterY,
            maxW: 200,
          });
        }

        // Right Opponent (Seat 1): directly centered on anchors.right
        {
          const plate = build3DOpponentPlate(
            match.seats[1],
            1,
            false,
            match.turnSeat === 1,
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
            px < topPlateBounds.x + topPlateBounds.w + 4 &&
            px + plate.width > topPlateBounds.x - 4;
          const minY = overlapsTopX
            ? Math.max(safeTopClearY, topPlateBounds!.y + topPlateBounds!.h + 6)
            : safeTopClearY;
          const maxY = Math.max(minY, statusBarY - plate.height - 6);
          const py = Math.max(minY, Math.min(maxY, Math.round(ay - plate.avatarCenterY)));
          plate.container.position.set(px, py);
          screenLayer.addChild(plate.container);
          bubbleAnchors.set(1, {
            x: px + plate.avatarX - 8,
            y: py + plate.avatarY + 4,
            align: 'right',
            tailDir: 'right',
            tailTargetY: py + plate.avatarCenterY,
            maxW: 200,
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
    const bubbleClampMinY = topHudBottom + 4;
    const bubbleClampMaxY = statusBarY - 10;
    for (const [sIdx, sb] of speechBubbles.entries()) {
      const anchor = bubbleAnchors.get(sIdx);
      if (!anchor) continue;
      const bubble = buildSpeechBubble(
        sIdx,
        sb.text,
        anchor,
        isPortrait,
        bubbleClampMinY,
        bubbleClampMaxY,
      );
      screenLayer.addChild(bubble);
    }

    // 5. Human Player Status Bar + QoL Toggle Pills
    // - 3D mode (portrait & landscape): no full-width stBg box; completely open over the 3D felt!
    //   Shows prominent red furiten badge on bottom-left (only when furiten) + 3 sleek semi-transparent
    //   rounded toggle capsules on bottom-right.
    // - 2D fallback: keeps full self wind / name / score / riichi / furiten / kita + 3 QoL toggles
    let sx = fieldX + 4;
    if (table3d) {
      if (seat0.furiten) {
        const fp = createPill(t('mahjong.table.furiten'), MJ_PALETTE.crimson, MJ_PALETTE.ivory, {
          borderColor: MJ_PALETTE.goldBright,
          fontSize: 10,
          height: 20,
          padX: 8,
        });
        fp.container.position.set(sx, statusBarY + Math.round((statusBarH - fp.height) * 0.5));
        screenLayer.addChild(fp.container);
        sx += fp.width + 6;
      }
    } else {
      const stBg = new Graphics();
      stBg
        .roundRect(fieldX, statusBarY, fieldW, statusBarH, 8)
        .fill({ color: MJ_PALETTE.panelBg, alpha: 0.88 })
        .stroke({
          color: match.turnSeat === 0 ? MJ_PALETTE.goldBright : MJ_PALETTE.goldDark,
          width: match.turnSeat === 0 ? 1.6 : 1,
        });
      screenLayer.addChild(stBg);

      sx = fieldX + 6;
      const p0Wind = createPill(
        windLabel(seat0.seatWind),
        seat0.seatWind === 0 ? MJ_PALETTE.crimsonDark : MJ_PALETTE.goldDark,
        MJ_PALETTE.goldBright,
        { borderColor: MJ_PALETTE.gold, fontSize: 11, height: 20, padX: 6 },
      );
      p0Wind.container.position.set(sx, statusBarY + 3);
      screenLayer.addChild(p0Wind.container);
      sx += p0Wind.width + 6;

      const youName = makeText(t('mahjong.lobby.youLabel'), 12, MJ_PALETTE.ivory, { bold: true });
      youName.position.set(sx, statusBarY + Math.round((statusBarH - youName.height) * 0.5));
      screenLayer.addChild(youName);
      sx += youName.width + 6;

      const p0Score = makeText(formatPoints(seat0.score), 12, MJ_PALETTE.goldBright, { bold: true });
      p0Score.position.set(sx, statusBarY + Math.round((statusBarH - p0Score.height) * 0.5));
      screenLayer.addChild(p0Score);
      sx += p0Score.width + 6;

      if (seat0.isRiichi) {
        const rp = createPill(t('mahjong.table.riichiBadge'), MJ_PALETTE.crimson, MJ_PALETTE.goldBright, {
          fontSize: 10,
          height: 19,
          padX: 6,
        });
        rp.container.position.set(sx, statusBarY + 3);
        screenLayer.addChild(rp.container);
        sx += rp.width + 4;
      }
      if (seat0.furiten) {
        const fp = createPill(t('mahjong.table.furiten'), MJ_PALETTE.crimson, MJ_PALETTE.ivory, {
          borderColor: MJ_PALETTE.goldBright,
          fontSize: 10,
          height: 19,
          padX: 6,
        });
        fp.container.position.set(sx, statusBarY + 3);
        screenLayer.addChild(fp.container);
        sx += fp.width + 4;
      }
      if (seat0.kita.length > 0) {
        const kp = createPill(
          `${t('mahjong.table.kita')}×${seat0.kita.length}`,
          MJ_PALETTE.cyan,
          MJ_PALETTE.ivory,
          { fontSize: 10, height: 19, padX: 5 },
        );
        kp.container.position.set(sx, statusBarY + 3);
        screenLayer.addChild(kp.container);
        sx += kp.width + 4;
      }
    }

    // 3 Compact QoL Toggle Pills on right side of status bar
    const toggles: Array<{ label: string; active: boolean; toggle: () => void }> = [
      {
        label: t('mahjong.table.autoWin'),
        active: autoWin,
        toggle: () => {
          autoWin = !autoWin;
          scheduleNextStepFromState(performance.now(), false);
          rebuildScreen();
          opts.markDirty();
        },
      },
      {
        label: t('mahjong.table.autoNoCall'),
        active: autoNoCall,
        toggle: () => {
          autoNoCall = !autoNoCall;
          scheduleNextStepFromState(performance.now(), false);
          rebuildScreen();
          opts.markDirty();
        },
      },
      {
        label: t('mahjong.table.autoTsumogiri'),
        active: autoTsumogiri,
        toggle: () => {
          autoTsumogiri = !autoTsumogiri;
          scheduleNextStepFromState(performance.now(), false);
          rebuildScreen();
          opts.markDirty();
        },
      },
    ];

    let tx = fieldX + fieldW - 4;
    const toggleFont = isPortrait ? 9.5 : table3d ? 10.5 : 10;
    const toggleBtnH = table3d ? 22 : 20;
    const toggleBtnY = statusBarY + Math.round((statusBarH - toggleBtnH) * 0.5);
    const maxToggleW = table3d ? (isPortrait ? 70 : 86) : isPortrait ? 58 : 78;
    const toggleGap = table3d ? 5 : 4;
    for (let i = toggles.length - 1; i >= 0; i--) {
      const item = toggles[i];
      const probe = makeText(item.label, toggleFont, MJ_PALETTE.ivory, { bold: true });
      const tw = Math.min(maxToggleW, Math.ceil(probe.width + (table3d ? 16 : 12)));
      probe.destroy();
      if (tx - tw < sx + 4) break;
      tx -= tw;
      if (table3d) {
        const cap = new Container();
        cap.position.set(tx, toggleBtnY);
        cap.eventMode = 'static';
        cap.cursor = 'pointer';
        cap.hitArea = new Rectangle(0, 0, tw, toggleBtnH);
        const capRadius = Math.round(toggleBtnH * 0.5);
        const capBg = new Graphics();
        let capHover = false;
        let capPressed = false;
        const drawCap = () => {
          capBg.clear();
          const fillCol = item.active
            ? capPressed
              ? 0x104429
              : capHover
                ? 0x1e7447
                : MJ_PALETTE.emeraldDark
            : capPressed
              ? 0x0e0a07
              : capHover
                ? 0x2a2018
                : MJ_PALETTE.bgDark;
          const fillAlpha = item.active ? 0.9 : capHover ? 0.82 : 0.72;
          const strokeCol = item.active ? MJ_PALETTE.goldBright : MJ_PALETTE.goldMuted;
          const strokeAlpha = item.active ? 0.95 : capHover ? 0.85 : 0.65;
          capBg
            .roundRect(0, 0, tw, toggleBtnH, capRadius)
            .fill({ color: fillCol, alpha: fillAlpha })
            .stroke({ color: strokeCol, width: item.active ? 1.3 : 1.0, alpha: strokeAlpha });
        };
        drawCap();
        cap.addChild(capBg);

        const capLabel = makeText(
          item.label,
          toggleFont,
          item.active ? MJ_PALETTE.goldBright : MJ_PALETTE.ivorySoft,
          { bold: true },
        );
        const maxLblW = Math.max(18, tw - 12);
        if (capLabel.width > maxLblW) {
          capLabel.scale.set(maxLblW / capLabel.width);
        }
        capLabel.position.set(
          Math.round((tw - capLabel.width) * 0.5),
          Math.round((toggleBtnH - capLabel.height) * 0.5),
        );
        cap.addChild(capLabel);

        cap.on('pointerover', () => {
          capHover = true;
          drawCap();
          opts.markDirty();
        });
        cap.on('pointerout', () => {
          capHover = false;
          capPressed = false;
          drawCap();
          opts.markDirty();
        });
        cap.on('pointerdown', () => {
          capPressed = true;
          drawCap();
          opts.markDirty();
        });
        cap.on('pointerup', () => {
          capPressed = false;
          drawCap();
          opts.markDirty();
        });
        cap.on('pointertap', (ev: FederatedPointerEvent) => {
          ev.stopPropagation();
          item.toggle();
        });
        screenLayer.addChild(cap);
      } else {
        const btn = createButton({
          width: tw,
          height: toggleBtnH,
          label: item.label,
          bgColor: item.active ? MJ_PALETTE.emeraldDark : MJ_PALETTE.panelCard,
          borderColor: item.active ? MJ_PALETTE.goldBright : MJ_PALETTE.goldDark,
          textColor: item.active ? MJ_PALETTE.goldBright : MJ_PALETTE.ivorySoft,
          fontSize: toggleFont,
          radius: 6,
          onTap: item.toggle,
          markDirty: opts.markDirty,
        });
        btn.position.set(tx, toggleBtnY);
        screenLayer.addChild(btn);
      }
      tx -= toggleGap;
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

    const tileGap = handTileW >= 34 ? 2 : 1;
    const drawnGap = Math.max(8, Math.round(handTileW * 0.36));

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

    const totalBottomW = inlineMelds ? closedTotalW + (meldsTotalW > 0 ? 10 + meldsTotalW : 0) : closedTotalW;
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
          .roundRect(1, shadowY, handTileW - 2, 7, 4)
          .fill({ color: 0x050907, alpha: 0.16 });
        dropShadow
          .roundRect(3, shadowY + 1, handTileW - 6, 5, 3)
          .fill({ color: 0x050907, alpha: 0.28 });
        holder.addChild(dropShadow);
      }

      const { node } = createTileSprite(atlas, tile.type, tile.red, handTileW);
      holder.addChild(node);

      // Dim illegal tiles (e.g. non-Riichi discards in riichiSelectMode, kuikae, or locked Riichi hand)
      if (isHumanTurn && !legal) {
        const dim = new Graphics();
        dim.roundRect(0, 0, handTileW, handTileH, 4).fill({ color: 0x0b0a08, alpha: 0.56 });
        holder.addChild(dim);
      }

      // Mahjong Soul style downward tenpai indicator arrow above legal discardable tenpai tiles
      if (legal && discardTenpaiMap) {
        const tileWaits = discardTenpaiMap.get(tile.type);
        if (tileWaits && tileWaits.length > 0) {
          const hasAnyYakuWait = tileWaits.some((w) => w.hasYaku);
          const arrow = new Graphics();
          const ax = handTileW * 0.5;
          const tipY = -3;
          const topArrowY = -8;
          const halfW = 4.5;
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

    // Render Human Open Melds & Kita
    if (meldsTotalW > 0) {
      let mx = inlineMelds ? handBaseX + closedTotalW + 10 : fieldX + fieldW - meldsTotalW;
      const myBase = inlineMelds ? handY + handTileH : statusBarY - 6;
      for (const m of builtMelds) {
        m.container.position.set(mx, myBase - m.height);
        screenLayer.addChild(m.container);
        mx += m.width + 6;
      }
      for (const kt of seat0.kita) {
        const spr = createTileSprite(atlas, kt.type, kt.red, kitaTileW);
        spr.node.position.set(mx, myBase - spr.visualH);
        screenLayer.addChild(spr.node);
        mx += spr.visualW + 1;
      }
    }

    // 7. Mahjong Soul Style Tenpai UI: Floating "听 · 共N枚" Toggle Button + Multi-Row Wait Panel
    const canShowCurrentTenpai =
      (!isHumanTurn || seat0.isRiichi) &&
      match.phase !== 'round_end' &&
      match.phase !== 'match_end';
    const currentWaitHints: WaitHint[] = canShowCurrentTenpai
      ? match.getCurrentWaitHints(0)
      : [];
    if (currentWaitHints.length === 0 && tenpaiPanelOpen) {
      tenpaiPanelOpen = false;
    }

    const activePreviewId = selectedTileId ?? hoveredTileId;
    let waitHints: WaitHint[] = [];
    if (isHumanTurn && activePreviewId !== null) {
      waitHints = match.getWaitHintsForDiscard(0, activePreviewId, riichiSelectMode);
    } else if (canShowCurrentTenpai && tenpaiPanelOpen && currentWaitHints.length > 0) {
      waitHints = currentWaitHints;
    }

    let floatBarBottomY = statusBarY - 8;
    if (!inlineMelds && meldsTotalW > 0) {
      floatBarBottomY -= Math.round(meldTileW / MAHJONG_TILE_RATIO) + 6;
    }

    // Persistent floating "听 · 共N枚" badge button above-right of status bar (never crowds status bar)
    let tenpaiBtnBounds: { x: number; y: number; w: number; h: number } | null = null;
    if (canShowCurrentTenpai && currentWaitHints.length > 0) {
      const totalCurRem = currentWaitHints.reduce((acc, h) => acc + h.remaining, 0);
      const curAnyFuriten = currentWaitHints.some((h) => h.furiten);
      const badgeLabel = `${t('mahjong.table.tenpaiBadge')} · ${t('mahjong.table.waitTotal', { n: totalCurRem })}`;
      const tbFont = isPortrait ? 10 : 11;
      const probe = makeText(badgeLabel, tbFont, MJ_PALETTE.goldBright, { bold: true });
      const tbW = Math.min(Math.max(88, Math.floor(fieldW * 0.48)), Math.ceil(probe.width + 18));
      probe.destroy();
      const tbH = 24;
      const tbX = fieldX + fieldW - tbW;
      const tbY = floatBarBottomY - tbH;

      const tenpaiBtn = createButton({
        width: tbW,
        height: tbH,
        label: badgeLabel,
        bgColor: curAnyFuriten
          ? tenpaiPanelOpen
            ? MJ_PALETTE.crimson
            : MJ_PALETTE.crimsonDark
          : tenpaiPanelOpen
            ? 0x1f784a
            : MJ_PALETTE.emeraldDark,
        bgHoverColor: curAnyFuriten ? MJ_PALETTE.crimson : 0x268c58,
        borderColor: tenpaiPanelOpen
          ? MJ_PALETTE.goldBright
          : curAnyFuriten
            ? MJ_PALETTE.crimson
            : MJ_PALETTE.gold,
        textColor: curAnyFuriten ? MJ_PALETTE.ivory : MJ_PALETTE.goldBright,
        fontSize: tbFont,
        radius: 12,
        bold: true,
        highlightTop: tenpaiPanelOpen,
        onTap: () => {
          tenpaiPanelOpen = !tenpaiPanelOpen;
          rebuildScreen();
          opts.markDirty();
        },
        markDirty: opts.markDirty,
      });
      tenpaiBtn.position.set(tbX, tbY);
      screenLayer.addChild(tenpaiBtn);
      tenpaiBtnBounds = { x: tbX, y: tbY, w: tbW, h: tbH };
    }

    if (waitHints.length > 0 && comboPicker === null) {
      const totalRemaining = waitHints.reduce((acc, h) => acc + h.remaining, 0);
      const anyFuriten = waitHints.some((h) => h.furiten);

      const wtW = isPortrait ? 20 : 24;
      const wtH = Math.round(wtW / MAHJONG_TILE_RATIO);
      const cellW = isPortrait ? 58 : 68;
      const cellH = Math.max(wtH + 8, isPortrait ? 38 : 42);
      const gapX = isPortrait ? 5 : 6;
      const gapY = isPortrait ? 5 : 6;
      const padX = 10;
      const padTop = 4;
      const padBottom = 8;
      const headerH = 22;
      const headerGap = 6;

      const tenpaiTitle = makeText(t('mahjong.table.tenpai'), isPortrait ? 11 : 12, MJ_PALETTE.goldBright, {
        bold: true,
      });
      const totalText = makeText(
        t('mahjong.table.waitTotal', { n: totalRemaining }),
        isPortrait ? 11 : 12,
        totalRemaining > 0 ? MJ_PALETTE.ivory : MJ_PALETTE.muted,
        { bold: true },
      );
      const furitenPill = anyFuriten
        ? createPill(t('mahjong.table.furiten'), MJ_PALETTE.crimson, MJ_PALETTE.ivory, {
            borderColor: MJ_PALETTE.goldBright,
            fontSize: 9.5,
            height: 17,
            padX: 5,
          })
        : null;

      const headerContentW =
        Math.ceil(tenpaiTitle.width) +
        8 +
        Math.ceil(totalText.width) +
        (furitenPill ? 10 + furitenPill.width : 0);

      const maxPanelW = Math.min(fieldW, isPortrait ? fieldW : Math.min(fieldW, 560));
      const maxCols = Math.max(2, Math.floor((maxPanelW - padX * 2 + gapX) / (cellW + gapX)));
      const cols = Math.min(waitHints.length, maxCols);
      const rows = Math.ceil(waitHints.length / cols);
      const gridW = cols * cellW + (cols - 1) * gapX;

      const panelW = Math.min(fieldW, Math.max(gridW + padX * 2, headerContentW + padX * 2));
      const panelH = padTop + headerH + headerGap + rows * cellH + (rows - 1) * gapY + padBottom;
      const panelX = Math.round(fieldX + (fieldW - panelW) * 0.5);
      const panelBottomY = tenpaiBtnBounds
        ? Math.min(floatBarBottomY, tenpaiBtnBounds.y - 6)
        : floatBarBottomY;
      const panelY = Math.max(playTopY + 4, panelBottomY - panelH);

      const wBg = new Graphics();
      wBg
        .roundRect(panelX, panelY, panelW, panelH, 11)
        .fill({ color: MJ_PALETTE.panelBg, alpha: 0.95 })
        .stroke({ color: MJ_PALETTE.goldMuted, width: 1.4 });
      wBg
        .rect(panelX + padX, panelY + padTop + headerH + 2, panelW - padX * 2, 1)
        .fill({ color: MJ_PALETTE.goldDark, alpha: 0.55 });
      wBg.eventMode = 'static';
      wBg.hitArea = new Rectangle(panelX, panelY, panelW, panelH);
      wBg.on('pointertap', (ev: FederatedPointerEvent) => {
        ev.stopPropagation();
      });
      screenLayer.addChild(wBg);

      // Compact header row (22px)
      const headerTopY = panelY + padTop;
      tenpaiTitle.position.set(panelX + padX, headerTopY + Math.round((headerH - tenpaiTitle.height) * 0.5));
      screenLayer.addChild(tenpaiTitle);

      const maxTotalW = Math.max(
        36,
        panelW - padX * 2 - Math.ceil(tenpaiTitle.width) - 8 - (furitenPill ? furitenPill.width + 6 : 0),
      );
      if (totalText.width > maxTotalW) {
        totalText.scale.set(maxTotalW / totalText.width);
      }
      totalText.position.set(
        panelX + padX + Math.ceil(tenpaiTitle.width) + 8,
        headerTopY + Math.round((headerH - totalText.height) * 0.5),
      );
      screenLayer.addChild(totalText);

      if (furitenPill) {
        furitenPill.container.position.set(
          panelX + panelW - padX - furitenPill.width,
          headerTopY + Math.round((headerH - furitenPill.height) * 0.5),
        );
        screenLayer.addChild(furitenPill.container);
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
          .roundRect(cxCell, cyCell, cellW, cellH, 6)
          .fill({ color: MJ_PALETTE.panelCard, alpha: h.remaining === 0 ? 0.5 : 0.86 })
          .stroke({ color: MJ_PALETTE.goldDark, width: 0.8, alpha: 0.65 });
        screenLayer.addChild(cellBg);

        const spr = createTileSprite(atlas, h.tile, false, wtW);
        spr.node.position.set(cxCell + 4, cyCell + Math.round((cellH - wtH) * 0.5));
        if (h.remaining === 0) {
          spr.node.alpha = 0.45;
        }
        screenLayer.addChild(spr.node);

        const infoX = cxCell + 4 + wtW + 4;
        const infoW = Math.max(22, cellW - wtW - 10);

        const remText = makeText(
          t('mahjong.table.waitRemain', { n: h.remaining }),
          isPortrait ? 9.5 : 10.5,
          h.remaining === 0 ? 0xd9756c : MJ_PALETTE.ivorySoft,
          { bold: true },
        );
        if (remText.width > infoW) {
          remText.scale.set(infoW / remText.width);
        }
        remText.position.set(infoX, cyCell + 3);
        screenLayer.addChild(remText);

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
          fontSize: isPortrait ? 8.5 : 9.5,
          height: isPortrait ? 15 : 16,
          padX: 3,
          maxWidth: Math.max(24, infoW + 2),
        });
        badge.container.position.set(infoX - 1, cyCell + cellH - badge.height - 3);
        screenLayer.addChild(badge.container);
      }

      floatBarBottomY = panelY - 8;
    }

    // 8. Riichi Selection Banner OR Contextual Action Call Bar
    // In landscape 3D, align action controls to the bottom-right above the hand so the center 3D river stays clear.
    const landscape3D = Boolean(table3d && !isPortrait);
    if (riichiSelectMode && isHumanTurn) {
      const banH = 42;
      const banW = Math.min(340, fieldW);
      const banX = landscape3D
        ? Math.max(fieldX, fieldX + fieldW - banW - 8)
        : Math.round(fieldX + (fieldW - banW) * 0.5);
      const collidesTenpaiBtn =
        tenpaiBtnBounds !== null &&
        floatBarBottomY > tenpaiBtnBounds.y - 6 &&
        banX + banW > tenpaiBtnBounds.x - 6;
      const banY = (collidesTenpaiBtn ? tenpaiBtnBounds!.y - 6 : floatBarBottomY) - banH;

      const bg = new Graphics();
      bg.roundRect(banX, banY, banW, banH, 12)
        .fill({ color: MJ_PALETTE.crimsonDark, alpha: 0.95 })
        .stroke({ color: MJ_PALETTE.goldBright, width: 1.8 });
      screenLayer.addChild(bg);

      const prompt = makeText(t('mahjong.table.selectRiichiTile'), 13, MJ_PALETTE.goldBright, { bold: true });
      prompt.position.set(banX + 14, banY + Math.round((banH - prompt.height) * 0.5));
      screenLayer.addChild(prompt);

      const cancelBtn = createButton({
        width: 72,
        height: 30,
        label: t('mahjong.actions.cancel'),
        bgColor: MJ_PALETTE.slateDark,
        borderColor: MJ_PALETTE.goldMuted,
        fontSize: 12,
        radius: 8,
        onTap: () => {
          riichiSelectMode = false;
          selectedTileId = null;
          rebuildScreen();
          opts.markDirty();
        },
        markDirty: opts.markDirty,
      });
      cancelBtn.position.set(banX + banW - 80, banY + 6);
      screenLayer.addChild(cancelBtn);
    } else if (match.phase === 'awaiting_player_turn' || match.phase === 'awaiting_player_reaction') {
      type ActionSpec = { label: string; color: number; border: number; onTap: () => void };
      const actions: ActionSpec[] = [];

      if (match.phase === 'awaiting_player_turn') {
        if (turnActions.canTsumo) {
          actions.push({
            label: t('mahjong.actions.tsumo'),
            color: MJ_PALETTE.crimson,
            border: MJ_PALETTE.goldBright,
            onTap: () => {
              const now = performance.now();
              handleMatchEvent(match!.playerTsumo(), now);
            },
          });
        }
        if (turnActions.riichiDiscards.length > 0) {
          actions.push({
            label: t('mahjong.actions.riichi'),
            color: 0xb82e1f,
            border: MJ_PALETTE.goldBright,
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
            color: MJ_PALETTE.violet,
            border: MJ_PALETTE.goldBright,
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
            color: MJ_PALETTE.cyan,
            border: MJ_PALETTE.goldBright,
            onTap: () => {
              const now = performance.now();
              handleMatchEvent(match!.playerKita(), now);
            },
          });
        }
        if (turnActions.canKyuushu) {
          actions.push({
            label: t('mahjong.actions.kyuushu'),
            color: MJ_PALETTE.amber,
            border: MJ_PALETTE.goldBright,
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
              color: MJ_PALETTE.crimson,
              border: MJ_PALETTE.goldBright,
              onTap: () => {
                const now = performance.now();
                handleMatchEvent(match!.playerRon(), now);
              },
            });
          }
          if (react.canPon) {
            actions.push({
              label: t('mahjong.actions.pon'),
              color: MJ_PALETTE.sapphire,
              border: MJ_PALETTE.goldBright,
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
              color: MJ_PALETTE.teal,
              border: MJ_PALETTE.goldBright,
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
              color: MJ_PALETTE.violet,
              border: MJ_PALETTE.goldBright,
              onTap: () => {
                const now = performance.now();
                handleMatchEvent(match!.playerDaiminkan(), now);
              },
            });
          }
          actions.push({
            label: t('mahjong.actions.pass'),
            color: MJ_PALETTE.slate,
            border: MJ_PALETTE.goldMuted,
            onTap: () => {
              const now = performance.now();
              handleMatchEvent(match!.playerPassReaction(), now);
            },
          });
        }
      }

      if (actions.length > 0) {
        const btnH = 40;
        const btnGap = 8;
        const maxBtnW = isPortrait ? 72 : 88;
        const btnW = Math.min(maxBtnW, Math.floor((fieldW - btnGap * (actions.length - 1)) / actions.length));
        const totalRowW = actions.length * btnW + (actions.length - 1) * btnGap;
        const startX = landscape3D
          ? Math.max(fieldX, fieldX + fieldW - totalRowW - 8)
          : Math.round(fieldX + (fieldW - totalRowW) * 0.5);
        const collidesTenpaiBtn =
          tenpaiBtnBounds !== null &&
          floatBarBottomY > tenpaiBtnBounds.y - 6 &&
          startX + totalRowW > tenpaiBtnBounds.x - 6;
        const barBottomY = collidesTenpaiBtn ? tenpaiBtnBounds!.y - 6 : floatBarBottomY;
        const barY = barBottomY - btnH;

        actions.forEach((act, idx) => {
          const btn = createButton({
            width: btnW,
            height: btnH,
            label: act.label,
            bgColor: act.color,
            borderColor: act.border,
            textColor: MJ_PALETTE.ivory,
            fontSize: isPortrait ? 13 : 15,
            radius: 10,
            bold: true,
            highlightTop: true,
            onTap: act.onTap,
            markDirty: opts.markDirty,
          });
          btn.position.set(startX + idx * (btnW + btnGap), barY);
          screenLayer.addChild(btn);
        });

        floatBarBottomY = barY - 8;
      }
    }

    // 9. Inline Combo Picker (for multiple Chi / Pon / Kan options)
    if (comboPicker !== null) {
      const cTileW = isPortrait ? 26 : 32;
      const cTileH = Math.round(cTileW / MAHJONG_TILE_RATIO);
      const choicePad = 8;
      const choiceGap = 8;
      const choiceTilesCount = comboPicker.kind === 'kan' ? 4 : 3;
      const choiceW = choiceTilesCount * (cTileW + 2) + choicePad * 2;
      const choiceH = cTileH + 14;
      const count = comboPicker.kind === 'kan' ? comboPicker.options.length : comboPicker.combos.length;

      const cancelW = 68;
      const panelW = Math.min(fieldW, count * (choiceW + choiceGap) + cancelW + 24);
      const panelH = choiceH + 34;
      const px = landscape3D
        ? Math.max(fieldX, fieldX + fieldW - panelW - 8)
        : Math.round(fieldX + (fieldW - panelW) * 0.5);
      const collidesTenpaiBtn =
        tenpaiBtnBounds !== null &&
        floatBarBottomY > tenpaiBtnBounds.y - 6 &&
        px + panelW > tenpaiBtnBounds.x - 6;
      const py = (collidesTenpaiBtn ? tenpaiBtnBounds!.y - 6 : floatBarBottomY) - panelH;

      const pBg = new Graphics();
      pBg
        .roundRect(px, py, panelW, panelH, 12)
        .fill({ color: MJ_PALETTE.panelBg, alpha: 0.96 })
        .stroke({ color: MJ_PALETTE.goldBright, width: 1.8 });
      screenLayer.addChild(pBg);

      const headerLbl = makeText(t('mahjong.table.chooseMeld'), 12, MJ_PALETTE.goldBright, { bold: true });
      headerLbl.position.set(px + 12, py + 7);
      screenLayer.addChild(headerLbl);

      let cxOpt = px + 10;
      const cyOpt = py + 26;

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
            .roundRect(0, 0, choiceW, choiceH, 8)
            .fill({ color: MJ_PALETTE.panelCard })
            .stroke({ color: MJ_PALETTE.gold, width: 1.4 });
          optBtn.addChild(obg);
          previewTiles.forEach((pt, idx) => {
            const spr = createTileSprite(atlas, pt.type, pt.red, cTileW);
            spr.node.position.set(choicePad + idx * (cTileW + 2), 7);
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
            .roundRect(0, 0, choiceW, choiceH, 8)
            .fill({ color: MJ_PALETTE.panelCard })
            .stroke({ color: MJ_PALETTE.gold, width: 1.4 });
          optBtn.addChild(obg);
          for (let i = 0; i < 4; i++) {
            const spr = createTileSprite(atlas, kType, false, cTileW);
            spr.node.position.set(choicePad + i * (cTileW + 2), 7);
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
        height: 32,
        label: t('mahjong.actions.cancel'),
        bgColor: MJ_PALETTE.slateDark,
        borderColor: MJ_PALETTE.goldMuted,
        fontSize: 12,
        radius: 8,
        onTap: () => {
          comboPicker = null;
          rebuildScreen();
          opts.markDirty();
        },
        markDirty: opts.markDirty,
      });
      cancelBtn.position.set(px + panelW - cancelW - 10, cyOpt + Math.round((choiceH - 32) * 0.5));
      screenLayer.addChild(cancelBtn);
    }
  }

  function rebuildScreen(): void {
    if (screen === 'lobby') {
      buildLobby();
    } else {
      buildTable();
    }
  }

  function rebuildAll(): void {
    rebuildScreen();
    rebuildCutIn();
    rebuildOverlay();
  }

  // Keyboard shortcuts (Space/Enter skips win Cut-In or advances round result)
  const onKeyDown = (ev: KeyboardEvent) => {
    if (disposed) return;
    if (ev.key === ' ' || ev.key === 'Enter') {
      if (screen === 'table' && overlay === null) {
        if (cutIn?.blocksRoundOverlay) {
          ev.preventDefault();
          finishCutIn();
          return;
        }
        if (match?.phase === 'round_end' && !pendingRoundOverlayAfterCutIn) {
          ev.preventDefault();
          advanceRound();
        }
      }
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
      for (let s = 1; s < restored.playerCount; s++) {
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
      // Static restore from saved match should not trigger draw-entry animation
      lastObservedDrawnTileId = restored.seats[0]?.drawnTile?.id ?? null;
      scheduleNextStepFromState(performance.now(), false);
    } catch (err) {
      console.error('[mahjong-parlor] failed to restore active match:', err);
      match = null;
      screen = 'lobby';
    }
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

      if (screen === 'table' && match) {
        let stepped = false;

        // 1. Step AI turn when timer elapses (pause while Yaku/Quit modal or Cut-In is active)
        if (overlay === null && !cutIn && match.phase === 'playing' && now >= aiNextStepAt) {
          const ev = match.stepAi();
          handleMatchEvent(ev, now);
          dirty = true;
          stepped = true;
        }

        // 2. Execute QoL auto-actions (autoWin / autoNoCall / autoTsumogiri)
        if (!stepped && overlay === null && !cutIn && autoActionAt > 0 && now >= autoActionAt) {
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

        if (!stepped) {
          // 3. Animate & expire speech bubbles
          let bubblesExpired = false;
          for (const [seatIdx, sb] of speechBubbles.entries()) {
            const remaining = sb.expiresAt - now;
            if (remaining <= 0) {
              speechBubbles.delete(seatIdx);
              const node = speechBubbleNodes.get(seatIdx);
              if (node && !node.destroyed) {
                node.visible = false;
              }
              speechBubbleNodes.delete(seatIdx);
              bubblesExpired = true;
            } else if (remaining < 420) {
              const node = speechBubbleNodes.get(seatIdx);
              if (node && !node.destroyed) {
                node.alpha = Math.max(0, remaining / 420);
                dirty = true;
              }
            }
          }
          if (bubblesExpired) dirty = true;

          // 4. Animate & expire dynamic cut-in VFX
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
            const pulseAlpha = 0.55 + 0.45 * Math.sin(now * 0.006);
            for (let i = 0; i < pulseNodes.length; i++) {
              const node = pulseNodes[i];
              if (!node.destroyed) {
                node.alpha = pulseAlpha;
              }
            }
            dirty = true;
          }
        }

        // Render 3D scene independently without forcing 2D gl-ui full-screen markDirty()
        table3d?.update(now, active);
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
        overlay = null;
        rebuildOverlay();
        opts.markDirty();
        return true;
      }
      if (screen === 'table') {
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
          tenpaiPanelOpen = false;
          rebuildScreen();
          opts.markDirty();
          return true;
        }
        // Leave parlor to estate map without abandoning the match
        flushBeforeExit();
        return false;
      }
      return false;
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
      ensureBgTextures();
      rebuildAll();
      opts.markDirty();
    },

    dispose() {
      if (disposed) return;
      disposed = true;
      offLocale();
      if (typeof window !== 'undefined') {
        window.removeEventListener('keydown', onKeyDown);
      }
      table3d?.dispose();
      clearLobbyScroll();
      clearOverlay();
      clearContainer(cutInLayer);
      clearContainer(screenLayer);
      atlas.dispose();
      if (root.parent) {
        root.parent.removeChild(root);
      }
      root.destroy({ children: true });
    },
  };
}
