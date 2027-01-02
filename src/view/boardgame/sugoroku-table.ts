import {
  Container,
  Graphics,
  Rectangle,
  Sprite,
  Text,
  Texture,
  type FederatedPointerEvent,
} from '../../gl-ui/index.ts';
import {
  createSugorokuMatch,
  isSugorokuItemUsable,
  seatColorIndexFor,
  sugorokuGoalIndex,
  SugorokuMatch,
  type LudoCharacterProfile,
  type LudoColorIndex,
  type LudoExpression,
  type SugorokuCourseLength,
  type SugorokuEvent,
  type SugorokuFinishRule,
  type SugorokuItemId,
  type SugorokuMatchSnapshot,
  type SugorokuRankingEntry,
  type SugorokuSeatState,
  type SugorokuSpeechEvent,
} from '../../game/boardgame/index.ts';
import { sanitizeManorAppearance } from '../../game/manor-profile.ts';
import { t } from '../../i18n/index.ts';
import type { BoardGameSfxKind } from '../../platform/farm-audio.ts';
import type { ManorOwner3DAppearance } from '../../harbor/figures/manor-owner/index.ts';
import {
  SugorokuBoard3DScene,
  type SugorokuActiveCalloutAnchor,
} from '../../harbor/sugoroku-board-3d.ts';
import {
  clearContainer,
  clearDynamicTextures,
  createPortraitFrame,
  createTextureButton,
  entertainmentFontFamily,
  makePanelTex,
  makeText,
  type ButtonTexTriplet,
  type TextureButtonKind,
} from '../entertainment-ui.ts';
import type { EntertainmentResultRankEntry } from '../entertainment-result-stage.ts';
import type { BoardGamePresentation } from './presentation.ts';
import {
  BG_PALETTE,
  clamp,
  COLOR_TO_INDEX,
  TEAM_STYLES,
  teamStyleByColor,
  teamStyleOf,
  type BoardGameClub,
  type BoardGameClubViewport,
  type BoardGameFinalResult,
  type BoardGameLayoutMetrics,
  type BoardGameLobbyOption,
  type BoardGameRules,
  type BoardGameTable,
  type PreparedBoardGameMatch,
  type ReadyBoardGameMatch,
} from './shared.ts';
import type { BoardGameTableKit } from './table-kit.ts';

type AnimPhase = 'idle' | 'sugoroku_dice' | 'sugoroku_steps';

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

