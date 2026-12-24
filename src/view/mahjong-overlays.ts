import {
  Container,
  Graphics,
  Rectangle,
  Sprite,
  Text,
  TextStyle,
  Texture,
  type FederatedPointerEvent,
  type FederatedWheelEvent,
} from '../gl-ui/index.ts';
import {
  YAKU_CATALOG,
  sortTiles,
  type DrawRoundKind,
  type MahjongCharacterProfile,
  type MahjongDifficulty,
  type MahjongExpression,
  type MahjongMatch,
  type MahjongSettlementSummary,
  type MahjongStyleId,
  type MatchResult,
  type Meld,
  type RoundResult,
  type RoundWinnerEntry,
  type ScoreResult,
  type TileInstance,
  type TileType,
  type YakuCatalogEntry,
} from '../game/mahjong/index.ts';
import { localeTypography, t } from '../i18n/index.ts';
import managerPortraits from '../content/manager-portraits.json' with { type: 'json' };
import { compact } from './numbers.ts';
import { MAHJONG_TILE_RATIO, type MahjongTileAtlas } from './mahjong-tiles.ts';

type PortraitMetric = {
  width: number;
  height: number;
  faceX: number;
  inkLeft: number;
  inkRight: number;
};

const PORTRAIT_METRICS = managerPortraits as Record<string, Record<string, PortraitMetric>>;

export const MJ_PALETTE = {
  bgDark: 0x160f09,
  panelBg: 0x1f1712,
  panelBgAlt: 0x291f18,
  panelCard: 0x2c221b,
  panelCardHover: 0x382b22,
  jadeDark: 0x10211a,
  jadeFelt: 0x134e37,
  jadeBorder: 0x2b6b50,
  gold: 0xdba544,
  goldBright: 0xffe48f,
  goldMuted: 0x8f6b2f,
  goldDark: 0x5c4218,
  ivory: 0xfff7e8,
  ivorySoft: 0xe2d3b8,
  muted: 0xa99a82,
  inkDark: 0x24160a,
  crimson: 0xc9312b,
  crimsonDark: 0x7d1c19,
  emerald: 0x28995d,
  emeraldDark: 0x165936,
  amber: 0xd98a26,
  sapphire: 0x2566ad,
  teal: 0x1c8570,
  violet: 0x7544ab,
  cyan: 0x2187a6,
  cyanGlow: 0x45e6ff,
  slate: 0x47505a,
  slateDark: 0x2e353d,
  bubbleBg: 0xfff8ea,
  bubbleBorder: 0x997335,
  bubbleInk: 0x291c0e,
} as const;

export const STYLE_COLORS: Record<MahjongStyleId, number> = {
  riichiAttack: 0xc4362d,
  openSpeed: 0x1e8a74,
  ironDefense: 0x2b63a3,
  bigHand: 0x7c44b0,
  balanced: 0xb87f24,
  scientific: 0x247f9c,
};

export const DIFFICULTY_COLORS: Record<MahjongDifficulty, number> = {
  1: 0x3b8c58,
  2: 0x2e77a8,
  3: 0x8b4cb8,
  4: 0xc98b1e,
};

const YAKU_GROUP_ORDER = ['g1', 'g2', 'g3', 'g6', 'gy', 'g2y'] as const;

export type MahjongOverlayContext = {
  width: number;
  height: number;
  inset: { top: number; bottom: number; left: number; right: number };
  atlas: MahjongTileAtlas;
  uiIcon: (id: string) => Texture | undefined;
  portraitTexture: (role: string, gender: string, expression: string) => Texture | undefined;
  markDirty: () => void;
};

export type OverlayHandle = {
  dispose(): void;
};

export function mjFontFamily(): string {
  return localeTypography().fontFamily;
}

export function formatPoints(value: number): string {
  const sign = value < 0 ? '-' : '';
  const abs = Math.abs(Math.round(value));
  return sign + String(abs).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function formatSignedPoints(value: number): string {
  if (value > 0) return '+' + formatPoints(value);
  return formatPoints(value);
}

export function formatCoins(value: bigint): string {
  return compact(value, 2, 1_000_000n);
}

export function formatSignedCoins(value: bigint): string {
  if (value > 0n) return '+' + formatCoins(value);
  return formatCoins(value);
}

export function formatUmaDelta(delta: number): string {
  const fixed = Math.abs(delta).toFixed(1);
  if (delta > 0) return `+${fixed}`;
  if (delta < 0) return `-${fixed}`;
  return '0.0';
}

export function characterName(role: string, gender: string): string {
  return t(`managers.roles.${role}.${gender}.name`);
}

export function characterTitle(role: string): string {
  return t(`managers.roles.${role}.title`);
}

export function windLabel(wind: number): string {
  return t(`mahjong.table.wind${((wind % 4) + 4) % 4}`);
}

export function roundLabel(roundWind: number, roundNumber: number): string {
  const key =
    roundWind === 0
      ? 'mahjong.table.roundEast'
      : roundWind === 1
        ? 'mahjong.table.roundSouth'
        : 'mahjong.table.roundWest';
  return t(key, { n: roundNumber + 1 });
}

export function difficultyStars(difficulty: MahjongDifficulty): string {
  return '★'.repeat(Math.max(1, Math.min(4, difficulty)));
}

export function drawKindTitle(kind?: DrawRoundKind): string {
  switch (kind) {
    case 'kyuushu':
      return t('mahjong.result.drawKyuushu');
    case 'suufon':
      return t('mahjong.result.drawSuufon');
    case 'suuchaRiichi':
      return t('mahjong.result.drawSuuchaRiichi');
    case 'suukaikan':
      return t('mahjong.result.drawSuukaikan');
    default:
      return t('mahjong.result.drawExhaustive');
  }
}

export function limitTierLabel(tier: string | undefined): string | null {
  switch (tier) {
    case 'mangan':
      return t('mahjong.result.mangan');
    case 'haneman':
      return t('mahjong.result.haneman');
    case 'baiman':
      return t('mahjong.result.baiman');
    case 'sanbaiman':
      return t('mahjong.result.sanbaiman');
    case 'yakuman':
      return t('mahjong.result.yakumanTag');
    case 'doubleYakuman':
      return t('mahjong.result.doubleYakumanTag');
    case 'tripleYakuman':
      return t('mahjong.result.tripleYakumanTag');
    default:
      return null;
  }
}

export function readScoreGain(score: ScoreResult): number {
  const anyScore = score as unknown as { totalGain?: number; winnerGain?: number };
  return anyScore.totalGain ?? anyScore.winnerGain ?? 0;
}

export function readScoreTier(score: ScoreResult): string {
  const anyScore = score as unknown as { limitTier?: string; tier?: string };
  return anyScore.limitTier ?? anyScore.tier ?? 'none';
}

export function readYakuExample(entry: YakuCatalogEntry): readonly TileType[] {
  const anyEntry = entry as unknown as {
    example?: readonly TileType[];
    exampleTiles?: readonly TileType[];
  };
  return anyEntry.example ?? anyEntry.exampleTiles ?? [];
}

export function makeText(
  content: string,
  fontSize: number,
  fill: number,
  opts?: {
    bold?: boolean;
    align?: 'left' | 'center' | 'right';
    wordWrapWidth?: number;
    anchorX?: number;
    anchorY?: number;
    strokeColor?: number;
    strokeWidth?: number;
  },
): Text {
  const style = new TextStyle({
    fontFamily: mjFontFamily(),
    fontSize,
    fontWeight: opts?.bold ? '700' : '500',
    fill,
    align: opts?.align ?? 'left',
    wordWrap: opts?.wordWrapWidth !== undefined,
    wordWrapWidth: opts?.wordWrapWidth ?? 200,
    breakWords: opts?.wordWrapWidth !== undefined,
    lineHeight: Math.round(fontSize * 1.32),
    ...(opts?.strokeColor !== undefined
      ? { stroke: { color: opts.strokeColor, width: opts.strokeWidth ?? 2 } }
      : {}),
  });
  const node = new Text({ text: content, style, roundPixels: true });
  node.eventMode = 'none';
  if (opts?.anchorX !== undefined || opts?.anchorY !== undefined) {
    node.anchor.set(opts.anchorX ?? 0, opts.anchorY ?? 0);
  }
  return node;
}

export type ButtonOptions = {
  width: number;
  height: number;
  label?: string;
  icon?: Texture;
  iconSize?: number;
  bgColor?: number;
  bgHoverColor?: number;
  borderColor?: number;
  textColor?: number;
  fontSize?: number;
  radius?: number;
  bold?: boolean;
  disabled?: boolean;
  highlightTop?: boolean;
  onTap?: () => void;
  markDirty?: () => void;
};

export function createButton(opts: ButtonOptions): Container {
  const root = new Container();
  const radius = opts.radius ?? 10;
  const bgColor = opts.bgColor ?? MJ_PALETTE.panelCard;
  const bgHover = opts.bgHoverColor ?? brightenColor(bgColor, 0.14);
  const borderColor = opts.borderColor ?? MJ_PALETTE.goldMuted;
  const textColor = opts.textColor ?? MJ_PALETTE.ivory;
  const disabled = Boolean(opts.disabled);

  const bg = new Graphics();
  root.addChild(bg);

  let hovered = false;
  let pressed = false;

  const drawBg = () => {
    bg.clear();
    const fill = disabled ? MJ_PALETTE.slateDark : pressed ? darkenColor(bgColor, 0.12) : hovered ? bgHover : bgColor;
    bg.roundRect(0, 0, opts.width, opts.height, radius)
      .fill({ color: fill, alpha: disabled ? 0.55 : 0.96 })
      .stroke({ color: disabled ? MJ_PALETTE.slate : borderColor, width: 1.5, alpha: disabled ? 0.5 : 0.95 });
    if (opts.highlightTop && !disabled) {
      bg.roundRect(2, 2, Math.max(2, opts.width - 4), Math.max(4, opts.height * 0.42), Math.max(2, radius - 2))
        .fill({ color: 0xffffff, alpha: pressed ? 0.04 : 0.14 });
    }
  };
  drawBg();

  const content = new Container();
  content.eventMode = 'none';
  root.addChild(content);

  let totalW = 0;
  const gap = 6;
  let iconSprite: Sprite | null = null;
  let labelText: Text | null = null;

  if (opts.icon && !opts.icon.destroyed) {
    const iconSize = opts.iconSize ?? Math.min(20, Math.round(opts.height * 0.56));
    iconSprite = new Sprite({ texture: opts.icon, roundPixels: true });
    iconSprite.width = iconSize;
    iconSprite.height = iconSize;
    iconSprite.eventMode = 'none';
    content.addChild(iconSprite);
    totalW += iconSize;
  }

  if (opts.label) {
    const fontSize = opts.fontSize ?? 14;
    labelText = makeText(opts.label, fontSize, disabled ? MJ_PALETTE.muted : textColor, {
      bold: opts.bold ?? true,
    });
    const maxTextW = Math.max(20, opts.width - 14 - (iconSprite ? iconSprite.width + gap : 0));
    if (labelText.width > maxTextW) {
      const scale = maxTextW / labelText.width;
      labelText.scale.set(scale);
    }
    content.addChild(labelText);
    if (iconSprite) totalW += gap;
    totalW += labelText.width;
  }

  let curX = Math.round((opts.width - totalW) * 0.5);
  if (iconSprite) {
    iconSprite.position.set(curX, Math.round((opts.height - iconSprite.height) * 0.5));
    curX += iconSprite.width + gap;
  }
  if (labelText) {
    labelText.position.set(curX, Math.round((opts.height - labelText.height) * 0.5));
  }

  if (!disabled) {
    root.eventMode = 'static';
    root.cursor = 'pointer';
    root.hitArea = new Rectangle(0, 0, opts.width, opts.height);
    root.on('pointerover', () => {
      hovered = true;
      drawBg();
      opts.markDirty?.();
    });
    root.on('pointerout', () => {
      hovered = false;
      pressed = false;
      drawBg();
      opts.markDirty?.();
    });
    root.on('pointerdown', () => {
      pressed = true;
      drawBg();
      opts.markDirty?.();
    });
    root.on('pointerup', () => {
      pressed = false;
      drawBg();
      opts.markDirty?.();
    });
    root.on('pointertap', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      opts.onTap?.();
    });
  } else {
    root.eventMode = 'none';
  }

  return root;
}

