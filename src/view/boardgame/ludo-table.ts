import { Container, Rectangle, type FederatedPointerEvent } from '../../gl-ui/index.ts';
import {
  createLudoMatch,
  LudoMatch,
  seatColorIndexFor,
  type LudoCharacterProfile,
  type LudoColorIndex,
  type LudoEvent,
  type LudoExpression,
  type LudoMatchSnapshot,
  type LudoMovePreview,
  type LudoRankingEntry,
  type LudoSpeechEvent,
  type LudoTakeoffRule,
} from '../../game/boardgame/index.ts';
import { t } from '../../i18n/index.ts';
import { LudoBoard3DScene } from '../../harbor/ludo-board-3d.ts';
import type { EntertainmentResultRankEntry } from '../entertainment-result-stage.ts';
import type { BoardGamePresentation } from './presentation.ts';
import {
  BG_PALETTE,
  COLOR_TO_INDEX,
  TEAM_STYLES,
  teamStyleByColor,
  teamStyleOf,
  type BoardGameClub,
  type BoardGameFinalResult,
  type BoardGameLobbyOption,
  type BoardGameRules,
  type BoardGameTable,
  type PreparedBoardGameMatch,
  type ReadyBoardGameMatch,
} from './shared.ts';
import type { BoardGameTableKit } from './table-kit.ts';

type AnimPhase = 'idle' | 'dice_rolling' | 'piece_moving';

type PendingGreetState = {
  seat: number;
  event: LudoSpeechEvent;
  expression: LudoExpression;
};

const LUDO_RULES: BoardGameRules = {
  titleKey: 'boardgame.rulesModal.title',
  sections: [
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
  ],
};

