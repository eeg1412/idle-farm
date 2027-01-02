import {
  Container,
  Graphics,
  Rectangle,
  Sprite,
  Text,
  TextStyle,
  Texture,
  type FederatedPointerEvent,
} from '../../gl-ui/index.ts';
import type { LudoExpression, LudoPlayerCount } from '../../game/boardgame/index.ts';
import { t } from '../../i18n/index.ts';
import type { LudoBoard3DAnchor } from '../../harbor/ludo-board-3d.ts';
import {
  characterName,
  clearDynamicTextures,
  createBubbleBackground,
  createPlayerAvatarFrame,
  createPortraitFrame,
  createPortraitRim,
  entertainmentFontFamily,
  keepPunctuationOffLineStart,
  makeText,
  type BubbleTailSide,
  type ButtonTexTriplet,
} from '../entertainment-ui.ts';
import {
  ART_DICE_PAD,
  BG_PALETTE,
  clamp,
  teamStyleByColor,
  teamStyleOf,
  type BoardGameClub,
  type BoardGameClubViewport,
  type BoardGameLobbyOption,
  type BoardGameSeat,
  type BoardGameSeatNote,
  type TeamVisualStyle,
} from './shared.ts';

// Parts every table uses: layout, speech bubbles, persistent buttons, seat plates and the dice pad.

const SEAT_NOTE_H = 19;
const SEAT_NOTE_GAP = 2;

// ── Persistent Table Controls (Toolbar & Speed/Auto-Play, never rebuilt per turn) ─