export function createPill(
  label: string,
  bgColor: number,
  textColor: number,
  opts?: {
    borderColor?: number;
    fontSize?: number;
    padX?: number;
    height?: number;
    bold?: boolean;
    maxWidth?: number;
  },
): { container: Container; width: number; height: number } {
  const fontSize = opts?.fontSize ?? 11;
  const padX = opts?.padX ?? 8;
  const height = opts?.height ?? Math.round(fontSize + 9);
  const textNode = makeText(label, fontSize, textColor, { bold: opts?.bold ?? true });
  if (opts?.maxWidth !== undefined) {
    const innerMax = Math.max(16, opts.maxWidth - padX * 2);
    if (textNode.width > innerMax) {
      textNode.scale.set(innerMax / textNode.width);
    }
  }
  const width = Math.ceil(textNode.width + padX * 2);
  const container = new Container();
  container.eventMode = 'none';
  const bg = new Graphics();
  bg.roundRect(0, 0, width, height, Math.round(height * 0.48))
    .fill({ color: bgColor, alpha: 0.92 });
  if (opts?.borderColor !== undefined) {
    bg.stroke({ color: opts.borderColor, width: 1.2, alpha: 0.95 });
  }
  container.addChild(bg);
  textNode.position.set(Math.round((width - textNode.width) * 0.5), Math.round((height - textNode.height) * 0.5));
  container.addChild(textNode);
  return { container, width, height };
}

export function brightenColor(hex: number, amount: number): number {
  const r = Math.min(255, Math.round(((hex >> 16) & 0xff) + (255 - ((hex >> 16) & 0xff)) * amount));
  const g = Math.min(255, Math.round(((hex >> 8) & 0xff) + (255 - ((hex >> 8) & 0xff)) * amount));
  const b = Math.min(255, Math.round((hex & 0xff) + (255 - (hex & 0xff)) * amount));
  return (r << 16) | (g << 8) | b;
}

export function darkenColor(hex: number, amount: number): number {
  const k = Math.max(0, 1 - amount);
  const r = Math.round(((hex >> 16) & 0xff) * k);
  const g = Math.round(((hex >> 8) & 0xff) * k);
  const b = Math.round((hex & 0xff) * k);
  return (r << 16) | (g << 8) | b;
}

export type PortraitFrameOptions = {
  size: number;
  role: string;
  gender: string;
  expression: MahjongExpression;
  portraitTexture: (role: string, gender: string, expression: string) => Texture | undefined;
  shape?: 'circle' | 'rounded';
  borderColor?: number;
  borderWidth?: number;
  bgColor?: number;
};

export function createPortraitFrame(opts: PortraitFrameOptions): Container {
  const { size, role, gender, expression } = opts;
  const shape = opts.shape ?? 'rounded';
  const radius = Math.round(size * 0.22);
  const root = new Container();
  root.eventMode = 'none';

  const bg = new Graphics();
  if (shape === 'circle') {
    bg.circle(size * 0.5, size * 0.5, size * 0.5).fill({ color: opts.bgColor ?? 0x2b221a, alpha: 0.95 });
  } else {
    bg.roundRect(0, 0, size, size, radius).fill({ color: opts.bgColor ?? 0x2b221a, alpha: 0.95 });
  }
  root.addChild(bg);

  const mask = new Graphics();
  if (shape === 'circle') {
    mask.circle(size * 0.5, size * 0.5, Math.max(2, size * 0.5 - 1)).fill({ color: 0xffffff });
  } else {
    mask.roundRect(1, 1, Math.max(2, size - 2), Math.max(2, size - 2), Math.max(2, radius - 1)).fill({ color: 0xffffff });
  }
  root.addChild(mask);

  const clipped = new Container();
  clipped.eventMode = 'none';
  clipped.mask = mask;
  root.addChild(clipped);

  const tex = opts.portraitTexture(role, gender, expression) ?? opts.portraitTexture(role, gender, 'smile');
  if (tex && !tex.destroyed) {
    const metric = PORTRAIT_METRICS[role]?.[gender];
    const sprite = new Sprite({ texture: tex, roundPixels: true });
    sprite.eventMode = 'none';
    const srcW = metric?.width ?? tex.width ?? 480;
    const srcH = metric?.height ?? tex.height ?? 289;
    const faceX = metric?.faceX ?? srcW * 0.5;
    const isMaleRobot = role === 'robot' && gender === 'male';
    const scale = (size * (isMaleRobot ? 1.88 : 1.56)) / Math.max(1, srcH);
    sprite.width = srcW * scale;
    sprite.height = srcH * scale;
    sprite.x = Math.round(size * 0.5 - faceX * scale);
    sprite.y = Math.round(isMaleRobot ? -size * 0.04 : -size * 0.02);
    clipped.addChild(sprite);
  } else {
    // Minimal emblem placeholder until texture finishes loading
    const initial = characterName(role, gender).slice(0, 1);
    const fallback = makeText(initial, Math.max(14, Math.round(size * 0.42)), MJ_PALETTE.goldBright, {
      bold: true,
      anchorX: 0.5,
      anchorY: 0.5,
    });
    fallback.position.set(size * 0.5, size * 0.5);
    clipped.addChild(fallback);
  }

  const border = new Graphics();
  const bw = opts.borderWidth ?? 2;
  if (shape === 'circle') {
    border.circle(size * 0.5, size * 0.5, size * 0.5 - bw * 0.5)
      .stroke({ color: opts.borderColor ?? MJ_PALETTE.gold, width: bw });
  } else {
    border.roundRect(bw * 0.5, bw * 0.5, size - bw, size - bw, radius)
      .stroke({ color: opts.borderColor ?? MJ_PALETTE.gold, width: bw });
  }
  root.addChild(border);

  return root;
}

export function createTileSprite(
  atlas: MahjongTileAtlas,
  type: TileType,
  red: boolean | undefined,
  width: number,
  rotated = false,
): { node: Sprite; visualW: number; visualH: number } {
  const height = Math.round(width / MAHJONG_TILE_RATIO);
  const texture = type < 0 ? atlas.backTexture : atlas.textureFor(type, red);
  const sprite = new Sprite({ texture, roundPixels: true });
  sprite.eventMode = 'none';
  sprite.width = width;
  sprite.height = height;
  if (rotated) {
    sprite.anchor.set(0.5, 0.5);
    sprite.rotation = -Math.PI * 0.5;
    return { node: sprite, visualW: height, visualH: width };
  }
  return { node: sprite, visualW: width, visualH: height };
}