export function createLudoTable(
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
    tableRects,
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
    buildDicePadButton,
  } = kit;
  const { startOpeningPresentation, startVictoryCue } = stage;

  // Built when the first match opens and kept until the club closes.
  let table3d: LudoBoard3DScene | null = null;
  let match: LudoMatch | null = null;
  let takeoffRule: LudoTakeoffRule = 'fiveOrSix';
  let animPhase: AnimPhase = 'idle';
  let animFallbackEndAt = 0;
  let pendingPostDiceEvent: LudoEvent | null = null;
  let pendingPostMoveEvent: LudoEvent | null = null;
  let hoveredPieceId: number | null = null;
  let pendingGreet: PendingGreetState | null = null;

  function ensureTable3d(): LudoBoard3DScene | null {
    if (!table3d && opts.host && opts.uiCanvas) {
      table3d = new LudoBoard3DScene(opts.host, opts.uiCanvas);
      table3d.setVisible(false);
    }
    return table3d;
  }

  function speechTextFor(profile: LudoCharacterProfile, event: LudoSpeechEvent): string {
    return t(`boardgame.lines.${profile.role}.${profile.gender}.${event}`);
  }

  function isHumanMultiChoice(snap: LudoMatchSnapshot): boolean {
    const currentSeat = snap.seats[snap.turnSeat];
    return (
      animPhase === 'idle' &&
      snap.phase === 'awaiting_move' &&
      Boolean(currentSeat?.isHuman) &&
      !club.autoPlay &&
      snap.legalMoves.length > 1
    );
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
    if (club.screen !== 'table' || !match) {
      table3d.setState(null, [], null, 0);
      return;
    }
    const snap = match.getSnapshot();
    const humanChoosing =
      animPhase === 'idle' &&
      club.openingAnim === null &&
      club.victoryCue === null &&
      snap.phase === 'awaiting_move' &&
      Boolean(snap.seats[snap.turnSeat]?.isHuman) &&
      !club.autoPlay;
    const shownMoves: readonly LudoMovePreview[] = humanChoosing ? snap.legalMoves : [];
    const hovered = humanChoosing ? hoveredPieceId : null;
    table3d.setState(snap, shownMoves, hovered, snap.turnSeat);
  }

  function scheduleNextStepFromSnapshot(snap: LudoMatchSnapshot, now: number): void {
    club.nextStepAt = 0;
    if (snap.phase === 'match_end') return;
    const currentSeat = snap.seats[snap.turnSeat];
    if (!currentSeat) return;

    if (!currentSeat.isHuman) {
      const baseMs = snap.phase === 'awaiting_roll' ? 540 : 420;
      club.nextStepAt = now + Math.round(baseMs / club.speedMultiplier);
      return;
    }

    if (snap.phase === 'awaiting_move') {
      if (snap.legalMoves.length === 1 || club.autoPlay) {
        club.nextStepAt = now + Math.round(260 / club.speedMultiplier);
      }
    } else if (snap.phase === 'awaiting_roll' && club.autoPlay) {
      club.nextStepAt = now + Math.round(380 / club.speedMultiplier);
    }
  }

  function enterTableWithMatch(loadedMatch: LudoMatch, isFreshStart: boolean): void {
    activateTable(table);
    match = loadedMatch;
    club.selectedGame = 'ludo';
    club.screen = 'table';
    resetTableRuntimeState();

    const snap = loadedMatch.getSnapshot();
    club.playerCount = snap.playerCount;
    takeoffRule = snap.takeoffRule;
    syncSelectedOpponentsFromSeats(snap.seats);

    hideOtherBoards(table);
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
      club.finalResultAnimStartAt = 0;
      club.finalResultAnimSkipped = true;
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

  // ── Core Gameplay: Roll Dice & Apply Move ────────────────────────────────

  function triggerRollDice(now: number): void {
    if (
      !match ||
      club.pendingMatchAction ||
      animPhase !== 'idle' ||
      club.openingAnim !== null ||
      club.victoryCue !== null ||
      club.overlay !== null
    ) {
      return;
    }
    const snap = match.getSnapshot();
    if (snap.phase !== 'awaiting_roll') return;

    const rollerSeat = snap.turnSeat;
    const rollerColor = seatColorIndexFor(snap.playerCount, rollerSeat);
    if (snap.seats[rollerSeat]?.isHuman && !club.autoPlay) {
      clearSpeech();
    } else {
      pruneExpiredSpeeches(now);
    }
    const ev = match.rollDice();
    const afterSnap = match.getSnapshot();

    hoveredPieceId = null;
    club.nextStepAt = 0;
    animPhase = 'dice_rolling';
    pendingPostDiceEvent = ev;
    opts.playSfx?.('diceRoll');

    if (table3d) {
      table3d.startDiceRoll(ev.dice ?? 1, rollerColor, club.speedMultiplier);
      table3d.setState(afterSnap, [], null, ev.seat);
      animFallbackEndAt = 0;
    } else {
      animFallbackEndAt = now + Math.round(420 / club.speedMultiplier);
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
        Math.round(2100 / club.speedMultiplier),
      );
      syncTable3dState();
      queueSave(snap);
      club.nextStepAt = now + Math.round(920 / club.speedMultiplier);
    } else if (ev.kind === 'no_move') {
      triggerSpeechText(
        ev.seat,
        t('boardgame.table.noMove'),
        'sad',
        now,
        Math.round(1800 / club.speedMultiplier),
      );
      syncTable3dState();
      queueSave(snap);
      club.nextStepAt = now + Math.round(760 / club.speedMultiplier);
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
      club.pendingMatchAction ||
      animPhase !== 'idle' ||
      club.openingAnim !== null ||
      club.victoryCue !== null ||
      club.overlay !== null
    ) {
      return;
    }
    const snap = match.getSnapshot();
    if (snap.phase !== 'awaiting_move') return;
    if (!snap.legalMoves.some((m) => m.pieceId === pieceId)) return;

    const moverSeat = snap.turnSeat;
    const moverColor = seatColorIndexFor(snap.playerCount, moverSeat);
    if (snap.seats[moverSeat]?.isHuman && !club.autoPlay) {
      clearSpeech();
    } else {
      pruneExpiredSpeeches(now);
    }
    const ev = match.applyMove(pieceId);
    const afterSnap = match.getSnapshot();
    const move = ev.move;

    hoveredPieceId = null;
    club.nextStepAt = 0;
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
      table3d.startMoveAnimation(moverSeat, moverColor, move, club.speedMultiplier, (kind) =>
        opts.playSfx?.(kind),
      );
      table3d.setState(afterSnap, [], null, afterSnap.turnSeat);
      animFallbackEndAt = 0;
    } else {
      animFallbackEndAt = now + Math.round(460 / club.speedMultiplier);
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

      table3d?.startVictoryCelebration(winnerColorIndex, club.speedMultiplier);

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

      startVictoryCue(winnerSeat, teamStyleOf(winnerColorIndex), winnerName, now);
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
          Math.round(2000 / club.speedMultiplier),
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

  function buildTableScreen(): void {
    if (!match) return;
    const snap = match.getSnapshot();
    const metrics = computeLayoutMetrics();
    const { W, H } = metrics;
    const layout = computeTableCommonLayout(metrics);

    club.pulseNodes = [];
    activeSpeechNodes.clear();

    // 1. Transparent 3D Board Raycast Capture Layer (underneath all floating HUD controls)
    const boardHitLayer = new Container();
    boardHitLayer.eventMode = 'static';
    boardHitLayer.hitArea = new Rectangle(0, 0, W, H);
    boardHitLayer.on('pointermove', (ev: FederatedPointerEvent) => {
      if (
        club.disposed ||
        !match ||
        !table3d ||
        animPhase !== 'idle' ||
        club.openingAnim !== null ||
        club.victoryCue !== null ||
        club.overlay !== null
      ) {
        return;
      }
      const cur = match.getSnapshot();
      const isHumanTurn = Boolean(cur.seats[cur.turnSeat]?.isHuman);
      if (!isHumanTurn || club.autoPlay) {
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
      if (club.disposed || !match || club.overlay !== null || club.openingAnim !== null || club.victoryCue !== null) {
        return;
      }
      if (table3d && animPhase === 'idle' && !club.pendingMatchAction) {
        const cur = match.getSnapshot();
        const isHumanTurn = Boolean(cur.seats[cur.turnSeat]?.isHuman);
        if (isHumanTurn && !club.autoPlay) {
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
      club.openingAnim === null &&
      club.victoryCue === null &&
      !club.autoPlay &&
      club.overlay === null &&
      !club.pendingMatchAction;

    buildDicePadButton(
      layout.dicePadX,
      layout.dicePadY,
      layout.dicePadSize,
      canHumanRoll,
      t('boardgame.table.rollDice'),
      () => triggerRollDice(performance.now()),
    );
    tableRects.push({ x: layout.dicePadX, y: layout.dicePadY, width: layout.dicePadSize, height: layout.dicePadSize });
  }

  // ── Table interface ──────────────────────────────────────────────────────

  function readyMatch(loadedMatch: LudoMatch): ReadyBoardGameMatch {
    return { enter: (isFreshStart) => enterTableWithMatch(loadedMatch, isFreshStart) };
  }

  function prepareMatch(opponents: LudoCharacterProfile[], seed: number): PreparedBoardGameMatch {
    // The options are read again when the queued start runs.
    const config = () => ({
      gameId: 'ludo' as const,
      playerCount: club.playerCount,
      takeoffRule,
      opponents,
      seed,
    });
    return { config, create: () => readyMatch(createLudoMatch(config())) };
  }

  function lobbyOptions(applySetting: (change: () => void) => void): BoardGameLobbyOption[] {
    return [
      kit.playerCountOption(applySetting),
      {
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
      },
    ];
  }

  function openingSubtitle(): string {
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
    return `${modeLabel} · ${ruleLabel} · ${firstTurnLabel}`;
  }

  function onOpeningFinished(now: number): void {
    const greet = pendingGreet;
    pendingGreet = null;
    if (!match) return;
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

  function continueAfterAutoPlay(now: number): void {
    if (!match) return;
    const snap = match.getSnapshot();
    const isHumanTurn = Boolean(snap.seats[snap.turnSeat]?.isHuman);
    if (isHumanTurn) {
      if (club.autoPlay) {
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
    } else if (club.nextStepAt === 0 && snap.phase !== 'match_end') {
      scheduleNextStepFromSnapshot(snap, now);
    }
  }

  function onSpaceKey(ev: KeyboardEvent, now: number): void {
    if (!match) return;

    const snap = match.getSnapshot();
    const isHumanTurn = Boolean(snap.seats[snap.turnSeat]?.isHuman);
    if (!isHumanTurn || club.autoPlay) return;

    if (snap.phase === 'awaiting_roll') {
      ev.preventDefault();
      triggerRollDice(now);
    } else if (snap.phase === 'awaiting_move' && snap.legalMoves.length === 1) {
      ev.preventDefault();
      triggerApplyMove(snap.legalMoves[0].pieceId, now);
    }
  }

  function update(now: number): boolean {
    let dirty = false;
    if (!match) return dirty;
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
      club.overlay === null &&
      club.openingAnim === null &&
      club.victoryCue === null &&
      !club.pendingMatchAction &&
      club.nextStepAt > 0 &&
      now >= club.nextStepAt
    ) {
      club.nextStepAt = 0;
      const snap = match.getSnapshot();
      if (snap.phase === 'awaiting_roll') {
        const seat = snap.seats[snap.turnSeat];
        if (seat && (!seat.isHuman || club.autoPlay)) {
          triggerRollDice(now);
          dirty = true;
        }
      } else if (snap.phase === 'awaiting_move') {
        const seat = snap.seats[snap.turnSeat];
        if (seat && !seat.isHuman) {
          const aiPieceId = match.chooseAiMove();
          triggerApplyMove(aiPieceId, now);
          dirty = true;
        } else if (seat && seat.isHuman && (snap.legalMoves.length === 1 || club.autoPlay)) {
          const chosenId =
            snap.legalMoves.length === 1 ? snap.legalMoves[0].pieceId : match.chooseAiMove();
          triggerApplyMove(chosenId, now);
          dirty = true;
        }
      }
    }
    return dirty;
  }

  function finalResult(): BoardGameFinalResult {
    let champInfo: BoardGameFinalResult['champInfo'] = null;
    const snap = match!.getSnapshot();
    const rankings: readonly LudoRankingEntry[] = snap.rankings ?? [];
    const champ = rankings[0];
    const isTwoPlayer = rankings.length <= 2;
    const subtitle = `${t(snap.playerCount === 2 ? 'boardgame.lobby.mode2p' : 'boardgame.lobby.mode4p')} · ${t(snap.takeoffRule === 'fiveOrSix' ? 'boardgame.lobby.takeoff56' : 'boardgame.lobby.takeoff6')}`;

    const entries: EntertainmentResultRankEntry[] = rankings.map((entry) => {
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
    return { subtitle, isTwoPlayer, entries, champInfo };
  }

  const table: BoardGameTable = {
    gameId: 'ludo',
    rules: LUDO_RULES,
    quitConfirmBodyKey: 'boardgame.table.quitConfirmBody',
    lobbySeats: () => club.playerCount,
    lobbyOptions,
    prepareMatch,
    loadMatch: (active) =>
      active && active.gameId === 'ludo' ? readyMatch(LudoMatch.fromSnapshot(active.snapshot)) : null,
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
      pendingPostDiceEvent = null;
      pendingPostMoveEvent = null;
      hoveredPieceId = null;
    },
    isIdle: () => animPhase === 'idle',
    board: () => table3d,
    landscapeBottomReserve: () => 14,
    hideBoard: () => {
      table3d?.setState(null, [], null, 0);
      table3d?.setVisible(false);
    },
    disposeBoard: () => {
      table3d?.dispose();
      table3d = null;
    },
    openingTitle: () => t('boardgame.table.matchStartBanner'),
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
      hoveredPieceId = null;
    },
    finalResult,
  };
  return table;
}
