import { Container, Rectangle, type FederatedPointerEvent } from '../../gl-ui/index.ts';
import {
  createOldMaidMatch,
  OldMaidMatch,
  pickOldMaidDraw,
  type LudoCharacterProfile,
  type LudoExpression,
  type OldMaidEvent,
  type OldMaidMatchSnapshot,
  type OldMaidRankingEntry,
  type OldMaidSpeechEvent,
} from '../../game/boardgame/index.ts';
import { OLD_MAID_FINAL_DUEL_CARDS } from '../../game/boardgame/old-maid-engine.ts';
import { t } from '../../i18n/index.ts';
import { preloadImage } from '../../harbor/asset-texture.ts';
import {
  OLD_MAID_TABLE_ART,
  OldMaidTable3DScene,
  type OldMaidTable3DSfxCallback,
  type OldMaidTableMode,
} from '../../harbor/old-maid-table-3d.ts';
import type { EntertainmentResultRankEntry } from '../entertainment-result-stage.ts';
import type { BoardGamePresentation } from './presentation.ts';
import {
  BG_PALETTE,
  clamp,
  TEAM_STYLES,
  teamStyleByColor,
  teamStyleOf,
  type BoardGameClub,
  type BoardGameFinalResult,
  type BoardGameLayoutMetrics,
  type BoardGameLobbyOption,
  type BoardGameRules,
  type BoardGameSeatNote,
  type BoardGameTable,
  type PreparedBoardGameMatch,
  type ReadyBoardGameMatch,
} from './shared.ts';
import type { BoardGameTableKit, PersistentCanvasBtn } from './table-kit.ts';

type AnimPhase = 'idle' | 'dealing' | 'drawing' | 'shuffling' | 'ending';

/** One seat's words and face about an event, shown at `at`. */
type PendingLine = {
  readonly at: number;
  readonly seat: number;
  readonly text: string | null;
  readonly expression: LudoExpression;
  readonly durationMs?: number;
  readonly isTurnPrompt?: boolean;
};

type SelfLine = { readonly text: string; readonly expression: LudoExpression; readonly isLast: boolean };

type ButtonRect = { x: number; y: number; width: number; height: number; iconOnly: boolean };

const SETTLEMENT_ART = 'art/boardgame/old-maid/settlement.webp';

const LINE_MS = 2600;
const PROMPT_LINE_MS = 3400;
const LINE_GAP_MS = 320;
const SAME_SEAT_PROMPT_GAP_MS = 1400;
const OPENING_LINE_GAP_MS = 700;
const ENDING_LINE_GAP_MS = 600;
/** Between the last line of the match and the victory banner. */
const ENDING_HOLD_MS = 1800;
/** Pauses of the opponents once the player has no cards left, against the usual ones. */
const SPECTATE_PACE = 0.35;

const BUTTON_TOUCH = 44;

const OLD_MAID_RULES: BoardGameRules = {
  titleKey: 'boardgame.oldMaid.rulesModal.title',
  sections: [
    {
      num: '1',
      titleKey: 'boardgame.oldMaid.rulesModal.pairTitle',
      bodyKey: 'boardgame.oldMaid.rulesModal.pairBody',
      color: TEAM_STYLES[0].main,
    },
    {
      num: '2',
      titleKey: 'boardgame.oldMaid.rulesModal.drawTitle',
      bodyKey: 'boardgame.oldMaid.rulesModal.drawBody',
      color: TEAM_STYLES[1].main,
    },
    {
      num: '3',
      titleKey: 'boardgame.oldMaid.rulesModal.bluffTitle',
      bodyKey: 'boardgame.oldMaid.rulesModal.bluffBody',
      color: TEAM_STYLES[2].main,
    },
    {
      num: '4',
      titleKey: 'boardgame.oldMaid.rulesModal.finishTitle',
      bodyKey: 'boardgame.oldMaid.rulesModal.finishBody',
      color: TEAM_STYLES[3].main,
    },
  ],
};

function seatsInPlay(snap: OldMaidMatchSnapshot): number {
  return snap.seats.filter((seat) => seat.hand.length > 0).length;
}

/** The player is out of cards while the others play on. */
function isSpectating(snap: OldMaidMatchSnapshot): boolean {
  return snap.phase !== 'match_end' && snap.seats[0].finishRank !== null;
}