export function buildMeldStrip(
  atlas: MahjongTileAtlas,
  meld: Meld,
  tileW: number,
  highlightType?: TileType | null,
): { container: Container; width: number; height: number } {
  const tileH = Math.round(tileW / MAHJONG_TILE_RATIO);
  const root = new Container();
  root.eventMode = 'none';
  let curX = 0;

  for (let i = 0; i < meld.tiles.length; i++) {
    const tile = meld.tiles[i];
    const isFaceDown = meld.kind === 'ankan' && (i === 0 || i === 3);
    const isCalled =
      meld.kind !== 'ankan' &&
      meld.calledTile !== undefined &&
      tile.id === meld.calledTile.id;

    if (isCalled) {
      const { node, visualW, visualH } = createTileSprite(atlas, tile.type, tile.red, tileW, true);
      node.position.set(curX + visualW * 0.5, tileH - visualH * 0.5);
      root.addChild(node);
      if (highlightType !== undefined && highlightType !== null && tile.type === highlightType) {
        const glow = new Graphics();
        glow.roundRect(curX, tileH - visualH, visualW, visualH, 3)
          .fill({ color: MJ_PALETTE.cyanGlow, alpha: 0.24 })
          .stroke({ color: MJ_PALETTE.cyanGlow, width: 1.5 });
        root.addChild(glow);
      }
      curX += visualW + 1;
    } else {
      const { node, visualW, visualH } = createTileSprite(
        atlas,
        isFaceDown ? -1 : tile.type,
        tile.red,
        tileW,
        false,
      );
      node.position.set(curX, 0);
      root.addChild(node);
      if (!isFaceDown && highlightType !== undefined && highlightType !== null && tile.type === highlightType) {
        const glow = new Graphics();
        glow.roundRect(curX, 0, visualW, visualH, 3)
          .fill({ color: MJ_PALETTE.cyanGlow, alpha: 0.24 })
          .stroke({ color: MJ_PALETTE.cyanGlow, width: 1.5 });
        root.addChild(glow);
      }
      curX += visualW + 1;
    }
  }

  return { container: root, width: Math.max(0, curX - 1), height: tileH };
}

export type ScrollContainerHandle = {
  readonly root: Container;
  readonly content: Container;
  setContentHeight(height: number): void;
  setScroll(y: number): void;
  getScroll(): number;
  dispose(): void;
};

export function createScrollContainer(opts: {
  width: number;
  height: number;
  initialScroll?: number;
  onScrollChange?: (y: number) => void;
  markDirty: () => void;
}): ScrollContainerHandle {
  const { width, height } = opts;
  const root = new Container();
  root.eventMode = 'static';
  root.hitArea = new Rectangle(0, 0, width, height);

  const mask = new Graphics();
  mask.rect(0, 0, width, height).fill({ color: 0xffffff });
  root.addChild(mask);

  const clipped = new Container();
  clipped.mask = mask;
  root.addChild(clipped);

  const content = new Container();
  clipped.addChild(content);

  const scrollbar = new Graphics();
  scrollbar.eventMode = 'none';
  root.addChild(scrollbar);

  let contentHeight = height;
  let scrollY = Math.max(0, opts.initialScroll ?? 0);
  let dragging = false;
  let didDrag = false;
  let dragStartY = 0;
  let dragStartScroll = 0;
  let activePointerId = -1;

  const clampScroll = (next: number): number => {
    const maxScroll = Math.max(0, contentHeight - height);
    return Math.max(0, Math.min(maxScroll, next));
  };

  const renderScrollbar = () => {
    scrollbar.clear();
    const maxScroll = contentHeight - height;
    if (maxScroll <= 2) return;
    const trackH = Math.max(20, height - 10);
    const thumbH = Math.max(28, Math.round((height / contentHeight) * trackH));
    const ratio = scrollY / maxScroll;
    const thumbY = 5 + Math.round(ratio * (trackH - thumbH));
    scrollbar.roundRect(width - 6, 5, 4, trackH, 2).fill({ color: 0x000000, alpha: 0.22 });
    scrollbar.roundRect(width - 6, thumbY, 4, thumbH, 2).fill({ color: MJ_PALETTE.gold, alpha: 0.72 });
  };

  const applyScroll = (next: number) => {
    const clamped = clampScroll(next);
    const changed = Math.abs(clamped - scrollY) > 0.25;
    scrollY = clamped;
    content.y = -Math.round(scrollY);
    renderScrollbar();
    if (changed) {
      opts.onScrollChange?.(scrollY);
      opts.markDirty();
    }
  };

  const onWheel = (ev: FederatedWheelEvent) => {
    if (contentHeight <= height) return;
    ev.stopPropagation();
    const mult = ev.deltaMode === 1 ? 26 : ev.deltaMode === 2 ? height * 0.8 : 1;
    applyScroll(scrollY + ev.deltaY * mult);
  };

  const onPointerDown = (ev: FederatedPointerEvent) => {
    if (contentHeight <= height) return;
    dragging = true;
    didDrag = false;
    content.interactiveChildren = true;
    activePointerId = ev.pointerId;
    dragStartY = ev.global.y;
    dragStartScroll = scrollY;
  };

  const onGlobalMove = (ev: FederatedPointerEvent) => {
    if (!dragging || ev.pointerId !== activePointerId) return;
    const dy = ev.global.y - dragStartY;
    if (!didDrag && Math.abs(dy) >= 7) {
      didDrag = true;
      content.interactiveChildren = false;
    }
    if (didDrag) {
      applyScroll(dragStartScroll - dy);
    }
  };

  const onPointerUp = (ev: FederatedPointerEvent) => {
    if (!dragging || ev.pointerId !== activePointerId) return;
    const wasDragging = didDrag;
    dragging = false;
    activePointerId = -1;
    if (wasDragging) {
      queueMicrotask(() => {
        if (!content.destroyed) content.interactiveChildren = true;
      });
    }
  };

  root.on('wheel', onWheel);
  root.on('pointerdown', onPointerDown);
  root.on('globalpointermove', onGlobalMove);
  root.on('pointerup', onPointerUp);
  root.on('pointerupoutside', onPointerUp);
  root.on('pointercancel', onPointerUp);

  return {
    root,
    content,
    setContentHeight(h: number) {
      contentHeight = Math.max(height, h);
      applyScroll(scrollY);
    },
    setScroll(y: number) {
      applyScroll(y);
    },
    getScroll() {
      return scrollY;
    },
    dispose() {
      root.off('wheel', onWheel);
      root.off('pointerdown', onPointerDown);
      root.off('globalpointermove', onGlobalMove);
      root.off('pointerup', onPointerUp);
      root.off('pointerupoutside', onPointerUp);
      root.off('pointercancel', onPointerUp);
    },
  };
}

function createModalFrame(
  parent: Container,
  ctx: MahjongOverlayContext,
  opts: {
    maxWidth: number;
    maxHeight: number;
    title: string;
    titleIcon?: Texture;
    subtitlePill?: string;
    onClose?: () => void;
    closeOnScrim?: boolean;
  },
): {
  card: Container;
  bodyX: number;
  bodyY: number;
  bodyW: number;
  bodyH: number;
  cardX: number;
  cardY: number;
  cardW: number;
  cardH: number;
} {
  const scrim = new Graphics();
  scrim.rect(0, 0, ctx.width, ctx.height).fill({ color: 0x090705, alpha: 0.74 });
  scrim.eventMode = 'static';
  scrim.hitArea = new Rectangle(0, 0, ctx.width, ctx.height);
  scrim.on('pointertap', (ev: FederatedPointerEvent) => {
    ev.stopPropagation();
    if (opts.closeOnScrim && opts.onClose) opts.onClose();
  });
  parent.addChild(scrim);

  const availW = Math.max(280, ctx.width - ctx.inset.left - ctx.inset.right - 20);
  const availH = Math.max(280, ctx.height - ctx.inset.top - ctx.inset.bottom - 20);
  const cardW = Math.min(opts.maxWidth, availW);
  const cardH = Math.min(opts.maxHeight, availH);
  const cardX = Math.round(ctx.inset.left + (ctx.width - ctx.inset.left - ctx.inset.right - cardW) * 0.5);
  const cardY = Math.round(ctx.inset.top + (ctx.height - ctx.inset.top - ctx.inset.bottom - cardH) * 0.5);

  const card = new Container();
  card.position.set(cardX, cardY);
  card.eventMode = 'static';
  card.hitArea = new Rectangle(0, 0, cardW, cardH);
  card.on('pointertap', (ev: FederatedPointerEvent) => ev.stopPropagation());
  parent.addChild(card);

  const headerH = 50;
  const bg = new Graphics();
  bg.roundRect(0, 0, cardW, cardH, 16)
    .fill({ color: MJ_PALETTE.panelBg, alpha: 0.98 })
    .stroke({ color: MJ_PALETTE.gold, width: 2, alpha: 0.92 });
  bg.roundRect(2, 2, cardW - 4, headerH - 2, 14).fill({ color: MJ_PALETTE.panelBgAlt, alpha: 0.96 });
  bg.rect(12, headerH, cardW - 24, 1).fill({ color: MJ_PALETTE.goldMuted, alpha: 0.55 });
  card.addChild(bg);

  let titleX = 16;
  if (opts.titleIcon && !opts.titleIcon.destroyed) {
    const ic = new Sprite({ texture: opts.titleIcon, roundPixels: true });
    ic.width = 22;
    ic.height = 22;
    ic.position.set(titleX, Math.round((headerH - 22) * 0.5));
    ic.eventMode = 'none';
    card.addChild(ic);
    titleX += 28;
  }

  const titleNode = makeText(opts.title, cardW < 360 ? 16 : 18, MJ_PALETTE.goldBright, { bold: true });
  const closeReserve = opts.onClose ? 82 : 16;
  const maxTitleW = Math.max(80, cardW - titleX - closeReserve);
  if (titleNode.width > maxTitleW) {
    titleNode.scale.set(maxTitleW / titleNode.width);
  }
  titleNode.position.set(titleX, Math.round((headerH - titleNode.height) * 0.5));
  card.addChild(titleNode);

  if (opts.subtitlePill) {
    const pill = createPill(opts.subtitlePill, MJ_PALETTE.goldDark, MJ_PALETTE.goldBright, {
      borderColor: MJ_PALETTE.gold,
      fontSize: 11,
      height: 22,
    });
    const pillX = titleX + titleNode.width + 8;
    if (pillX + pill.width < cardW - closeReserve) {
      pill.container.position.set(pillX, Math.round((headerH - pill.height) * 0.5));
      card.addChild(pill.container);
    }
  }

  if (opts.onClose) {
    const closeBtn = createButton({
      width: 68,
      height: 32,
      label: t('common.close'),
      bgColor: MJ_PALETTE.slateDark,
      borderColor: MJ_PALETTE.goldMuted,
      fontSize: 13,
      radius: 8,
      onTap: opts.onClose,
      markDirty: ctx.markDirty,
    });
    closeBtn.position.set(cardW - 78, Math.round((headerH - 32) * 0.5));
    card.addChild(closeBtn);
  }

  return {
    card,
    bodyX: 12,
    bodyY: headerH + 10,
    bodyW: cardW - 24,
    bodyH: cardH - headerH - 22,
    cardX,
    cardY,
    cardW,
    cardH,
  };
}