type PendingSugorokuGreetState = {
  seat: number;
  event: SugorokuSpeechEvent;
  expression: LudoExpression;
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

const SUGOROKU_RULES: BoardGameRules = {
  titleKey: 'boardgame.sugoroku.rulesModal.title',
  sections: [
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
  ],
};

export function createSugorokuTable(
  club: BoardGameClub,
  kit: BoardGameTableKit,
  stage: BoardGamePresentation,
): BoardGameTable {
  const {
    opts,
    syncTableControls,
    makeBtnTriplet,
    tableControlsLayer,
    activateTable,
    resetTableRuntimeState,
    syncSelectedOpponentsFromSeats,
    hideOtherBoards,
    prewarmMatchPortraits,
    finalResultRevealedRanks,
    openOverlay,
    rebuildScreen,
    rebuildOverlay,
    playerPortraits,
    seatExpressions,
    activeSpeeches,
    queueSave,
    matchQueue,
    activeSpeechNodes,
    screenLayer,
    tableRects,
  } = club;
  const {
    triggerSpeechText,
    seatDisplayName,
    computeTableCommonLayout,
    syncTable3dViewport,
    clearSpeech,
    pruneExpiredSpeeches,
    computeLayoutMetrics,
    renderTableAvatarsAndBubbles,
    buildDicePadButton,
    computeTableToolbarLayout,
    computeTableAvatarSize,
  } = kit;
  const { startOpeningPresentation, startVictoryCue } = stage;

  // Built when the first match opens and kept until the club closes.
  let sugoroku3d: SugorokuBoard3DScene | null = null;
  let sugorokuMatch: SugorokuMatch | null = null;
  let sugorokuCourse: SugorokuCourseLength = 'standard';
  let sugorokuFinishRule: SugorokuFinishRule = 'overshoot';
  let animPhase: AnimPhase = 'idle';
  let animFallbackEndAt = 0;
  let pendingSugorokuEvent: SugorokuEvent | null = null;
  let pendingSugorokuBeforeSnap: SugorokuMatchSnapshot | null = null;
  let pendingSugorokuAfterSnap: SugorokuMatchSnapshot | null = null;
  // The player's hand before the roll being played out: cards won by it appear once the show ends.
  let pendingSugorokuHandBefore: readonly SugorokuItemId[] | null = null;
  let pendingSugorokuAutoRollAfter = false;
  let sugorokuReactions: SugorokuReaction[] = [];
  let sugorokuBubblesShown = false;
  let sugorokuItemSubPicker: SugorokuItemSubPicker = null;
  let lastSugorokuCalloutSfxKey: string | null = null;
  let pendingSugorokuGreet: PendingSugorokuGreetState | null = null;
  let sugorokuItemDock: PersistentSugorokuItemDock | null = null;
  let sugorokuSubPickerControl: PersistentSugorokuSubPicker | null = null;
  let sugorokuHeadCallout: PersistentSugorokuHeadCallout | null = null;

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

  function sugorokuSpeechTextFor(profile: LudoCharacterProfile, event: SugorokuSpeechEvent): string {
    return t(`boardgame.sugoroku.lines.${profile.role}.${profile.gender}.${event}`);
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

  function canHumanRollSugoroku(snap: SugorokuMatchSnapshot): boolean {
    const seat0 = snap.seats[0];
    return (
      snap.phase === 'awaiting_roll' &&
      snap.turnSeat === 0 &&
      Boolean(seat0?.isHuman) &&
      seat0.skipTurns === 0 &&
      !club.autoPlay &&
      animPhase === 'idle' &&
      club.openingAnim === null &&
      club.victoryCue === null &&
      !club.pendingMatchAction
    );
  }

  function shownSugorokuHand(liveSnap: SugorokuMatchSnapshot): readonly SugorokuItemId[] {
    return pendingSugorokuHandBefore ?? liveSnap.seats[0]?.items ?? [];
  }

  function syncSugoroku3dState(): void {
    if (!sugoroku3d) return;
    const appearance = resolvePlayerAppearance(opts.getWorld());
    if (club.screen !== 'table' || !sugorokuMatch) {
      sugoroku3d.setState(null, appearance, 0, false);
      return;
    }
    const snap = sugorokuMatch.getSnapshot();
    sugoroku3d.setState(snap, appearance, snap.turnSeat, canHumanRollSugoroku(snap));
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
          club.disposed ||
          !sRef.usable ||
          !sRef.itemId ||
          club.overlay !== null ||
          animPhase !== 'idle' ||
          club.pendingMatchAction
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

  function ensureControls(): void {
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

  function syncControls(metrics: BoardGameLayoutMetrics): void {
    // Persistent Sugoroku Nano Banana item card dock & sub-picker
    if (sugorokuMatch) {
      const liveSnap = sugorokuMatch.getSnapshot();
      const isHumanTurnReady = canHumanRollSugoroku(liveSnap) && club.overlay === null;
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
      if (club.overlay !== null || animPhase !== 'sugoroku_steps') {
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

  function scheduleNextSugorokuStep(
    snap: SugorokuMatchSnapshot,
    now: number,
    extraDelayMs = 0,
  ): void {
    club.nextStepAt = 0;
    if (snap.phase === 'match_end') return;
    const currentSeat = snap.seats[snap.turnSeat];
    if (!currentSeat) return;

    if (currentSeat.skipTurns > 0) {
      club.nextStepAt = now + Math.round((540 + extraDelayMs) / club.speedMultiplier);
      return;
    }

    if (!currentSeat.isHuman) {
      club.nextStepAt = now + Math.round((560 + extraDelayMs) / club.speedMultiplier);
      return;
    }

    if (club.autoPlay) {
      club.nextStepAt = now + Math.round((420 + extraDelayMs) / club.speedMultiplier);
    }
  }

  function enterTableWithSugorokuMatch(loadedMatch: SugorokuMatch, isFreshStart: boolean): void {
    activateTable(table);
    sugorokuMatch = loadedMatch;
    club.selectedGame = 'sugoroku';
    club.screen = 'table';
    resetTableRuntimeState();

    const snap = loadedMatch.getSnapshot();
    club.playerCount = snap.playerCount;
    sugorokuCourse = snap.courseLength;
    sugorokuFinishRule = snap.finishRule;
    syncSelectedOpponentsFromSeats(snap.seats);

    hideOtherBoards(table);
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
      club.finalResultAnimStartAt = 0;
      club.finalResultAnimSkipped = true;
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
      bubbles.push({ seat: 0, ...playerBubble, durationMs: Math.round(2300 / club.speedMultiplier) });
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
      club.pendingMatchAction ||
      animPhase !== 'idle' ||
      club.openingAnim !== null ||
      club.victoryCue !== null ||
      club.overlay !== null
    ) {
      return;
    }
    const snap = sugorokuMatch.getSnapshot();
    if (snap.phase !== 'awaiting_roll') return;
    const currentSeat = snap.seats[snap.turnSeat];
    if (!currentSeat || currentSeat.skipTurns <= 0) return;

    sugorokuItemSubPicker = null;
    club.nextStepAt = 0;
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
        Math.round(2200 / club.speedMultiplier),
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
      club.pendingMatchAction ||
      animPhase !== 'idle' ||
      club.openingAnim !== null ||
      club.victoryCue !== null ||
      club.overlay !== null
    ) {
      return;
    }
    const beforeSnap = sugorokuMatch.getSnapshot();
    if (!isSugorokuItemUsable(beforeSnap, itemIndex)) return;

    sugorokuItemSubPicker = null;
    club.nextStepAt = 0;
    if (beforeSnap.seats[beforeSnap.turnSeat]?.isHuman && !club.autoPlay) {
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
          club.speedMultiplier,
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
        animFallbackEndAt = now + Math.round(520 / club.speedMultiplier);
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
        club.speedMultiplier,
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
      animFallbackEndAt = now + Math.round(420 / club.speedMultiplier);
    }

    rebuildScreen();
    opts.markDirty();
  }

  function triggerSugorokuRoll(now: number, preserveSpeech = false): void {
    if (
      !sugorokuMatch ||
      club.pendingMatchAction ||
      animPhase !== 'idle' ||
      club.openingAnim !== null ||
      club.victoryCue !== null ||
      club.overlay !== null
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
    if (!preserveSpeech && beforeSnap.seats[rollerSeat]?.isHuman && !club.autoPlay) {
      clearSpeech();
    } else {
      pruneExpiredSpeeches(now);
    }

    const ev = sugorokuMatch.rollDice();
    const afterSnap = sugorokuMatch.getSnapshot();
    dropSilentSugorokuExpressions();
    setSugorokuReactions(sugorokuReactionsFor(ev, afterSnap));

    club.nextStepAt = 0;
    animPhase = 'sugoroku_dice';
    pendingSugorokuEvent = ev;
    pendingSugorokuBeforeSnap = beforeSnap;
    pendingSugorokuHandBefore = beforeSnap.seats[0].items;
    pendingSugorokuAfterSnap = afterSnap;
    pendingSugorokuAutoRollAfter = false;
    opts.playSfx?.('diceRoll');

    if (sugoroku3d) {
      // Keep the 3D figurines at their pre-roll positions until the dice land!
      sugoroku3d.startDiceRoll(ev.dice ?? [1], rollerColor, club.speedMultiplier);
      animFallbackEndAt = 0;
    } else {
      animFallbackEndAt = now + Math.round(420 / club.speedMultiplier);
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
        Math.round(2100 / club.speedMultiplier),
      );
    }

    // A plain walk has no callout to wait for
    if (ev.steps.every((step) => step.kind === 'walk')) fireSugorokuReactions(Infinity, now);

    if (ev.steps.length > 0) {
      animPhase = 'sugoroku_steps';
      if (sugoroku3d) {
        sugoroku3d.startStepSequence(
          ev.steps,
          club.speedMultiplier,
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
        animFallbackEndAt = now + Math.round(540 / club.speedMultiplier);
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

      sugoroku3d?.startVictoryCelebration(winnerSeat, winnerColorIndex, club.speedMultiplier);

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

      startVictoryCue(winnerSeat, teamStyleOf(winnerColorIndex), winnerName, now);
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

    club.pulseNodes = [];
    activeSpeechNodes.clear();

    // 1. Transparent 3D Board Raycast Capture Layer
    const boardHitLayer = new Container();
    boardHitLayer.eventMode = 'static';
    boardHitLayer.hitArea = new Rectangle(0, 0, W, H);
    boardHitLayer.on('pointermove', (ev: FederatedPointerEvent) => {
      if (
        club.disposed ||
        !sugorokuMatch ||
        !sugoroku3d ||
        animPhase !== 'idle' ||
        club.openingAnim !== null ||
        club.victoryCue !== null ||
        club.overlay !== null
      ) {
        return;
      }
      const cur = sugorokuMatch.getSnapshot();
      const seat = cur.seats[cur.turnSeat];
      if (!seat?.isHuman || club.autoPlay || seat.skipTurns > 0 || cur.phase !== 'awaiting_roll') {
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
        club.disposed ||
        !sugorokuMatch ||
        club.overlay !== null ||
        club.openingAnim !== null ||
        club.victoryCue !== null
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
      if (sugoroku3d && animPhase === 'idle' && !club.pendingMatchAction) {
        const cur = sugorokuMatch.getSnapshot();
        const seat = cur.seats[cur.turnSeat];
        if (seat?.isHuman && !club.autoPlay && seat.skipTurns === 0 && cur.phase === 'awaiting_roll') {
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
    const isHumanTurnReady = canHumanRollSugoroku(snap) && club.overlay === null;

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

  // ── Table interface ──────────────────────────────────────────────────────

  function readyMatch(loadedMatch: SugorokuMatch): ReadyBoardGameMatch {
    return { enter: (isFreshStart) => enterTableWithSugorokuMatch(loadedMatch, isFreshStart) };
  }

  function prepareMatch(opponents: LudoCharacterProfile[], seed: number): PreparedBoardGameMatch {
    const config = {
      gameId: 'sugoroku' as const,
      playerCount: club.playerCount,
      courseLength: sugorokuCourse,
      finishRule: sugorokuFinishRule,
      opponents,
      seed,
    };
    return { config: () => config, create: () => readyMatch(createSugorokuMatch(config)) };
  }

  function lobbyOptions(applySetting: (change: () => void) => void): BoardGameLobbyOption[] {
    return [
      kit.playerCountOption(applySetting),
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
    ];
  }

  function openingSubtitle(): string {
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
    return `${modeLabel} · ${courseLabel} · ${finishLabel} · ${firstTurnLabel}`;
  }

  function onOpeningFinished(now: number): void {
    const sGreet = pendingSugorokuGreet;
    pendingSugorokuGreet = null;
    if (!sugorokuMatch) return;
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
  }

  function continueAfterAutoPlay(now: number): void {
    if (!sugorokuMatch) return;
    const snap = sugorokuMatch.getSnapshot();
    const isHumanTurn = Boolean(snap.seats[snap.turnSeat]?.isHuman);
    syncSugoroku3dState();
    if (isHumanTurn) {
      scheduleNextSugorokuStep(snap, now);
      rebuildScreen();
    } else if (club.nextStepAt === 0 && snap.phase !== 'match_end') {
      scheduleNextSugorokuStep(snap, now);
    }
  }

  function onSpaceKey(ev: KeyboardEvent, now: number): void {
    if (!sugorokuMatch) return;
    if (sugorokuItemSubPicker !== null) return;
    const snap = sugorokuMatch.getSnapshot();
    const seat = snap.seats[snap.turnSeat];
    if (!seat?.isHuman || club.autoPlay || seat.skipTurns > 0) return;
    if (snap.phase === 'awaiting_roll') {
      ev.preventDefault();
      triggerSugorokuRoll(now);
    }
  }

  function update(now: number): boolean {
    let dirty = false;
    if (!sugorokuMatch) return dirty;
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
      club.overlay === null &&
      club.openingAnim === null &&
      club.victoryCue === null &&
      !club.pendingMatchAction &&
      club.nextStepAt > 0 &&
      now >= club.nextStepAt
    ) {
      club.nextStepAt = 0;
      const snap = sugorokuMatch.getSnapshot();
      if (snap.phase === 'awaiting_roll') {
        const seat = snap.seats[snap.turnSeat];
        if (seat) {
          if (seat.skipTurns > 0) {
            triggerSugorokuSkipTurn(now);
            dirty = true;
          } else if (!seat.isHuman || club.autoPlay) {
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

    if (sugorokuMatch && sugorokuHeadCallout) {
      const canShowCallout =
        club.overlay === null &&
        club.openingAnim === null &&
        club.victoryCue === null &&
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
              bubbleRects: club.tableBubbleRects.filter((r) => activeSpeeches.has(r.seat)),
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
    return dirty;
  }

  function finalResult(): BoardGameFinalResult {
    let champInfo: BoardGameFinalResult['champInfo'] = null;
    const snap = sugorokuMatch.getSnapshot();
    const rankings: readonly SugorokuRankingEntry[] = snap.rankings ?? [];
    const champ = rankings[0];
    const isTwoPlayer = rankings.length <= 2;
    const subtitle = `${t(snap.playerCount === 2 ? 'boardgame.lobby.mode2p' : 'boardgame.lobby.mode4p')} · ${t(snap.courseLength === 'short' ? 'boardgame.sugoroku.lobby.courseShort' : 'boardgame.sugoroku.lobby.courseStandard')} · ${t(snap.finishRule === 'exact' ? 'boardgame.sugoroku.lobby.finishExact' : 'boardgame.sugoroku.lobby.finishOvershoot')}`;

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
    return { subtitle, isTwoPlayer, entries, champInfo };
  }

  const table: BoardGameTable = {
    gameId: 'sugoroku',
    rules: SUGOROKU_RULES,
    quitConfirmBodyKey: 'boardgame.sugoroku.table.quitConfirmBody',
    lobbySeats: () => club.playerCount,
    lobbyOptions,
    prepareMatch,
    loadMatch: (active) =>
      active && active.gameId === 'sugoroku'
        ? readyMatch(SugorokuMatch.fromSnapshot(active.snapshot))
        : null,
    clearMatch: () => {
      sugorokuMatch = null;
    },
    getSnapshot: () => sugorokuMatch!.getSnapshot(),
    seatName: (seat) => {
      const curSeat = sugorokuMatch!.getSnapshot().seats[seat];
      return curSeat ? seatDisplayName(curSeat) : null;
    },
    resetRuntime: () => {
      animPhase = 'idle';
      animFallbackEndAt = 0;
      pendingSugorokuEvent = null;
      pendingSugorokuBeforeSnap = null;
      pendingSugorokuAfterSnap = null;
      pendingSugorokuHandBefore = null;
      pendingSugorokuAutoRollAfter = false;
      setSugorokuReactions([]);
      sugorokuItemSubPicker = null;
      hideSugorokuHeadCallout();
    },
    isIdle: () => animPhase === 'idle',
    board: () => sugoroku3d,
    landscapeBottomReserve: (shortL) => (shortL ? 18 : 22),
    hideBoard: () => {
      sugoroku3d?.setState(null, resolvePlayerAppearance(opts.getWorld()), 0, false);
      sugoroku3d?.setVisible(false);
    },
    disposeBoard: () => {
      sugoroku3d?.dispose();
      sugoroku3d = null;
    },
    openingTitle: () => t('boardgame.sugoroku.table.matchStartBanner'),
    openingSubtitle,
    onOpeningFinished,
    clearPresentation: () => {
      pendingSugorokuGreet = null;
      hideSugorokuHeadCallout();
    },
    buildScreen: buildSugorokuTableScreen,
    update,
    onSpaceKey,
    continueAfterAutoPlay,
    finalResult,
    onAutoPlayChange: () => {
      if (club.autoPlay && sugorokuItemSubPicker !== null) {
        sugorokuItemSubPicker = null;
      }
    },
    closePicker: () => {
      if (sugorokuItemSubPicker === null) return false;
      sugorokuItemSubPicker = null;
      return true;
    },
    ensureControls,
    syncControls,
    hideControls: () => {
      sugoroku3d?.setTargetSeats([], 0);
      hideSugorokuHeadCallout();
    },
    resetControlsPointerState: () => sugorokuItemDock?.resetPointerState(),
    disposeControls: () => {
      sugorokuItemDock?.dispose();
      sugorokuSubPickerControl?.dispose();
      sugorokuHeadCallout?.dispose();
      sugorokuItemDock = null;
      sugorokuSubPickerControl = null;
      sugorokuHeadCallout = null;
      lastSugorokuCalloutSfxKey = null;
    },
    onSpeechesExpired: restoreSugorokuFaces,
    onPlayerAppearanceChange: (world) => {
      sugoroku3d?.setPlayerAppearance(resolvePlayerAppearance(world));
    },
  };
  return table;
}
