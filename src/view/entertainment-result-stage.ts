import {
  Container,
  Graphics,
  Rectangle,
  Sprite,
  Text,
  Texture,
  type FederatedPointerEvent,
} from '../gl-ui/index.ts';
import {
  ENTERTAINMENT_PALETTE,
  coverSprite,
  createButton,
  createPill,
  createPlayerAvatarFrame,
  createPortraitFrame,
  createPortraitRim,
  createScrollContainer,
  keepPunctuationOffLineStart,
  makeText,
  type ButtonTone,
  type EntertainmentExpression,
  type OverlayHandle,
  type ScrollContainerHandle,
} from './entertainment-ui.ts';

export type EntertainmentResultStageTheme = {
  leftBg: number;
  rightBg: number;
  veilColor: number;
  veilAlphaWide: number;
  veilAlphaNarrow: number;
  dividerColor: number;
  dividerAlpha: number;
  borderColor: number;
  nameplateBg: number;
  nameplateBorder: number;
  rowBg: number;
  rowBorder: number;
  rowFirstBg: number;
  rowFirstBorder: number;
  titleSplashFallbackBg: number;
  subtitleColor?: number;
};

export type EntertainmentResultRankEntry = {
  rank: number;
  name: string;
  isHuman: boolean;
  profile?: { role: string; gender: string };
  expression: EntertainmentExpression;
  accentColor: number;
  avatarBorderColor: number;
  /** Rim outside a border too dark for the row. */
  avatarRimColor?: number;
  rankPillLabel: string;
  rankPillBg: number;
  rankPillText: number;
  valueText: string;
  scoreRollup?: { target: number; format: (currentValue: number) => string };
};

export type EntertainmentResultChampion = {
  name: string;
  isHuman: boolean;
  profile?: { role: string; gender: string };
  rankLabel: string;
  quote?: string | null;
};

export type EntertainmentResultAction = {
  label: string;
  tone?: ButtonTone;
  bgColor?: number;
  bgHoverColor?: number;
  lipColor?: number;
  borderColor?: number;
  textColor?: number;
  disabled?: boolean;
  onTap: () => void;
};

export type EntertainmentResultExtraBody = {
  height: number;
  endMs: number;
  applyFrame: (elapsed: number, skipped: boolean) => void;
};

export type EntertainmentResultStageOptions = {
  width: number;
  height: number;
  inset: { top: number; bottom: number; left: number; right: number };
  maxStageWidth?: number;
  maxStageHeight?: number;
  maxPortraitStageHeight?: number;
  backdropTexture?: Texture;
  showTitleSplash?: boolean;
  titleSplashTexture?: Texture;
  titleIcon?: Texture;
  title: string;
  subtitle?: string;
  theme: EntertainmentResultStageTheme;
  champion?: EntertainmentResultChampion | null;
  entries: readonly EntertainmentResultRankEntry[];
  rowHeights?: {
    wideFirst: number;
    wideOther: number;
    compactFirst: number;
    compactOther: number;
    gapWide?: number;
    gapCompact?: number;
  };
  portraitTexture: (role: string, gender: string, expression: string) => Texture | undefined;
  fullPortraitTexture?: (role: string, gender: string) => Texture | undefined;
  playerAvatarTexture: (expression: EntertainmentExpression) => Texture | undefined;
  playerFullPortraitTexture: (expression?: EntertainmentExpression) => Texture | undefined;
  playerName: () => string;
  buildExtraBody?: (
    parent: Container,
    usableW: number,
    startY: number,
    timing: { rank1StartMs: number; isWide: boolean },
  ) => EntertainmentResultExtraBody | null;
  actions: readonly EntertainmentResultAction[];
  isHumanChampion: boolean;
  confettiColors?: readonly number[];
  reduceMotion?: boolean;
  animStartAt?: number;
  skipAnimation?: boolean;
  revealedRanks?: Set<number>;
  onRowReveal?: (entry: EntertainmentResultRankEntry) => void;
  onAnimationSkipped?: () => void;
  markDirty: () => void;
};