// ============================================================================
// 1. Opponent Picker Overlay
// ============================================================================
export function buildOpponentPickerOverlay(
  parent: Container,
  ctx: MahjongOverlayContext,
  opts: {
    characters: readonly MahjongCharacterProfile[];
    seatedRoles: ReadonlySet<string>;
    currentRole?: string;
    seatLabel: string;
    initialScroll?: number;
    onScrollChange?: (y: number) => void;
    onSelect: (profile: MahjongCharacterProfile) => void;
    onClose: () => void;
  },
): OverlayHandle {
  const modal = createModalFrame(parent, ctx, {
    maxWidth: 740,
    maxHeight: Math.min(640, ctx.height - 28),
    title: t('mahjong.lobby.pickTitle'),
    subtitlePill: opts.seatLabel,
    onClose: opts.onClose,
    closeOnScrim: true,
  });

  const scroll = createScrollContainer({
    width: modal.bodyW,
    height: modal.bodyH,
    initialScroll: opts.initialScroll,
    onScrollChange: opts.onScrollChange,
    markDirty: ctx.markDirty,
  });
  scroll.root.position.set(modal.bodyX, modal.bodyY);
  modal.card.addChild(scroll.root);

  const cols = modal.bodyW >= 620 ? 3 : modal.bodyW >= 400 ? 2 : 1;
  const gap = 10;
  const rightPad = 10;
  const itemW = Math.floor((modal.bodyW - rightPad - gap * (cols - 1)) / cols);
  const itemH = cols === 1 ? 76 : 92;

  opts.characters.forEach((profile, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    const x = col * (itemW + gap);
    const y = row * (itemH + gap);

    const isCurrent = profile.role === opts.currentRole;
    const isSeatedOther = !isCurrent && opts.seatedRoles.has(profile.role);

    const item = new Container();
    item.position.set(x, y);
    scroll.content.addChild(item);

    const cardBg = new Graphics();
    let hovered = false;
    const drawCard = () => {
      cardBg.clear();
      const fill = isCurrent
        ? 0x3a2b18
        : isSeatedOther
          ? 0x221b17
          : hovered
            ? MJ_PALETTE.panelCardHover
            : MJ_PALETTE.panelCard;
      const border = isCurrent
        ? MJ_PALETTE.goldBright
        : isSeatedOther
          ? MJ_PALETTE.slate
          : hovered
            ? MJ_PALETTE.gold
            : MJ_PALETTE.goldDark;
      cardBg
        .roundRect(0, 0, itemW, itemH, 12)
        .fill({ color: fill, alpha: isSeatedOther ? 0.58 : 0.96 })
        .stroke({ color: border, width: isCurrent ? 2 : 1.3 });
    };
    drawCard();
    item.addChild(cardBg);

    const portraitSize = itemH - 16;
    const portrait = createPortraitFrame({
      size: portraitSize,
      role: profile.role,
      gender: profile.gender,
      expression: 'smile',
      portraitTexture: ctx.portraitTexture,
      shape: 'rounded',
      borderColor: isCurrent ? MJ_PALETTE.goldBright : STYLE_COLORS[profile.style],
      borderWidth: 2,
    });
    portrait.position.set(8, 8);
    if (isSeatedOther) portrait.alpha = 0.6;
    item.addChild(portrait);

    const textX = portraitSize + 18;
    const textW = Math.max(60, itemW - textX - 10);

    const nameNode = makeText(
      characterName(profile.role, profile.gender),
      15,
      isSeatedOther ? MJ_PALETTE.muted : MJ_PALETTE.ivory,
      { bold: true },
    );
    if (nameNode.width > textW) nameNode.scale.set(textW / nameNode.width);
    nameNode.position.set(textX, 9);
    item.addChild(nameNode);

    const roleNode = makeText(characterTitle(profile.role), 11, MJ_PALETTE.muted);
    if (roleNode.width > textW) roleNode.scale.set(textW / roleNode.width);
    roleNode.position.set(textX, 29);
    item.addChild(roleNode);

    const stylePill = createPill(
      t(`mahjong.styles.${profile.style}`),
      STYLE_COLORS[profile.style],
      MJ_PALETTE.ivory,
      { fontSize: 10, height: 20, padX: 6 },
    );
    stylePill.container.position.set(textX, itemH - 28);
    if (isSeatedOther) stylePill.container.alpha = 0.6;
    item.addChild(stylePill.container);

    const diffLabel = `${t(`mahjong.difficulty.d${profile.difficulty}`)} ${difficultyStars(profile.difficulty)}`;
    const diffPill = createPill(
      diffLabel,
      DIFFICULTY_COLORS[profile.difficulty],
      MJ_PALETTE.goldBright,
      { fontSize: 10, height: 20, padX: 6 },
    );
    const diffX = textX + stylePill.width + 5;
    if (diffX + diffPill.width <= itemW - 6) {
      diffPill.container.position.set(diffX, itemH - 28);
      if (isSeatedOther) diffPill.container.alpha = 0.6;
      item.addChild(diffPill.container);
    }

    if (isSeatedOther || isCurrent) {
      const seatTag = createPill(
        t('mahjong.lobby.inSeat'),
        isCurrent ? MJ_PALETTE.goldDark : MJ_PALETTE.slateDark,
        isCurrent ? MJ_PALETTE.goldBright : MJ_PALETTE.ivorySoft,
        { borderColor: isCurrent ? MJ_PALETTE.gold : MJ_PALETTE.slate, fontSize: 10, height: 19, padX: 6 },
      );
      seatTag.container.position.set(itemW - seatTag.width - 8, 8);
      item.addChild(seatTag.container);
    }

    if (!isSeatedOther) {
      item.eventMode = 'static';
      item.cursor = 'pointer';
      item.hitArea = new Rectangle(0, 0, itemW, itemH);
      item.on('pointerover', () => {
        hovered = true;
        drawCard();
        ctx.markDirty();
      });
      item.on('pointerout', () => {
        hovered = false;
        drawCard();
        ctx.markDirty();
      });
      item.on('pointertap', (ev: FederatedPointerEvent) => {
        ev.stopPropagation();
        opts.onSelect(profile);
      });
    }
  });

  const totalRows = Math.ceil(opts.characters.length / cols);
  scroll.setContentHeight(totalRows * (itemH + gap) + 6);

  return {
    dispose() {
      scroll.dispose();
    },
  };
}

