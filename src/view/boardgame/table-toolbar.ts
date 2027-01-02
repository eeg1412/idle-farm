import { t } from '../../i18n/index.ts';
import { clearContainer } from '../entertainment-ui.ts';
import type { BoardGamePresentation } from './presentation.ts';
import { BG_PALETTE, type BoardGameClub } from './shared.ts';
import type { BoardGameTableKit, PersistentCanvasBtn, PersistentTogglePill } from './table-kit.ts';

// Speed, auto-play, rules, abandon and exit: persistent table controls, never rebuilt per turn.

export function createTableToolbar(
  club: BoardGameClub,
  kit: BoardGameTableKit,
  stage: BoardGamePresentation,
) {
  const {
    hasActiveMatch,
    opts,
    openOverlay,
    isMatchEnded,
    flushBeforeExit,
    tableControlsLayer,
  } = club;
  const {
    createPersistentTogglePill,
    createPersistentCanvasBtn,
    computeLayoutMetrics,
    computeTableToolbarLayout,
  } = kit;
  const { clearAllPresentations } = stage;

  let speedControl: PersistentTogglePill | null = null;
  let autoControl: PersistentTogglePill | null = null;
  let rulesControl: PersistentCanvasBtn | null = null;
  let abandonControl: PersistentCanvasBtn | null = null;
  let exitControl: PersistentCanvasBtn | null = null;

  function resetTableControlsPointerState(): void {
    speedControl?.resetPointerState();
    autoControl?.resetPointerState();
    rulesControl?.resetPointerState();
    abandonControl?.resetPointerState();
    exitControl?.resetPointerState();
    for (const table of club.tables) table.resetControlsPointerState?.();
  }

  function handleOpenRules(): void {
    if (club.disposed || club.screen !== 'table' || !hasActiveMatch() || club.overlay !== null) return;
    opts.playSfx?.('click');
    openOverlay({ kind: 'rules' });
  }

  function handleRequestAbandon(): void {
    if (club.disposed || club.screen !== 'table' || !hasActiveMatch() || club.overlay !== null || club.pendingMatchAction) {
      return;
    }
    if (isMatchEnded()) return;
    opts.playSfx?.('click');
    openOverlay({ kind: 'quitConfirm' });
  }

  function handleExitFromTable(): void {
    if (club.disposed || club.screen !== 'table' || !hasActiveMatch() || club.overlay !== null) return;
    opts.playSfx?.('click');
    clearAllPresentations(true);
    flushBeforeExit();
    opts.onExit();
  }

  function handleToggleSpeed(): void {
    if (club.disposed || club.screen !== 'table' || !hasActiveMatch() || club.overlay !== null) return;
    opts.playSfx?.('click');
    const prevSpeed = club.speedMultiplier;
    const nextSpeed: 1 | 2 = prevSpeed === 2 ? 1 : 2;
    club.speedMultiplier = nextSpeed;
    const now = performance.now();
    if (club.nextStepAt > now) {
      const remaining = club.nextStepAt - now;
      club.nextStepAt = now + Math.max(0, Math.round((remaining * prevSpeed) / nextSpeed));
    }
    syncTableControls();
    opts.markDirty();
  }

  function handleToggleAutoPlay(): void {
    if (club.disposed || club.screen !== 'table' || !hasActiveMatch() || club.overlay !== null) return;
    opts.playSfx?.('click');
    club.autoPlay = !club.autoPlay;
    const table = club.activeTable;
    table.onAutoPlayChange?.();
    syncTableControls();

    if (table.isIdle() && club.openingAnim === null && club.victoryCue === null) {
      table.continueAfterAutoPlay(performance.now());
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
    for (const table of club.tables) table.ensureControls?.();
  }

  function syncTableControls(): void {
    if (club.disposed || club.screen !== 'table' || !hasActiveMatch()) {
      tableControlsLayer.visible = false;
      for (const table of club.tables) table.hideControls?.();
      resetTableControlsPointerState();
      return;
    }

    ensureTableControls();
    tableControlsLayer.visible = true;

    const activePlayerCount = club.activeTable.getSnapshot().playerCount;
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
      const seat0Bounds = club.lastTableSeat0Bounds;
      const seat3Bounds = club.lastTableSeat3Bounds;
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
      label: club.speedMultiplier === 2 ? t('boardgame.table.speed2x') : t('boardgame.table.speed1x'),
      active: club.speedMultiplier === 2,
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
      active: club.autoPlay,
      hitPadLeft: autoPadL,
      hitPadRight: autoPadR,
      hitPadTop: 8,
      hitPadBottom: 8,
    });

    const toolbar = computeTableToolbarLayout(metrics);
    const halfGap = Math.floor(toolbar.toolGap * 0.5);
    const abandonDisabled = matchEnded || club.pendingMatchAction;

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

    for (const table of club.tables) table.syncControls?.(metrics);
  }

  function disposeTableControls(): void {
    for (const table of club.tables) table.disposeControls?.();
    clearContainer(tableControlsLayer);
    speedControl = null;
    autoControl = null;
    rulesControl?.disposeTextures();
    abandonControl?.disposeTextures();
    exitControl?.disposeTextures();
    rulesControl = null;
    abandonControl = null;
    exitControl = null;
  }

  return {
    resetTableControlsPointerState,
    syncTableControls,
    disposeTableControls,
  };
}