function clamp01(v: number): number {
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

function easeOutCubic(t: number): number {
  const u = 1 - clamp01(t);
  return 1 - u * u * u;
}

function easeOutBack(t: number, overshoot = 1.45): number {
  const c = clamp01(t);
  const c3 = overshoot + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + overshoot * Math.pow(c - 1, 2);
}

function setTextIfChanged(node: Text, next: string): void {
  if (node.text !== next) {
    node.text = next;
  }
}

export function buildEntertainmentResultStage(
  parent: Container,
  opts: EntertainmentResultStageOptions,
): OverlayHandle {
  const { theme } = opts;
  const champ = opts.champion ?? null;
  const reduceMotion = Boolean(opts.reduceMotion);
  const hasExternalRevealed = opts.revealedRanks !== undefined;
  const revealedRanks = opts.revealedRanks ?? new Set<number>();

  let skipped = Boolean(opts.skipAnimation);
  const startAt = opts.animStartAt ?? performance.now();
  let triggerSkipFn: () => boolean = () => false;

  const isWide = opts.width >= 600 && opts.width > opts.height;
  const maxStageW = opts.maxStageWidth ?? 1020;
  const maxStageH = opts.maxStageHeight ?? 590;
  const availW = Math.max(296, opts.width - opts.inset.left - opts.inset.right - 16);
  const availH = Math.max(320, opts.height - opts.inset.top - opts.inset.bottom - 16);
  const stageW = isWide ? Math.min(maxStageW, availW) : availW;
  const stageH = isWide
    ? Math.min(maxStageH, availH)
    : opts.maxPortraitStageHeight !== undefined
      ? Math.min(opts.maxPortraitStageHeight, availH)
      : availH;
  const compactWide = isWide && stageH < 430;
  const stageX = Math.round(
    opts.inset.left + (opts.width - opts.inset.left - opts.inset.right - stageW) * 0.5,
  );
  const stageY = Math.round(
    opts.inset.top + (opts.height - opts.inset.top - opts.inset.bottom - stageH) * 0.5,
  );

  const scrim = new Graphics();
  scrim.rect(0, 0, opts.width, opts.height).fill({ color: 0x070504, alpha: 0.78 });
  scrim.eventMode = 'static';
  scrim.hitArea = new Rectangle(0, 0, opts.width, opts.height);
  scrim.on('pointertap', (ev: FederatedPointerEvent) => {
    ev.stopPropagation();
    triggerSkipFn();
  });
  parent.addChild(scrim);

  const stage = new Container();
  const baseStageX = stageX + stageW * 0.5;
  const baseStageY = stageY + stageH * 0.5;
  stage.pivot.set(stageW * 0.5, stageH * 0.5);
  stage.position.set(baseStageX, baseStageY);
  stage.eventMode = 'static';
  stage.hitArea = new Rectangle(0, 0, stageW, stageH);
  stage.on('pointertap', (ev: FederatedPointerEvent) => {
    ev.stopPropagation();
    triggerSkipFn();
  });
  parent.addChild(stage);

  // Soft outer drop shadow
  const outerShadow = new Graphics();
  outerShadow.eventMode = 'none';
  outerShadow.roundRect(-5, 7, stageW + 10, stageH + 6, 20).fill({ color: 0x030201, alpha: 0.56 });
  stage.addChild(outerShadow);

  // Clipped backdrop + slanted readability veil
  const boardMask = new Graphics();
  boardMask.roundRect(0, 0, stageW, stageH, 16).fill({ color: 0xffffff });
  boardMask.eventMode = 'none';
  stage.addChild(boardMask);

  const boardBgLayer = new Container();
  boardBgLayer.eventMode = 'none';
  boardBgLayer.mask = boardMask;
  stage.addChild(boardBgLayer);

  const fallbackBg = new Graphics();
  fallbackBg.rect(0, 0, stageW, stageH).fill({ color: theme.leftBg });
  if (isWide) {
    const slantTopX = Math.round(stageW * 0.36);
    const slantBotX = Math.round(stageW * 0.30);
    fallbackBg
      .poly([slantTopX, 0, stageW, 0, stageW, stageH, slantBotX, stageH], true)
      .fill({ color: theme.rightBg, alpha: 0.98 });
    fallbackBg
      .moveTo(slantTopX, 0)
      .lineTo(slantBotX, stageH)
      .stroke({ color: theme.dividerColor, width: 1.8, alpha: theme.dividerAlpha });
  } else {
    const splitY = Math.min(168, Math.round(stageH * 0.28));
    fallbackBg.rect(0, splitY, stageW, stageH - splitY).fill({ color: theme.rightBg, alpha: 0.96 });
  }
  boardBgLayer.addChild(fallbackBg);

  const boardTex = opts.backdropTexture;
  if (boardTex && !boardTex.destroyed) {
    const boardSpr = new Sprite({ texture: boardTex, roundPixels: true });
    boardSpr.eventMode = 'none';
    coverSprite(boardSpr, boardTex, stageW, stageH);
    boardBgLayer.addChild(boardSpr);

    const readVeil = new Graphics();
    if (isWide) {
      const slantTopX = Math.round(stageW * 0.36);
      const slantBotX = Math.round(stageW * 0.30);
      readVeil
        .poly([slantTopX, 0, stageW, 0, stageW, stageH, slantBotX, stageH], true)
        .fill({ color: theme.veilColor, alpha: theme.veilAlphaWide });
      readVeil
        .moveTo(slantTopX, 0)
        .lineTo(slantBotX, stageH)
        .stroke({ color: theme.dividerColor, width: 1.8, alpha: theme.dividerAlpha });
    } else {
      const splitY = Math.min(168, Math.round(stageH * 0.28));
      readVeil.rect(0, 0, stageW, splitY).fill({ color: 0x0a0d12, alpha: 0.34 });
      readVeil
        .rect(0, splitY, stageW, stageH - splitY)
        .fill({ color: theme.veilColor, alpha: theme.veilAlphaNarrow });
    }
    boardBgLayer.addChild(readVeil);
  }

  // Single warm-gold outer border
  const frameGfx = new Graphics();
  frameGfx.eventMode = 'none';
  frameGfx
    .roundRect(0, 0, stageW, stageH, 16)
    .stroke({ color: theme.borderColor, width: 2.2, alpha: 0.96 });
  stage.addChild(frameGfx);

  // Top entrance golden sheen (disabled under reduceMotion)
  let cardSheenGfx: Graphics | null = null;
  if (!reduceMotion) {
    const cardSheenMask = new Graphics();
    cardSheenMask.roundRect(0, 0, stageW, 56, 16).fill({ color: 0xffffff });
    cardSheenMask.eventMode = 'none';
    stage.addChild(cardSheenMask);

    const cardSheenWrap = new Container();
    cardSheenWrap.eventMode = 'none';
    cardSheenWrap.mask = cardSheenMask;
    stage.addChild(cardSheenWrap);

    cardSheenGfx = new Graphics();
    cardSheenGfx
      .poly([-34, 0, 32, 0, 4, 56, -62, 56], true)
      .fill({ color: ENTERTAINMENT_PALETTE.goldBright, alpha: 0.44 });
    cardSheenGfx.eventMode = 'none';
    cardSheenGfx.alpha = 0;
    cardSheenWrap.addChild(cardSheenGfx);
  }

  // Timeline anchors needed by extraBody builder
  const totalRanks = Math.max(1, opts.entries.length);
  const rank1StartMs = 220 + Math.max(0, totalRanks - 1) * 135 + 120;

  // Animation refs
  const disposables: Array<() => void> = [];
  const scrollHandles: ScrollContainerHandle[] = [];
  let champStageGroup: Container | null = null;
  let titleSplashGroup: Container | null = null;
  let extraBody: EntertainmentResultExtraBody | null = null;

  const rankAnims: Array<{
    entry: EntertainmentResultRankEntry;
    group: Container;
    baseX: number;
    baseY: number;
    valText: Text;
    sheenGfx: Graphics | null;
  }> = [];

  const rowHSpec = opts.rowHeights ?? {
    wideFirst: 62,
    wideOther: 52,
    compactFirst: 56,
    compactOther: 48,
    gapWide: 7,
    gapCompact: 7,
  };
  const gapWide = rowHSpec.gapWide ?? 7;
  const gapCompact = rowHSpec.gapCompact ?? 7;

  // Helper: build Final Title header with optional icon + brush splash
  const buildTitleHeader = (maxW: number, titleFs: number): { container: Container; height: number } => {
    const grp = new Container();
    grp.eventMode = 'none';
    const showSplash = opts.showTitleSplash !== false;
    const splashH = showSplash
      ? isWide && !compactWide
        ? 54
        : 42
      : isWide
        ? compactWide
          ? 36
          : 44
        : 34;

    if (showSplash) {
      const splashW = Math.min(maxW, isWide ? (compactWide ? 240 : 290) : 210);
      const splashTex = opts.titleSplashTexture;
      if (splashTex && !splashTex.destroyed) {
        const spr = new Sprite({ texture: splashTex, roundPixels: true });
        spr.anchor.set(0.5, 0.5);
        spr.width = splashW;
        spr.height = splashH;
        spr.alpha = 0.88;
        grp.addChild(spr);
      } else {
        const g = new Graphics();
        g.roundRect(-splashW * 0.46, -splashH * 0.4, splashW * 0.92, splashH * 0.8, 12)
          .fill({ color: theme.titleSplashFallbackBg, alpha: 0.85 });
        grp.addChild(g);
      }
    }

    const row = new Container();
    row.eventMode = 'none';
    let rx = 0;
    const iconTex = opts.titleIcon;
    const iconSize = isWide && !compactWide ? 28 : 22;
    let iconSpr: Sprite | null = null;
    if (iconTex && !iconTex.destroyed) {
      iconSpr = new Sprite({ texture: iconTex, roundPixels: true });
      iconSpr.width = iconSize;
      iconSpr.height = iconSize;
      row.addChild(iconSpr);
      rx = iconSize + 8;
    }

    const titleTxt = makeText(opts.title, titleFs, ENTERTAINMENT_PALETTE.goldBright, {
      bold: true,
      strokeColor: 0x260805,
      strokeWidth: 4,
    });
    row.addChild(titleTxt);

    const totalW = rx + titleTxt.width;
    const totalH = Math.max(iconSpr ? iconSize : 0, titleTxt.height);
    if (iconSpr) iconSpr.position.set(0, Math.round((totalH - iconSize) * 0.5));
    titleTxt.position.set(rx, Math.round((totalH - titleTxt.height) * 0.5));

    const fitScale = totalW > maxW - 12 ? (maxW - 12) / totalW : 1;
    row.scale.set(fitScale);
    row.position.set(-Math.round(totalW * fitScale * 0.5), -Math.round(totalH * fitScale * 0.5));
    grp.addChild(row);

    return { container: grp, height: splashH };
  };

  // Helper: build Rankings + optional Extra Body into a scrollable container
  const buildBodyInto = (
    targetParent: Container,
    usableW: number,
    compactRow: boolean,
    rowOverride?: { first: number; other: number; gap: number },
  ): number => {
    let curY = 2;
    const rowGap = rowOverride ? rowOverride.gap : compactRow ? gapCompact : gapWide;

    for (let i = 0; i < opts.entries.length; i++) {
      const entry = opts.entries[i];
      const isFirst = entry.rank === 1;
      const rowH = rowOverride
        ? isFirst
          ? rowOverride.first
          : rowOverride.other
        : isFirst
          ? compactRow
            ? rowHSpec.compactFirst
            : rowHSpec.wideFirst
          : compactRow
            ? rowHSpec.compactOther
            : rowHSpec.wideOther;
      const tightRow = compactRow || rowH <= 46;
      const rowCenterX = usableW * 0.5;
      const rowCenterY = curY + rowH * 0.5;

      const rowGroup = new Container();
      rowGroup.eventMode = 'none';
      rowGroup.pivot.set(rowCenterX, rowH * 0.5);
      rowGroup.position.set(rowCenterX, rowCenterY);
      targetParent.addChild(rowGroup);

      const rBg = new Graphics();
      rBg.roundRect(0, 2.5, usableW, rowH, 11).fill({ color: 0x04080d, alpha: 0.36 });
      rBg
        .roundRect(0, 0, usableW, rowH, 11)
        .fill({ color: isFirst ? theme.rowFirstBg : theme.rowBg, alpha: 0.94 });
      if (isFirst) {
        rBg.stroke({ color: theme.rowFirstBorder, width: 1.8, alpha: 0.96 });
      } else {
        rBg.stroke({ color: theme.rowBorder, width: 1, alpha: 0.72 });
      }
      // Left accent bar
      rBg.roundRect(0, 7, 4, rowH - 14, 2).fill({ color: entry.accentColor, alpha: 0.95 });
      rowGroup.addChild(rBg);

      let sheenGfx: Graphics | null = null;
      if (isFirst && !reduceMotion) {
        const sheenMask = new Graphics();
        sheenMask.roundRect(0, 0, usableW, rowH, 11).fill({ color: 0xffffff });
        sheenMask.eventMode = 'none';
        rowGroup.addChild(sheenMask);

        const sheenWrap = new Container();
        sheenWrap.eventMode = 'none';
        sheenWrap.mask = sheenMask;
        rowGroup.addChild(sheenWrap);

        sheenGfx = new Graphics();
        sheenGfx
          .poly([-26, 0, 22, 0, -4, rowH, -52, rowH], true)
          .fill({ color: ENTERTAINMENT_PALETTE.goldBright, alpha: 0.36 });
        sheenGfx.alpha = 0;
        sheenWrap.addChild(sheenGfx);
      }

      const rankPill = createPill(entry.rankPillLabel, entry.rankPillBg, entry.rankPillText, {
        fontSize: tightRow ? 11 : 12,
        height: tightRow ? 22 : 24,
        padX: 8,
        bold: true,
      });
      rankPill.container.position.set(12, Math.round((rowH - rankPill.height) * 0.5));
      rowGroup.addChild(rankPill.container);

      const avatarX = 12 + rankPill.width + 10;
      const avatarSize = rowH <= 42 ? rowH - 8 : rowH - 12;
      const avatarY = Math.round((rowH - avatarSize) * 0.5);
      if (!entry.isHuman && entry.profile) {
        const portrait = createPortraitFrame({
          size: avatarSize,
          role: entry.profile.role,
          gender: entry.profile.gender,
          expression: entry.expression,
          portraitTexture: opts.portraitTexture,
          shape: 'rounded',
          borderColor: entry.avatarBorderColor,
          borderWidth: 2,
        });
        portrait.position.set(avatarX, avatarY);
        rowGroup.addChild(portrait);
      } else {
        const playerAvatar = createPlayerAvatarFrame({
          size: avatarSize,
          playerAvatarTexture: opts.playerAvatarTexture,
          expression: entry.expression,
          playerName: opts.playerName(),
          shape: 'rounded',
          borderColor: entry.avatarBorderColor,
          borderWidth: 2,
        });
        playerAvatar.position.set(avatarX, avatarY);
        rowGroup.addChild(playerAvatar);
      }
      if (entry.avatarRimColor !== undefined) {
        const rim = createPortraitRim(avatarSize, entry.avatarRimColor);
        rim.position.set(avatarX, avatarY);
        rowGroup.addChild(rim);
      }

      const valText = makeText(
        entry.valueText,
        isFirst ? (tightRow ? 17 : 20) : tightRow ? 15 : 17,
        isFirst ? ENTERTAINMENT_PALETTE.goldBright : ENTERTAINMENT_PALETTE.ivory,
        {
          bold: true,
          anchorX: 1,
          anchorY: 0.5,
          strokeColor: 0x0b1016,
          strokeWidth: 2.5,
        },
      );
      const maxValW = Math.max(84, Math.round(usableW * 0.44));
      if (valText.width > maxValW) {
        valText.scale.set(maxValW / valText.width);
      }
      valText.position.set(usableW - 14, Math.round(rowH * 0.5));
      rowGroup.addChild(valText);

      const nameX = avatarX + avatarSize + 10;
      const nameNode = makeText(
        entry.name,
        isFirst ? (tightRow ? 15 : 17) : tightRow ? 14 : 15,
        isFirst ? 0xfff5d6 : ENTERTAINMENT_PALETTE.ivory,
        { bold: true },
      );
      const maxNameW = Math.max(48, usableW - 14 - valText.width - 14 - nameX);
      if (nameNode.width > maxNameW) nameNode.scale.set(maxNameW / nameNode.width);
      nameNode.position.set(nameX, Math.round((rowH - nameNode.height) * 0.5));
      rowGroup.addChild(nameNode);

      rankAnims.push({
        entry,
        group: rowGroup,
        baseX: rowCenterX,
        baseY: rowCenterY,
        valText,
        sheenGfx,
      });

      curY += rowH;
      if (i < opts.entries.length - 1 || opts.buildExtraBody) {
        curY += rowGap;
      }
    }

    if (opts.buildExtraBody) {
      extraBody = opts.buildExtraBody(targetParent, usableW, curY, { rank1StartMs, isWide });
      if (extraBody) {
        curY += extraBody.height;
      }
    }

    return curY;
  };

  const actionButtons: Container[] = [];
  const subtitleColor = theme.subtitleColor ?? ENTERTAINMENT_PALETTE.ivorySoft;

  if (isWide) {
    // ========================================================================
    // WIDE / LANDSCAPE CINEMA FINAL STAGE
    // ========================================================================
    const leftW = Math.round(stageW * 0.355);
    const rightX = Math.round(stageW * 0.375);
    const rightW = stageW - rightX - 20;

    if (champ) {
      champStageGroup = new Container();
      champStageGroup.eventMode = 'none';
      stage.addChild(champStageGroup);

      const charClipMask = new Graphics();
      charClipMask.rect(-32, -52, leftW + 64, stageH + 52).fill({ color: 0xffffff });
      charClipMask.eventMode = 'none';
      champStageGroup.addChild(charClipMask);

      const charHolder = new Container();
      charHolder.eventMode = 'none';
      charHolder.mask = charClipMask;
      champStageGroup.addChild(charHolder);

      if (!champ.isHuman && champ.profile) {
        const fullTex = opts.fullPortraitTexture?.(champ.profile.role, champ.profile.gender);
        if (fullTex && !fullTex.destroyed) {
          const spr = new Sprite({ texture: fullTex, roundPixels: true });
          spr.eventMode = 'none';
          const tw = Math.max(1, fullTex.width || 1);
          const th = Math.max(1, fullTex.height || 1);
          let targetH = Math.round(stageH * 0.98);
          let targetW = Math.round(tw * (targetH / th));
          const maxPortraitW = Math.round(leftW * 1.16);
          if (targetW > maxPortraitW) {
            const k = maxPortraitW / targetW;
            targetW = maxPortraitW;
            targetH = Math.round(targetH * k);
          }
          spr.anchor.set(0.5, 1);
          spr.width = targetW;
          spr.height = targetH;
          spr.position.set(Math.round(leftW * 0.5), stageH + 2);
          charHolder.addChild(spr);
        } else {
          const pSize = Math.min(leftW - 36, Math.round(stageH * 0.5));
          const portrait = createPortraitFrame({
            size: pSize,
            role: champ.profile.role,
            gender: champ.profile.gender,
            expression: 'happy',
            portraitTexture: opts.portraitTexture,
            shape: 'rounded',
            borderColor: theme.nameplateBorder,
            borderWidth: 3,
          });
          portrait.position.set(
            Math.round((leftW - pSize) * 0.5),
            Math.round((stageH - pSize) * 0.42),
          );
          charHolder.addChild(portrait);
        }
      } else {
        const fullTex = opts.playerFullPortraitTexture('happy');
        if (fullTex && !fullTex.destroyed) {
          const spr = new Sprite({ texture: fullTex, roundPixels: true });
          spr.eventMode = 'none';
          const tw = Math.max(1, fullTex.width || 1);
          const th = Math.max(1, fullTex.height || 1);
          let targetH = Math.round(stageH * 0.96);
          let targetW = Math.round(tw * (targetH / th));
          const maxPortraitW = Math.round(leftW * 1.14);
          if (targetW > maxPortraitW) {
            const k = maxPortraitW / targetW;
            targetW = maxPortraitW;
            targetH = Math.round(targetH * k);
          }
          spr.anchor.set(0.5, 1);
          spr.width = targetW;
          spr.height = targetH;
          spr.position.set(Math.round(leftW * 0.5), stageH + 2);
          charHolder.addChild(spr);
        } else {
          const emblemSize = Math.min(Math.round(leftW * 0.72), Math.round(stageH * 0.52));
          const avatar = createPlayerAvatarFrame({
            size: emblemSize,
            playerAvatarTexture: opts.playerAvatarTexture,
            expression: 'happy',
            playerName: opts.playerName(),
            shape: 'rounded',
            borderColor: theme.nameplateBorder,
            borderWidth: 3,
          });
          avatar.position.set(
            Math.round((leftW - emblemSize) * 0.5),
            Math.round((stageH - emblemSize) * 0.40),
          );
          charHolder.addChild(avatar);
        }
      }

      // Bottom-left slanted Champion Nameplate
      const npW = Math.max(170, leftW - 22);
      const quoteNode = champ.quote
        ? makeText(champ.quote, compactWide ? 11 : 11.5, ENTERTAINMENT_PALETTE.ivorySoft, {
            wordWrapWidth: npW - (compactWide ? 22 : 28),
          })
        : null;
      if (quoteNode) keepPunctuationOffLineStart(quoteNode.text, quoteNode.style);
      const npH = quoteNode ? Math.max(72, Math.ceil(42 + quoteNode.height + 10)) : 50;
      const npX = 12;
      const npY = stageH - npH - 12;

      const npBg = new Graphics();
      npBg
        .poly([0, 0, npW, 0, npW - 12, npH, 0, npH], true)
        .fill({ color: theme.nameplateBg, alpha: 0.93 })
        .stroke({ color: theme.nameplateBorder, width: 1.8 });
      npBg.position.set(npX, npY);
      champStageGroup.addChild(npBg);

      const rank1Pill = createPill(champ.rankLabel, ENTERTAINMENT_PALETTE.gold, ENTERTAINMENT_PALETTE.inkDark, {
        fontSize: 12,
        height: 22,
        padX: 8,
        bold: true,
      });
      rank1Pill.container.position.set(npX + 10, npY + 10);
      champStageGroup.addChild(rank1Pill.container);

      const champNameNode = makeText(champ.name, 18, ENTERTAINMENT_PALETTE.ivory, { bold: true });
      const maxChampNameW = Math.max(60, npW - rank1Pill.width - 34);
      if (champNameNode.width > maxChampNameW) {
        champNameNode.scale.set(maxChampNameW / champNameNode.width);
      }
      champNameNode.position.set(npX + 10 + rank1Pill.width + 8, npY + 9);
      champStageGroup.addChild(champNameNode);

      if (quoteNode) {
        quoteNode.position.set(npX + 10, npY + 40);
        champStageGroup.addChild(quoteNode);
      }
    }

    // Right Stage Top Header: optional icon + brush splash + Title (+ optional subtitle)
    const headerTop = compactWide ? 8 : 14;
    const builtHdr = buildTitleHeader(rightW - 16, compactWide ? 23 : 28);
    titleSplashGroup = builtHdr.container;
    titleSplashGroup.position.set(
      rightX + Math.round(rightW * 0.5),
      headerTop + Math.round(builtHdr.height * 0.5),
    );
    stage.addChild(titleSplashGroup);

    let bodyTop = headerTop + builtHdr.height + (compactWide ? 5 : 10);
    if (opts.subtitle) {
      const subTxt = makeText(opts.subtitle, compactWide ? 11.5 : 12.5, subtitleColor, {
        align: 'center',
        anchorX: 0.5,
      });
      const maxSubW = Math.max(80, rightW - 16);
      if (subTxt.width > maxSubW) {
        subTxt.scale.set(maxSubW / subTxt.width);
      }
      const subY = headerTop + builtHdr.height + (compactWide ? 1 : 4);
      subTxt.position.set(rightX + Math.round(rightW * 0.5), subY);
      stage.addChild(subTxt);
      bodyTop = subY + Math.ceil(subTxt.height) + (compactWide ? 4 : 8);
    }

    const footerH = compactWide ? 48 : 54;
    const scrollBottomPad = compactWide ? 6 : 14;
    const scrollH = Math.max(
      compactWide ? 120 : 140,
      stageH - bodyTop - footerH - scrollBottomPad,
    );
    const bodyScroll = createScrollContainer({
      width: rightW,
      height: scrollH,
      onBackgroundTap: () => triggerSkipFn(),
      markDirty: opts.markDirty,
    });
    bodyScroll.root.position.set(rightX, bodyTop);
    stage.addChild(bodyScroll.root);
    scrollHandles.push(bodyScroll);
    disposables.push(() => bodyScroll.dispose());

    let wideRowOverride: { first: number; other: number; gap: number } | undefined;
    if (!opts.buildExtraBody && opts.entries.length > 0) {
      let firstCount = 0;
      let otherCount = 0;
      for (let i = 0; i < opts.entries.length; i++) {
        if (opts.entries[i].rank === 1) firstCount++;
        else otherCount++;
      }
      const gapCount = Math.max(0, opts.entries.length - 1);
      const baseFirst = rowHSpec.wideFirst;
      const baseOther = rowHSpec.wideOther;
      const baseGap = gapWide;
      const naturalH = firstCount * baseFirst + otherCount * baseOther + gapCount * baseGap;
      const maxRowsH = scrollH - 6;
      if (naturalH > maxRowsH && maxRowsH > 0) {
        const ratio = maxRowsH / naturalH;
        let effFirst = Math.max(42, Math.floor(baseFirst * ratio));
        let effOther = Math.max(36, Math.floor(baseOther * ratio));
        let effGap = Math.max(5, Math.floor(baseGap * ratio));
        let overflow =
          firstCount * effFirst + otherCount * effOther + gapCount * effGap - maxRowsH;
        while (overflow > 0 && (effFirst > 42 || effOther > 36)) {
          if (effFirst > 42 && (effFirst - effOther >= 4 || effOther <= 36)) {
            effFirst -= 1;
            overflow -= firstCount;
          } else if (effOther > 36) {
            effOther -= 1;
            overflow -= otherCount;
          } else {
            break;
          }
        }
        wideRowOverride = { first: effFirst, other: effOther, gap: effGap };
      }
    }

    const contentH = buildBodyInto(bodyScroll.content, rightW - 8, false, wideRowOverride);
    bodyScroll.setContentHeight(contentH + 4);

    // Bottom-Right CTA Buttons (1 button right-aligned; 2 buttons right-aligned side by side)
    const btnH = compactWide ? 38 : 44;
    const btnY = stageH - footerH + (compactWide ? 4 : 2);
    const btnFontSize = compactWide ? 14.5 : 15.5;
    const actCount = Math.min(2, opts.actions.length);
    if (actCount === 1) {
      const act = opts.actions[0];
      const btnW = Math.min(210, rightW - 20);
      const btn = createButton({
        width: btnW,
        height: btnH,
        label: act.label,
        tone: act.tone,
        bgColor: act.bgColor,
        bgHoverColor: act.bgHoverColor,
        lipColor: act.lipColor,
        borderColor: act.borderColor,
        textColor: act.textColor,
        disabled: act.disabled,
        fontSize: btnFontSize,
        radius: 12,
        bold: true,
        onTap: act.onTap,
        markDirty: opts.markDirty,
      });
      btn.position.set(rightX + rightW - btnW, btnY);
      stage.addChild(btn);
      actionButtons.push(btn);
    } else if (actCount === 2) {
      const gap = 12;
      const btnW = Math.min(200, Math.floor((rightW - gap) / 2));
      const totalBtnsW = btnW * 2 + gap;
      const startX = rightX + rightW - totalBtnsW;
      for (let i = 0; i < 2; i++) {
        const act = opts.actions[i];
        const btn = createButton({
          width: btnW,
          height: btnH,
          label: act.label,
          tone: act.tone,
          bgColor: act.bgColor,
          bgHoverColor: act.bgHoverColor,
          lipColor: act.lipColor,
          borderColor: act.borderColor,
          textColor: act.textColor,
          disabled: act.disabled,
          fontSize: btnFontSize,
          radius: 12,
          bold: true,
          onTap: act.onTap,
          markDirty: opts.markDirty,
        });
        btn.position.set(startX + i * (btnW + gap), btnY);
        stage.addChild(btn);
        actionButtons.push(btn);
      }
    }
  } else {
    // ========================================================================
    // PORTRAIT / NARROW CINEMA FINAL STAGE
    // ========================================================================
    const heroH = Math.min(162, Math.max(122, Math.round(stageH * (stageH < 480 ? 0.31 : 0.27))));
    const leftW = Math.round(stageW * 0.36);

    if (champ) {
      champStageGroup = new Container();
      champStageGroup.eventMode = 'none';
      stage.addChild(champStageGroup);

      const charMask = new Graphics();
      charMask.rect(-10, -24, leftW + 20, heroH - 4 + 24).fill({ color: 0xffffff });
      charMask.eventMode = 'none';
      champStageGroup.addChild(charMask);

      const charHolder = new Container();
      charHolder.eventMode = 'none';
      charHolder.mask = charMask;
      champStageGroup.addChild(charHolder);

      if (!champ.isHuman && champ.profile) {
        const fullTex = opts.fullPortraitTexture?.(champ.profile.role, champ.profile.gender);
        if (fullTex && !fullTex.destroyed) {
          const spr = new Sprite({ texture: fullTex, roundPixels: true });
          spr.eventMode = 'none';
          const tw = Math.max(1, fullTex.width || 1);
          const th = Math.max(1, fullTex.height || 1);
          const targetH = Math.round(heroH * 1.42);
          const targetW = Math.round(tw * (targetH / th));
          spr.anchor.set(0.5, 0);
          spr.width = targetW;
          spr.height = targetH;
          spr.position.set(Math.round(leftW * 0.5), -8);
          charHolder.addChild(spr);
        } else {
          const pSize = Math.min(leftW - 14, heroH - 34);
          const portrait = createPortraitFrame({
            size: pSize,
            role: champ.profile.role,
            gender: champ.profile.gender,
            expression: 'happy',
            portraitTexture: opts.portraitTexture,
            shape: 'rounded',
            borderColor: theme.nameplateBorder,
            borderWidth: 2.5,
          });
          portrait.position.set(Math.round((leftW - pSize) * 0.5), 10);
          charHolder.addChild(portrait);
        }
      } else {
        const fullTex = opts.playerFullPortraitTexture('happy');
        if (fullTex && !fullTex.destroyed) {
          const spr = new Sprite({ texture: fullTex, roundPixels: true });
          spr.eventMode = 'none';
          const tw = Math.max(1, fullTex.width || 1);
          const th = Math.max(1, fullTex.height || 1);
          const targetH = Math.round(heroH * 1.55);
          const targetW = Math.round(tw * (targetH / th));
          spr.anchor.set(0.5, 0);
          spr.width = targetW;
          spr.height = targetH;
          spr.position.set(Math.round(leftW * 0.5), 2);
          charHolder.addChild(spr);
        } else {
          const eSize = Math.min(leftW - 18, heroH - 34);
          const avatar = createPlayerAvatarFrame({
            size: eSize,
            playerAvatarTexture: opts.playerAvatarTexture,
            expression: 'happy',
            playerName: opts.playerName(),
            shape: 'rounded',
            borderColor: theme.nameplateBorder,
            borderWidth: 2.5,
          });
          avatar.position.set(
            Math.round((leftW - eSize) * 0.5),
            Math.round((heroH - 26 - eSize) * 0.5) + 4,
          );
          charHolder.addChild(avatar);
        }
      }

      const npH = 25;
      const npBg = new Graphics();
      npBg
        .poly([0, 0, leftW - 6, 0, leftW - 14, npH, 0, npH], true)
        .fill({ color: theme.nameplateBg, alpha: 0.92 })
        .stroke({ color: theme.nameplateBorder, width: 1.4 });
      npBg.position.set(6, heroH - npH - 4);
      champStageGroup.addChild(npBg);

      const npText = makeText(`${champ.rankLabel} · ${champ.name}`, 11.5, ENTERTAINMENT_PALETTE.ivory, {
        bold: true,
      });
      if (npText.width > leftW - 22) npText.scale.set((leftW - 22) / npText.width);
      npText.position.set(11, heroH - npH - 4 + Math.round((npH - npText.height) * 0.5));
      champStageGroup.addChild(npText);
    }

    const rx = leftW + 4;
    const rw = stageW - rx - 10;
    const builtHdr = buildTitleHeader(rw, 22);
    titleSplashGroup = builtHdr.container;
    titleSplashGroup.position.set(rx + Math.round(rw * 0.5), 12 + Math.round(builtHdr.height * 0.5));
    stage.addChild(titleSplashGroup);

    let rightTop = 16 + builtHdr.height;
    const champQuote = champ?.quote ?? null;
    if (opts.subtitle) {
      const subTxt = makeText(opts.subtitle, 11.5, subtitleColor, {
        align: 'center',
        anchorX: 0.5,
      });
      const maxSubW = Math.max(60, rw - 8);
      if (subTxt.width > maxSubW) {
        subTxt.scale.set(maxSubW / subTxt.width);
      }
      if (champQuote) {
        subTxt.position.set(rx + Math.round(rw * 0.5), rightTop);
        rightTop += Math.ceil(subTxt.height) + 4;
      } else {
        const availSubH = Math.max(18, heroH - rightTop - 6);
        subTxt.position.set(
          rx + Math.round(rw * 0.5),
          rightTop + Math.round(Math.max(0, availSubH - subTxt.height) * 0.35),
        );
      }
      stage.addChild(subTxt);
    }

    if (champQuote) {
      const qTxt = makeText(champQuote, 11, ENTERTAINMENT_PALETTE.ivorySoft, {
        wordWrapWidth: rw - 8,
        align: 'center',
        anchorX: 0.5,
      });
      keepPunctuationOffLineStart(qTxt.text, qTxt.style);
      const maxQH = Math.max(opts.subtitle ? 22 : 30, heroH - rightTop - 8);
      if (qTxt.height > maxQH) qTxt.scale.set(maxQH / qTxt.height);
      qTxt.position.set(rx + Math.round(rw * 0.5), rightTop + Math.round((maxQH - qTxt.height) * 0.5));
      stage.addChild(qTxt);
    }

    const footerH = 58;
    const scrollTop = heroH + 6;
    const scrollH = Math.max(120, stageH - scrollTop - footerH - 8);
    const bodyW = stageW - 20;
    const bodyScroll = createScrollContainer({
      width: bodyW,
      height: scrollH,
      onBackgroundTap: () => triggerSkipFn(),
      markDirty: opts.markDirty,
    });
    bodyScroll.root.position.set(10, scrollTop);
    stage.addChild(bodyScroll.root);
    scrollHandles.push(bodyScroll);
    disposables.push(() => bodyScroll.dispose());

    const contentH = buildBodyInto(bodyScroll.content, bodyW - 8, true);
    bodyScroll.setContentHeight(contentH + 4);

    const btnH = 44;
    const btnY = stageH - footerH + 7;
    const actCount = Math.min(2, opts.actions.length);
    if (actCount === 1) {
      const act = opts.actions[0];
      const btnW = Math.min(220, bodyW);
      const btn = createButton({
        width: btnW,
        height: btnH,
        label: act.label,
        tone: act.tone,
        bgColor: act.bgColor,
        bgHoverColor: act.bgHoverColor,
        lipColor: act.lipColor,
        borderColor: act.borderColor,
        textColor: act.textColor,
        disabled: act.disabled,
        fontSize: 15,
        radius: 12,
        bold: true,
        onTap: act.onTap,
        markDirty: opts.markDirty,
      });
      btn.position.set(Math.round((stageW - btnW) * 0.5), btnY);
      stage.addChild(btn);
      actionButtons.push(btn);
    } else if (actCount === 2) {
      const gap = 10;
      const btnW = Math.min(200, Math.floor((bodyW - gap) / 2));
      const totalBtnsW = btnW * 2 + gap;
      const startX = Math.round((stageW - totalBtnsW) * 0.5);
      for (let i = 0; i < 2; i++) {
        const act = opts.actions[i];
        const btn = createButton({
          width: btnW,
          height: btnH,
          label: act.label,
          tone: act.tone,
          bgColor: act.bgColor,
          bgHoverColor: act.bgHoverColor,
          lipColor: act.lipColor,
          borderColor: act.borderColor,
          textColor: act.textColor,
          disabled: act.disabled,
          fontSize: 15,
          radius: 12,
          bold: true,
          onTap: act.onTap,
          markDirty: opts.markDirty,
        });
        btn.position.set(startX + i * (btnW + gap), btnY);
        stage.addChild(btn);
        actionButtons.push(btn);
      }
    }
  }

  // Pre-allocated golden confetti pool for Human Champion (disabled under reduceMotion)
  const confettiLayer = new Container();
  confettiLayer.eventMode = 'none';
  parent.addChild(confettiLayer);
  const confettiPool: Array<{
    gfx: Graphics;
    startX: number;
    startY: number;
    vx: number;
    vy: number;
    swayAmp: number;
    swayFreq: number;
    phase: number;
    rotSpeed: number;
    delay: number;
    life: number;
  }> = [];

  if (opts.isHumanChampion && !reduceMotion) {
    const colors =
      opts.confettiColors && opts.confettiColors.length > 0
        ? opts.confettiColors
        : [ENTERTAINMENT_PALETTE.goldBright, ENTERTAINMENT_PALETTE.gold, 0xfff7d6, 0x62f0a0, 0xff7b73];
    const count = 28;
    for (let i = 0; i < count; i++) {
      const g = new Graphics();
      const col = colors[i % colors.length];
      if (i % 3 === 0) {
        g.poly([0, -5, 4, 0, 0, 5, -4, 0], true).fill({ color: col, alpha: 0.95 });
      } else {
        g.rect(-4, -2.5, 8, 5).fill({ color: col, alpha: 0.95 });
      }
      g.visible = false;
      confettiLayer.addChild(g);

      const frac = ((i * 37 + 13) % 100) / 100;
      const sx = stageX + 16 + frac * Math.max(80, stageW - 32);
      const sy = Math.max(8, stageY - 10 + (i % 4) * 8);
      confettiPool.push({
        gfx: g,
        startX: sx,
        startY: sy,
        vx: (frac - 0.5) * 44,
        vy: 58 + (i % 5) * 22,
        swayAmp: 14 + (i % 4) * 7,
        swayFreq: 2.2 + (i % 3) * 0.9,
        phase: i * 1.17,
        rotSpeed: (i % 2 === 0 ? 1 : -1) * (2.6 + (i % 4) * 1.1),
        delay: (i % 7) * 55,
        life: 2400 + (i % 5) * 280,
      });
    }
  }

  // Deterministic timeline
  const footerStartMs = extraBody ? extraBody.endMs : rank1StartMs + 400;
  const mainEndMs = Math.max(footerStartMs + 300, extraBody ? extraBody.endMs : 0);
  const confettiStartMs = rank1StartMs + 40;
  const totalActiveEndMs =
    confettiPool.length > 0 ? Math.max(mainEndMs, confettiStartMs + 3600) : mainEndMs;

  let settledFinalFrame = false;

  const applyFrame = (elapsed: number, silent: boolean): void => {
    // Stage 1: Scrim + Cinema Stage Entrance + Champion Slide-In + Title Splash
    scrim.alpha = easeOutCubic(clamp01(elapsed / 180));

    const cardP = clamp01(elapsed / 240);
    const cardScale = reduceMotion
      ? 0.96 + 0.04 * easeOutCubic(cardP)
      : 0.93 + 0.07 * easeOutBack(cardP, 1.15);
    stage.scale.set(cardScale, cardScale);
    stage.y = baseStageY + (1 - easeOutCubic(cardP)) * (reduceMotion ? 6 : 14);
    stage.alpha = clamp01(elapsed / 160);

    if (cardSheenGfx) {
      const sheenP = clamp01((elapsed - 90) / 360);
      if (sheenP > 0 && sheenP < 1) {
        cardSheenGfx.x = -50 + sheenP * (stageW + 110);
        cardSheenGfx.alpha = Math.sin(sheenP * Math.PI) * 0.44;
      } else {
        cardSheenGfx.alpha = 0;
      }
    }

    if (champStageGroup) {
      const pSlide = clamp01((elapsed - 50) / 280);
      champStageGroup.x = -(1 - easeOutCubic(pSlide)) * (reduceMotion ? 16 : 42);
      champStageGroup.alpha = easeOutCubic(pSlide);
    }
    if (titleSplashGroup) {
      const sp = clamp01((elapsed - 100) / 220);
      titleSplashGroup.alpha = easeOutCubic(sp);
      const s = reduceMotion ? 1 : 1.32 - 0.32 * easeOutBack(sp, 1.25);
      titleSplashGroup.scale.set(s, s);
    }

    // Stage 2: Reverse-order ranking reveal (Nth -> ... -> 2nd -> 1st climax)
    for (let i = 0; i < rankAnims.length; i++) {
      const item = rankAnims[i];
      const { entry } = item;
      const isFirst = entry.rank === 1;
      const revealIdx = Math.max(0, totalRanks - entry.rank);
      const t0 = isFirst ? rank1StartMs : 220 + revealIdx * 135;

      if (isFirst) {
        const p = clamp01((elapsed - t0) / 240);
        if (p > 0.1 && !revealedRanks.has(entry.rank)) {
          if (!silent) {
            revealedRanks.add(entry.rank);
            opts.onRowReveal?.(entry);
          } else if (!hasExternalRevealed) {
            revealedRanks.add(entry.rank);
          }
        }
        item.group.alpha = easeOutCubic(p);
        const s = reduceMotion
          ? 0.96 + 0.04 * easeOutCubic(p)
          : 0.88 + 0.12 * easeOutBack(p, 1.55);
        item.group.scale.set(s, s);
        item.group.position.set(item.baseX, item.baseY);

        if (item.sheenGfx) {
          const sp = clamp01((elapsed - (t0 + 80)) / 480);
          if (sp > 0 && sp < 1) {
            item.sheenGfx.x = -40 + sp * (stageW * 0.65 + 100);
            item.sheenGfx.alpha = Math.sin(sp * Math.PI) * 0.48;
          } else {
            item.sheenGfx.alpha = 0;
          }
        }
      } else {
        const p = clamp01((elapsed - t0) / 200);
        if (p > 0.1 && !revealedRanks.has(entry.rank)) {
          if (!silent) {
            revealedRanks.add(entry.rank);
            opts.onRowReveal?.(entry);
          } else if (!hasExternalRevealed) {
            revealedRanks.add(entry.rank);
          }
        }
        item.group.alpha = easeOutCubic(p);
        item.group.scale.set(1, 1);
        item.group.position.set(
          item.baseX + (1 - easeOutCubic(p)) * (reduceMotion ? 10 : 22),
          item.baseY,
        );
      }

      if (entry.scoreRollup) {
        const ptsP = clamp01((elapsed - (t0 + 40)) / 340);
        const nextText =
          ptsP >= 1
            ? entry.valueText
            : entry.scoreRollup.format(Math.round(entry.scoreRollup.target * easeOutCubic(ptsP)));
        setTextIfChanged(item.valText, nextText);
      }
    }

    // Stage 3: Optional Extra Body animation
    if (extraBody) {
      extraBody.applyFrame(elapsed, skipped);
    }

    // Stage 4: Footer buttons smooth brighten (clickable throughout)
    const fp = clamp01((elapsed - footerStartMs) / 220);
    const btnAlpha = 0.45 + 0.55 * easeOutCubic(fp);
    for (let i = 0; i < actionButtons.length; i++) {
      actionButtons[i].alpha = btnAlpha;
    }

    // Human Champion golden confetti
    if (confettiPool.length > 0) {
      if (skipped || elapsed >= totalActiveEndMs || elapsed < confettiStartMs) {
        confettiLayer.visible = false;
      } else {
        confettiLayer.visible = true;
        const cElapsed = elapsed - confettiStartMs;
        for (let i = 0; i < confettiPool.length; i++) {
          const p = confettiPool[i];
          const localMs = cElapsed - p.delay;
          if (localMs <= 0 || localMs >= p.life) {
            p.gfx.visible = false;
          } else {
            const sec = localMs * 0.001;
            const u = localMs / p.life;
            p.gfx.visible = true;
            p.gfx.position.set(
              p.startX + p.vx * sec + Math.sin(sec * p.swayFreq + p.phase) * p.swayAmp,
              p.startY + p.vy * sec + 24 * sec * sec,
            );
            p.gfx.rotation = p.phase + sec * p.rotSpeed;
            p.gfx.scale.set(1, 0.4 + 0.6 * Math.abs(Math.cos(sec * 3.5 + p.phase)));
            p.gfx.alpha = u < 0.12 ? u / 0.12 : u > 0.72 ? (1 - u) / 0.28 : 1;
          }
        }
      }
    }
  };

  triggerSkipFn = (): boolean => {
    if (skipped || settledFinalFrame) return false;
    skipped = true;
    settledFinalFrame = true;
    opts.onAnimationSkipped?.();
    applyFrame(Infinity, true);
    opts.markDirty();
    return true;
  };

  const initialElapsed = skipped ? Infinity : Math.max(0, performance.now() - startAt);
  applyFrame(initialElapsed, true);
  if (skipped || initialElapsed >= totalActiveEndMs) {
    settledFinalFrame = true;
  }

  return {
    update(now: number): boolean {
      let dirty = false;
      for (let i = 0; i < scrollHandles.length; i++) {
        if (scrollHandles[i].update(now)) dirty = true;
      }
      if (settledFinalFrame) return dirty;
      const elapsed = skipped ? Infinity : Math.max(0, now - startAt);
      applyFrame(elapsed, false);
      if (skipped || elapsed >= totalActiveEndMs) {
        settledFinalFrame = true;
        return true;
      }
      return true;
    },
    skipAnimation(): boolean {
      return triggerSkipFn();
    },
    dispose() {
      for (let i = 0; i < disposables.length; i++) {
        disposables[i]();
      }
    },
  };
}