// ============================================================================
// 2. Yaku Reference Overlay
// ============================================================================
export function buildYakuReferenceOverlay(
  parent: Container,
  ctx: MahjongOverlayContext,
  opts: {
    initialScroll?: number;
    onScrollChange?: (y: number) => void;
    onClose: () => void;
  },
): OverlayHandle {
  const modal = createModalFrame(parent, ctx, {
    maxWidth: 760,
    maxHeight: Math.min(680, ctx.height - 24),
    title: t('mahjong.rules'),
    titleIcon: ctx.uiIcon('mahjong-rules'),
    onClose: opts.onClose,
    closeOnScrim: true,
  });

  const scroll = createScrollContainer({
    width: modal.bodyW,
    height: modal.bodyH,
    initialScroll: opts.initialScroll,
    onScrollChange: opts.onScrollChange,
    markDirty: ctx.markDirty,
  });
  scroll.root.position.set(modal.bodyX, modal.bodyY);
  modal.card.addChild(scroll.root);

  const usableW = modal.bodyW - 10;
  const twoCol = usableW >= 620;
  const cardGap = 8;
  const cardW = twoCol ? Math.floor((usableW - cardGap) * 0.5) : usableW;
  const tileW = Math.max(17, Math.min(26, Math.floor((cardW - 20 - 13 * 1.5) / 14)));
  const tileH = Math.round(tileW / MAHJONG_TILE_RATIO);
  const cardH = tileH + 40;

  let curY = 2;

  for (const group of YAKU_GROUP_ORDER) {
    const entries = YAKU_CATALOG.filter((e) => e.group === group);
    if (entries.length === 0) continue;

    // Group Header Bar
    const headerH = 28;
    const hBg = new Graphics();
    hBg.roundRect(0, curY, usableW, headerH, 8)
      .fill({ color: group === 'gy' || group === 'g2y' ? 0x4a2216 : MJ_PALETTE.jadeDark, alpha: 0.96 })
      .stroke({ color: group === 'gy' || group === 'g2y' ? MJ_PALETTE.goldBright : MJ_PALETTE.jadeBorder, width: 1.2 });
    scroll.content.addChild(hBg);

    const hText = makeText(
      t(`mahjong.yakuGroups.${group}`),
      13,
      group === 'gy' || group === 'g2y' ? MJ_PALETTE.goldBright : MJ_PALETTE.ivory,
      { bold: true },
    );
    hText.position.set(12, curY + Math.round((headerH - hText.height) * 0.5));
    scroll.content.addChild(hText);

    curY += headerH + 8;

    entries.forEach((entry, idx) => {
      const col = twoCol ? idx % 2 : 0;
      const row = twoCol ? Math.floor(idx / 2) : idx;
      const x = col * (cardW + cardGap);
      const y = curY + row * (cardH + cardGap);

      const card = new Graphics();
      card.roundRect(x, y, cardW, cardH, 10)
        .fill({ color: MJ_PALETTE.panelCard, alpha: 0.95 })
        .stroke({ color: MJ_PALETTE.goldDark, width: 1.1 });
      scroll.content.addChild(card);

      const yakuName = makeText(t(`mahjong.yaku.${entry.id}`), 13, MJ_PALETTE.ivory, { bold: true });
      const badgeLabel = entry.closedOnly
        ? t('mahjong.yakuGroups.closedOnly')
        : entry.openDrop
          ? t('mahjong.yakuGroups.openDrop')
          : null;

      let badgeW = 0;
      if (badgeLabel) {
        const pill = createPill(
          badgeLabel,
          entry.closedOnly ? MJ_PALETTE.crimsonDark : MJ_PALETTE.goldDark,
          MJ_PALETTE.goldBright,
          { fontSize: 10, height: 19, padX: 6 },
        );
        badgeW = pill.width + 6;
        pill.container.position.set(x + cardW - pill.width - 8, y + 6);
        scroll.content.addChild(pill.container);
      }

      const maxNameW = Math.max(60, cardW - 18 - badgeW);
      if (yakuName.width > maxNameW) yakuName.scale.set(maxNameW / yakuName.width);
      yakuName.position.set(x + 10, y + 7);
      scroll.content.addChild(yakuName);

      // Example 14 tiles
      const example = readYakuExample(entry);
      const tileGap = 1.5;
      const rowW = example.length * tileW + Math.max(0, example.length - 1) * tileGap;
      const startX = x + Math.max(8, Math.round((cardW - rowW) * 0.5));
      const tileY = y + 30;
      for (let ti = 0; ti < example.length; ti++) {
        const { node } = createTileSprite(ctx.atlas, example[ti], false, tileW, false);
        node.position.set(startX + ti * (tileW + tileGap), tileY);
        scroll.content.addChild(node);
      }
    });

    const rows = twoCol ? Math.ceil(entries.length / 2) : entries.length;
    curY += rows * (cardH + cardGap) + 8;
  }

  scroll.setContentHeight(curY + 8);

  return {
    dispose() {
      scroll.dispose();
    },
  };
}

