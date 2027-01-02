import { Container, Rectangle, type FederatedPointerEvent } from '../../gl-ui/index.ts';
import {
  createReversiMatch,
  getReversiDifficulty,
  ReversiMatch,
  type LudoCharacterProfile,
  type LudoExpression,
  type LudoStyle,
  type ReversiDifficulty,
  type ReversiEvent,
  type ReversiFirstMove,
  type ReversiMatchSnapshot,
  type ReversiRankingEntry,
  type ReversiSpeechEvent,
} from '../../game/boardgame/index.ts';
import { createReversiSearch, type ReversiSearch } from '../../game/boardgame/reversi-ai.ts';
import { t } from '../../i18n/index.ts';
import { ReversiBoard3DScene } from '../../harbor/reversi-board-3d.ts';
import type { EntertainmentResultRankEntry } from '../entertainment-result-stage.ts';
import type { BoardGamePresentation } from './presentation.ts';
import {
  BG_PALETTE,
  type BoardGameClub,
  type BoardGameFinalResult,
  type BoardGameLobbyOption,
  type BoardGameOpponentPill,
  type BoardGameRules,
  type BoardGameTable,
  type PreparedBoardGameMatch,
  type ReadyBoardGameMatch,
  type TeamVisualStyle,
} from './shared.ts';
import type { BoardGameTableKit } from './table-kit.ts';

/** `passing` shows the notice that a seat has no cell to play; the turn is handed over after it. */
type AnimPhase = 'idle' | 'placing' | 'passing';

type PendingGreetState = {
  seat: number;
  event: ReversiSpeechEvent;
  expression: LudoExpression;
};

const ART_SETTLEMENT = 'art/boardgame/reversi/settlement.webp';

const SEAT_COUNT = 2;
const HUMAN_SEAT = 0;
/** Positions the search examines per frame, whatever the frame takes, so the reply never varies. */
const SEARCH_NODES_PER_FRAME = 500;

const BLACK_STYLE: TeamVisualStyle = {
  main: 0x343c4a,
  light: 0x5d6878,
  dark: 0x0b0d11,
  labelKey: 'boardgame.reversi.table.blackSide',
  outline: 0xaebccd,
};
const WHITE_STYLE: TeamVisualStyle = {
  main: 0xf5ecd8,
  light: 0xffffff,
  dark: 0x9c8d70,
  labelKey: 'boardgame.reversi.table.whiteSide',
};

const REVERSI_STYLE_COLORS: Readonly<Record<LudoStyle, number>> = {
  aggressive: 0xc4362d,
  cautious: 0x2b63a3,
  balanced: 0xb87f24,
};

const REVERSI_DIFFICULTY_COLORS: Readonly<Record<ReversiDifficulty, number>> = {
  1: 0x3b8c58,
  2: 0x2e77a8,
  3: 0x8b4cb8,
  4: 0xc98b1e,
};

function discStyle(disc: number): TeamVisualStyle {
  return disc === 1 ? BLACK_STYLE : WHITE_STYLE;
}

const RULE_COLOR = 0x8f6a30;
const REVERSI_RULES: BoardGameRules = {
  titleKey: 'boardgame.reversi.rulesModal.title',
  sections: ['place', 'pass', 'corner', 'finish'].map((id, idx) => ({
    num: String(idx + 1),
    titleKey: `boardgame.reversi.rulesModal.${id}Title`,
    bodyKey: `boardgame.reversi.rulesModal.${id}Body`,
    color: RULE_COLOR,
  })),
};