export function createOldMaidTable(
  club: BoardGameClub,
  kit: BoardGameTableKit,
  stage: BoardGamePresentation,
): BoardGameTable {
  const {
    opts,
    activateTable,
    resetTableRuntimeState,
    syncSelectedOpponentsFromSeats,
    hideOtherBoards,
    prewarmMatchPortraits,
    finalResultRevealedRanks,
    openOverlay,
    rebuildScreen,
    rebuildOverlay,
    queueSave,
    matchQueue,
    seatExpressions,
    activeSpeechNodes,
    activeSpeeches,
    screenLayer,
    tableControlsLayer,
  } = club;
  const {
    triggerSpeechText,
    syncTable3dViewport,
    clearSpeech,
    pruneExpiredSpeeches,
    seatDisplayName,
    computeLayoutMetrics,
    computeTableCommonLayout,
    createPersistentCanvasBtn,
    renderTableAvatarsAndBubbles,
  } = kit;
  const { startOpeningPresentation, startVictoryCue } = stage;

  // Built when the first match opens and kept until the club closes.
  let table3d: OldMaidTable3DScene | null = null;
  let artPreloaded = false;
  let match: OldMaidMatch | null = null;
  let tells = true;
  let animPhase: AnimPhase = 'idle';
  let animFallbackEndAt = 0;
  let endingAt = 0;
  /** The deal of a new match, waiting for the opening banner to leave. */
  let pendingDeal: OldMaidEvent | null = null;
  /** The draw being played and the state before it, which the seat plates keep until it ends. */
  let pendingDraw: { event: OldMaidEvent; before: OldMaidMatchSnapshot } | null = null;
  let selectedCardId: number | null = null;
  let pendingLines: PendingLine[] = [];

  let drawBtn: PersistentCanvasBtn | null = null;
  let offerBtn: PersistentCanvasBtn | null = null;
  let shuffleBtn: PersistentCanvasBtn | null = null;
  let skipBtn: PersistentCanvasBtn | null = null;

  const playTableSfx: OldMaidTable3DSfxCallback = (kind) => opts.playSfx?.(kind);

  function ensureTable3d(): OldMaidTable3DScene | null {
    if (!table3d && opts.host && opts.uiCanvas) {
      table3d = new OldMaidTable3DScene(opts.host, opts.uiCanvas);
      table3d.setVisible(false);
    }
    return table3d;
  }

  function preloadTableArt(): void {
    if (artPreloaded || table3d || !opts.host) return;
    artPreloaded = true;
    OLD_MAID_TABLE_ART.forEach(preloadImage);
  }

  function speechTextFor(profile: LudoCharacterProfile, event: OldMaidSpeechEvent | 'askDraw'): string {
    return t(`boardgame.oldMaid.lines.${profile.role}.${profile.gender}.${event}`);
  }

  // ── What the player may do now ───────────────────────────────────────────

  /** The player's part in the current state: drawing, offering the hand, or none. */
  function playerTask(snap: OldMaidMatchSnapshot): OldMaidTableMode {
    if (club.autoPlay || club.openingAnim !== null || club.victoryCue !== null) return 'idle';
    if (snap.phase === 'awaiting_offer') return 'offer';
    return snap.phase === 'awaiting_draw' && snap.turnSeat === 0 ? 'draw' : 'idle';
  }

  function canAct(): boolean {
    return (
      match !== null &&
      !club.pendingMatchAction &&
      animPhase === 'idle' &&
      club.openingAnim === null &&
      club.victoryCue === null &&
      club.overlay === null
    );
  }

  function canSkip(snap: OldMaidMatchSnapshot): boolean {
    return (
      isSpectating(snap) &&
      animPhase !== 'dealing' &&
      club.openingAnim === null &&
      club.victoryCue === null
    );
  }

  // ── Pace ─────────────────────────────────────────────────────────────────

  /** The board knows two speeds; playing on without the player always takes the faster one. */
  function animationSpeed(snap: OldMaidMatchSnapshot): 1 | 2 {
    return isSpectating(snap) ? 2 : club.speedMultiplier;
  }

  function paced(ms: number, snap: OldMaidMatchSnapshot): number {
    return Math.round((ms * (isSpectating(snap) ? SPECTATE_PACE : 1)) / club.speedMultiplier);
  }

  function scheduleNextStep(snap: OldMaidMatchSnapshot, now: number, extraDelayMs = 0): void {
    club.nextStepAt = 0;
    if (snap.phase === 'match_end') return;
    if (snap.phase === 'awaiting_offer') {
      if (club.autoPlay) club.nextStepAt = now + extraDelayMs + paced(380, snap);
      return;
    }
    if (snap.turnSeat !== 0) {
      // An opponent takes a moment longer over the player's cards
      club.nextStepAt = now + extraDelayMs + paced(snap.targetSeat === 0 ? 660 : 540, snap);
    } else if (club.autoPlay) {
      club.nextStepAt = now + extraDelayMs + paced(420, snap);
    }
  }

  // ── Lines and faces ──────────────────────────────────────────────────────

  /** The one thing the player says about an event: the most important that concerns them. */
  function selfLineFor(
    ev: OldMaidEvent,
    before: OldMaidMatchSnapshot | null,
    snap: OldMaidMatchSnapshot,
  ): SelfLine | null {
    const line = (key: string, expression: LudoExpression, isLast = false): SelfLine => ({
      text: t(`boardgame.oldMaid.table.${key}`),
      expression,
      isLast,
    });
    if (snap.phase === 'match_end' && snap.seats[0].hand.length > 0) return line('lastSelf', 'sad', true);
    if (ev.finishedSeats?.includes(0)) return line('outSelf', 'happy');
    if (!before) return null;
    if (ev.card?.kind === 'ghost') {
      if (ev.seat === 0) return line('drawGhostSelf', 'sad');
      if (ev.targetSeat === 0) return line('ghostTakenSelf', 'happy');
    }
    // Two seats start as a duel, so there it is called when one card faces two, as the opponents do
    if (snap.phase !== 'match_end' && snap.seats[0].hand.length > 0 && seatsInPlay(snap) === 2) {
      const cardsLeft = snap.seats.reduce((sum, seat) => sum + seat.hand.length, 0);
      const duelStarts =
        seatsInPlay(before) > 2 ||
        (snap.playerCount === 2 && ev.pairedWith !== undefined && cardsLeft === OLD_MAID_FINAL_DUEL_CARDS);
      if (duelStarts) return line('finalDuelSelf', 'smile');
    }
    if (ev.seat === 0 && ev.pairedWith) return line('pairSelf', 'happy');
    return null;
  }

  /** Queues what every seat says about an event, one after another, and returns when the last one starts. */
  function queueLines(
    ev: OldMaidEvent,
    before: OldMaidMatchSnapshot | null,
    snap: OldMaidMatchSnapshot,
    now: number,
    gapMs: number,
  ): number {
    const lines: (Omit<PendingLine, 'at'> & { isLast: boolean })[] = [];
    const own = selfLineFor(ev, before, snap);
    if (own) lines.push({ seat: 0, ...own });
    for (const reaction of ev.reactions) {
      const profile = snap.seats[reaction.seat]?.profile;
      if (!profile) continue;
      const isOfferPrompt = reaction.speechEvent === 'offer';
      lines.push({
        seat: reaction.seat,
        text: reaction.speechEvent ? speechTextFor(profile, reaction.speechEvent) : null,
        expression: reaction.expression,
        ...(isOfferPrompt ? { durationMs: PROMPT_LINE_MS, isTurnPrompt: true } : {}),
        isLast: reaction.speechEvent === 'last',
      });
    }
    // The seat left with the ghost speaks after those who got away
    lines.sort((a, b) => Number(a.isLast) - Number(b.isLast));
    lines.forEach(({ seat, text, expression, durationMs, isTurnPrompt }, i) => {
      pendingLines.push({
        at: now + i * gapMs,
        seat,
        text,
        expression,
        ...(durationMs !== undefined ? { durationMs } : {}),
        ...(isTurnPrompt ? { isTurnPrompt: true } : {}),
      });
    });
    return now + Math.max(0, lines.length - 1) * gapMs;
  }

  /** Queues the opponent's in-character prompt bubble whenever the player is expected to draw or offer. */
  function queueTurnPrompt(
    snap: OldMaidMatchSnapshot,
    now: number,
    afterAt: number,
    gapMs: number,
    ev?: OldMaidEvent | null,
  ): number {
    if (club.autoPlay || snap.phase === 'match_end') return afterAt;
    let seat = -1;
    let kind: 'offer' | 'askDraw' | null = null;
    if (snap.phase === 'awaiting_offer') {
      seat = snap.turnSeat;
      kind = 'askDraw';
    } else if (snap.phase === 'awaiting_draw' && snap.turnSeat === 0) {
      seat = snap.targetSeat;
      kind = 'offer';
      if (ev?.reactions.some((entry) => entry.seat === seat && entry.speechEvent === 'offer')) {
        return afterAt;
      }
    }
    if (kind === null || seat < 0) return afterAt;
    const profile = snap.seats[seat]?.profile;
    if (!profile) return afterAt;
    const sameSeatSpoke = Boolean(ev?.reactions.some((entry) => entry.seat === seat && entry.speechEvent));
    const hasPriorLines = pendingLines.length > 0;
    const at = sameSeatSpoke
      ? Math.max(now, afterAt) + paced(SAME_SEAT_PROMPT_GAP_MS, snap)
      : hasPriorLines
        ? Math.max(now, afterAt) + gapMs
        : now;
    pendingLines.push({
      at,
      seat,
      text: speechTextFor(profile, kind),
      expression: 'smile',
      durationMs: PROMPT_LINE_MS,
      isTurnPrompt: true,
    });
    return at;
  }

  function dropPendingTurnPrompts(): void {
    pendingLines = pendingLines.filter((line) => !line.isTurnPrompt);
  }

  /** Shows the lines that are due, or all of them. The bubbles of other seats stay. */
  function showLines(now: number, all = false): boolean {
    const due = pendingLines.filter((line) => all || now >= line.at);
    if (due.length === 0) return false;
    pendingLines = pendingLines.filter((line) => !due.includes(line));
    for (const { seat, text, expression, durationMs } of due) {
      if (text) triggerSpeechText(seat, text, expression, now, durationMs ?? LINE_MS, true);
      else seatExpressions.set(seat, expression);
    }
    return true;
  }

  // ── 3D table state ───────────────────────────────────────────────────────

  function syncTable3dState(onSfx?: OldMaidTable3DSfxCallback): void {
    if (!table3d) return;
    if (club.screen !== 'table' || !match) {
      table3d.setState(null, 'idle');
      return;
    }
    const snap = match.getSnapshot();
    const mode = animPhase === 'idle' ? playerTask(snap) : 'idle';
    if (mode !== 'draw') selectedCardId = null;
    table3d.setSelectedCard(selectedCardId);
    table3d.setState(snap, mode, onSfx);
  }

  function startAnimPhase(phase: 'dealing' | 'drawing' | 'shuffling', now: number, fallbackMs: number): void {
    animPhase = phase;
    animFallbackEndAt = table3d ? 0 : now + Math.round(fallbackMs / club.speedMultiplier);
  }

  function enterTableWithMatch(loadedMatch: OldMaidMatch, isFreshStart: boolean): void {
    activateTable(table);
    match = loadedMatch;
    club.selectedGame = 'oldMaid';
    club.screen = 'table';
    resetTableRuntimeState();

    const snap = loadedMatch.getSnapshot();
    club.playerCount = snap.playerCount;
    tells = snap.tells;
    syncSelectedOpponentsFromSeats(snap.seats);

    hideOtherBoards(table);
    const t3d = ensureTable3d();
    t3d?.setVisible(true);
    syncTable3dViewport();
    prewarmMatchPortraits(snap.seats);
    club.ensureArtTextures([SETTLEMENT_ART]);

    const now = performance.now();
    if (isFreshStart && snap.phase !== 'match_end') {
      // The hands stay out of sight under the banner; the deal starts when it leaves
      if (snap.lastEvent?.kind === 'match_start') {
        pendingDeal = snap.lastEvent;
        t3d?.showDeck(snap, pendingDeal);
      } else {
        syncTable3dState();
      }
      startOpeningPresentation(now);
    } else if (snap.phase === 'match_end') {
      syncTable3dState();
      club.finalResultAnimStartAt = 0;
      club.finalResultAnimSkipped = true;
      finalResultRevealedRanks.clear();
      openOverlay({ kind: 'finalResult' });
    } else {
      syncTable3dState();
      queueTurnPrompt(snap, now, now, 0);
      showLines(now);
      scheduleNextStep(snap, now);
    }

    rebuildScreen();
    rebuildOverlay();
    opts.markDirty();
  }

  // ── Core gameplay ────────────────────────────────────────────────────────

  function onDealComplete(ev: OldMaidEvent, now: number): void {
    animPhase = 'idle';
    animFallbackEndAt = 0;
    if (!match) return;
    const snap = match.getSnapshot();
    const gapMs = paced(OPENING_LINE_GAP_MS, snap);
    const lastLineAt = queueLines(ev, null, snap, now, gapMs);
    queueTurnPrompt(snap, now, lastLineAt, gapMs, ev);
    showLines(now);
    syncTable3dState();
    scheduleNextStep(snap, now, lastLineAt - now);
    rebuildScreen();
    opts.markDirty();
  }

  /** Shows the face the opponent makes at this card. Only the button draws it. */
  function selectCard(cardId: number): void {
    if (!match || cardId === selectedCardId) return;
    selectedCardId = cardId;
    opts.playSfx?.('click');
    table3d?.setSelectedCard(cardId);
    rebuildScreen();
    opts.markDirty();
  }

  function toggleRaisedCard(cardId: number): void {
    if (!match || !canAct()) return;
    const snap = match.getSnapshot();
    if (snap.phase !== 'awaiting_offer') return;
    const lowering = snap.seats[0].raisedCardId === cardId;
    match.raise(lowering ? null : cardId);
    if (lowering) opts.playSfx?.('click');
    syncTable3dState(playTableSfx);
    queueSave(match.getSnapshot());
    opts.markDirty();
  }

  function triggerShuffle(now: number): void {
    if (!match || !canAct() || playerTask(match.getSnapshot()) !== 'offer') return;
    match.shuffleHand();
    const snap = match.getSnapshot();
    queueSave(snap);
    startAnimPhase('shuffling', now, 420);
    if (table3d) table3d.playShuffle(snap, club.speedMultiplier, playTableSfx);
    else opts.playSfx?.('oldMaidShuffle');
    rebuildScreen();
    opts.markDirty();
  }

  function triggerConfirmOffer(now: number): void {
    if (!match || !canAct() || match.getSnapshot().phase !== 'awaiting_offer') return;
    dropPendingTurnPrompts();
    showLines(now, true);
    pruneExpiredSpeeches(now);
    match.confirmOffer();
    const snap = match.getSnapshot();
    queueSave(snap);
    if (!club.autoPlay) opts.playSfx?.('click');
    triggerSpeechText(0, t('boardgame.oldMaid.table.offerSelf'), 'smile', now, LINE_MS, true);
    syncTable3dState();
    scheduleNextStep(snap, now);
    rebuildScreen();
    opts.markDirty();
  }

  function triggerDraw(cardId: number, now: number): void {
    if (!match || !canAct()) return;
    const before = match.getSnapshot();
    if (before.phase !== 'awaiting_draw') return;
    if (!before.seats[before.targetSeat].hand.some((card) => card.id === cardId)) return;

    dropPendingTurnPrompts();
    showLines(now, true);
    pruneExpiredSpeeches(now);
    const event = match.draw(cardId);
    const after = match.getSnapshot();
    // Stored before the card is seen, so that leaving the page cannot take the draw back
    if (after.phase === 'match_end') completeMatch(after);
    else queueSave(after);

    selectedCardId = null;
    club.nextStepAt = 0;
    pendingDraw = { event, before };
    startAnimPhase('drawing', now, 900);
    // The board plays each sound in sync with its own animation
    if (table3d) table3d.playDraw(before, after, event, animationSpeed(before), playTableSfx);
    else opts.playSfx?.('oldMaidDraw');
    rebuildScreen();
    opts.markDirty();
  }

  function onDrawComplete(now: number): void {
    const done = pendingDraw;
    pendingDraw = null;
    animPhase = 'idle';
    animFallbackEndAt = 0;
    if (!match || !done) return;
    const { event, before } = done;
    const snap = match.getSnapshot();
    if (!table3d) {
      if (event.pairedWith) opts.playSfx?.('oldMaidPair');
      if (event.finishedSeats?.length) opts.playSfx?.('oldMaidOut');
    }

    if (snap.phase === 'match_end') {
      const gapMs = Math.round(ENDING_LINE_GAP_MS / club.speedMultiplier);
      const lastLineAt = queueLines(event, before, snap, now, gapMs);
      showLines(now);
      animPhase = 'ending';
      endingAt = lastLineAt + Math.round(ENDING_HOLD_MS / club.speedMultiplier);
      syncTable3dState();
    } else {
      const gapMs = paced(LINE_GAP_MS, snap);
      const lastLineAt = queueLines(event, before, snap, now, gapMs);
      queueTurnPrompt(snap, now, lastLineAt, gapMs, event);
      showLines(now);
      syncTable3dState();
      scheduleNextStep(snap, now, lastLineAt - now);
    }
    rebuildScreen();
    opts.markDirty();
  }

  function onShuffleComplete(): void {
    animPhase = 'idle';
    animFallbackEndAt = 0;
    syncTable3dState();
    if (match) scheduleNextStep(match.getSnapshot(), performance.now());
    rebuildScreen();
    opts.markDirty();
  }

  function completeMatch(finalSnap: OldMaidMatchSnapshot): void {
    matchQueue.dropQueuedSave();
    if (!opts.dispatchAction) return;
    void matchQueue.enqueue(async () => {
      await opts.dispatchAction!('completeBoardGameMatch', finalSnap);
    }, true);
  }

  function startVictory(now: number): void {
    animPhase = 'idle';
    endingAt = 0;
    if (!match) return;
    const snap = match.getSnapshot();
    const champ = snap.rankings![0];
    const { colorIndex } = snap.seats[champ.seat];
    showLines(now, true);
    // The banner covers the upper bubbles; the faces stay
    const faces = [...seatExpressions];
    clearSpeech();
    for (const [seat, face] of faces) seatExpressions.set(seat, face);
    opts.playSfx?.('win');
    seatExpressions.set(champ.seat, 'happy');
    table3d?.startVictoryCelebration(champ.seat, colorIndex, club.speedMultiplier);
    startVictoryCue(champ.seat, teamStyleOf(colorIndex), seatDisplayName(champ), now);
    rebuildScreen();
    opts.markDirty();
  }

  /** Plays the rest of the match at once; only the result is recorded. */
  function skipToResult(now: number): void {
    if (!match || club.pendingMatchAction || club.overlay !== null || !canSkip(match.getSnapshot())) return;
    let snap = match.getSnapshot();
    while (snap.phase === 'awaiting_draw') {
      match.draw(pickOldMaidDraw(snap));
      snap = match.getSnapshot();
    }
    completeMatch(snap);

    club.nextStepAt = 0;
    pendingDraw = null;
    pendingLines = [];
    animPhase = 'idle';
    animFallbackEndAt = 0;
    clearSpeech();
    // Clearing first drops the draw that may still be playing
    table3d?.setState(null, 'idle');
    syncTable3dState();
    opts.playSfx?.('win');
    club.finalResultAnimStartAt = now;
    club.finalResultAnimSkipped = false;
    finalResultRevealedRanks.clear();
    rebuildScreen();
    openOverlay({ kind: 'finalResult' });
  }

  // ── Persistent buttons ───────────────────────────────────────────────────

  function ensureControls(): void {
    const ensure = (btn: PersistentCanvasBtn | null, onTap: () => void): PersistentCanvasBtn => {
      if (btn && !btn.root.destroyed) return btn;
      btn?.disposeTextures();
      const created = createPersistentCanvasBtn(onTap);
      created.root.visible = false;
      tableControlsLayer.addChild(created.root);
      return created;
    };
    shuffleBtn = ensure(shuffleBtn, () => triggerShuffle(performance.now()));
    offerBtn = ensure(offerBtn, () => triggerConfirmOffer(performance.now()));
    drawBtn = ensure(drawBtn, () => confirmSelectedCard(performance.now()));
    skipBtn = ensure(skipBtn, () => skipToResult(performance.now()));
  }

  function confirmSelectedCard(now: number): void {
    if (selectedCardId === null || !match || playerTask(match.getSnapshot()) !== 'draw') return;
    triggerDraw(selectedCardId, now);
  }

  function hideControls(): void {
    for (const btn of [drawBtn, offerBtn, shuffleBtn, skipBtn]) {
      if (!btn || btn.root.destroyed || !btn.root.visible) continue;
      btn.root.visible = false;
      btn.resetPointerState();
    }
  }

  /** Where the two buttons of the offer go: centered directly above the middle of the player's cards. */
  function offerButtonRects(
    metrics: BoardGameLayoutMetrics,
    area: {
      left: number;
      top: number;
      right: number;
      bottom: number;
      handTop: number;
      raisedHandTop: number;
      lowerBandTop: number;
      lowerBandBottom: number;
    },
  ): [ButtonRect, ButtonRect] {
    const { W, inset, isLandscape } = metrics;
    const centerX = (area.left + area.right) * 0.5;
    const row = (x0: number, width: number, gap: number, y: number): [ButtonRect, ButtonRect] => [
      { x: x0, y, width, height: BUTTON_TOUCH, iconOnly: false },
      { x: x0 + width + gap, y, width, height: BUTTON_TOUCH, iconOnly: false },
    ];
    const column = (x0: number, width: number, gap: number, bottom: number): [ButtonRect, ButtonRect] => {
      const box = { x: x0, width, height: BUTTON_TOUCH, iconOnly: false };
      return [
        { ...box, y: bottom - BUTTON_TOUCH * 2 - gap },
        { ...box, y: bottom - BUTTON_TOUCH },
      ];
    };

    if (isLandscape) {
      const gap = 10;
      const btnW = clamp(Math.round((area.right - area.left) * 0.24), 108, 136);
      const totalW = btnW * 2 + gap;
      const x0 = Math.round(centerX - totalW * 0.5);
      const y = Math.max(area.top + 4, Math.round(area.raisedHandTop - 8 - BUTTON_TOUCH));
      return row(x0, btnW, gap, y);
    }

    const seat0 = club.lastTableSeat0Bounds;
    const seat3 = club.lastTableSeat3Bounds;
    const leftBound = seat0 ? Math.ceil(seat0.x + seat0.w) + 6 : inset.left + 80;
    const rightBound = seat3 ? Math.floor(seat3.x) - 6 : W - inset.right - 8;
    const symW = Math.floor(Math.min(centerX - leftBound, rightBound - centerX) * 2);
    const bandMidY = (area.lowerBandTop + area.lowerBandBottom) * 0.5;

    if (symW >= 220) {
      const gap = 8;
      const btnW = Math.min(118, Math.floor((symW - gap) * 0.5));
      const totalW = btnW * 2 + gap;
      const x0 = Math.round(centerX - totalW * 0.5);
      const y = Math.round(area.lowerBandBottom - BUTTON_TOUCH);
      return row(x0, btnW, gap, y);
    }

    const gap = 6;
    const stackH = BUTTON_TOUCH * 2 + gap;
    const stackBottom = Math.round(bandMidY + stackH * 0.5);
    const availW = Math.max(96, rightBound - leftBound);
    const width = symW >= 116 ? Math.min(164, symW) : Math.min(164, availW);
    const x0 =
      symW >= 116
        ? Math.round(centerX - width * 0.5)
        : Math.round((leftBound + rightBound - width) * 0.5);
    return column(x0, width, gap, stackBottom);
  }

  function syncControls(metrics: BoardGameLayoutMetrics): void {
    const snap = match?.getSnapshot() ?? null;
    if (!snap || club.activeTable !== table) {
      hideControls();
      return;
    }
    const task = playerTask(snap);
    const { fs, isLandscape, W, H, inset } = metrics;
    const fallbackBottom = H - inset.bottom - 128;
    const area = table3d?.getCardArea() ?? {
      left: inset.left + 8,
      top: inset.top + 48,
      right: W - inset.right - 8,
      bottom: fallbackBottom,
      handTop: fallbackBottom - 104,
      raisedHandTop: fallbackBottom - 138,
      lowerBandTop: fallbackBottom - 240,
      lowerBandBottom: fallbackBottom - 144,
    };
    const font = isLandscape ? clamp(fs(14.5), 13.5, 16) : 14.5;
    const show = (
      btn: PersistentCanvasBtn | null,
      rect: ButtonRect | null,
      look: { kind: 'gold' | 'walnut'; icon: string; label: string },
    ): void => {
      if (!btn) return;
      if (!rect) {
        if (btn.root.visible) {
          btn.root.visible = false;
          btn.resetPointerState();
        }
        return;
      }
      btn.root.visible = true;
      btn.update({
        x: Math.round(rect.x),
        y: Math.round(rect.y),
        width: Math.round(rect.width),
        height: rect.height,
        radius: 14,
        kind: look.kind,
        label: rect.iconOnly ? undefined : look.label,
        icon: opts.uiIcon(look.icon),
        iconSize: rect.iconOnly ? 28 : rect.width < 100 ? 18 : 22,
        fontSize: font,
        textColor: look.kind === 'gold' ? BG_PALETTE.inkGoldBtn : BG_PALETTE.ivory,
        disabled: animPhase === 'shuffling' || club.pendingMatchAction,
        withDisabled: true,
        hitPadLeft: 0,
        hitPadRight: 0,
        hitPadTop: 0,
        hitPadBottom: 0,
      });
    };

    const offering = task === 'offer' && (animPhase === 'idle' || animPhase === 'shuffling');
    const [shuffleRect, offerRect] = offering ? offerButtonRects(metrics, area) : [null, null];
    show(shuffleBtn, shuffleRect, {
      kind: 'walnut',
      icon: 'boardgame-old-maid-shuffle',
      label: t('boardgame.oldMaid.table.shuffle'),
    });
    show(offerBtn, offerRect, {
      kind: 'gold',
      icon: 'boardgame-old-maid-offer',
      label: t('boardgame.oldMaid.table.offer'),
    });

    const anchor =
      task === 'draw' && animPhase === 'idle' && selectedCardId !== null
        ? (table3d?.getSelectedCardAnchor() ?? null)
        : null;
    const drawW = 124;
    let drawRect: ButtonRect | null = null;
    if (anchor) {
      let drawX: number;
      if (!isLandscape) {
        const seat0 = club.lastTableSeat0Bounds;
        const seat3 = club.lastTableSeat3Bounds;
        const leftBound = seat0 ? Math.ceil(seat0.x + seat0.w) + 6 : area.left;
        const rightBound = seat3 ? Math.floor(seat3.x) - 6 : area.right;
        const centerX = (area.left + area.right) * 0.5;
        drawX =
          rightBound - leftBound >= drawW
            ? clamp(centerX - drawW * 0.5, leftBound, rightBound - drawW)
            : (leftBound + rightBound - drawW) * 0.5;
      } else {
        drawX =
          anchor.handRight - anchor.handLeft > drawW
            ? clamp(anchor.x - drawW * 0.5, anchor.handLeft, anchor.handRight - drawW)
            : (anchor.handLeft + anchor.handRight - drawW) * 0.5;
      }
      drawRect = {
        x: drawX,
        y: anchor.confirmY - BUTTON_TOUCH * 0.5,
        width: drawW,
        height: BUTTON_TOUCH,
        iconOnly: false,
      };
    }
    show(drawBtn, drawRect, {
      kind: 'gold',
      icon: 'boardgame-old-maid-draw',
      label: t('boardgame.oldMaid.table.draw'),
    });

    // The player's place on the table is empty by then
    const skipW = 168;
    show(
      skipBtn,
      canSkip(snap)
        ? {
            x: (area.left + area.right - skipW) * 0.5,
            y: area.bottom - 4 - BUTTON_TOUCH,
            width: skipW,
            height: BUTTON_TOUCH,
            iconOnly: false,
          }
        : null,
      { kind: 'gold', icon: 'boardgame-old-maid-skip', label: t('boardgame.oldMaid.table.skipToResult') },
    );
  }

  // ── Table screen ─────────────────────────────────────────────────────────

  /** Cards held or the place taken. During a deal the plates count what is dealt, pairs included. */
  function seatNoteFor(shown: OldMaidMatchSnapshot, seatIndex: number): BoardGameSeatNote {
    const seat = shown.seats[seatIndex];
    const dealing = pendingDeal !== null || animPhase === 'dealing';
    if (dealing) {
      const pairs = shown.lastEvent?.initialPairs?.[seatIndex]?.length ?? 0;
      return { text: t('boardgame.oldMaid.table.cardsLeft', { n: seat.hand.length + pairs * 2 }) };
    }
    return seat.hand.length === 0 && seat.finishRank !== null
      ? { text: t('boardgame.oldMaid.table.outTag', { n: seat.finishRank }) }
      : { text: t('boardgame.oldMaid.table.cardsLeft', { n: seat.hand.length }) };
  }

  function buildTableScreen(): void {
    if (!match) return;
    const snap = match.getSnapshot();
    const metrics = computeLayoutMetrics();
    const { W, H } = metrics;
    const layout = computeTableCommonLayout(metrics);

    club.pulseNodes = [];
    activeSpeechNodes.clear();

    // 1. Card tap layer, underneath all floating controls
    const cardHitLayer = new Container();
    cardHitLayer.eventMode = 'static';
    cardHitLayer.hitArea = new Rectangle(0, 0, W, H);
    cardHitLayer.on('pointermove', (ev: FederatedPointerEvent) => {
      if (club.disposed || !table3d) return;
      const over = canAct() && !club.autoPlay && table3d.pickCard(ev.global.x, ev.global.y) !== null;
      cardHitLayer.cursor = over ? 'pointer' : 'default';
    });
    cardHitLayer.on('pointertap', (ev: FederatedPointerEvent) => {
      if (club.disposed || !match || club.overlay !== null || club.openingAnim !== null || club.victoryCue !== null) {
        return;
      }
      if (table3d && canAct()) {
        const task = playerTask(match.getSnapshot());
        const picked = task === 'idle' ? null : table3d.pickCard(ev.global.x, ev.global.y);
        if (picked !== null) {
          ev.stopPropagation();
          if (task === 'draw') selectCard(picked);
          else toggleRaisedCard(picked);
          return;
        }
      }
      if (activeSpeeches.size > 0) {
        clearSpeech();
        rebuildScreen();
        opts.markDirty();
      }
    });
    screenLayer.addChild(cardHitLayer);

    // 2. Avatars, persistent controls and speech bubbles. While a card moves the plates keep the
    //    state before it, so the count does not tell the outcome early.
    const shown = pendingDraw?.before ?? snap;
    const task = playerTask(snap);
    const area = table3d?.getCardArea();
    const portraitAvSize = !metrics.isLandscape
      ? clamp(Math.round(54 * metrics.uiScale), 44, 66)
      : undefined;
    const portraitArrowDepth = portraitAvSize !== undefined
      ? Math.round(Math.max(8, Math.min(12, portraitAvSize * 0.2)))
      : 0;
    const seatArrowDir = (seatIndex: number): 'left' | 'right' | 'top' | undefined => {
      if (metrics.isLandscape || seatIndex === 0) return undefined;
      if (snap.playerCount === 2) return 'top';
      return seatIndex === 1 ? 'left' : seatIndex === 2 ? 'top' : 'right';
    };
    const resolveSeatPosition = (
      seatIndex: number,
      plate: { width: number; height: number; avatarX: number; avatarY: number; avatarSize: number },
    ): { x: number; y: number } | null => {
      if (metrics.isLandscape) return null;
      const { inset } = metrics;
      const leftX = inset.left + 4;
      const rightX = W - inset.right - 4 - plate.width;
      const upperBaseY = layout.toolbarBottom + 2;
      const upperAlignedY = upperBaseY + (portraitArrowDepth + 2);
      const lowerBottomY = area
        ? Math.round(area.lowerBandBottom)
        : Math.round(H - inset.bottom - 168);
      const lowerY = lowerBottomY - plate.height;

      if (snap.playerCount === 2) {
        return seatIndex === 0 ? { x: leftX, y: lowerY } : { x: rightX, y: upperBaseY };
      }
      if (seatIndex === 0) return { x: leftX, y: lowerY };
      if (seatIndex === 1) return { x: leftX, y: upperAlignedY };
      if (seatIndex === 2) return { x: rightX, y: upperBaseY };
      return { x: rightX, y: lowerY };
    };
    const tellSeat =
      selectedCardId !== null && snap.tells && animPhase === 'idle' && task === 'draw'
        ? snap.targetSeat
        : null;
    const usualFace = tellSeat !== null ? seatExpressions.get(tellSeat) : undefined;
    // Only lent for this drawing: a bubble that ends must not take the tell along
    if (tellSeat !== null) seatExpressions.set(tellSeat, match.tellFor(selectedCardId!));
    renderTableAvatarsAndBubbles({
      seats: snap.seats,
      playerCount: snap.playerCount,
      turnSeat: animPhase === 'dealing' ? -1 : shown.turnSeat,
      matchEnded: shown.phase === 'match_end',
      anchors: table3d?.getSeatAnchors() ?? null,
      metrics,
      layout,
      avatarSizeOverride: portraitAvSize,
      seatArrowDir,
      resolveSeatPosition,
      seatNote: (seatIndex) => seatNoteFor(shown, seatIndex),
      bubblesClearOfBoard: metrics.isLandscape,
      bubblePointerThrough: true,
    });
    if (tellSeat !== null) {
      if (usualFace === undefined) seatExpressions.delete(tellSeat);
      else seatExpressions.set(tellSeat, usualFace);
    }
  }

  // ── Table interface ──────────────────────────────────────────────────────

  function readyMatch(loadedMatch: OldMaidMatch): ReadyBoardGameMatch {
    return { enter: (isFreshStart) => enterTableWithMatch(loadedMatch, isFreshStart) };
  }

  function prepareMatch(opponents: LudoCharacterProfile[], seed: number): PreparedBoardGameMatch {
    // The options are read again when the queued start runs.
    const config = () => ({
      gameId: 'oldMaid' as const,
      playerCount: club.playerCount,
      tells,
      opponents,
      seed,
    });
    return { config, create: () => readyMatch(createOldMaidMatch(config())) };
  }

  /** Runs for every lobby that shows this game, so the pictures are on their way before a match opens. */
  function lobbyOptions(applySetting: (change: () => void) => void): BoardGameLobbyOption[] {
    preloadTableArt();
    return [
      kit.playerCountOption(applySetting),
      {
        label: t('boardgame.oldMaid.lobby.tellsLabel'),
        choices: [
          {
            label: t('boardgame.oldMaid.lobby.tellsOn'),
            active: tells,
            onTap: () => {
              if (!tells) applySetting(() => { tells = true; });
            },
          },
          {
            label: t('boardgame.oldMaid.lobby.tellsOff'),
            active: !tells,
            onTap: () => {
              if (tells) applySetting(() => { tells = false; });
            },
          },
        ],
      },
    ];
  }

  function openingSubtitle(): string {
    const snap = match!.getSnapshot();
    const modeLabel = t(snap.playerCount === 2 ? 'boardgame.lobby.mode2p' : 'boardgame.lobby.mode4p');
    const firstTurnLabel = t('boardgame.oldMaid.table.firstTurnTag', {
      name: seatDisplayName(snap.seats[snap.turnSeat]),
    });
    return `${modeLabel} · ${firstTurnLabel}`;
  }

  function onOpeningFinished(now: number): void {
    const deal = pendingDeal;
    pendingDeal = null;
    if (!match) return;
    const snap = match.getSnapshot();
    if (deal) {
      startAnimPhase('dealing', now, 900);
      if (table3d) table3d.playDeal(snap, deal, club.speedMultiplier, playTableSfx);
      else opts.playSfx?.('oldMaidDeal');
    } else {
      syncTable3dState();
      queueTurnPrompt(snap, now, now, 0);
      showLines(now);
      scheduleNextStep(snap, now);
    }
    rebuildScreen();
    opts.markDirty();
  }

  function continueAfterAutoPlay(now: number): void {
    if (!match) return;
    const snap = match.getSnapshot();
    if (snap.phase === 'match_end') return;
    if (snap.phase === 'awaiting_offer' || snap.turnSeat === 0) {
      if (!club.autoPlay) {
        queueTurnPrompt(snap, now, now, 0);
        showLines(now);
      }
      scheduleNextStep(snap, now);
      syncTable3dState();
    } else if (club.nextStepAt === 0) {
      scheduleNextStep(snap, now);
    }
    rebuildScreen();
  }

  function onSpaceKey(ev: KeyboardEvent, now: number): void {
    if (!match) return;
    const task = playerTask(match.getSnapshot());
    if (task === 'offer') {
      ev.preventDefault();
      triggerConfirmOffer(now);
    } else if (task === 'draw' && selectedCardId !== null) {
      ev.preventDefault();
      confirmSelectedCard(now);
    }
  }

  function update(now: number): boolean {
    if (!match) return false;
    let dirty = false;
    if (pendingLines.length > 0 && showLines(now)) {
      rebuildScreen();
      dirty = true;
    }

    if (animPhase === 'dealing' || animPhase === 'drawing' || animPhase === 'shuffling') {
      const done = table3d ? !table3d.isAnimating() : now >= animFallbackEndAt;
      if (!done) return dirty;
      if (animPhase === 'dealing') onDealComplete(match.getSnapshot().lastEvent!, now);
      else if (animPhase === 'drawing') onDrawComplete(now);
      else onShuffleComplete();
      return true;
    }
    if (animPhase === 'ending') {
      if (now < endingAt || club.overlay !== null) return dirty;
      startVictory(now);
      return true;
    }
    if (!canAct() || club.nextStepAt === 0 || now < club.nextStepAt) return dirty;

    club.nextStepAt = 0;
    const snap = match.getSnapshot();
    if (snap.phase === 'awaiting_offer') {
      if (!club.autoPlay) return dirty;
      triggerConfirmOffer(now);
    } else if (snap.phase === 'awaiting_draw' && (snap.turnSeat !== 0 || club.autoPlay)) {
      triggerDraw(pickOldMaidDraw(snap), now);
    } else {
      return dirty;
    }
    return true;
  }

  function finalResult(): BoardGameFinalResult {
    const snap = match!.getSnapshot();
    const rankings: readonly OldMaidRankingEntry[] = snap.rankings ?? [];
    const champ = rankings[0];
    const isTwoPlayer = rankings.length <= 2;
    const tellsLabel = `${t('boardgame.oldMaid.lobby.tellsLabel')} ${t(
      snap.tells ? 'boardgame.oldMaid.lobby.tellsOn' : 'boardgame.oldMaid.lobby.tellsOff',
    )}`;
    const subtitle = `${t(snap.playerCount === 2 ? 'boardgame.lobby.mode2p' : 'boardgame.lobby.mode4p')} · ${tellsLabel}`;

    const entries: EntertainmentResultRankEntry[] = rankings.map((entry) => {
      const tStyle = teamStyleByColor(entry.color);
      const isFirst = entry.rank === 1;
      const isLast = entry.rank === rankings.length;
      return {
        rank: entry.rank,
        name: seatDisplayName(entry),
        isHuman: entry.isHuman,
        profile: entry.profile,
        expression: isFirst ? 'happy' : isLast ? 'sad' : 'smile',
        accentColor: tStyle.main,
        avatarBorderColor: tStyle.main,
        rankPillLabel: t('boardgame.result.rankLabel', { n: entry.rank }),
        rankPillBg: isFirst ? 0xdba544 : 0x3c3227,
        rankPillText: isFirst ? BG_PALETTE.inkGoldBtn : BG_PALETTE.ivory,
        valueText: isLast
          ? t('boardgame.oldMaid.result.ghostLeft')
          : t('boardgame.oldMaid.result.outOrder', { n: entry.rank }),
      };
    });

    return {
      backdropPath: SETTLEMENT_ART,
      subtitle,
      isTwoPlayer,
      entries,
      champInfo: champ
        ? {
            name: seatDisplayName(champ),
            isHuman: champ.isHuman,
            profile: champ.profile,
            rankLabel: t('boardgame.result.rankLabel', { n: 1 }),
            quote: !champ.isHuman && champ.profile ? speechTextFor(champ.profile, 'out') : null,
          }
        : null,
    };
  }

  const table: BoardGameTable = {
    gameId: 'oldMaid',
    rules: OLD_MAID_RULES,
    quitConfirmBodyKey: 'boardgame.oldMaid.table.quitConfirmBody',
    hasSeatNotes: true,
    lobbySeats: () => club.playerCount,
    lobbyOptions,
    prepareMatch,
    loadMatch: (active) =>
      active && active.gameId === 'oldMaid' ? readyMatch(OldMaidMatch.fromSnapshot(active.snapshot)) : null,
    clearMatch: () => {
      match = null;
    },
    getSnapshot: () => match!.getSnapshot(),
    seatName: (seat) => {
      const curSeat = match!.getSnapshot().seats[seat];
      return curSeat ? seatDisplayName(curSeat) : null;
    },
    resetRuntime: () => {
      animPhase = 'idle';
      animFallbackEndAt = 0;
      endingAt = 0;
      pendingDraw = null;
      pendingLines = [];
      selectedCardId = null;
    },
    isIdle: () => animPhase === 'idle',
    board: () => table3d,
    landscapeBottomReserve: () => 14,
    portraitViewportReserve: ({ inset }) => ({
      topReserved: inset.top + 46,
      bottomReserved: inset.bottom + (club.playerCount === 2 ? 42 : 34),
    }),
    hideBoard: () => {
      table3d?.setState(null, 'idle');
      table3d?.setVisible(false);
    },
    disposeBoard: () => {
      table3d?.dispose();
      table3d = null;
    },
    openingTitle: () => t('boardgame.oldMaid.table.matchStartBanner'),
    openingSubtitle,
    onOpeningFinished,
    clearPresentation: () => {
      pendingDeal = null;
    },
    buildScreen: buildTableScreen,
    update,
    onSpaceKey,
    continueAfterAutoPlay,
    onAutoPlayChange: () => {
      selectedCardId = null;
      if (club.autoPlay) dropPendingTurnPrompts();
    },
    finalResult,
    ensureControls,
    syncControls,
    hideControls,
    resetControlsPointerState: () => {
      for (const btn of [drawBtn, offerBtn, shuffleBtn, skipBtn]) btn?.resetPointerState();
    },
    disposeControls: () => {
      for (const btn of [drawBtn, offerBtn, shuffleBtn, skipBtn]) btn?.disposeTextures();
      drawBtn = null;
      offerBtn = null;
      shuffleBtn = null;
      skipBtn = null;
    },
  };
  return table;
}