// ============================================================================
// 3. Round Result Overlay (Win / Double-Triple Ron / Exhaustive & Abortive Draw)
// ============================================================================
export function buildRoundResultOverlay(
  parent: Container,
  ctx: MahjongOverlayContext,
  opts: {
    match: MahjongMatch;
    result: RoundResult;
    winnerTabIndex: number;
    onSelectWinnerTab: (index: number) => void;
    onAdvance: () => void;
  },
): OverlayHandle {
  const { match, result } = opts;

  let title = '';
  if (result.kind === 'win') {
    if (result.winners.length >= 3) title = t('mahjong.result.tripleRonTitle');
    else if (result.winners.length === 2) title = t('mahjong.result.doubleRonTitle');
    else if (result.winners[0]?.isTsumo) title = t('mahjong.result.tsumoTitle');
    else title = t('mahjong.result.ronTitle');
  } else {
    title = drawKindTitle(result.drawKind);
  }

  const subtitle = `${roundLabel(result.roundWind, result.roundNumber)} · ${t('mahjong.table.honba', { n: result.honba })}`;

  const modal = createModalFrame(parent, ctx, {
    maxWidth: 740,
    maxHeight: Math.min(640, ctx.height - 20),
    title,
    subtitlePill: subtitle,
  });

  const footerH = 54;
  const scrollH = Math.max(120, modal.bodyH - footerH);
  const scroll = createScrollContainer({
    width: modal.bodyW,
    height: scrollH,
    markDirty: ctx.markDirty,
  });
  scroll.root.position.set(modal.bodyX, modal.bodyY);
  modal.card.addChild(scroll.root);

  const usableW = modal.bodyW - 10;
  let curY = 2;

  if (result.kind === 'win' && result.winners.length > 0) {
    const safeIdx = Math.max(0, Math.min(opts.winnerTabIndex, result.winners.length - 1));

    // Multi-Ron winner switcher tabs
    if (result.winners.length > 1) {
      const tabW = Math.min(180, Math.floor((usableW - (result.winners.length - 1) * 8) / result.winners.length));
      result.winners.forEach((w, idx) => {
        const seat = match.seats[w.seat];
        const wName = seat.isHuman
          ? t('mahjong.lobby.youLabel')
          : seat.profile
            ? characterName(seat.profile.role, seat.profile.gender)
            : windLabel(seat.seatWind);
        const tabBtn = createButton({
          width: tabW,
          height: 32,
          label: `${windLabel(seat.seatWind)} · ${wName}`,
          bgColor: idx === safeIdx ? MJ_PALETTE.goldDark : MJ_PALETTE.panelCard,
          borderColor: idx === safeIdx ? MJ_PALETTE.goldBright : MJ_PALETTE.goldMuted,
          textColor: idx === safeIdx ? MJ_PALETTE.goldBright : MJ_PALETTE.ivorySoft,
          fontSize: 13,
          radius: 8,
          onTap: () => opts.onSelectWinnerTab(idx),
          markDirty: ctx.markDirty,
        });
        tabBtn.position.set(idx * (tabW + 8), curY);
        scroll.content.addChild(tabBtn);
      });
      curY += 40;
    }

    const winner: RoundWinnerEntry = result.winners[safeIdx];
    const winSeat = match.seats[winner.seat];

    // Winner Hero Header
    const heroH = 68;
    const heroBg = new Graphics();
    heroBg.roundRect(0, curY, usableW, heroH, 12)
      .fill({ color: MJ_PALETTE.jadeDark, alpha: 0.94 })
      .stroke({ color: MJ_PALETTE.gold, width: 1.5 });
    scroll.content.addChild(heroBg);

    if (!winSeat.isHuman && winSeat.profile) {
      const portrait = createPortraitFrame({
        size: 54,
        role: winSeat.profile.role,
        gender: winSeat.profile.gender,
        expression: 'happy',
        portraitTexture: ctx.portraitTexture,
        shape: 'rounded',
        borderColor: MJ_PALETTE.goldBright,
        borderWidth: 2,
      });
      portrait.position.set(8, curY + 7);
      scroll.content.addChild(portrait);
    } else {
      const emblem = new Graphics();
      emblem.roundRect(8, curY + 7, 54, 54, 12)
        .fill({ color: MJ_PALETTE.goldDark, alpha: 0.95 })
        .stroke({ color: MJ_PALETTE.goldBright, width: 2 });
      scroll.content.addChild(emblem);
      const wGlyph = makeText(windLabel(winSeat.seatWind), 24, MJ_PALETTE.goldBright, {
        bold: true,
        anchorX: 0.5,
        anchorY: 0.5,
      });
      wGlyph.position.set(35, curY + 34);
      scroll.content.addChild(wGlyph);
    }

    const winnerName = winSeat.isHuman
      ? t('mahjong.lobby.youLabel')
      : winSeat.profile
        ? characterName(winSeat.profile.role, winSeat.profile.gender)
        : windLabel(winSeat.seatWind);

    const windBadge = createPill(windLabel(winSeat.seatWind), MJ_PALETTE.goldDark, MJ_PALETTE.goldBright, {
      borderColor: MJ_PALETTE.gold,
      fontSize: 12,
      height: 22,
      padX: 7,
    });
    windBadge.container.position.set(72, curY + 10);
    scroll.content.addChild(windBadge.container);

    const nameText = makeText(winnerName, 17, MJ_PALETTE.ivory, { bold: true });
    nameText.position.set(72 + windBadge.width + 8, curY + 9);
    scroll.content.addChild(nameText);

    // Score gain on right side of hero bar
    const gainPts = readScoreGain(winner.score);
    const tier = limitTierLabel(readScoreTier(winner.score));
    const gainText = makeText(
      t('mahjong.result.pointsUnit', { n: formatPoints(gainPts) }),
      usableW < 360 ? 17 : 21,
      MJ_PALETTE.goldBright,
      { bold: true, anchorX: 1 },
    );
    gainText.position.set(usableW - 12, curY + 10);
    scroll.content.addChild(gainText);

    const hanFuLabel =
      winner.score.yakumanCount > 0 && tier
        ? tier
        : tier
          ? `${tier} · ${t('mahjong.result.hanFu', { han: winner.score.han, fu: winner.score.fu })}`
          : t('mahjong.result.hanFu', { han: winner.score.han, fu: winner.score.fu });
    const hanFuNode = makeText(hanFuLabel, 12, MJ_PALETTE.ivorySoft, { bold: true, anchorX: 1 });
    hanFuNode.position.set(usableW - 12, curY + 40);
    scroll.content.addChild(hanFuNode);

    if (!winSeat.isHuman && winSeat.profile) {
      const quote = t(`mahjong.lines.${winSeat.profile.role}.${winSeat.profile.gender}.win`);
      const maxQuoteW = Math.max(80, usableW - 72 - Math.max(gainText.width, hanFuNode.width) - 28);
      const quoteNode = makeText(quote, 11, MJ_PALETTE.ivorySoft);
      if (quoteNode.width > maxQuoteW) quoteNode.scale.set(maxQuoteW / quoteNode.width);
      quoteNode.position.set(72, curY + 42);
      scroll.content.addChild(quoteNode);
    }

    curY += heroH + 10;

    // Winning Hand + Open Melds + Kita Display
    const closedSorted = sortTiles(winner.hand);
    const totalMeldTiles = winner.melds.reduce((acc, m) => acc + m.tiles.length, 0);
    const totalSlotUnits =
      closedSorted.length + 1 + 0.6 + totalMeldTiles + winner.melds.length * 0.5 + winner.kita.length * 0.9;
    const tileW = Math.max(18, Math.min(34, Math.floor((usableW - 20) / Math.max(14, totalSlotUnits))));
    const tileH = Math.round(tileW / MAHJONG_TILE_RATIO);

    const handBoxH = tileH + 20;
    const handBox = new Graphics();
    handBox.roundRect(0, curY, usableW, handBoxH, 10)
      .fill({ color: MJ_PALETTE.panelCard, alpha: 0.96 })
      .stroke({ color: MJ_PALETTE.goldDark, width: 1.2 });
    scroll.content.addChild(handBox);

    const handRow = new Container();
    handRow.eventMode = 'none';
    let hx = 0;
    for (let i = 0; i < closedSorted.length; i++) {
      const { node, visualW } = createTileSprite(
        ctx.atlas,
        closedSorted[i].type,
        closedSorted[i].red,
        tileW,
      );
      node.position.set(hx, 0);
      handRow.addChild(node);
      hx += visualW + 1.5;
    }

    // Highlighted winning tile
    hx += Math.round(tileW * 0.32);
    const winHighlight = new Graphics();
    winHighlight.roundRect(hx - 2, -2, tileW + 4, tileH + 4, 5)
      .fill({ color: MJ_PALETTE.goldBright, alpha: 0.25 })
      .stroke({ color: MJ_PALETTE.goldBright, width: 2 });
    handRow.addChild(winHighlight);
    const winTileSpr = createTileSprite(ctx.atlas, winner.winTile.type, winner.winTile.red, tileW);
    winTileSpr.node.position.set(hx, 0);
    handRow.addChild(winTileSpr.node);
    hx += winTileSpr.visualW + Math.round(tileW * 0.4);

    // Open melds
    for (const meld of winner.melds) {
      const strip = buildMeldStrip(ctx.atlas, meld, Math.round(tileW * 0.9));
      strip.container.position.set(hx, tileH - strip.height);
      handRow.addChild(strip.container);
      hx += strip.width + Math.round(tileW * 0.3);
    }

    // Kita
    if (winner.kita.length > 0) {
      hx += 4;
      const kitaTileW = Math.round(tileW * 0.85);
      for (const kt of winner.kita) {
        const spr = createTileSprite(ctx.atlas, kt.type, kt.red, kitaTileW);
        spr.node.position.set(hx, tileH - spr.visualH);
        handRow.addChild(spr.node);
        hx += spr.visualW + 1;
      }
    }

    const rowScale = hx > usableW - 16 ? (usableW - 16) / hx : 1;
    handRow.scale.set(rowScale);
    handRow.position.set(
      Math.round((usableW - hx * rowScale) * 0.5),
      curY + Math.round((handBoxH - tileH * rowScale) * 0.5),
    );
    scroll.content.addChild(handRow);
    curY += handBoxH + 8;

    // Dora & Ura-Dora Strip
    const doraTileW = 22;
    const doraTileH = Math.round(doraTileW / MAHJONG_TILE_RATIO);
    const doraStripH = doraTileH + 12;
    const doraBg = new Graphics();
    doraBg.roundRect(0, curY, usableW, doraStripH, 9)
      .fill({ color: MJ_PALETTE.panelBgAlt, alpha: 0.94 })
      .stroke({ color: MJ_PALETTE.goldDark, width: 1 });
    scroll.content.addChild(doraBg);

    let dx = 10;
    const doraLbl = makeText(t('mahjong.table.dora'), 12, MJ_PALETTE.goldBright, { bold: true });
    doraLbl.position.set(dx, curY + Math.round((doraStripH - doraLbl.height) * 0.5));
    scroll.content.addChild(doraLbl);
    dx += doraLbl.width + 8;

    for (const ind of winner.doraIndicators) {
      const spr = createTileSprite(ctx.atlas, ind, false, doraTileW);
      spr.node.position.set(dx, curY + 6);
      scroll.content.addChild(spr.node);
      dx += spr.visualW + 2;
    }

    if (winner.uraDoraIndicators.length > 0) {
      dx += 14;
      const uraLbl = makeText(t('mahjong.table.uraDora'), 12, MJ_PALETTE.cyanGlow, { bold: true });
      uraLbl.position.set(dx, curY + Math.round((doraStripH - uraLbl.height) * 0.5));
      scroll.content.addChild(uraLbl);
      dx += uraLbl.width + 8;

      for (const ind of winner.uraDoraIndicators) {
        const spr = createTileSprite(ctx.atlas, ind, false, doraTileW);
        spr.node.position.set(dx, curY + 6);
        scroll.content.addChild(spr.node);
        dx += spr.visualW + 2;
      }
    }

    curY += doraStripH + 8;

    // Yaku Breakdown Table
    const yakuCols = usableW >= 460 ? 2 : 1;
    const yakuGap = 6;
    const yakuRowH = 30;
    const yakuColW = yakuCols === 2 ? Math.floor((usableW - yakuGap) * 0.5) : usableW;

    winner.score.yaku.forEach((entry, idx) => {
      const col = yakuCols === 2 ? idx % 2 : 0;
      const row = yakuCols === 2 ? Math.floor(idx / 2) : idx;
      const yx = col * (yakuColW + yakuGap);
      const yy = curY + row * (yakuRowH + 4);

      const yBg = new Graphics();
      yBg.roundRect(yx, yy, yakuColW, yakuRowH, 7)
        .fill({ color: entry.yakuman ? 0x452014 : MJ_PALETTE.panelCard, alpha: 0.95 })
        .stroke({ color: entry.yakuman ? MJ_PALETTE.goldBright : MJ_PALETTE.goldDark, width: 1 });
      scroll.content.addChild(yBg);

      const yName = makeText(t(`mahjong.yaku.${entry.id}`), 13, MJ_PALETTE.ivory, { bold: true });
      const valStr = entry.yakuman
        ? entry.yakuman >= 3
          ? t('mahjong.result.tripleYakumanTag')
          : entry.yakuman === 2
            ? t('mahjong.result.doubleYakumanTag')
            : t('mahjong.result.yakumanTag')
        : `+${entry.han}`;
      const yVal = makeText(valStr, 13, MJ_PALETTE.goldBright, { bold: true, anchorX: 1 });
      yVal.position.set(yx + yakuColW - 10, yy + Math.round((yakuRowH - yVal.height) * 0.5));
      scroll.content.addChild(yVal);

      const maxNameW = Math.max(60, yakuColW - yVal.width - 24);
      if (yName.width > maxNameW) yName.scale.set(maxNameW / yName.width);
      yName.position.set(yx + 10, yy + Math.round((yakuRowH - yName.height) * 0.5));
      scroll.content.addChild(yName);
    });

    const yakuRows = yakuCols === 2 ? Math.ceil(winner.score.yaku.length / 2) : winner.score.yaku.length;
    curY += yakuRows * (yakuRowH + 4) + 10;
  }

  // Score Delta Table (shown for BOTH Win and Draw!)
  const seatCount = match.playerCount;
  const isDrawExhaustive = result.kind === 'draw' && result.drawKind === 'exhaustive';

  for (let s = 0; s < seatCount; s++) {
    const seat = match.seats[s];
    const isTenpai = result.tenpaiSeats.includes(s);
    const isNagashi = result.nagashiSeats.includes(s);
    const delta = result.scoreDeltas[s] ?? 0;
    const afterScore = result.scoresAfter[s] ?? seat.score;

    const showRevealedHand = isDrawExhaustive && isTenpai;
    const rowH = showRevealedHand ? 72 : 42;

    const rBg = new Graphics();
    rBg.roundRect(0, curY, usableW, rowH, 9)
      .fill({ color: delta > 0 ? 0x193326 : delta < 0 ? 0x331b1a : MJ_PALETTE.panelCard, alpha: 0.94 })
      .stroke({
        color: delta > 0 ? MJ_PALETTE.emerald : delta < 0 ? MJ_PALETTE.crimson : MJ_PALETTE.goldDark,
        width: 1.1,
      });
    scroll.content.addChild(rBg);

    const wPill = createPill(windLabel(seat.seatWind), MJ_PALETTE.goldDark, MJ_PALETTE.goldBright, {
      fontSize: 11,
      height: 22,
      padX: 7,
    });
    wPill.container.position.set(10, curY + 10);
    scroll.content.addChild(wPill.container);

    const sName = seat.isHuman
      ? t('mahjong.lobby.youLabel')
      : seat.profile
        ? characterName(seat.profile.role, seat.profile.gender)
        : windLabel(seat.seatWind);
    const nameNode = makeText(sName, 14, MJ_PALETTE.ivory, { bold: true });
    nameNode.position.set(10 + wPill.width + 8, curY + 12);
    scroll.content.addChild(nameNode);

    let tagX = nameNode.x + nameNode.width + 8;
    if (isDrawExhaustive) {
      const tpPill = createPill(
        isTenpai ? t('mahjong.table.tenpai') : t('mahjong.table.noten'),
        isTenpai ? MJ_PALETTE.emeraldDark : MJ_PALETTE.slateDark,
        isTenpai ? MJ_PALETTE.goldBright : MJ_PALETTE.muted,
        { fontSize: 10, height: 20, padX: 6 },
      );
      tpPill.container.position.set(tagX, curY + 11);
      scroll.content.addChild(tpPill.container);
      tagX += tpPill.width + 6;
    }
    if (isNagashi) {
      const ngPill = createPill(
        t('mahjong.yaku.nagashiMangan'),
        MJ_PALETTE.goldDark,
        MJ_PALETTE.goldBright,
        { borderColor: MJ_PALETTE.goldBright, fontSize: 10, height: 20, padX: 6 },
      );
      ngPill.container.position.set(tagX, curY + 11);
      scroll.content.addChild(ngPill.container);
    }

    const deltaColor = delta > 0 ? 0x62f0a0 : delta < 0 ? 0xff7b73 : MJ_PALETTE.muted;
    const deltaNode = makeText(formatSignedPoints(delta), 14, deltaColor, { bold: true, anchorX: 1 });
    deltaNode.position.set(usableW - 10, curY + 11);
    scroll.content.addChild(deltaNode);

    const scoreNode = makeText(formatPoints(afterScore), 13, MJ_PALETTE.ivorySoft, { anchorX: 1 });
    scoreNode.position.set(usableW - 10 - deltaNode.width - 14, curY + 12);
    scroll.content.addChild(scoreNode);

    if (showRevealedHand) {
      const revTileW = Math.max(16, Math.min(22, Math.floor((usableW - 24) / 15)));
      const revSorted = sortTiles(seat.hand);
      let rx = 10;
      const ry = curY + 38;
      for (const tile of revSorted) {
        const spr = createTileSprite(ctx.atlas, tile.type, tile.red, revTileW);
        spr.node.position.set(rx, ry);
        scroll.content.addChild(spr.node);
        rx += spr.visualW + 1;
      }
      for (const meld of seat.melds) {
        rx += 4;
        const strip = buildMeldStrip(ctx.atlas, meld, Math.round(revTileW * 0.92));
        strip.container.position.set(rx, ry);
        scroll.content.addChild(strip.container);
        rx += strip.width;
      }
    }

    curY += rowH + 6;
  }

  scroll.setContentHeight(curY + 6);

  // Footer CTA Button
  const btnW = Math.min(240, modal.bodyW);
  const nextBtn = createButton({
    width: btnW,
    height: 42,
    label: result.matchEndsAfterRound ? t('mahjong.result.toFinal') : t('mahjong.result.nextRound'),
    bgColor: MJ_PALETTE.gold,
    bgHoverColor: MJ_PALETTE.goldBright,
    borderColor: MJ_PALETTE.goldBright,
    textColor: MJ_PALETTE.inkDark,
    fontSize: 15,
    bold: true,
    highlightTop: true,
    onTap: opts.onAdvance,
    markDirty: ctx.markDirty,
  });
  nextBtn.position.set(
    Math.round((modal.cardW - btnW) * 0.5),
    modal.cardH - footerH + 4,
  );
  modal.card.addChild(nextBtn);

  return {
    dispose() {
      scroll.dispose();
    },
  };
}