export type PersistentTogglePill = {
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

export type PersistentCanvasBtnParams = {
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

export type PersistentCanvasBtn = {
  root: Container;
  update: (params: PersistentCanvasBtnParams) => void;
  resetPointerState: () => void;
  disposeTextures: () => void;
};

export function createTableKit(club: BoardGameClub) {
  const {
    playerPortraits,
    activeSpeeches,
    activeSpeechNodes,
    seatExpressions,
    opts,
    makeBtnTriplet,
    screenLayer,
    tableRects,
    syncTableControls,
    newPulseAlpha,
    lobbyDynamicTextures,
    getArtTexture,
  } = club;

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
    const W = Math.max(240, club.viewport.width);
    const H = Math.max(240, club.viewport.height);
    const inset = club.viewport.inset;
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
    const table = club.activeTable;
    const active3d = table?.board();
    if (!active3d) return;
    const metrics = computeLayoutMetrics();
    const { W, H, inset, usableW, isLandscape, sc } = metrics;
    const avSize = computeTableAvatarSize(W, H, usableW, isLandscape, sc);
    if (isLandscape) {
      const shortL = H < 460;
      const sidePad = shortL ? Math.max(96, avSize + 32) : clamp(Math.max(sc(132), avSize + 44), 110, 156);
      active3d.resize({
        width: W,
        height: H,
        topReserved: inset.top + 44,
        bottomReserved: inset.bottom + table.landscapeBottomReserve(shortL),
        leftInset: inset.left + sidePad,
        rightInset: inset.right + sidePad,
      });
    } else {
      const noteH = table.hasSeatNotes ? SEAT_NOTE_H + SEAT_NOTE_GAP : 0;
      const customReserve = table.portraitViewportReserve?.(metrics);
      const topReserved = customReserve ? customReserve.topReserved : inset.top + 42 + avSize + 30 + noteH;
      const bottomReserved = customReserve
        ? customReserve.bottomReserved
        : inset.bottom + Math.max(106, avSize + 54) + noteH;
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

  function seatDisplayName(seat: BoardGameSeat): string {
    if (seat.isHuman) return playerPortraits.displayName();
    if (seat.profile) return characterName(seat.profile.role, seat.profile.gender);
    return seat.color ? t(teamStyleByColor(seat.color).labelKey) : '';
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

  function triggerSpeechText(
    seatIdx: number,
    text: string,
    expr: LudoExpression,
    now: number,
    durationMs = 2600,
    preserveOthers = false,
  ): void {
    if (!text) return;
    const seats = club.activeTable ? club.activeTable.getSnapshot().seats : null;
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

  /** Players in the match: the lobby option of every game for two or four. */
  function playerCountOption(applySetting: (change: () => void) => void): BoardGameLobbyOption {
    return {
      label: t('boardgame.lobby.modeLabel'),
      choices: [
        {
          label: t('boardgame.lobby.mode4p'),
          active: club.playerCount === 4,
          onTap: () => {
            if (club.playerCount !== 4) applySetting(() => { club.playerCount = 4; });
          },
        },
        {
          label: t('boardgame.lobby.mode2p'),
          active: club.playerCount === 2,
          onTap: () => {
            if (club.playerCount !== 2) applySetting(() => { club.playerCount = 2; });
          },
        },
      ],
    };
  }

  // ── Build 3D Table HUD Screen (Zero Top/Bottom Bars, Board is Hero!) ─────

  function renderTableAvatarsAndBubbles(params: {
    seats: readonly BoardGameSeat[];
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
    /** Color of a seat; the team color of its `colorIndex` when left out. */
    seatStyle?: (seatIndex: number) => TeamVisualStyle;
    /** Needs `hasSeatNotes` on the table. */
    seatNote?: (seatIndex: number) => BoardGameSeatNote | null;
    /**
     * For a board played up to its edges: bubbles stay narrow and beside their plate in portrait too,
     * and let taps through. In portrait this needs the other side of the row free, so two seats only.
     */
    bubblesClearOfBoard?: boolean;
    /** Lets taps pass through speech bubbles without switching to side placement in portrait. */
    bubblePointerThrough?: boolean;
    /** Overrides the avatar square size (e.g. matching Mahjong portrait scale). */
    avatarSizeOverride?: number;
    /** Directional arrow attached to a seat's avatar, matching Mahjong portrait plates. */
    seatArrowDir?: (seatIndex: number) => 'left' | 'right' | 'top' | undefined;
    /** Custom placement for a seat plate; returning null falls back to default placement. */
    resolveSeatPosition?: (
      seatIndex: number,
      plate: { width: number; height: number; avatarX: number; avatarY: number; avatarSize: number },
    ) => { x: number; y: number } | null;
  }): void {
    const { seats, playerCount: pCount, turnSeat, matchEnded, anchors, metrics, layout } = params;
    const { W, H, inset, isLandscape, uiScale } = metrics;
    const { shortL, toolbarBottom, dicePadY, pillsBottomY } = layout;
    const avSize = params.avatarSizeOverride ?? layout.avSize;

    const plateBoundsMap = new Map<number, { x: number; y: number; w: number; h: number }>();
    for (let i = 0; i < seats.length; i++) {
      const seat = seats[i];
      const isActive =
        turnSeat === i && !matchEnded && club.openingAnim === null && club.victoryCue === null;
      const built = buildMinimalSeatAvatar(
        seat,
        params.seatStyle?.(i) ?? teamStyleOf(seat.colorIndex ?? 0),
        params.seatNote?.(i) ?? null,
        avSize,
        isActive,
        params.seatArrowDir?.(i),
        uiScale,
      );

      const pos =
        params.resolveSeatPosition?.(i, built) ??
        resolveMinimalSeatPosition({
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

    club.lastTableSeat0Bounds = plateBoundsMap.get(0) ?? null;
    club.lastTableSeat3Bounds = plateBoundsMap.get(3) ?? null;
    syncTableControls();

    club.tableBubbleRects = [];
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
          params.bubblesClearOfBoard,
          params.bubblePointerThrough,
        );
        club.tableBubbleRects.push({ seat: seatIdx, ...placedBubbleRects[placedBubbleRects.length - 1] });
        node.alpha = speech.alpha;
        activeSpeechNodes.set(seatIdx, node);
        screenLayer.addChild(node);
      }
    }
  }

  function buildMinimalSeatAvatar(
    seat: BoardGameSeat,
    tStyle: TeamVisualStyle,
    note: BoardGameSeatNote | null,
    avSize: number,
    isActive: boolean,
    arrowDir?: 'left' | 'right' | 'top',
    uiScale = 1,
  ): { container: Container; width: number; height: number; avatarX: number; avatarY: number; avatarSize: number } {
    const holder = new Container();
    holder.eventMode = 'none';

    const nameFont = avSize >= 76 ? 13.5 : avSize >= 56 ? 12.5 : avSize >= 48 ? 12 : 11;
    const nameStr = seatDisplayName(seat);
    const nameNode = makeText(nameStr, nameFont, BG_PALETTE.ivoryBright, {
      bold: true,
      anchorX: 0.5,
      strokeColor: 0x120b05,
      strokeWidth: 2,
    });
    const maxNameW = avSize + (avSize >= 58 ? 28 : 20);
    if (nameNode.width > maxNameW) {
      nameNode.scale.set(maxNameW / nameNode.width);
    }
    const arrowBase = Math.round(Math.max(12, Math.min(18, avSize * 0.30)));
    const arrowDepth = Math.round(Math.max(8, Math.min(12, avSize * 0.20)));
    const hasSideArrow = arrowDir === 'left' || arrowDir === 'right';
    const hasTopArrow = arrowDir === 'top';
    const namePadX = avSize >= 72 ? 9 : avSize >= 54 ? 7 : 6;
    const namePillW = Math.max(avSize + 4, Math.ceil(nameNode.width + namePadX * 2));
    const namePillH = Math.ceil(nameNode.height + 5);
    const basePlateW = Math.max(avSize + 4, namePillW);
    const plateW = hasSideArrow ? Math.max(basePlateW, avSize + (arrowDepth + 4) * 2) : basePlateW;
    const avX = Math.round((plateW - avSize) * 0.5);
    const avY = hasTopArrow ? 2 + arrowDepth + 2 : 2;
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
      club.pulseNodes.push(turnGlow);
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
    if (tStyle.outline !== undefined) {
      const rim = createPortraitRim(avSize, tStyle.outline);
      rim.position.set(avX, avY);
      holder.addChild(rim);
    }

    if (arrowDir) {
      const arrowGfx = new Graphics();
      const acx = avX + avSize * 0.5;
      const acy = avY + avSize * 0.5;
      const hb = arrowBase * 0.5;
      const edgeGap = 1;
      const pts =
        arrowDir === 'left'
          ? [avX - edgeGap - arrowDepth, acy, avX - edgeGap, acy - hb, avX - edgeGap, acy + hb]
          : arrowDir === 'right'
            ? [
                avX + avSize + edgeGap + arrowDepth,
                acy,
                avX + avSize + edgeGap,
                acy - hb,
                avX + avSize + edgeGap,
                acy + hb,
              ]
            : [acx, avY - edgeGap - arrowDepth, acx - hb, avY - edgeGap, acx + hb, avY - edgeGap];
      arrowGfx
        .poly(pts, true)
        .fill({ color: BG_PALETTE.goldBright, alpha: 1 })
        .stroke({ color: 0x1b120b, width: Math.max(1.4, 1.6 * uiScale) });
      holder.addChild(arrowGfx);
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

    let height = Math.ceil(nameY + namePillH);
    if (note) {
      buildSeatNote(holder, note, plateW, height + SEAT_NOTE_GAP);
      height += SEAT_NOTE_GAP + SEAT_NOTE_H;
    }

    return { container: holder, width: plateW, height, avatarX: avX, avatarY: avY, avatarSize: avSize };
  }

  /** The line under the name, centered on the plate. */
  function buildSeatNote(holder: Container, note: BoardGameSeatNote, plateW: number, y: number): void {
    const dotR = 5;
    const dotSpan = note.dot ? dotR * 2 + 5 : 0;
    const padX = 8;
    const node = makeText(note.text, 12, BG_PALETTE.ivoryBright, { bold: true });
    const maxTextW = plateW - padX * 2 - dotSpan;
    if (node.width > maxTextW) node.scale.set(maxTextW / node.width);
    const pillW = Math.ceil(node.width + dotSpan + padX * 2);
    const x = Math.round((plateW - pillW) * 0.5);

    const bg = new Graphics();
    bg.roundRect(x, y, pillW, SEAT_NOTE_H, SEAT_NOTE_H * 0.5)
      .fill({ color: BG_PALETTE.nameplateBg, alpha: 0.82 });
    if (note.dot) {
      bg.circle(x + padX + dotR, y + SEAT_NOTE_H * 0.5, dotR)
        .fill({ color: note.dot.main })
        .stroke({ color: note.dot.outline ?? note.dot.dark, width: 1.2 });
    }
    holder.addChild(bg);
    node.position.set(x + padX + dotSpan, y + Math.round((SEAT_NOTE_H - node.height) * 0.5));
    holder.addChild(node);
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
    clearOfBoard = false,
    pointerThrough = false,
  ): Container {
    const bubble = new Container();

    const bubbleFont = isLandscape
      ? shortL
        ? 15
        : clamp(Math.round(16.5 * uiScale * 2) / 2, 16, 18)
      : clamp(Math.round(15.5 * uiScale * 2) / 2, 15, 16.5);
    const beside = isLandscape || clearOfBoard;
    const maxBubbleW = isLandscape
      ? Math.min(
          clearOfBoard ? 200 : shortL ? 248 : 276,
          Math.max(160, W - inset.left - inset.right - 24),
        )
      : clearOfBoard
        ? Math.min(264, Math.max(120, W - inset.left - inset.right - anchorBounds.w - 28))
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
    keepPunctuationOffLineStart(text, txtStyle);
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

    if (beside) {
      // Point horizontally inward beside the avatar
      bx = isRightSide ? anchorBounds.x - bw - tailGap : anchorBounds.x + anchorBounds.w + tailGap;
      by = anchorBounds.y + Math.round((anchorBounds.h - bh) * 0.35);
      tailSide = isRightSide ? 'right' : 'left';
      if (!isLandscape) {
        // The 2× / 托管 pills share the row of the lower plate
        if (!isTopHalf) maxBotY = Math.min(maxBotY, pillsBottomY - bh - 14);
      } else if (!isTopHalf && !isRightSide) {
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

    if (clearOfBoard || pointerThrough) {
      bubble.eventMode = 'none';
      return bubble;
    }
    bubble.eventMode = 'static';
    bubble.cursor = 'pointer';
    bubble.hitArea = new Rectangle(0, 0, bw, bh);
    bubble.on('pointerdown', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      if (club.disposed || club.overlay !== null) return;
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
    label: string,
    onRollTap: () => void,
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
      club.pulseNodes.push(aura);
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
      label,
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
        onRollTap();
      });
    } else {
      holder.eventMode = 'none';
    }
  }

  return {
    computeLayoutMetrics,
    computeTableAvatarSize,
    syncTable3dViewport,
    seatDisplayName,
    clearSpeech,
    pruneExpiredSpeeches,
    triggerSpeechText,
    computeTableCommonLayout,
    computeTableToolbarLayout,
    createPersistentCanvasBtn,
    createPersistentTogglePill,
    playerCountOption,
    renderTableAvatarsAndBubbles,
    buildDicePadButton,
  };
}

export type BoardGameTableKit = ReturnType<typeof createTableKit>;