export function createReversiTable(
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
    ensureArtTextures,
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
  } = club;
  const {
    triggerSpeechText,
    syncTable3dViewport,
    clearSpeech,
    pruneExpiredSpeeches,
    seatDisplayName,
    computeLayoutMetrics,
    computeTableCommonLayout,
    renderTableAvatarsAndBubbles,
  } = kit;
  const { startOpeningPresentation, startVictoryCue, startDrawCue } = stage;

  // Built when the first match opens and kept until the club closes.
  let table3d: ReversiBoard3DScene | null = null;
  let match: ReversiMatch | null = null;
  // The position on show: the one before the move while its animation runs, so the counts change with it.
  let shown: ReversiMatchSnapshot | null = null;
  let firstMove: ReversiFirstMove = 'playerFirst';
  let animPhase: AnimPhase = 'idle';
  let animFallbackEndAt = 0;
  let pendingEvent: ReversiEvent | null = null;
  let search: ReversiSearch | null = null;
  let searchedCell: number | null = null;
  let previewCell: number | null = null;
  // Only a cell previewed by touch is played by the next tap on it.
  let previewByTouch = false;
  // Where a mouse rests on the board, to show its preview as soon as the turn comes.
  let mousePoint: { x: number; y: number } | null = null;
  let tapHintShown = false;
  let pendingGreet: PendingGreetState | null = null;

  function ensureTable3d(): ReversiBoard3DScene | null {
    if (!table3d && opts.host && opts.uiCanvas) {
      table3d = new ReversiBoard3DScene(opts.host, opts.uiCanvas);
      table3d.setVisible(false);
    }
    return table3d;
  }

  function speechTextFor(profile: LudoCharacterProfile, event: ReversiSpeechEvent): string {
    return t(`boardgame.reversi.lines.${profile.role}.${profile.gender}.${event}`);
  }

  function triggerSpeech(
    seatIdx: number,
    event: ReversiSpeechEvent,
    expr: LudoExpression,
    now: number,
    preserveOthers = false,
  ): void {
    const seat = shown?.seats[seatIdx];
    if (!seat || seat.isHuman || !seat.profile) return;
    triggerSpeechText(seatIdx, speechTextFor(seat.profile, event), expr, now, 2600, preserveOthers);
  }

  function isHumanTurn(): boolean {
    return shown?.phase === 'awaiting_move' && Boolean(shown.seats[shown.turnSeat]?.isHuman);
  }

  function canHumanPlay(): boolean {
    return (
      animPhase === 'idle' &&
      isHumanTurn() &&
      shown!.legalMoves.length > 0 &&
      !club.autoPlay &&
      club.openingAnim === null &&
      club.victoryCue === null
    );
  }

  function sayYourTurn(now: number): void {
    if (!canHumanPlay()) return;
    triggerSpeechText(
      HUMAN_SEAT,
      t('boardgame.reversi.table.yourTurn'),
      'smile',
      now,
      2800,
      true,
    );
  }

  // ── 3D board state synchronization ───────────────────────────────────────

  function legalCellAt(x: number, y: number): number | null {
    const cell = table3d?.pickCell(x, y) ?? null;
    return cell !== null && shown?.legalMoves.some((move) => move.cell === cell) ? cell : null;
  }

  function setPreviewCell(cell: number | null, byTouch = false): void {
    previewByTouch = byTouch && cell !== null;
    if (cell === previewCell) return;
    previewCell = cell;
    table3d?.setPreview(cell);
  }

  function syncBoard(playable = canHumanPlay()): void {
    if (!table3d) return;
    if (club.screen !== 'table' || !shown) {
      table3d.setState(null, false);
      return;
    }
    if (!playable) {
      previewCell = null;
      previewByTouch = false;
    } else if (previewCell === null && mousePoint) {
      previewCell = legalCellAt(mousePoint.x, mousePoint.y);
    }
    table3d.setState(shown, playable);
    // Takes a cell only once the state above shows the hints
    table3d.setPreview(previewCell);
  }

  function dropSearch(): void {
    search = null;
    searchedCell = null;
  }

  function scheduleNextStep(now: number): void {
    club.nextStepAt = 0;
    dropSearch();
    if (!shown || shown.phase === 'match_end') return;
    if (shown.legalMoves.length === 0) {
      startPassNotice(now);
      return;
    }
    const human = isHumanTurn();
    if (human && !club.autoPlay) return;
    // Thinks during the pause, one share per frame; see update()
    search = createReversiSearch(shown);
    club.nextStepAt = now + Math.round((human ? 380 : 540) / club.speedMultiplier);
  }

  function enterTableWithMatch(loadedMatch: ReversiMatch, isFreshStart: boolean): void {
    activateTable(table);
    match = loadedMatch;
    club.selectedGame = 'reversi';
    club.screen = 'table';
    resetTableRuntimeState();

    const snap = loadedMatch.getSnapshot();
    shown = snap;
    firstMove = snap.firstMove;
    // The other two chosen opponents and the player count wait for a game that uses them
    syncSelectedOpponentsFromSeats(snap.seats, true);

    hideOtherBoards(table);
    ensureTable3d()?.setVisible(true);
    syncTable3dViewport();
    prewarmMatchPortraits(snap.seats);
    ensureArtTextures([ART_SETTLEMENT]);

    const now = performance.now();
    if (snap.phase === 'match_end') {
      syncBoard(false);
      club.finalResultAnimStartAt = 0;
      club.finalResultAnimSkipped = true;
      finalResultRevealedRanks.clear();
      openOverlay({ kind: 'finalResult' });
    } else if (isFreshStart) {
      if (snap.lastEvent?.speechSeat !== undefined && snap.lastEvent.speechEvent) {
        pendingGreet = {
          seat: snap.lastEvent.speechSeat,
          event: snap.lastEvent.speechEvent,
          expression: snap.lastEvent.expression ?? 'smile',
        };
      }
      syncBoard(false);
      startOpeningPresentation(now);
    } else {
      sayYourTurn(now);
      scheduleNextStep(now);
      syncBoard();
    }

    rebuildScreen();
    rebuildOverlay();
    opts.markDirty();
  }

  // ── Core Gameplay: Place a Disc & Pass ───────────────────────────────────

  function triggerPlace(cell: number, now: number): void {
    if (
      !match ||
      !shown ||
      club.pendingMatchAction ||
      animPhase !== 'idle' ||
      club.openingAnim !== null ||
      club.victoryCue !== null ||
      club.overlay !== null
    ) {
      return;
    }
    if (shown.phase !== 'awaiting_move') return;
    if (!shown.legalMoves.some((move) => move.cell === cell)) return;

    if (isHumanTurn() && !club.autoPlay) {
      clearSpeech();
    } else {
      pruneExpiredSpeeches(now);
    }
    const before = shown;
    const ev = match.place(cell);
    const after = match.getSnapshot();

    club.nextStepAt = 0;
    dropSearch();
    previewCell = null;
    previewByTouch = false;
    animPhase = 'placing';
    pendingEvent = ev;

    // The 3D board plays each sound in sync with its own animation
    if (table3d) {
      table3d.playMove(before, ev, club.speedMultiplier, (kind) => opts.playSfx?.(kind));
      table3d.setState(after, false);
      animFallbackEndAt = 0;
    } else {
      opts.playSfx?.('reversiPlace');
      animFallbackEndAt = now + Math.round(460 / club.speedMultiplier);
    }

    // Leaving during the animation saves a running match but not an ended one, so this cannot wait for it
    if (after.phase === 'match_end') {
      matchQueue.dropQueuedSave();
      if (opts.dispatchAction) {
        void matchQueue.enqueue(async () => {
          await opts.dispatchAction!('completeBoardGameMatch', after);
        }, true);
      }
    }

    rebuildScreen();
    opts.markDirty();
  }

  function onPlaceComplete(now: number): void {
    const ev = pendingEvent;
    pendingEvent = null;
    animPhase = 'idle';
    animFallbackEndAt = 0;

    if (!match || !ev) return;
    const snap = match.getSnapshot();
    shown = snap;

    if (snap.phase === 'match_end') {
      finishMatch(snap, now);
      return;
    }

    if (ev.speechSeat !== undefined && ev.speechEvent) {
      triggerSpeech(ev.speechSeat, ev.speechEvent, ev.expression ?? 'smile', now);
    }
    queueSave(snap);
    scheduleNextStep(now);
    syncBoard();

    rebuildScreen();
    opts.markDirty();
  }

  function finishMatch(snap: ReversiMatchSnapshot, now: number): void {
    syncBoard(false);
    opts.playSfx?.('win');

    const { winnerSeat } = snap;
    table3d?.startVictoryCelebration(winnerSeat, null, club.speedMultiplier);
    clearSpeech();
    if (winnerSeat === null) {
      startDrawCue('boardgame.reversi.table.drawBanner', now);
    } else {
      const winner = snap.seats[winnerSeat];
      if (winner.isHuman) seatExpressions.set(winnerSeat, 'happy');
      else triggerSpeech(winnerSeat, 'matchWin', 'happy', now);
      startVictoryCue(winnerSeat, discStyle(winner.disc), seatDisplayName(winner), now);
    }
    rebuildScreen();
    opts.markDirty();
  }

  function startPassNotice(now: number): void {
    if (!shown) return;
    animPhase = 'passing';
    const seat = shown.seats[shown.turnSeat];
    if (seat.isHuman) {
      triggerSpeechText(
        seat.seat,
        t('boardgame.reversi.table.passSelf'),
        'sad',
        now,
        2600,
        true,
      );
    } else {
      triggerSpeech(seat.seat, 'pass', 'sad', now, true);
    }
    opts.playSfx?.('reversiPass');
    // Double speed still leaves time to read the line
    club.nextStepAt = now + (club.speedMultiplier === 2 ? 1300 : 1900);
  }

  function finishPassNotice(now: number): void {
    animPhase = 'idle';
    club.nextStepAt = 0;
    if (!match) return;
    const passed = match.pass();
    shown = match.getSnapshot();
    queueSave(shown);
    // The line of the event was said by the notice
    if (passed.seat !== HUMAN_SEAT) sayYourTurn(now);
    scheduleNextStep(now);
    syncBoard();
    rebuildScreen();
    opts.markDirty();
  }

  // ── Table screen ─────────────────────────────────────────────────────────

  function previewTouchedCell(cell: number, now: number): void {
    setPreviewCell(cell, true);
    if (tapHintShown) return;
    tapHintShown = true;
    triggerSpeechText(
      HUMAN_SEAT,
      t('boardgame.reversi.table.tapAgainHint'),
      'smile',
      now,
      2800,
      true,
    );
    rebuildScreen();
    opts.markDirty();
  }

  function buildTableScreen(): void {
    if (!shown) return;
    const snap = shown;
    const metrics = computeLayoutMetrics();
    const { W, H } = metrics;
    const layout = computeTableCommonLayout(metrics);

    club.pulseNodes = [];
    activeSpeechNodes.clear();

    // 1. Transparent 3D Board Raycast Capture Layer (underneath all floating HUD controls)
    const boardHitLayer = new Container();
    boardHitLayer.eventMode = 'static';
    boardHitLayer.hitArea = new Rectangle(0, 0, W, H);
    // A device may have both a mouse and a touch screen, so each event tells which one it came from.
    boardHitLayer.on('pointermove', (ev: FederatedPointerEvent) => {
      if (club.disposed || !table3d || ev.pointerType !== 'mouse') return;
      mousePoint = { x: ev.global.x, y: ev.global.y };
      if (!canHumanPlay() || club.overlay !== null) {
        boardHitLayer.cursor = 'default';
        return;
      }
      const cell = legalCellAt(ev.global.x, ev.global.y);
      boardHitLayer.cursor = cell !== null ? 'pointer' : 'default';
      setPreviewCell(cell);
    });
    boardHitLayer.on('pointerout', (ev: FederatedPointerEvent) => {
      if (club.disposed || ev.pointerType !== 'mouse') return;
      mousePoint = null;
      setPreviewCell(null);
    });
    boardHitLayer.on('pointertap', (ev: FederatedPointerEvent) => {
      if (
        club.disposed ||
        club.overlay !== null ||
        club.openingAnim !== null ||
        club.victoryCue !== null
      ) {
        return;
      }
      const byMouse = ev.pointerType === 'mouse';
      if (!byMouse) mousePoint = null;
      if (table3d && canHumanPlay()) {
        const cell = legalCellAt(ev.global.x, ev.global.y);
        if (cell !== null) {
          ev.stopPropagation();
          const now = performance.now();
          if (byMouse || (previewByTouch && cell === previewCell)) triggerPlace(cell, now);
          else previewTouchedCell(cell, now);
          return;
        }
        if (!byMouse) setPreviewCell(null);
      }
      if (activeSpeeches.size > 0) {
        clearSpeech();
        opts.markDirty();
      }
    });
    screenLayer.addChild(boardHitLayer);

    // 2. Avatars with the disc counts, Persistent Table Controls & Speech Bubbles
    renderTableAvatarsAndBubbles({
      seats: snap.seats,
      playerCount: snap.playerCount,
      turnSeat: snap.turnSeat,
      matchEnded: snap.phase === 'match_end',
      anchors: table3d?.getSeatAnchors() ?? null,
      metrics,
      layout,
      seatStyle: (seat) => discStyle(snap.seats[seat].disc),
      seatNote: (seat) => ({
        text: t('boardgame.reversi.table.discCount', { n: snap.seats[seat].discCount }),
        dot: discStyle(snap.seats[seat].disc),
      }),
      bubblesClearOfBoard: true,
    });
  }

  // ── Table interface ──────────────────────────────────────────────────────

  function readyMatch(loadedMatch: ReversiMatch): ReadyBoardGameMatch {
    return { enter: (isFreshStart) => enterTableWithMatch(loadedMatch, isFreshStart) };
  }

  function prepareMatch(opponents: LudoCharacterProfile[], seed: number): PreparedBoardGameMatch {
    // The options are read again when the queued start runs.
    const config = () => ({
      gameId: 'reversi' as const,
      playerCount: SEAT_COUNT as 2,
      firstMove,
      opponents,
      seed,
    });
    return { config, create: () => readyMatch(createReversiMatch(config())) };
  }

  function lobbyOptions(applySetting: (change: () => void) => void): BoardGameLobbyOption[] {
    return [
      {
        label: t('boardgame.reversi.lobby.firstMoveLabel'),
        choices: [
          {
            label: t('boardgame.reversi.lobby.playerFirst'),
            active: firstMove === 'playerFirst',
            onTap: () => {
              if (firstMove !== 'playerFirst') applySetting(() => { firstMove = 'playerFirst'; });
            },
          },
          {
            label: t('boardgame.reversi.lobby.opponentFirst'),
            active: firstMove === 'opponentFirst',
            onTap: () => {
              if (firstMove !== 'opponentFirst') applySetting(() => { firstMove = 'opponentFirst'; });
            },
          },
        ],
      },
    ];
  }

  function lobbyOpponentPills(profile: LudoCharacterProfile): readonly BoardGameOpponentPill[] {
    const diff = getReversiDifficulty(profile.role, profile.gender);
    return [
      { label: t(`boardgame.reversi.styles.${profile.style}`), color: REVERSI_STYLE_COLORS[profile.style] },
      { label: t(`boardgame.reversi.difficulty.d${diff}`), color: REVERSI_DIFFICULTY_COLORS[diff] },
    ];
  }

  function optionsLabel(snap: ReversiMatchSnapshot): string {
    const firstLabel = t(
      snap.firstMove === 'playerFirst'
        ? 'boardgame.reversi.lobby.playerFirst'
        : 'boardgame.reversi.lobby.opponentFirst',
    );
    const diffLabel = t(`boardgame.reversi.difficulty.d${snap.difficulty}`);
    return `${firstLabel} · ${diffLabel}`;
  }

  function openingSubtitle(): string {
    const firstTurnLabel = t('boardgame.reversi.table.firstTurnTag', { color: t(BLACK_STYLE.labelKey) });
    return `${optionsLabel(match!.getSnapshot())} · ${firstTurnLabel}`;
  }

  function onOpeningFinished(now: number): void {
    const greet = pendingGreet;
    pendingGreet = null;
    if (!match || !shown) return;
    if (greet) triggerSpeech(greet.seat, greet.event, greet.expression, now);
    sayYourTurn(now);
    scheduleNextStep(now);
    syncBoard();
    rebuildScreen();
    opts.markDirty();
  }

  function continueAfterAutoPlay(now: number): void {
    if (!shown || shown.phase === 'match_end') return;
    if (!isHumanTurn()) {
      // The opponent thinks anew but keeps the pause it had left
      const dueAt = club.nextStepAt;
      scheduleNextStep(now);
      if (dueAt > 0) club.nextStepAt = dueAt;
      return;
    }
    // The hints on the player's bubble ask for a tap
    if (club.autoPlay) clearSpeech(HUMAN_SEAT);
    scheduleNextStep(now);
    syncBoard();
    rebuildScreen();
  }

  function onSpaceKey(ev: KeyboardEvent, now: number): void {
    if (previewCell === null || !canHumanPlay()) return;
    ev.preventDefault();
    triggerPlace(previewCell, now);
  }

  function update(now: number): boolean {
    if (!match) return false;
    if (animPhase === 'placing') {
      if (table3d ? table3d.isAnimating() : now < animFallbackEndAt) return false;
      onPlaceComplete(now);
      return true;
    }
    if (
      club.overlay !== null ||
      club.openingAnim !== null ||
      club.victoryCue !== null ||
      club.pendingMatchAction ||
      club.nextStepAt === 0
    ) {
      return false;
    }
    if (animPhase === 'passing') {
      if (now < club.nextStepAt) return false;
      finishPassNotice(now);
      return true;
    }
    if (search && searchedCell === null) searchedCell = search.step(SEARCH_NODES_PER_FRAME);
    if (searchedCell === null || now < club.nextStepAt) return false;
    triggerPlace(searchedCell, now);
    return true;
  }

  function finalResult(): BoardGameFinalResult {
    const snap = match!.getSnapshot();
    const { isDraw } = snap;
    const rankings: readonly ReversiRankingEntry[] = snap.rankings ?? [];

    const entries: EntertainmentResultRankEntry[] = rankings.map((entry) => {
      const style = discStyle(entry.disc);
      const isFirst = entry.rank === 1;
      return {
        rank: entry.rank,
        name: seatDisplayName(entry),
        isHuman: entry.isHuman,
        profile: entry.profile,
        expression: isDraw ? 'smile' : isFirst ? 'happy' : 'sad',
        accentColor: style.outline ?? style.main,
        avatarBorderColor: style.main,
        avatarRimColor: style.outline,
        rankPillLabel: isDraw
          ? t('boardgame.reversi.result.drawTag')
          : t('boardgame.result.rankLabel', { n: entry.rank }),
        rankPillBg: isFirst ? 0xdba544 : 0x3c3227,
        rankPillText: isFirst ? BG_PALETTE.inkGoldBtn : BG_PALETTE.ivory,
        valueText: t('boardgame.reversi.result.discCount', { n: entry.discCount }),
      };
    });

    const champ = isDraw ? undefined : rankings[0];
    return {
      title: isDraw ? t('boardgame.reversi.result.drawTitle') : undefined,
      backdropPath: ART_SETTLEMENT,
      subtitle: optionsLabel(snap),
      isTwoPlayer: true,
      entries,
      champInfo: champ
        ? {
            name: seatDisplayName(champ),
            isHuman: champ.isHuman,
            profile: champ.profile,
            rankLabel: t('boardgame.result.rankLabel', { n: 1 }),
            quote: !champ.isHuman && champ.profile ? speechTextFor(champ.profile, 'matchWin') : null,
          }
        : null,
    };
  }

  const table: BoardGameTable = {
    gameId: 'reversi',
    rules: REVERSI_RULES,
    quitConfirmBodyKey: 'boardgame.reversi.table.quitConfirmBody',
    lobbySeats: () => SEAT_COUNT,
    lobbyOptions,
    // The opponent plays black when it starts
    lobbySeatStyle: () => (firstMove === 'opponentFirst' ? BLACK_STYLE : WHITE_STYLE),
    lobbyOpponentPills,
    prepareMatch,
    loadMatch: (active) =>
      active && active.gameId === 'reversi'
        ? readyMatch(ReversiMatch.fromSnapshot(active.snapshot))
        : null,
    clearMatch: () => {
      match = null;
      shown = null;
      dropSearch();
    },
    getSnapshot: () => match!.getSnapshot(),
    seatName: (seat) => {
      const curSeat = shown?.seats[seat];
      return curSeat ? seatDisplayName(curSeat) : null;
    },
    resetRuntime: () => {
      animPhase = 'idle';
      animFallbackEndAt = 0;
      pendingEvent = null;
      previewCell = null;
      previewByTouch = false;
      mousePoint = null;
      dropSearch();
    },
    isIdle: () => animPhase === 'idle',
    board: () => table3d,
    landscapeBottomReserve: () => 14,
    hasSeatNotes: true,
    hideBoard: () => {
      table3d?.setState(null, false);
      table3d?.setVisible(false);
    },
    disposeBoard: () => {
      dropSearch();
      table3d?.dispose();
      table3d = null;
    },
    openingTitle: () => t('boardgame.reversi.table.matchStartBanner'),
    openingSubtitle,
    onOpeningFinished,
    clearPresentation: () => {
      pendingGreet = null;
    },
    buildScreen: buildTableScreen,
    update,
    onSpaceKey,
    continueAfterAutoPlay,
    onAutoPlayChange: () => {
      dropSearch();
      setPreviewCell(null);
    },
    finalResult,
  };
  return table;
}