// ============================================================================
// 4. Final Match Ranking Overlay
// ============================================================================
export function buildFinalResultOverlay(
  parent: Container,
  ctx: MahjongOverlayContext,
  opts: {
    result: MatchResult;
    settlement?: MahjongSettlementSummary | null;
    canPlayAgain?: boolean;
    playAgainDisabledLabel?: string;
    onPlayAgain: () => void;
    onBackLobby: () => void;
  },
): OverlayHandle {
  const { result } = opts;
  const modal = createModalFrame(parent, ctx, {
    maxWidth: 600,
    maxHeight: Math.min(640, ctx.height - 20),
    title: t('mahjong.result.finalTitle'),
    titleIcon: ctx.uiIcon('mahjong-trophy'),
  });

  const footerH = 58;
  const scrollH = Math.max(120, modal.bodyH - footerH);
  const scroll = createScrollContainer({
    width: modal.bodyW,
    height: scrollH,
    markDirty: ctx.markDirty,
  });
  scroll.root.position.set(modal.bodyX, modal.bodyY);
  modal.card.addChild(scroll.root);

  const usableW = modal.bodyW - 10;
  let curY = 4;

  const rankColors = [0xdba544, 0xa8b5c4, 0xb87645, 0x5c6670];

  for (const entry of result.rankings) {
    const rowH = entry.rank === 1 ? 74 : 62;
    const accent = rankColors[Math.min(rankColors.length - 1, entry.rank - 1)];

    const rBg = new Graphics();
    rBg.roundRect(0, curY, usableW, rowH, 12)
      .fill({ color: entry.rank === 1 ? 0x382a16 : MJ_PALETTE.panelCard, alpha: 0.96 })
      .stroke({ color: accent, width: entry.rank === 1 ? 2 : 1.2 });
    scroll.content.addChild(rBg);

    const rankPill = createPill(
      t('mahjong.result.rankLabel', { n: entry.rank }),
      accent,
      entry.rank <= 2 ? MJ_PALETTE.inkDark : MJ_PALETTE.ivory,
      { fontSize: 12, height: 24, padX: 8, bold: true },
    );
    rankPill.container.position.set(10, curY + Math.round((rowH - rankPill.height) * 0.5));
    scroll.content.addChild(rankPill.container);

    const avatarX = 10 + rankPill.width + 10;
    const avatarSize = rowH - 14;
    if (!entry.isHuman && entry.profile) {
      const expr: MahjongExpression =
        entry.rank === 1 ? 'happy' : entry.rank === result.rankings.length ? 'sad' : 'smile';
      const portrait = createPortraitFrame({
        size: avatarSize,
        role: entry.profile.role,
        gender: entry.profile.gender,
        expression: expr,
        portraitTexture: ctx.portraitTexture,
        shape: 'circle',
        borderColor: accent,
        borderWidth: 2,
      });
      portrait.position.set(avatarX, curY + 7);
      scroll.content.addChild(portrait);
    } else {
      const medallion = new Graphics();
      medallion
        .circle(avatarX + avatarSize * 0.5, curY + rowH * 0.5, avatarSize * 0.5)
        .fill({ color: MJ_PALETTE.goldDark })
        .stroke({ color: accent, width: 2 });
      scroll.content.addChild(medallion);
      const youGlyph = makeText(t('mahjong.lobby.youLabel'), 15, MJ_PALETTE.goldBright, {
        bold: true,
        anchorX: 0.5,
        anchorY: 0.5,
      });
      youGlyph.position.set(avatarX + avatarSize * 0.5, curY + rowH * 0.5);
      scroll.content.addChild(youGlyph);
    }

    const nameX = avatarX + avatarSize + 10;
    const nameStr = entry.isHuman
      ? t('mahjong.lobby.youLabel')
      : entry.profile
        ? characterName(entry.profile.role, entry.profile.gender)
        : t('mahjong.result.rankLabel', { n: entry.rank });
    const nameNode = makeText(nameStr, entry.rank === 1 ? 17 : 15, MJ_PALETTE.ivory, { bold: true });
    nameNode.position.set(nameX, curY + Math.round((rowH - nameNode.height) * 0.5));
    scroll.content.addChild(nameNode);

    const deltaColor = entry.delta > 0 ? 0x62f0a0 : entry.delta < 0 ? 0xff7b73 : MJ_PALETTE.muted;
    const deltaText = makeText(formatUmaDelta(entry.delta), 16, deltaColor, { bold: true, anchorX: 1 });
    deltaText.position.set(usableW - 12, curY + Math.round(rowH * 0.5 - deltaText.height - 1));
    scroll.content.addChild(deltaText);

    const ptsText = makeText(
      t('mahjong.result.pointsUnit', { n: formatPoints(entry.score) }),
      12,
      MJ_PALETTE.ivorySoft,
      { anchorX: 1 },
    );
    ptsText.position.set(usableW - 12, curY + Math.round(rowH * 0.5 + 3));
    scroll.content.addChild(ptsText);

    curY += rowH + 8;
  }

  // Coin Settlement Breakdown Block
  if (opts.settlement) {
    const st = opts.settlement;
    const rows: Array<{ label: string; value: string; color: number; bold?: boolean }> = [
      {
        label: t('mahjong.result.coinBuyIn'),
        value: t('mahjong.result.coinUnit', { amount: formatCoins(st.buyIn) }),
        color: MJ_PALETTE.ivorySoft,
      },
    ];
    if (st.payout > 0n || st.finalScore >= 0) {
      rows.push({
        label: t('mahjong.result.coinPayout'),
        value: t('mahjong.result.coinUnit', { amount: formatCoins(st.payout) }),
        color: st.payout > 0n ? 0x62f0a0 : MJ_PALETTE.ivorySoft,
      });
    }
    if (st.penaltyPaid > 0n) {
      rows.push({
        label: t('mahjong.result.coinPenalty'),
        value: t('mahjong.result.coinUnit', { amount: formatCoins(st.penaltyPaid) }),
        color: 0xff7b73,
      });
    }
    if (st.debtAdded > 0n) {
      rows.push({
        label: t('mahjong.result.coinDebtAdded'),
        value: t('mahjong.result.coinUnit', { amount: formatCoins(st.debtAdded) }),
        color: 0xff7b73,
        bold: true,
      });
    }

    const rowStep = 22;
    const blockHeaderH = 30;
    const netRowH = 28;
    const blockH = blockHeaderH + rows.length * rowStep + 10 + netRowH + 8;

    const cBg = new Graphics();
    cBg.roundRect(0, curY, usableW, blockH, 12)
      .fill({ color: MJ_PALETTE.panelBgAlt, alpha: 0.96 })
      .stroke({ color: MJ_PALETTE.gold, width: 1.4 });
    scroll.content.addChild(cBg);

    let titleX = 12;
    const coinTex = ctx.uiIcon('coin');
    if (coinTex && !coinTex.destroyed) {
      const cSpr = new Sprite({ texture: coinTex, roundPixels: true });
      cSpr.width = 16;
      cSpr.height = 16;
      cSpr.position.set(titleX, curY + 7);
      cSpr.eventMode = 'none';
      scroll.content.addChild(cSpr);
      titleX += 20;
    }
    const cTitle = makeText(t('mahjong.result.coinTitle'), 13, MJ_PALETTE.goldBright, { bold: true });
    cTitle.position.set(titleX, curY + 7);
    scroll.content.addChild(cTitle);

    let ry = curY + blockHeaderH;
    for (const row of rows) {
      const lbl = makeText(row.label, 12, MJ_PALETTE.ivorySoft, { bold: row.bold });
      const val = makeText(row.value, 12, row.color, { bold: row.bold ?? true, anchorX: 1 });
      const maxLblW = Math.max(60, usableW - val.width - 30);
      if (lbl.width > maxLblW) lbl.scale.set(maxLblW / lbl.width);
      lbl.position.set(12, ry);
      val.position.set(usableW - 12, ry);
      scroll.content.addChild(lbl);
      scroll.content.addChild(val);
      ry += rowStep;
    }

    const div = new Graphics();
    div.rect(12, ry + 2, usableW - 24, 1).fill({ color: MJ_PALETTE.goldMuted, alpha: 0.45 });
    scroll.content.addChild(div);
    ry += 9;

    const netColor = st.netCoins > 0n ? 0x62f0a0 : st.netCoins < 0n ? 0xff7b73 : MJ_PALETTE.muted;
    const netLbl = makeText(t('mahjong.result.coinNet'), 13, MJ_PALETTE.ivory, { bold: true });
    const netVal = makeText(
      t('mahjong.result.coinUnit', { amount: formatSignedCoins(st.netCoins) }),
      14,
      netColor,
      { bold: true, anchorX: 1 },
    );
    const maxNetLblW = Math.max(60, usableW - netVal.width - 30);
    if (netLbl.width > maxNetLblW) netLbl.scale.set(maxNetLblW / netLbl.width);
    netLbl.position.set(12, ry + 2);
    netVal.position.set(usableW - 12, ry + 1);
    scroll.content.addChild(netLbl);
    scroll.content.addChild(netVal);

    curY += blockH + 8;
  }

  // Winner's matchWin celebration quote if an AI won 1st place
  const winner = result.rankings[0];
  if (winner && !winner.isHuman && winner.profile) {
    const quoteStr = t(`mahjong.lines.${winner.profile.role}.${winner.profile.gender}.matchWin`);
    const quoteText = makeText(quoteStr, 13, MJ_PALETTE.bubbleInk, {
      wordWrapWidth: usableW - 28,
      bold: false,
    });
    const qBoxH = Math.max(44, Math.ceil(quoteText.height + 18));
    const qBg = new Graphics();
    qBg.roundRect(0, curY + 2, usableW, qBoxH, 10)
      .fill({ color: MJ_PALETTE.bubbleBg, alpha: 0.96 })
      .stroke({ color: MJ_PALETTE.gold, width: 1.5 });
    scroll.content.addChild(qBg);
    quoteText.position.set(14, curY + 2 + Math.round((qBoxH - quoteText.height) * 0.5));
    scroll.content.addChild(quoteText);
    curY += qBoxH + 10;
  }

  scroll.setContentHeight(curY + 4);

  // Footer buttons
  const gap = 12;
  const btnW = Math.min(180, Math.floor((modal.bodyW - gap) * 0.5));
  const totalBtnsW = btnW * 2 + gap;
  const startX = Math.round((modal.cardW - totalBtnsW) * 0.5);
  const btnY = modal.cardH - footerH + 6;

  const lobbyBtn = createButton({
    width: btnW,
    height: 42,
    label: t('mahjong.result.backLobby'),
    bgColor: MJ_PALETTE.panelCard,
    borderColor: MJ_PALETTE.goldMuted,
    textColor: MJ_PALETTE.ivory,
    fontSize: 15,
    onTap: opts.onBackLobby,
    markDirty: ctx.markDirty,
  });
  lobbyBtn.position.set(startX, btnY);
  modal.card.addChild(lobbyBtn);

  const canAgain = opts.canPlayAgain !== false;
  const againBtn = createButton({
    width: btnW,
    height: 42,
    label: canAgain
      ? t('mahjong.result.playAgain')
      : (opts.playAgainDisabledLabel ?? t('mahjong.lobby.insufficientCoins')),
    bgColor: MJ_PALETTE.gold,
    bgHoverColor: MJ_PALETTE.goldBright,
    borderColor: MJ_PALETTE.goldBright,
    textColor: MJ_PALETTE.inkDark,
    fontSize: 15,
    bold: true,
    highlightTop: true,
    disabled: !canAgain,
    onTap: opts.onPlayAgain,
    markDirty: ctx.markDirty,
  });
  againBtn.position.set(startX + btnW + gap, btnY);
  modal.card.addChild(againBtn);

  return {
    dispose() {
      scroll.dispose();
    },
  };
}

// ============================================================================
// 5. Quit Confirmation Overlay
// ============================================================================
export function buildQuitConfirmOverlay(
  parent: Container,
  ctx: MahjongOverlayContext,
  opts: {
    buyIn: bigint;
    humanScore: number;
    busy?: boolean;
    onCancel: () => void;
    onConfirm: () => void;
  },
): OverlayHandle {
  const isNegative = opts.humanScore < 0;
  const bodyStr = isNegative
    ? t('mahjong.table.quitConfirmBodyNegative', {
        buyIn: formatCoins(opts.buyIn),
        penalty: formatCoins(BigInt(-opts.humanScore)),
      })
    : t('mahjong.table.quitConfirmBody', {
        buyIn: formatCoins(opts.buyIn),
      });

  const modal = createModalFrame(parent, ctx, {
    maxWidth: 392,
    maxHeight: 248,
    title: t('mahjong.table.quitConfirmTitle'),
    onClose: opts.busy ? undefined : opts.onCancel,
    closeOnScrim: !opts.busy,
  });

  const body = makeText(bodyStr, 14, MJ_PALETTE.ivorySoft, {
    wordWrapWidth: modal.bodyW - 12,
    align: 'center',
    anchorX: 0.5,
  });
  const availBodyH = Math.max(40, modal.cardH - modal.bodyY - 64);
  if (body.height > availBodyH) {
    body.scale.set(availBodyH / body.height);
  }
  body.position.set(modal.cardW * 0.5, modal.bodyY + Math.round((availBodyH - body.height) * 0.5));
  modal.card.addChild(body);

  const gap = 12;
  const btnW = Math.min(148, Math.floor((modal.bodyW - gap) * 0.5));
  const startX = Math.round((modal.cardW - (btnW * 2 + gap)) * 0.5);
  const btnY = modal.cardH - 54;

  const cancelBtn = createButton({
    width: btnW,
    height: 40,
    label: t('common.cancel'),
    bgColor: MJ_PALETTE.panelCard,
    borderColor: MJ_PALETTE.goldMuted,
    textColor: MJ_PALETTE.ivory,
    fontSize: 14,
    disabled: opts.busy,
    onTap: opts.onCancel,
    markDirty: ctx.markDirty,
  });
  cancelBtn.position.set(startX, btnY);
  modal.card.addChild(cancelBtn);

  const okBtn = createButton({
    width: btnW,
    height: 40,
    label: t('mahjong.table.quitConfirmOk'),
    bgColor: MJ_PALETTE.crimson,
    borderColor: MJ_PALETTE.goldBright,
    textColor: MJ_PALETTE.ivory,
    fontSize: 14,
    bold: true,
    highlightTop: true,
    disabled: opts.busy,
    onTap: opts.onConfirm,
    markDirty: ctx.markDirty,
  });
  okBtn.position.set(startX + btnW + gap, btnY);
  modal.card.addChild(okBtn);

  return {
    dispose() {},
  };
}
