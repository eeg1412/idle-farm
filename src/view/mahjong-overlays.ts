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
  doraFromIndicator,
  getWaitingTiles,
  isTerminalOrHonor,
  sortTiles,
  toCounts,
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
import { drawPixelIcon, type DrawnIcon } from './drawn-icons.ts';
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
  // Warm parchment + solid layered palette (aligned with Harbor main UI)
  paper: 0xfcf2e2,
  card: 0xfffdf7,
  sand: 0xf2e4cc,
  sandTrack: 0xe8d9be,
  ink: 0x172f1b,
  inkMuted: 0x625d4c,
  warmBorder: 0xc8aa7e,
  wood: 0x4b2f1d,
  woodHeader: 0x3d2718,
  woodDark: 0x3a2416,
  emeraldBtn: 0x1f824e,
  emeraldBtnLip: 0x125431,
  goldBtn: 0xd99b26,
  softJadeBg: 0xe5f0e7,
  softGoldBg: 0xf6ead2,
  softChampBg: 0xfff2cc,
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
  fullPortraitTexture?: (role: string, gender: string) => Texture | undefined;
  playerAvatarTexture: (expression: MahjongExpression) => Texture | undefined;
  playerFullPortraitTexture: (expression?: MahjongExpression) => Texture | undefined;
  /** True once an image can no longer arrive; until then a missing full portrait is still loading. */
  fullPortraitFailed?: (role: string, gender: string) => boolean;
  playerFullPortraitFailed: () => boolean;
  /** Whether this very expression is loaded; playerAvatarTexture may answer with the smile instead. */
  playerAvatarReady: (expression: MahjongExpression) => boolean;
  /** Current round result, by winner seat: null while its full portrait loads, then its fade-in start. */
  winPortraitFades: Map<number, number | null>;
  /** Current score flow, by seat: the expression first drawn, kept until the screen ends. */
  scoreFlowExpressions: Map<number, MahjongExpression>;
  playerName: () => string;
  artTexture?: (path: string) => Texture | undefined;
  markDirty: () => void;
};

export type OverlayHandle = {
  update?(now: number): boolean;
  skipAnimation?(): boolean;
  dispose(): void;
};

type OverlaySfxKind =
  | 'select'
  | 'drawTile'
  | 'tile'
  | 'call'
  | 'riichi'
  | 'dealIn'
  | 'win'
  | 'draw'
  | 'scoreFlow'
  | 'matchEnd';

function clamp01(v: number): number {
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

function easeOutCubic(t: number): number {
  const u = 1 - clamp01(t);
  return 1 - u * u * u;
}

function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutExpo(t: number): number {
  const c = clamp01(t);
  return c >= 1 ? 1 : 1 - Math.pow(2, -10 * c);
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

function lerpBigInt(from: bigint, to: bigint, t: number): bigint {
  if (t <= 0) return from;
  if (t >= 1) return to;
  const diff = to - from;
  const scaled = BigInt(Math.round(t * 10000));
  return from + (diff * scaled) / 10000n;
}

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

export type ButtonTone = 'plain' | 'green' | 'gold' | 'danger' | 'crimson' | 'wood';

export type ButtonOptions = {
  width: number;
  height: number;
  label?: string;
  icon?: Texture;
  /** Icon drawn in code, for icons without an image file; used when `icon` is absent. */
  drawnIcon?: DrawnIcon;
  iconSize?: number;
  sealTexture?: Texture;
  skinTexture?: Texture;
  tone?: ButtonTone;
  bgColor?: number;
  bgHoverColor?: number;
  lipColor?: number;
  borderColor?: number;
  borderWidth?: number;
  innerBorderColor?: number;
  innerBorderAlpha?: number;
  textColor?: number;
  fontSize?: number;
  radius?: number;
  bold?: boolean;
  disabled?: boolean;
  highlightTop?: boolean;
  crystal?: boolean;
  metallicGold?: boolean;
  onTap?: () => void;
  markDirty?: () => void;
};

type MatteTonePalette = {
  fill: number;
  hover: number;
  lip: number;
  border: number;
  text: number;
  innerStroke: boolean;
};

const BUTTON_TONE_PALETTES: Record<ButtonTone, MatteTonePalette> = {
  plain: {
    fill: 0xfaefd9,
    hover: 0xfff5e3,
    lip: 0xe2c9a6,
    border: 0xc8aa7e,
    text: 0x172f1b,
    innerStroke: true,
  },
  gold: {
    fill: 0xffd56c,
    hover: 0xffe08a,
    lip: 0xb77919,
    border: 0xd69a24,
    text: 0x172f1b,
    innerStroke: true,
  },
  green: {
    fill: 0x297b34,
    hover: 0x318c3d,
    lip: 0x205e28,
    border: 0x226328,
    text: 0xfffdf7,
    innerStroke: false,
  },
  danger: {
    fill: 0xf5ddce,
    hover: 0xfbe7da,
    lip: 0xd8b19a,
    border: 0xc88e72,
    text: 0xa03221,
    innerStroke: true,
  },
  crimson: {
    fill: 0xc43129,
    hover: 0xd63b32,
    lip: 0x871d18,
    border: 0x99231d,
    text: 0xfffdf7,
    innerStroke: false,
  },
  wood: {
    fill: 0x5c3e28,
    hover: 0x6e4b31,
    lip: 0x3a2416,
    border: 0x4b2f1d,
    text: 0xfffdf7,
    innerStroke: false,
  },
};

const DISABLED_TONE: MatteTonePalette = {
  fill: 0xede5d7,
  hover: 0xede5d7,
  lip: 0xd6cbb8,
  border: 0xc8beac,
  text: 0x8c8475,
  innerStroke: false,
};

export function drawGoldCornerOrnaments(
  gfx: Graphics,
  x: number,
  y: number,
  w: number,
  h: number,
  arm = 9,
  color: number = MJ_PALETTE.goldBright,
  alpha = 0.82,
): void {
  const inset = 5;
  const x0 = x + inset;
  const y0 = y + inset;
  const x1 = x + w - inset;
  const y1 = y + h - inset;
  const a = Math.min(arm, Math.floor(Math.min(w, h) * 0.22));
  if (a < 3) return;
  gfx
    .moveTo(x0, y0 + a).lineTo(x0, y0).lineTo(x0 + a, y0)
    .moveTo(x1 - a, y0).lineTo(x1, y0).lineTo(x1, y0 + a)
    .moveTo(x0, y1 - a).lineTo(x0, y1).lineTo(x0 + a, y1)
    .moveTo(x1 - a, y1).lineTo(x1, y1).lineTo(x1, y1 - a)
    .stroke({ color, width: 1.4, alpha });
}

export function createButton(opts: ButtonOptions): Container {
  const root = new Container();
  const radius = opts.radius ?? 11;
  const disabled = Boolean(opts.disabled);
  const hasSkin = Boolean(opts.skinTexture && !opts.skinTexture.destroyed);
  const isCrystal = Boolean(opts.crystal && !hasSkin);
  const isMetallicGold = Boolean(opts.metallicGold && !hasSkin && !isCrystal);
  const hasSeal = Boolean(opts.sealTexture && !opts.sealTexture.destroyed && !hasSkin && !isCrystal);

  const preset = opts.tone ? BUTTON_TONE_PALETTES[opts.tone] : undefined;
  const baseFill = preset
    ? preset.fill
    : (opts.bgColor ?? (isMetallicGold ? 0xc48b2c : BUTTON_TONE_PALETTES.plain.fill));
  const baseHover = preset
    ? preset.hover
    : (opts.bgHoverColor ?? brightenColor(baseFill, 0.10));
  const baseLip =
    opts.lipColor !== undefined
      ? opts.lipColor
      : preset
        ? preset.lip
        : isMetallicGold
          ? 0x6e4a14
          : darkenColor(baseFill, 0.28);
  const baseBorder =
    opts.borderColor !== undefined
      ? opts.borderColor
      : preset
        ? preset.border
        : isMetallicGold
          ? 0xf2cb6c
          : darkenColor(baseFill, 0.20);
  const strokeWidth = opts.borderWidth ?? 1.5;
  const textColor =
    disabled && !hasSkin
      ? isCrystal
        ? 0x9b8e7b
        : DISABLED_TONE.text
      : opts.textColor !== undefined
        ? opts.textColor
        : preset
          ? preset.text
          : isMetallicGold
            ? MJ_PALETTE.inkDark
            : opts.bgColor !== undefined
              ? MJ_PALETTE.ivory
              : BUTTON_TONE_PALETTES.plain.text;
  const hasInnerStroke =
    !disabled &&
    !isCrystal &&
    (opts.innerBorderColor !== undefined || (preset ? preset.innerStroke : opts.bgColor === undefined && !isMetallicGold));
  const innerStrokeColor = opts.innerBorderColor ?? 0xfff5db;
  const innerStrokeAlpha = opts.innerBorderAlpha ?? 0.85;

  const lipOffset = opts.height < 22 ? 1.5 : 2.5;
  const bodyH = hasSkin || isCrystal ? opts.height : Math.max(8, opts.height - lipOffset);

  let bg: Graphics | null = null;
  let skinSpr: Sprite | null = null;
  let sealSpr: Sprite | null = null;
  let borderGfx: Graphics | null = null;
  if (hasSkin && opts.skinTexture) {
    skinSpr = new Sprite({ texture: opts.skinTexture, roundPixels: true });
    skinSpr.width = opts.width;
    skinSpr.height = opts.height;
    skinSpr.eventMode = 'none';
    root.addChild(skinSpr);
  } else {
    bg = new Graphics();
    root.addChild(bg);
    if (hasSeal && opts.sealTexture) {
      sealSpr = new Sprite({ texture: opts.sealTexture, roundPixels: true });
      sealSpr.width = Math.max(4, opts.width - 2);
      sealSpr.height = Math.max(4, Math.min(bodyH - 2, opts.height - 4));
      sealSpr.x = Math.round((opts.width - sealSpr.width) * 0.5);
      sealSpr.eventMode = 'none';
      root.addChild(sealSpr);
      borderGfx = new Graphics();
      borderGfx.eventMode = 'none';
      root.addChild(borderGfx);
    }
  }

  let hovered = false;
  let pressed = false;

  const content = new Container();
  content.eventMode = 'none';
  if (hasSkin && disabled) {
    content.alpha = 0.65;
  }
  root.addChild(content);

  const drawBg = () => {
    if (skinSpr) {
      const pressY = pressed && !disabled ? 2 : 0;
      skinSpr.y = pressY;
      skinSpr.alpha = disabled ? 0.50 : 1;
      skinSpr.tint = disabled
        ? 0xa6a098
        : pressed
          ? 0xe8e0d5
          : hovered
            ? 0xffffff
            : 0xfaf7f2;
      content.y = pressY;
      return;
    }
    if (!bg) return;
    bg.clear();
    if (borderGfx) borderGfx.clear();
    if (isCrystal) {
      const fill = disabled
        ? 0x352c24
        : pressed
          ? darkenColor(baseFill, 0.08)
          : hovered
            ? baseHover
            : baseFill;
      const strokeCol = disabled ? 0x5c4c3a : baseBorder;
      const pressY = pressed && !disabled ? 1 : 0;

      // Dark translucent drop shadow
      bg.roundRect(0, 2, opts.width, Math.max(8, opts.height - 1), radius)
        .fill({ color: 0x050302, alpha: 0.36 });
      // Crystal body with thin gold line border
      bg.roundRect(0, pressY, opts.width, Math.max(8, opts.height - 1), radius)
        .fill({ color: fill, alpha: disabled ? 0.82 : 0.96 })
        .stroke({ color: strokeCol, width: strokeWidth, alpha: disabled ? 0.72 : 0.96 });
      // Top translucent white crystal reflection band
      if (!disabled && opts.width > 8 && opts.height > 10) {
        const glossH = Math.max(4, Math.round(opts.height * 0.42));
        bg.roundRect(2, pressY + 2, opts.width - 4, glossH, Math.max(2, radius - 2))
          .fill({ color: 0xffffff, alpha: opts.highlightTop ? 0.22 : 0.14 });
      }
      content.y = pressY;
      return;
    }
    const fill = disabled
      ? DISABLED_TONE.fill
      : pressed
        ? darkenColor(baseFill, 0.07)
        : hovered
          ? baseHover
          : baseFill;
    const lipCol = disabled ? DISABLED_TONE.lip : baseLip;
    const strokeCol = disabled ? DISABLED_TONE.border : baseBorder;
    const pressY = pressed && !disabled ? lipOffset : 0;

    // 1. Solid matte 3D bottom lip
    bg.roundRect(0, lipOffset, opts.width, Math.max(8, opts.height - lipOffset), radius)
      .fill({ color: lipCol, alpha: 1 });

    // 2. Solid matte main button face
    if (isMetallicGold && !disabled) {
      // Brushed warm-gold layered solid metallic finish (no translucent white glass strip)
      const lowerBronze = darkenColor(fill, 0.08);
      const upperWarmGold = brightenColor(fill, 0.22);
      const splitH = Math.max(6, Math.round(bodyH * 0.54));
      bg.roundRect(0, pressY, opts.width, bodyH, radius)
        .fill({ color: lowerBronze, alpha: 1 });
      bg.roundRect(1, pressY + 1, Math.max(2, opts.width - 2), splitH, Math.max(2, radius - 1))
        .fill({ color: upperWarmGold, alpha: 1 });
      // Subtle top brushed-gold edge highlight hairline
      const lineInset = Math.min(radius, Math.floor(opts.width * 0.25));
      if (opts.width - lineInset * 2 > 4) {
        bg.moveTo(lineInset, pressY + 1.5)
          .lineTo(opts.width - lineInset, pressY + 1.5)
          .stroke({ color: 0xffe69c, width: 1.1, alpha: 0.62 });
      }
    } else {
      bg.roundRect(0, pressY, opts.width, bodyH, radius)
        .fill({ color: fill, alpha: 1 });
    }

    // 3. Optional centered filigree seal texture overlay above matte face
    if (sealSpr) {
      sealSpr.y = pressY + Math.round((bodyH - sealSpr.height) * 0.5);
      sealSpr.alpha = disabled ? 0.16 : hovered ? 0.42 : 0.38;
    }

    // 4. Crisp outer stroke + optional subtle inner slot stroke (drawn above sealSpr when present)
    const strokeTarget = borderGfx ?? bg;
    strokeTarget
      .roundRect(0, pressY, opts.width, bodyH, radius)
      .stroke({ color: strokeCol, width: strokeWidth });
    if (hasInnerStroke && opts.width > 6 && bodyH > 6) {
      strokeTarget
        .roundRect(
          1.5,
          pressY + 1,
          Math.max(2, opts.width - 3),
          Math.max(2, bodyH - 2),
          Math.max(2, radius - 1),
        )
        .stroke({ color: innerStrokeColor, width: 1, alpha: innerStrokeAlpha });
    }

    content.y = pressY;
  };
  drawBg();

  let totalW = 0;
  const gap = 5;
  let iconSprite: Sprite | null = null;
  let labelText: Text | null = null;

  if (opts.icon && !opts.icon.destroyed) {
    const iconSize = opts.iconSize ?? Math.min(20, Math.round(bodyH * 0.62));
    iconSprite = new Sprite({ texture: opts.icon, roundPixels: true });
    iconSprite.width = iconSize;
    iconSprite.height = iconSize;
    iconSprite.eventMode = 'none';
    content.addChild(iconSprite);
    totalW += iconSize;
  }
  const drawnIconSize = opts.drawnIcon && !iconSprite
    ? (opts.iconSize ?? Math.min(20, Math.round(bodyH * 0.62)))
    : 0;
  totalW += drawnIconSize;

  if (opts.label) {
    const fontSize = opts.fontSize ?? 14;
    labelText = makeText(opts.label, fontSize, textColor, {
      bold: opts.bold ?? true,
    });
    const maxTextW = Math.max(20, opts.width - 14 - (iconSprite ? iconSprite.width + gap : drawnIconSize ? drawnIconSize + gap : 0));
    if (labelText.width > maxTextW) {
      const scale = maxTextW / labelText.width;
      labelText.scale.set(scale);
    }
    content.addChild(labelText);
    if (iconSprite || drawnIconSize) totalW += gap;
    totalW += labelText.width;
  }

  let curX = Math.round((opts.width - totalW) * 0.5);
  if (iconSprite) {
    iconSprite.position.set(curX, Math.round((bodyH - iconSprite.height) * 0.5));
    curX += iconSprite.width + gap;
  } else if (drawnIconSize) {
    drawPixelIcon(content, opts.drawnIcon, curX, (bodyH - drawnIconSize) * 0.5, drawnIconSize, drawnIconSize);
    curX += drawnIconSize + gap;
  }
  if (labelText) {
    labelText.position.set(curX, Math.round((bodyH - labelText.height) * 0.5));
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

export function createHalfBodyPortrait(opts: {
  width: number;
  height: number;
  role: string;
  gender: string;
  expression: MahjongExpression;
  portraitTexture: (role: string, gender: string, expression: string) => Texture | undefined;
  topRadius?: number;
}): Container {
  const { width, height, role, gender, expression } = opts;
  const r = opts.topRadius ?? 12;
  const root = new Container();
  root.eventMode = 'none';

  const mask = new Graphics();
  // Rounded top corners, flat bottom edge flush with the pastel band bottom
  mask
    .moveTo(0, r)
    .quadraticCurveTo(0, 0, r, 0)
    .lineTo(width - r, 0)
    .quadraticCurveTo(width, 0, width, r)
    .lineTo(width, height)
    .lineTo(0, height)
    .closePath()
    .fill({ color: 0xffffff });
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
    // Show full uncropped bust & headwear cleanly standing on the bottom edge of the band
    const scale = (height * (isMaleRobot ? 1.16 : 1.06)) / Math.max(1, srcH);
    sprite.width = Math.round(srcW * scale);
    sprite.height = Math.round(srcH * scale);
    sprite.x = Math.round(width * 0.5 - faceX * scale);
    sprite.y = Math.round(height - sprite.height + (isMaleRobot ? height * 0.08 : height * 0.02));
    clipped.addChild(sprite);
  } else {
    const initial = characterName(role, gender).slice(0, 1);
    const fallback = makeText(initial, Math.max(18, Math.round(height * 0.36)), MJ_PALETTE.wood, {
      bold: true,
      anchorX: 0.5,
      anchorY: 0.5,
    });
    fallback.position.set(width * 0.5, height * 0.54);
    clipped.addChild(fallback);
  }

  return root;
}

export type PlayerAvatarFrameOptions = {
  size: number;
  playerAvatarTexture: (expression: MahjongExpression) => Texture | undefined;
  expression?: MahjongExpression;
  playerName?: string;
  shape?: 'circle' | 'rounded';
  borderColor?: number;
  borderWidth?: number;
  bgColor?: number;
};

export function createPlayerAvatarFrame(opts: PlayerAvatarFrameOptions): Container {
  const { size } = opts;
  const shape = opts.shape ?? 'rounded';
  const radius = Math.round(size * 0.22);
  const bw = opts.borderWidth ?? 2;
  const borderCol = opts.borderColor ?? MJ_PALETTE.gold;
  const root = new Container();
  root.eventMode = 'none';

  const rawTex = opts.playerAvatarTexture(opts.expression ?? 'smile');
  const tex = rawTex && !rawTex.destroyed ? rawTex : undefined;

  const bg = new Graphics();
  if (shape === 'circle') {
    bg.circle(size * 0.5, size * 0.5, size * 0.5)
      .fill({ color: opts.bgColor ?? 0x2b221a, alpha: 0.95 });
  } else {
    bg.roundRect(0, 0, size, size, radius)
      .fill({ color: opts.bgColor ?? 0x2b221a, alpha: 0.95 });
  }
  root.addChild(bg);

  const mask = new Graphics();
  const maskInset = bw > 0 ? 1 : 0;
  if (shape === 'circle') {
    mask.circle(size * 0.5, size * 0.5, Math.max(2, size * 0.5 - maskInset)).fill({ color: 0xffffff });
  } else {
    mask
      .roundRect(
        maskInset,
        maskInset,
        Math.max(2, size - maskInset * 2),
        Math.max(2, size - maskInset * 2),
        Math.max(2, radius - maskInset),
      )
      .fill({ color: 0xffffff });
  }
  root.addChild(mask);

  const clipped = new Container();
  clipped.eventMode = 'none';
  clipped.mask = mask;
  root.addChild(clipped);

  if (tex && !tex.destroyed) {
    const spr = new Sprite({ texture: tex, roundPixels: true });
    spr.eventMode = 'none';
    spr.width = size;
    spr.height = size;
    spr.position.set(0, 0);
    clipped.addChild(spr);
  } else {
    const initial = (opts.playerName || t('mahjong.lobby.youLabel')).slice(0, 1);
    const fallback = makeText(initial, Math.max(12, Math.round(size * 0.44)), MJ_PALETTE.goldBright, {
      bold: true,
      anchorX: 0.5,
      anchorY: 0.5,
    });
    fallback.position.set(size * 0.5, size * 0.5);
    clipped.addChild(fallback);
  }

  // Single crisp frame matching opponent createPortraitFrame (no double nested rings)
  if (bw > 0) {
    const border = new Graphics();
    if (shape === 'circle') {
      border
        .circle(size * 0.5, size * 0.5, Math.max(2, size * 0.5 - bw * 0.5))
        .stroke({ color: borderCol, width: bw });
    } else {
      border
        .roundRect(bw * 0.5, bw * 0.5, size - bw, size - bw, radius)
        .stroke({ color: borderCol, width: bw });
    }
    root.addChild(border);
  }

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

export type DoraShimmerHandle = {
  update(now: number): void;
};

export function attachDoraShimmer(
  parent: Container,
  x: number,
  y: number,
  width: number,
  height: number,
  phaseOffset = 0,
): DoraShimmerHandle {
  const root = new Container();
  root.position.set(x, y);
  root.eventMode = 'none';
  parent.addChild(root);

  const radius = Math.max(2, width * 0.1);
  const mask = new Graphics();
  mask.roundRect(0, 0, width, height, radius).fill({ color: 0xffffff });
  mask.eventMode = 'none';
  root.addChild(mask);

  const clipped = new Container();
  clipped.eventMode = 'none';
  clipped.mask = mask;
  root.addChild(clipped);

  // 1. Subtle warm-gold breathing rim highlight
  const rimWidth = Math.max(1, Math.min(2.2, width * 0.048));
  const rimInset = rimWidth * 0.5;
  const borderGfx = new Graphics();
  borderGfx.eventMode = 'none';
  borderGfx
    .roundRect(
      rimInset,
      rimInset,
      Math.max(1, width - rimWidth),
      Math.max(1, height - rimWidth),
      Math.max(1.5, radius - rimInset * 0.5),
    )
    .stroke({ color: MJ_PALETTE.goldBright, width: rimWidth, alpha: 1 });
  clipped.addChild(borderGfx);

  // 2. Diagonal 32-degree dual-layer sheen sweep (wide warm gold + thin bright white core)
  const hPad = height + 8;
  const skewDx = hPad * 0.62487; // tan(32 deg)
  const outerHalfW = Math.max(3.6, width * 0.23);
  const innerHalfW = Math.max(1.3, width * 0.085);
  const sheenGfx = new Graphics();
  sheenGfx.eventMode = 'none';
  sheenGfx
    .poly(
      [
        -outerHalfW + skewDx * 0.5, -4,
        outerHalfW + skewDx * 0.5, -4,
        outerHalfW - skewDx * 0.5, height + 4,
        -outerHalfW - skewDx * 0.5, height + 4,
      ],
      true,
    )
    .fill({ color: MJ_PALETTE.goldBright, alpha: 0.30 });
  sheenGfx
    .poly(
      [
        -innerHalfW + skewDx * 0.5, -4,
        innerHalfW + skewDx * 0.5, -4,
        innerHalfW - skewDx * 0.5, height + 4,
        -innerHalfW - skewDx * 0.5, height + 4,
      ],
      true,
    )
    .fill({ color: 0xffffff, alpha: 0.54 });
  sheenGfx.alpha = 0;
  clipped.addChild(sheenGfx);

  const sweepStartX = -skewDx * 0.5 - outerHalfW - 4;
  const sweepEndX = width + skewDx * 0.5 + outerHalfW + 4;
  const sweepSpan = sweepEndX - sweepStartX;
  const periodSec = 2.4;
  const sweepFrac = 0.44;
  const phaseSec = phaseOffset;

  const update = (now: number): void => {
    if (root.destroyed) return;
    const tSec = now * 0.001 + phaseSec;

    // Gentle warm-gold rim breathing
    borderGfx.alpha = 0.22 + 0.22 * (0.5 + 0.5 * Math.sin(tSec * 2.5));

    // Smooth diagonal sheen pass every ~2.4s
    const cyclePos = ((tSec % periodSec) + periodSec) % periodSec;
    const norm = cyclePos / periodSec;
    if (norm < sweepFrac) {
      const p = norm / sweepFrac;
      const eased = p * p * (3 - 2 * p);
      sheenGfx.x = sweepStartX + eased * sweepSpan;
      sheenGfx.alpha = Math.sin(p * Math.PI);
    } else {
      sheenGfx.alpha = 0;
    }
  };

  update(performance.now());
  return { update };
}

export function buildMeldStrip(
  atlas: MahjongTileAtlas,
  meld: Meld,
  tileW: number,
  highlightType?: TileType | null,
  isDora?: (tile: TileInstance) => boolean,
  shimmerOut?: DoraShimmerHandle[],
  shimmerPhase?: { count: number },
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
      if (isDora && shimmerOut && isDora(tile)) {
        const phase = (shimmerPhase ? shimmerPhase.count++ : shimmerOut.length) * 0.18;
        shimmerOut.push(attachDoraShimmer(root, curX, tileH - visualH, visualW, visualH, phase));
      }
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
      if (!isFaceDown && isDora && shimmerOut && isDora(tile)) {
        const phase = (shimmerPhase ? shimmerPhase.count++ : shimmerOut.length) * 0.18;
        shimmerOut.push(attachDoraShimmer(root, curX, 0, visualW, visualH, phase));
      }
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
  update(now: number): boolean;
  dispose(): void;
};

export function createScrollContainer(opts: {
  width: number;
  height: number;
  initialScroll?: number;
  onScrollChange?: (y: number) => void;
  onBackgroundTap?: () => void;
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

  const thumb = new Graphics();
  thumb.visible = false;
  thumb.eventMode = 'none';
  thumb.cursor = 'ns-resize';
  root.addChild(thumb);

  let contentHeight = height;
  let scrollY = Math.max(0, opts.initialScroll ?? 0);
  let thumbH = 22;
  let thumbRange = 1;
  let thumbHover = false;
  let scrollActivity = performance.now();
  let drag: {
    pointerId: number;
    startY: number;
    at: number;
    thumb: boolean;
    lastScroll: number;
    lastTime: number;
    velocity: number;
  } | null = null;
  let didDrag = false;
  let lastWasDrag = false;
  let coast: { velocity: number; lastTime: number } | null = null;

  const clampScroll = (next: number): number => {
    const maxScroll = Math.max(0, contentHeight - height);
    return Math.max(0, Math.min(maxScroll, next));
  };

  const updateThumbAlpha = (now: number): boolean => {
    if (!thumb.visible) return false;
    const idle = clamp01((now - scrollActivity - 550) / 520);
    const alpha = (drag?.thumb || thumbHover) ? 0.72 : 0.56 - 0.32 * idle;
    if (thumb.alpha !== alpha) {
      thumb.alpha = alpha;
      return true;
    }
    return false;
  };

  const renderScrollbar = () => {
    const maxScroll = Math.max(0, contentHeight - height);
    if (maxScroll <= 0) {
      thumb.visible = false;
      thumb.eventMode = 'none';
      thumb.clear();
      return;
    }
    thumbH = Math.max(22, Math.round((height * height) / contentHeight));
    thumbRange = Math.max(1, height - thumbH);
    thumb.clear();
    thumb.roundRect(width - 5, 0, 5, thumbH, 2.5).fill({ color: MJ_PALETTE.gold });
    thumb.hitArea = new Rectangle(width - 14, 0, 14, thumbH);
    thumb.visible = true;
    thumb.eventMode = 'static';
    thumb.y = thumbRange * (scrollY / maxScroll);
    updateThumbAlpha(performance.now());
  };

  const applyScroll = (next: number, active = true) => {
    const clamped = clampScroll(next);
    const changed = Math.abs(clamped - scrollY) > 0.25;
    scrollY = clamped;
    content.y = -Math.round(scrollY);
    const maxScroll = Math.max(0, contentHeight - height);
    if (maxScroll > 0 && thumb.visible) {
      thumb.y = thumbRange * (scrollY / maxScroll);
    }
    const now = performance.now();
    if (active) scrollActivity = now;
    const alphaChanged = updateThumbAlpha(now);
    if (changed) {
      opts.onScrollChange?.(scrollY);
      opts.markDirty();
    } else if (alphaChanged) {
      opts.markDirty();
    }
  };

  const beginDrag = (ev: FederatedPointerEvent, isThumb: boolean) => {
    const maxScroll = Math.max(0, contentHeight - height);
    if (maxScroll <= 0 || !ev.isPrimary || ev.button !== 0) return;
    coast = null;
    didDrag = false;
    lastWasDrag = false;
    content.interactiveChildren = true;
    const now = performance.now();
    drag = {
      pointerId: ev.pointerId,
      startY: root.toLocal(ev.global).y,
      at: scrollY,
      thumb: isThumb,
      lastScroll: scrollY,
      lastTime: now,
      velocity: 0,
    };
    scrollActivity = now;
    if (updateThumbAlpha(now)) opts.markDirty();
  };

  const onThumbDown = (ev: FederatedPointerEvent) => {
    if (!ev.isPrimary || ev.button !== 0) return;
    ev.stopPropagation();
    beginDrag(ev, true);
  };

  const onThumbOver = () => {
    thumbHover = true;
    if (updateThumbAlpha(performance.now())) opts.markDirty();
  };

  const onThumbOut = () => {
    thumbHover = false;
    if (updateThumbAlpha(performance.now())) opts.markDirty();
  };

  const onThumbTap = (ev: FederatedPointerEvent) => {
    ev.stopPropagation();
  };

  const onWheel = (ev: FederatedWheelEvent) => {
    if (contentHeight <= height) return;
    ev.stopPropagation();
    coast = null;
    const unit = ev.deltaMode === 1 ? 18 : ev.deltaMode === 2 ? height : 1;
    applyScroll(scrollY + ev.deltaY * unit, true);
  };

  const onPointerDown = (ev: FederatedPointerEvent) => {
    coast = null;
    beginDrag(ev, false);
  };

  const onGlobalMove = (ev: FederatedPointerEvent) => {
    if (!drag || ev.pointerId !== drag.pointerId) return;
    const maxScroll = Math.max(0, contentHeight - height);
    if (maxScroll <= 0) return;
    const distance = root.toLocal(ev.global).y - drag.startY;
    if (!didDrag && Math.abs(distance) > (drag.thumb ? 0 : 7)) {
      didDrag = true;
      content.interactiveChildren = false;
    }
    if (!didDrag) return;
    const ratio = drag.thumb ? maxScroll / thumbRange : -1;
    applyScroll(drag.at + distance * ratio, true);
    const now = performance.now();
    const instantaneous = (scrollY - drag.lastScroll) / Math.max(10, now - drag.lastTime);
    drag.velocity = Math.max(-2.6, Math.min(2.6, drag.velocity * 0.28 + instantaneous * 0.72));
    drag.lastScroll = scrollY;
    drag.lastTime = now;
  };

  const endDrag = (ev: FederatedPointerEvent, cancelled: boolean) => {
    if (!drag || ev.pointerId !== drag.pointerId) return;
    const wasDragging = didDrag;
    const wasThumb = drag.thumb;
    const now = performance.now();
    if (
      wasDragging &&
      !wasThumb &&
      !cancelled &&
      now - drag.lastTime < 95 &&
      Math.abs(drag.velocity) > 0.06
    ) {
      coast = { velocity: drag.velocity, lastTime: now };
    }
    lastWasDrag = wasDragging;
    drag = null;
    didDrag = false;
    if (updateThumbAlpha(now)) opts.markDirty();
    if (wasDragging) {
      queueMicrotask(() => {
        if (!content.destroyed) content.interactiveChildren = true;
      });
    }
  };

  const onPointerUp = (ev: FederatedPointerEvent) => endDrag(ev, false);
  const onPointerCancel = (ev: FederatedPointerEvent) => endDrag(ev, true);

  const onPointerTap = (ev: FederatedPointerEvent) => {
    if (lastWasDrag) {
      lastWasDrag = false;
      ev.stopPropagation();
      return;
    }
    if (opts.onBackgroundTap) {
      ev.stopPropagation();
      opts.onBackgroundTap();
    }
  };

  thumb.on('pointerdown', onThumbDown);
  thumb.on('pointerover', onThumbOver);
  thumb.on('pointerout', onThumbOut);
  thumb.on('pointertap', onThumbTap);

  root.on('wheel', onWheel);
  root.on('pointerdown', onPointerDown);
  root.on('globalpointermove', onGlobalMove);
  root.on('pointerup', onPointerUp);
  root.on('pointerupoutside', onPointerUp);
  root.on('pointercancel', onPointerCancel);
  root.on('pointertap', onPointerTap);

  return {
    root,
    content,
    setContentHeight(h: number) {
      contentHeight = Math.max(height, h);
      renderScrollbar();
      applyScroll(scrollY, false);
    },
    setScroll(y: number) {
      coast = null;
      applyScroll(y, true);
    },
    getScroll() {
      return scrollY;
    },
    update(now: number): boolean {
      let dirty = false;
      if (coast) {
        const maxScroll = Math.max(0, contentHeight - height);
        if (maxScroll <= 0) {
          coast = null;
        } else {
          const elapsed = Math.min(40, Math.max(0, now - coast.lastTime));
          coast.lastTime = now;
          const next = scrollY + coast.velocity * elapsed;
          applyScroll(next, true);
          coast.velocity *= Math.exp(-elapsed / 165);
          if (next <= 0 || next >= maxScroll || Math.abs(coast.velocity) < 0.03) {
            coast = null;
          }
          dirty = true;
        }
      }
      if (updateThumbAlpha(now)) {
        dirty = true;
      }
      return dirty;
    },
    dispose() {
      drag = null;
      coast = null;
      thumb.off('pointerdown', onThumbDown);
      thumb.off('pointerover', onThumbOver);
      thumb.off('pointerout', onThumbOut);
      thumb.off('pointertap', onThumbTap);
      root.off('wheel', onWheel);
      root.off('pointerdown', onPointerDown);
      root.off('globalpointermove', onGlobalMove);
      root.off('pointerup', onPointerUp);
      root.off('pointerupoutside', onPointerUp);
      root.off('pointercancel', onPointerCancel);
      root.off('pointertap', onPointerTap);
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
    onBackgroundTap?: () => void;
  },
): {
  scrim: Graphics;
  card: Container;
  titleIconNode?: Sprite;
  headerH: number;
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
  scrim.rect(0, 0, ctx.width, ctx.height).fill({ color: 0x090604, alpha: 0.70 });
  scrim.eventMode = 'static';
  scrim.hitArea = new Rectangle(0, 0, ctx.width, ctx.height);
  scrim.on('pointertap', (ev: FederatedPointerEvent) => {
    ev.stopPropagation();
    if (opts.onBackgroundTap) {
      opts.onBackgroundTap();
    } else if (opts.closeOnScrim && opts.onClose) {
      opts.onClose();
    }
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
  card.on('pointertap', (ev: FederatedPointerEvent) => {
    ev.stopPropagation();
    opts.onBackgroundTap?.();
  });
  parent.addChild(card);

  const headerH = 52;
  const bg = new Graphics();
  // Deep layered drop shadow
  bg.roundRect(-2, 6, cardW + 4, cardH + 2, 18).fill({ color: 0x050302, alpha: 0.56 });
  // Dark walnut main panel + bronze-gold outer border
  bg.roundRect(0, 0, cardW, cardH, 16)
    .fill({ color: 0x221711, alpha: 1 })
    .stroke({ color: 0xa8854c, width: 2, alpha: 1 });
  // Darker walnut lacquer header band (rounded top, flat bottom)
  bg.roundRect(2, 2, cardW - 4, headerH - 2, 14).fill({ color: 0x180f0a, alpha: 1 });
  bg.rect(2, headerH - 14, cardW - 4, 14).fill({ color: 0x180f0a, alpha: 1 });
  // Bronze divider under header
  bg.rect(2, headerH, cardW - 4, 1.4).fill({ color: 0x9c7b43, alpha: 0.80 });
  // 4px inset thin bronze inner frame
  bg.roundRect(4, 4, cardW - 8, cardH - 8, 12)
    .stroke({ color: 0xcdaa72, width: 1, alpha: 0.25 });
  // Four corner bronze rivets matching lobby panels
  const rivetInset = 8;
  const rivetPts: Array<[number, number]> = [
    [rivetInset, rivetInset],
    [cardW - rivetInset, rivetInset],
    [rivetInset, cardH - rivetInset],
    [cardW - rivetInset, cardH - rivetInset],
  ];
  for (let i = 0; i < rivetPts.length; i++) {
    const [rx, ry] = rivetPts[i];
    bg.circle(rx, ry, 2.0).fill({ color: 0xcdaa72, alpha: 0.72 });
  }
  card.addChild(bg);

  let titleX = 16;
  let titleIconNode: Sprite | undefined;
  if (opts.titleIcon && !opts.titleIcon.destroyed) {
    const ic = new Sprite({ texture: opts.titleIcon, roundPixels: true });
    ic.anchor.set(0.5, 0.5);
    ic.width = 22;
    ic.height = 22;
    ic.position.set(titleX + 11, Math.round(headerH * 0.5));
    ic.eventMode = 'none';
    card.addChild(ic);
    titleIconNode = ic;
    titleX += 28;
  }

  const titleNode = makeText(opts.title, cardW < 360 ? 16 : 18, MJ_PALETTE.goldBright, {
    bold: true,
    strokeColor: 0x140c06,
    strokeWidth: 2,
  });
  const closeReserve = opts.onClose ? 56 : 16;
  const maxTitleW = Math.max(80, cardW - titleX - closeReserve);
  if (titleNode.width > maxTitleW) {
    titleNode.scale.set(maxTitleW / titleNode.width);
  }
  titleNode.position.set(titleX, Math.round((headerH - titleNode.height) * 0.5));
  card.addChild(titleNode);

  if (opts.subtitlePill) {
    const pill = createPill(opts.subtitlePill, 0x15422e, 0xf5e2a6, {
      borderColor: 0x3f7a5c,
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
      width: 36,
      height: 34,
      drawnIcon: { kind: 'close', color: 0xfff5e4 },
      iconSize: 18,
      bgColor: 0x453528,
      bgHoverColor: 0x584434,
      lipColor: 0x1a110b,
      borderColor: 0x9e7d4b,
      radius: 10,
      onTap: opts.onClose,
      markDirty: ctx.markDirty,
    });
    closeBtn.position.set(cardW - 48, Math.round((headerH - 34) * 0.5));
    card.addChild(closeBtn);
  }

  return {
    scrim,
    card,
    titleIconNode,
    headerH,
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
    width: modal.cardW - 12,
    height: modal.bodyH,
    initialScroll: opts.initialScroll,
    onScrollChange: opts.onScrollChange,
    markDirty: ctx.markDirty,
  });
  scroll.root.position.set(6, modal.bodyY);
  modal.card.addChild(scroll.root);

  const cols = modal.bodyW >= 620 ? 3 : modal.bodyW >= 400 ? 2 : 1;
  const gap = 10;
  const padX = 6;
  const itemW = Math.floor((modal.bodyW - gap * (cols - 1)) / cols);
  const gridW = cols * itemW + (cols - 1) * gap;
  const startX = padX + Math.floor((modal.bodyW - gridW) * 0.5);
  const itemH = cols === 1 ? 76 : 92;

  opts.characters.forEach((profile, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    const x = startX + col * (itemW + gap);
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
        ? 0x3a2a19
        : isSeatedOther
          ? 0x1b130e
          : hovered
            ? 0x38281d
            : 0x2b1e16;
      // Soft grounded card shadow
      if (!isSeatedOther) {
        cardBg
          .roundRect(0, 2.5, itemW, itemH, 12)
          .fill({ color: 0x050302, alpha: hovered ? 0.36 : 0.24 });
      }
      cardBg
        .roundRect(0, 0, itemW, itemH, 12)
        .fill({ color: fill, alpha: isSeatedOther ? 0.82 : 0.98 });
      if (isCurrent) {
        cardBg.stroke({ color: MJ_PALETTE.goldBright, width: 2, alpha: 0.96 });
      } else if (isSeatedOther) {
        cardBg.stroke({ color: 0x463626, width: 1, alpha: 0.9 });
      } else if (hovered) {
        cardBg.stroke({ color: 0xc49c5a, width: 1.5, alpha: 0.96 });
      } else {
        cardBg.stroke({ color: 0x6e5432, width: 1.2, alpha: 0.92 });
      }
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
      borderColor: isCurrent ? MJ_PALETTE.goldBright : brightenColor(STYLE_COLORS[profile.style], 0.22),
      borderWidth: 2,
      bgColor: 0x2b221a,
    });
    portrait.position.set(8, 8);
    if (isSeatedOther) portrait.alpha = 0.58;
    item.addChild(portrait);

    const textX = portraitSize + 18;
    const textW = Math.max(60, itemW - textX - 10);

    const nameNode = makeText(
      characterName(profile.role, profile.gender),
      15,
      isSeatedOther ? 0x8a7b69 : 0xfff8ec,
      { bold: true },
    );
    if (nameNode.width > textW) nameNode.scale.set(textW / nameNode.width);
    nameNode.position.set(textX, 9);
    item.addChild(nameNode);

    const roleNode = makeText(
      characterTitle(profile.role),
      11,
      isSeatedOther ? 0x6a5e50 : 0xbba98f,
    );
    if (roleNode.width > textW) roleNode.scale.set(textW / roleNode.width);
    roleNode.position.set(textX, 29);
    item.addChild(roleNode);

    const pillsRow = new Container();
    pillsRow.eventMode = 'none';

    const styleFill = darkenColor(STYLE_COLORS[profile.style], 0.55);
    const stylePill = createPill(
      t(`mahjong.styles.${profile.style}`),
      styleFill,
      0xefe6d5,
      { borderColor: brightenColor(styleFill, 0.15), fontSize: 10, height: 20, padX: 7 },
    );
    stylePill.container.position.set(0, 0);
    pillsRow.addChild(stylePill.container);

    const diffLabel = t(`mahjong.difficulty.d${profile.difficulty}`);
    const diffFill = darkenColor(DIFFICULTY_COLORS[profile.difficulty], 0.55);
    const diffPill = createPill(
      diffLabel,
      diffFill,
      0xefe6d5,
      { borderColor: brightenColor(diffFill, 0.15), fontSize: 10, height: 20, padX: 7 },
    );
    diffPill.container.position.set(stylePill.width + 5, 0);
    pillsRow.addChild(diffPill.container);

    const rawPillsW = stylePill.width + 5 + diffPill.width;
    const maxPillsW = Math.max(40, itemW - textX - 6);
    const pillScale = rawPillsW > maxPillsW ? maxPillsW / rawPillsW : 1;
    pillsRow.scale.set(pillScale);
    pillsRow.position.set(textX, itemH - 28 + Math.round((20 - 20 * pillScale) * 0.5));
    if (isSeatedOther) pillsRow.alpha = 0.55;
    item.addChild(pillsRow);

    if (isSeatedOther || isCurrent) {
      const seatTag = createPill(
        t('mahjong.lobby.inSeat'),
        isCurrent ? MJ_PALETTE.gold : 0x3a2e24,
        isCurrent ? MJ_PALETTE.inkDark : 0xbba98f,
        {
          borderColor: isCurrent ? undefined : 0x5c4a38,
          fontSize: 10,
          height: 19,
          padX: 7,
        },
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
    update(now: number): boolean {
      return scroll.update(now);
    },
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
    width: modal.cardW - 12,
    height: modal.bodyH,
    initialScroll: opts.initialScroll,
    onScrollChange: opts.onScrollChange,
    markDirty: ctx.markDirty,
  });
  scroll.root.position.set(6, modal.bodyY);
  modal.card.addChild(scroll.root);

  const contentX = 6;
  const usableW = modal.bodyW;
  const cardGap = 8;
  const cardW = usableW;
  const padX = cardW >= 420 ? 12 : 8;
  const tileGap = cardW >= 480 ? 2.5 : 1.5;
  const tileW = Math.max(17, Math.min(38, Math.floor((cardW - padX * 2 - 13 * tileGap) / 14)));
  const tileH = Math.round(tileW / MAHJONG_TILE_RATIO);
  const nameFontSize = cardW >= 420 ? 14 : 13;
  const tileOffsetY = 34;
  const cardH = tileOffsetY + tileH + 10;

  let curY = 2;

  for (const group of YAKU_GROUP_ORDER) {
    const entries = YAKU_CATALOG.filter((e) => e.group === group);
    if (entries.length === 0) continue;

    // Group Header Bar (deep jade or smoked crimson matching walnut-gold palette)
    const headerH = 28;
    const isYakumanGroup = group === 'gy' || group === 'g2y';
    const hBg = new Graphics();
    hBg.roundRect(contentX, curY, usableW, headerH, 8)
      .fill({ color: isYakumanGroup ? 0x7d1e1b : 0x164a32, alpha: 0.96 })
      .stroke({ color: isYakumanGroup ? 0xc86452 : 0x3b7a58, width: 1.1, alpha: 0.92 });
    scroll.content.addChild(hBg);

    const hText = makeText(
      t(`mahjong.yakuGroups.${group}`),
      13,
      isYakumanGroup ? 0xffe89e : 0xf5e2a6,
      { bold: true },
    );
    hText.position.set(contentX + 12, curY + Math.round((headerH - hText.height) * 0.5));
    scroll.content.addChild(hText);

    curY += headerH + 8;

    entries.forEach((entry, idx) => {
      const x = contentX;
      const y = curY + idx * (cardH + cardGap);

      const card = new Graphics();
      card.roundRect(x, y + 2, cardW, cardH, 10)
        .fill({ color: 0x050302, alpha: 0.24 });
      card.roundRect(x, y, cardW, cardH, 10)
        .fill({ color: 0x2b1e16, alpha: 0.98 })
        .stroke({ color: 0x6e5432, width: 1.1, alpha: 0.9 });
      scroll.content.addChild(card);

      const yakuName = makeText(t(`mahjong.yaku.${entry.id}`), nameFontSize, 0xfff5e2, { bold: true });
      const badgeLabel = entry.closedOnly
        ? t('mahjong.yakuGroups.closedOnly')
        : entry.openDrop
          ? t('mahjong.yakuGroups.openDrop')
          : null;

      let badgeW = 0;
      if (badgeLabel) {
        const pill = createPill(
          badgeLabel,
          entry.closedOnly ? 0x8c231e : 0x9e6a1c,
          entry.closedOnly ? 0xffe8e0 : 0xfff5d6,
          { fontSize: 10.5, height: 20, padX: 8 },
        );
        badgeW = pill.width + 8;
        pill.container.position.set(x + cardW - pill.width - padX, y + 7);
        scroll.content.addChild(pill.container);
      }

      const maxNameW = Math.max(60, cardW - padX * 2 - badgeW);
      if (yakuName.width > maxNameW) yakuName.scale.set(maxNameW / yakuName.width);
      yakuName.position.set(x + padX, y + 8);
      scroll.content.addChild(yakuName);

      // Example 14 tiles (single row, scaled to fit cardW without overflow)
      const example = readYakuExample(entry);
      const localTileW =
        example.length > 14
          ? Math.max(14, Math.min(tileW, Math.floor((cardW - padX * 2 - (example.length - 1) * tileGap) / example.length)))
          : tileW;
      const rowW = example.length * localTileW + Math.max(0, example.length - 1) * tileGap;
      const startX = x + Math.max(padX, Math.round((cardW - rowW) * 0.5));
      const tileY = y + tileOffsetY;
      for (let ti = 0; ti < example.length; ti++) {
        const { node } = createTileSprite(ctx.atlas, example[ti], false, localTileW, false);
        node.position.set(startX + ti * (localTileW + tileGap), tileY);
        scroll.content.addChild(node);
      }
    });

    curY += entries.length * (cardH + cardGap) + 8;
  }

  scroll.setContentHeight(curY + 8);

  return {
    update(now: number): boolean {
      return scroll.update(now);
    },
    dispose() {
      scroll.dispose();
    },
  };
}

// ============================================================================
// 3. Round Result Overlay (Mahjong Soul Cinema Win + Upgraded Draw Modal)
// ============================================================================
function fitCoverSprite(sprite: Sprite, tex: Texture, w: number, h: number): void {
  const tw = Math.max(1, tex.width || 1);
  const th = Math.max(1, tex.height || 1);
  const scale = Math.max(w / tw, h / th);
  sprite.width = Math.ceil(tw * scale);
  sprite.height = Math.ceil(th * scale);
  sprite.x = Math.round((w - sprite.width) * 0.5);
  sprite.y = Math.round((h - sprite.height) * 0.5);
}

const WIN_PORTRAIT_FADE_MS = 220;

function buildWinRoundResultOverlay(
  parent: Container,
  ctx: MahjongOverlayContext,
  opts: {
    match: MahjongMatch;
    result: RoundResult;
    winnerTabIndex: number;
    onSelectWinnerTab: (index: number) => void;
    onAdvance: () => void;
    animStartAt?: number;
    skipAnimation?: boolean;
    onAnimationSkipped?: () => void;
    playSfx?: (kind: OverlaySfxKind) => void;
  },
): OverlayHandle {
  const { match, result } = opts;
  const safeIdx = Math.max(0, Math.min(opts.winnerTabIndex, result.winners.length - 1));
  const winner: RoundWinnerEntry = result.winners[safeIdx];
  const winSeat = match.seats[winner.seat];
  const winnerName = winSeat.isHuman
    ? ctx.playerName()
    : winSeat.profile
      ? characterName(winSeat.profile.role, winSeat.profile.gender)
      : windLabel(winSeat.seatWind);
  const subtitle = `${roundLabel(result.roundWind, result.roundNumber)} · ${t('mahjong.table.honba', { n: result.honba })}`;

  let skipped = Boolean(opts.skipAnimation);
  const startAt = opts.animStartAt ?? performance.now();
  let triggerSkipFn: () => boolean = () => false;

  const isWide = ctx.width >= 680;
  const availW = Math.max(296, ctx.width - ctx.inset.left - ctx.inset.right - 16);
  const availH = Math.max(320, ctx.height - ctx.inset.top - ctx.inset.bottom - 16);
  const stageW = isWide ? Math.min(1040, availW) : availW;
  const stageH = isWide ? Math.min(600, availH) : availH;
  const stageX = Math.round(ctx.inset.left + (ctx.width - ctx.inset.left - ctx.inset.right - stageW) * 0.5);
  const stageY = Math.round(ctx.inset.top + (ctx.height - ctx.inset.top - ctx.inset.bottom - stageH) * 0.5);

  const scrim = new Graphics();
  scrim.rect(0, 0, ctx.width, ctx.height).fill({ color: 0x070504, alpha: 0.78 });
  scrim.eventMode = 'static';
  scrim.hitArea = new Rectangle(0, 0, ctx.width, ctx.height);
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

  // Clipped board background (settlement-board.webp + slanted deep indigo/jade fallback)
  const boardMask = new Graphics();
  boardMask.roundRect(0, 0, stageW, stageH, 16).fill({ color: 0xffffff });
  boardMask.eventMode = 'none';
  stage.addChild(boardMask);

  const boardBgLayer = new Container();
  boardBgLayer.eventMode = 'none';
  boardBgLayer.mask = boardMask;
  stage.addChild(boardBgLayer);

  const fallbackBg = new Graphics();
  fallbackBg.rect(0, 0, stageW, stageH).fill({ color: 0x261b12 });
  if (isWide) {
    const slantTopX = Math.round(stageW * 0.36);
    const slantBotX = Math.round(stageW * 0.30);
    fallbackBg
      .poly([slantTopX, 0, stageW, 0, stageW, stageH, slantBotX, stageH], true)
      .fill({ color: 0x101d24, alpha: 0.98 });
    fallbackBg
      .moveTo(slantTopX, 0)
      .lineTo(slantBotX, stageH)
      .stroke({ color: MJ_PALETTE.gold, width: 2.5, alpha: 0.78 });
  } else {
    const splitY = Math.min(168, Math.round(stageH * 0.29));
    fallbackBg.rect(0, splitY, stageW, stageH - splitY).fill({ color: 0x101d24, alpha: 0.96 });
    fallbackBg.rect(0, splitY, stageW, 2).fill({ color: MJ_PALETTE.gold, alpha: 0.72 });
  }
  boardBgLayer.addChild(fallbackBg);

  const boardTex = ctx.artTexture?.('art/mahjong/settlement-board.webp');
  if (boardTex && !boardTex.destroyed) {
    const boardSpr = new Sprite({ texture: boardTex, roundPixels: true });
    boardSpr.eventMode = 'none';
    fitCoverSprite(boardSpr, boardTex, stageW, stageH);
    boardBgLayer.addChild(boardSpr);

    // Subtle dark readability veil over right/lower data zone so text & tiles pop
    const readVeil = new Graphics();
    if (isWide) {
      const slantTopX = Math.round(stageW * 0.36);
      const slantBotX = Math.round(stageW * 0.30);
      readVeil
        .poly([slantTopX, 0, stageW, 0, stageW, stageH, slantBotX, stageH], true)
        .fill({ color: 0x0b151c, alpha: 0.62 });
      readVeil
        .moveTo(slantTopX, 0)
        .lineTo(slantBotX, stageH)
        .stroke({ color: MJ_PALETTE.goldBright, width: 1.8, alpha: 0.65 });
    } else {
      const splitY = Math.min(168, Math.round(stageH * 0.29));
      readVeil.rect(0, 0, stageW, splitY).fill({ color: 0x0a0d12, alpha: 0.34 });
      readVeil.rect(0, splitY, stageW, stageH - splitY).fill({ color: 0x0b151c, alpha: 0.72 });
    }
    boardBgLayer.addChild(readVeil);
  }

  // Outer brushed-gold double bevel frame + corner ornaments
  const frameGfx = new Graphics();
  frameGfx.eventMode = 'none';
  frameGfx
    .roundRect(0, 0, stageW, stageH, 16)
    .stroke({ color: MJ_PALETTE.gold, width: 2.4, alpha: 0.96 });
  frameGfx
    .roundRect(3.5, 3.5, stageW - 7, stageH - 7, 13)
    .stroke({ color: MJ_PALETTE.goldBright, width: 0.9, alpha: 0.38 });
  drawGoldCornerOrnaments(frameGfx, 0, 0, stageW, stageH, 13, MJ_PALETTE.goldBright, 0.82);
  stage.addChild(frameGfx);

  // Top entrance golden sheen
  const cardSheenMask = new Graphics();
  cardSheenMask.roundRect(0, 0, stageW, 56, 16).fill({ color: 0xffffff });
  cardSheenMask.eventMode = 'none';
  stage.addChild(cardSheenMask);

  const cardSheenWrap = new Container();
  cardSheenWrap.eventMode = 'none';
  cardSheenWrap.mask = cardSheenMask;
  stage.addChild(cardSheenWrap);

  const cardSheenGfx = new Graphics();
  cardSheenGfx
    .poly([-34, 0, 32, 0, 4, 56, -62, 56], true)
    .fill({ color: MJ_PALETTE.goldBright, alpha: 0.48 });
  cardSheenGfx.eventMode = 'none';
  cardSheenGfx.alpha = 0;
  cardSheenWrap.addChild(cardSheenGfx);

  // Animation track handles (zero per-frame allocations)
  const overlayDoraShimmers: DoraShimmerHandle[] = [];
  let portraitStageGroup: Container | null = null;
  let actionSplashGroup: Container | null = null;
  let medallionGroup: Container | null = null;
  let gainTextNode: Text | null = null;
  const gainPtsTarget = readScoreGain(winner.score);
  const scoreTier = readScoreTier(winner.score);
  const tier = limitTierLabel(scoreTier);

  const closedTileAnims: Array<{ node: Container | Sprite; baseY: number }> = [];
  const meldAnims: Array<{ node: Container; baseY: number }> = [];
  let winTileGroup: Container | null = null;
  let winTileBaseY = 0;
  let winHighlightGfx: Graphics | null = null;
  let winStarGfx: Graphics | null = null;

  let doraStripGroup: Container | null = null;
  const doraPopNodes: Container[] = [];
  const uraFlipItems: Array<{
    holder: Container;
    baseY: number;
    backSpr: Sprite;
    frontSpr: Sprite;
    flashGfx: Graphics;
  }> = [];

  const yakuAnims: Array<{
    group: Container;
    baseX: number;
    valNode: Text;
    flashGfx: Graphics | null;
  }> = [];

  let stampGroup: Container | null = null;
  let stampRingGfx: Graphics | null = null;
  let stampGlowGfx: Graphics | null = null;
  let stampHasBreathingGlow = false;
  let stampIsMajor = false;
  const stampSparks: Array<{
    gfx: Graphics;
    vx: number;
    vy: number;
    rotSpeed: number;
  }> = [];

  const seatAnims: Array<{
    group: Container;
    baseY: number;
    scoreNode: Text;
    deltaNode: Text;
    beforeScore: number;
    afterScore: number;
    delta: number;
  }> = [];

  const disposables: Array<() => void> = [];
  const scrollHandles: ScrollContainerHandle[] = [];

  // Full portrait: blank while it loads, faded in if it arrives late, instant if ready on opening.
  // Runs apart from applyFrame, which stops once the animation settles or is skipped.
  let fadingPortrait: Sprite | null = null;
  let portraitFadeAt = 0;
  const animatePortraitFade = (now: number): boolean => {
    if (!fadingPortrait) return false;
    const p = clamp01((now - portraitFadeAt) / WIN_PORTRAIT_FADE_MS);
    fadingPortrait.alpha = easeOutCubic(p);
    if (p >= 1) fadingPortrait = null;
    return true;
  };
  const showWinPortrait = (spr: Sprite): void => {
    let fadeAt = ctx.winPortraitFades.get(winner.seat);
    if (fadeAt === undefined) return;
    const now = performance.now();
    if (fadeAt === null) {
      fadeAt = now;
      ctx.winPortraitFades.set(winner.seat, fadeAt);
    }
    fadingPortrait = spr;
    portraitFadeAt = fadeAt;
    animatePortraitFade(now);
  };
  // Call after requesting the texture: true while it may still arrive.
  const awaitWinPortrait = (): boolean => {
    const loading =
      !winSeat.isHuman && winSeat.profile
        ? Boolean(ctx.fullPortraitTexture) &&
          ctx.fullPortraitFailed?.(winSeat.profile.role, winSeat.profile.gender) === false
        : !ctx.playerFullPortraitFailed();
    if (loading) ctx.winPortraitFades.set(winner.seat, null);
    return loading;
  };

  // Helper: build the winner's dora predicate
  const roundDoraTypes = new Set<TileType>();
  for (const ind of winner.doraIndicators) {
    roundDoraTypes.add(doraFromIndicator(ind, match.mode));
  }
  for (const ind of winner.uraDoraIndicators) {
    roundDoraTypes.add(doraFromIndicator(ind, match.mode));
  }
  const isRoundDora = (tile: TileInstance): boolean =>
    Boolean(tile.red) ||
    roundDoraTypes.has(tile.type) ||
    (match.mode === '3p' && tile.type === 30);
  const shimmerPhase = { count: 0 };

  // Helper: build the winning hand + melds + kita row into `targetParent` within `maxW`
  const buildHandRowInto = (targetParent: Container, x: number, y: number, maxW: number, maxTileW: number): number => {
    const closedSorted = sortTiles(winner.hand);
    const totalMeldTiles = winner.melds.reduce((acc, m) => acc + m.tiles.length, 0);
    const totalSlotUnits =
      closedSorted.length + 1 + 0.55 + totalMeldTiles + winner.melds.length * 0.45 + winner.kita.length * 0.85;
    const tileW = Math.max(17, Math.min(maxTileW, Math.floor((maxW - 12) / Math.max(14, totalSlotUnits))));
    const tileH = Math.round(tileW / MAHJONG_TILE_RATIO);

    const handRow = new Container();
    handRow.eventMode = 'none';
    let hx = 0;

    for (let i = 0; i < closedSorted.length; i++) {
      const tile = closedSorted[i];
      const { node, visualW } = createTileSprite(ctx.atlas, tile.type, tile.red, tileW);
      if (isRoundDora(tile)) {
        const tileWrap = new Container();
        tileWrap.eventMode = 'none';
        tileWrap.position.set(hx, 0);
        node.position.set(0, 0);
        tileWrap.addChild(node);
        overlayDoraShimmers.push(
          attachDoraShimmer(tileWrap, 0, 0, tileW, tileH, shimmerPhase.count++ * 0.18),
        );
        handRow.addChild(tileWrap);
        closedTileAnims.push({ node: tileWrap, baseY: 0 });
      } else {
        node.position.set(hx, 0);
        handRow.addChild(node);
        closedTileAnims.push({ node, baseY: 0 });
      }
      hx += visualW + 1.5;
    }

    // Highlighted winning tile (slam + 4-corner star flare)
    hx += Math.round(tileW * 0.30);
    winTileGroup = new Container();
    winTileGroup.eventMode = 'none';
    winTileGroup.pivot.set(tileW * 0.5, tileH * 0.5);
    winTileBaseY = tileH * 0.5;
    winTileGroup.position.set(hx + tileW * 0.5, winTileBaseY);
    handRow.addChild(winTileGroup);

    winHighlightGfx = new Graphics();
    winHighlightGfx
      .roundRect(-2.5, -2.5, tileW + 5, tileH + 5, 5)
      .fill({ color: MJ_PALETTE.goldBright, alpha: 0.28 })
      .stroke({ color: MJ_PALETTE.goldBright, width: 2.2 });
    winTileGroup.addChild(winHighlightGfx);

    const winTileSpr = createTileSprite(ctx.atlas, winner.winTile.type, winner.winTile.red, tileW);
    winTileSpr.node.position.set(0, 0);
    winTileGroup.addChild(winTileSpr.node);
    if (isRoundDora(winner.winTile)) {
      overlayDoraShimmers.push(
        attachDoraShimmer(winTileGroup, 0, 0, tileW, tileH, shimmerPhase.count++ * 0.18),
      );
    }

    winStarGfx = new Graphics();
    winStarGfx.position.set(tileW * 0.5, tileH * 0.5);
    const sxOff = tileW * 0.54;
    const syOff = tileH * 0.54;
    const corners: Array<[number, number]> = [
      [-sxOff, -syOff],
      [sxOff, -syOff],
      [-sxOff, syOff],
      [sxOff, syOff],
    ];
    for (let c = 0; c < corners.length; c++) {
      const [cx, cy] = corners[c];
      const rOuter = 6;
      const rInner = 1.6;
      winStarGfx
        .poly(
          [
            cx, cy - rOuter,
            cx + rInner, cy - rInner,
            cx + rOuter, cy,
            cx + rInner, cy + rInner,
            cx, cy + rOuter,
            cx - rInner, cy + rInner,
            cx - rOuter, cy,
            cx - rInner, cy - rInner,
          ],
          true,
        )
        .fill({ color: MJ_PALETTE.goldBright, alpha: 0.95 });
    }
    winStarGfx.alpha = 0;
    winTileGroup.addChild(winStarGfx);

    hx += winTileSpr.visualW + Math.round(tileW * 0.36);

    for (const meld of winner.melds) {
      const strip = buildMeldStrip(
        ctx.atlas,
        meld,
        Math.round(tileW * 0.9),
        null,
        isRoundDora,
        overlayDoraShimmers,
        shimmerPhase,
      );
      const baseMeldY = tileH - strip.height;
      strip.container.position.set(hx, baseMeldY);
      handRow.addChild(strip.container);
      meldAnims.push({ node: strip.container, baseY: baseMeldY });
      hx += strip.width + Math.round(tileW * 0.28);
    }

    if (winner.kita.length > 0) {
      hx += 3;
      const kitaTileW = Math.round(tileW * 0.85);
      const kitaGroup = new Container();
      kitaGroup.eventMode = 'none';
      let kx = 0;
      let maxKh = 0;
      for (const kt of winner.kita) {
        const spr = createTileSprite(ctx.atlas, kt.type, kt.red, kitaTileW);
        spr.node.position.set(kx, 0);
        kitaGroup.addChild(spr.node);
        if (isRoundDora(kt)) {
          overlayDoraShimmers.push(
            attachDoraShimmer(kitaGroup, kx, 0, spr.visualW, spr.visualH, shimmerPhase.count++ * 0.18),
          );
        }
        kx += spr.visualW + 1;
        maxKh = Math.max(maxKh, spr.visualH);
      }
      const baseKitaY = tileH - maxKh;
      kitaGroup.position.set(hx, baseKitaY);
      handRow.addChild(kitaGroup);
      meldAnims.push({ node: kitaGroup, baseY: baseKitaY });
      hx += kx;
    }

    const rowScale = hx > maxW ? maxW / hx : 1;
    handRow.scale.set(rowScale);
    handRow.position.set(x, y);
    targetParent.addChild(handRow);
    return Math.ceil(tileH * rowScale);
  };

  // Helper: build Dora & Ura-Dora strip
  const buildDoraStripInto = (targetParent: Container, x: number, y: number, w: number, tileW: number): number => {
    const tileH = Math.round(tileW / MAHJONG_TILE_RATIO);
    const stripH = tileH + 10;
    doraStripGroup = new Container();
    doraStripGroup.eventMode = 'none';
    doraStripGroup.position.set(x, y);
    targetParent.addChild(doraStripGroup);

    const doraBg = new Graphics();
    doraBg
      .roundRect(0, 0, w, stripH, 9)
      .fill({ color: 0x0b171f, alpha: 0.78 })
      .stroke({ color: MJ_PALETTE.goldMuted, width: 1.1, alpha: 0.7 });
    doraStripGroup.addChild(doraBg);

    let dx = 10;
    const doraLbl = makeText(t('mahjong.table.dora'), 11.5, MJ_PALETTE.goldBright, { bold: true });
    // Subtle crimson ink underline under label
    const lblBar = new Graphics();
    lblBar.roundRect(dx - 3, Math.round((stripH - 18) * 0.5), doraLbl.width + 6, 18, 4)
      .fill({ color: MJ_PALETTE.crimsonDark, alpha: 0.78 });
    doraStripGroup.addChild(lblBar);
    doraLbl.position.set(dx, Math.round((stripH - doraLbl.height) * 0.5));
    doraStripGroup.addChild(doraLbl);
    dx += doraLbl.width + 10;

    const doraSlots = Math.max(5, winner.doraIndicators.length);
    for (let i = 0; i < doraSlots; i++) {
      if (i < winner.doraIndicators.length) {
        const popHolder = new Container();
        popHolder.eventMode = 'none';
        popHolder.position.set(dx + tileW * 0.5, 5 + tileH * 0.5);
        const spr = createTileSprite(ctx.atlas, winner.doraIndicators[i], false, tileW);
        spr.node.position.set(-tileW * 0.5, -tileH * 0.5);
        popHolder.addChild(spr.node);
        doraStripGroup.addChild(popHolder);
        doraPopNodes.push(popHolder);
      } else {
        const back = createTileSprite(ctx.atlas, -1, false, tileW).node;
        back.position.set(dx, 5);
        back.alpha = 0.42;
        doraStripGroup.addChild(back);
      }
      dx += tileW + 2;
    }

    if (winner.uraDoraIndicators.length > 0 && dx + 70 < w) {
      dx += 12;
      const uraLbl = makeText(t('mahjong.table.uraDora'), 11.5, MJ_PALETTE.cyanGlow, { bold: true });
      const uBar = new Graphics();
      uBar.roundRect(dx - 3, Math.round((stripH - 18) * 0.5), uraLbl.width + 6, 18, 4)
        .fill({ color: 0x16384a, alpha: 0.85 });
      doraStripGroup.addChild(uBar);
      uraLbl.position.set(dx, Math.round((stripH - uraLbl.height) * 0.5));
      doraStripGroup.addChild(uraLbl);
      dx += uraLbl.width + 10;

      for (const ind of winner.uraDoraIndicators) {
        if (dx + tileW > w - 6) break;
        const holder = new Container();
        holder.eventMode = 'none';
        const baseUraY = 5 + tileH * 0.5;
        holder.position.set(dx + tileW * 0.5, baseUraY);

        const flashGfx = new Graphics();
        flashGfx
          .roundRect(-tileW * 0.5 - 3, -tileH * 0.5 - 3, tileW + 6, tileH + 6, 4)
          .fill({ color: MJ_PALETTE.cyanGlow, alpha: 0.45 })
          .stroke({ color: MJ_PALETTE.goldBright, width: 1.5 });
        flashGfx.alpha = 0;
        holder.addChild(flashGfx);

        const backSpr = createTileSprite(ctx.atlas, -1, false, tileW).node;
        backSpr.position.set(-tileW * 0.5, -tileH * 0.5);
        holder.addChild(backSpr);

        const frontSpr = createTileSprite(ctx.atlas, ind, false, tileW).node;
        frontSpr.position.set(-tileW * 0.5, -tileH * 0.5);
        frontSpr.visible = false;
        holder.addChild(frontSpr);

        doraStripGroup.addChild(holder);
        uraFlipItems.push({ holder, baseY: baseUraY, backSpr, frontSpr, flashGfx });
        dx += tileW + 2;
      }
    }

    return stripH;
  };

  // Helper: build red brush splash + 「自摸 / 荣和」 calligraphy badge
  const buildActionSplash = (splashW: number, splashH: number): Container => {
    const grp = new Container();
    grp.eventMode = 'none';
    const splashTex = ctx.artTexture?.('art/mahjong/brush-splash-red.webp');
    if (splashTex && !splashTex.destroyed) {
      const spr = new Sprite({ texture: splashTex, roundPixels: true });
      spr.anchor.set(0.5, 0.5);
      spr.width = splashW;
      spr.height = splashH;
      spr.alpha = 0.94;
      grp.addChild(spr);
    } else {
      const g = new Graphics();
      g.poly(
        [
          -splashW * 0.46, -splashH * 0.28,
          splashW * 0.42, -splashH * 0.42,
          splashW * 0.48, splashH * 0.26,
          -splashW * 0.38, splashH * 0.42,
        ],
        true,
      ).fill({ color: MJ_PALETTE.crimson, alpha: 0.88 });
      grp.addChild(g);
    }

    const actionWord = winner.isTsumo ? t('mahjong.actions.tsumo') : t('mahjong.actions.ron');
    const txt = makeText(actionWord, Math.round(splashH * 0.52), MJ_PALETTE.goldBright, {
      bold: true,
      anchorX: 0.5,
      anchorY: 0.5,
      strokeColor: 0x260805,
      strokeWidth: 4.5,
    });
    const maxW = splashW * 0.86;
    if (txt.width > maxW) txt.scale.set(maxW / txt.width);
    grp.addChild(txt);
    return grp;
  };

  // Helper: build Han/Fu Gold Medallion (`han-medallion.webp`)
  const buildHanMedallion = (size: number): Container => {
    const grp = new Container();
    grp.eventMode = 'none';
    const medTex = ctx.artTexture?.('art/mahjong/han-medallion.webp');
    if (medTex && !medTex.destroyed) {
      const spr = new Sprite({ texture: medTex, roundPixels: true });
      spr.anchor.set(0.5, 0.5);
      spr.width = size;
      spr.height = size;
      grp.addChild(spr);
    } else {
      const g = new Graphics();
      g.circle(0, 0, size * 0.48).fill({ color: 0x16120e, alpha: 0.92 });
      g.circle(0, 0, size * 0.46).stroke({ color: MJ_PALETTE.goldBright, width: 2.6, alpha: 0.95 });
      g.circle(0, 0, size * 0.39).stroke({ color: MJ_PALETTE.gold, width: 1.2, alpha: 0.72 });
      grp.addChild(g);
    }

    const hanFuStr =
      winner.score.yakumanCount > 0 && tier
        ? tier
        : t('mahjong.result.hanFu', { han: winner.score.han, fu: winner.score.fu });
    const parts = hanFuStr.split(/\s+/);
    if (parts.length >= 2 && winner.score.yakumanCount === 0) {
      const topLine = makeText(parts[0], Math.round(size * 0.24), MJ_PALETTE.goldBright, {
        bold: true,
        anchorX: 0.5,
        anchorY: 0.5,
        strokeColor: 0x1a0f06,
        strokeWidth: 3,
      });
      if (topLine.width > size * 0.72) topLine.scale.set((size * 0.72) / topLine.width);
      topLine.position.set(0, -Math.round(size * 0.12));
      grp.addChild(topLine);

      const botLine = makeText(parts.slice(1).join(' '), Math.round(size * 0.17), MJ_PALETTE.ivory, {
        bold: true,
        anchorX: 0.5,
        anchorY: 0.5,
        strokeColor: 0x1a0f06,
        strokeWidth: 2.5,
      });
      if (botLine.width > size * 0.70) botLine.scale.set((size * 0.70) / botLine.width);
      botLine.position.set(0, Math.round(size * 0.16));
      grp.addChild(botLine);
    } else {
      const single = makeText(hanFuStr, Math.round(size * 0.21), MJ_PALETTE.goldBright, {
        bold: true,
        anchorX: 0.5,
        anchorY: 0.5,
        strokeColor: 0x1a0f06,
        strokeWidth: 3,
      });
      if (single.width > size * 0.76) single.scale.set((size * 0.76) / single.width);
      grp.addChild(single);
    }

    return grp;
  };

  // Helper: build Limit Tier Stamp (Mangan -> Triple Yakuman)
  const buildLimitTierStamp = (fontSize: number): { container: Container; width: number; height: number } | null => {
    if (!tier) return null;
    const isYakumanPlus =
      scoreTier === 'sanbaiman' ||
      scoreTier === 'yakuman' ||
      scoreTier === 'doubleYakuman' ||
      scoreTier === 'tripleYakuman';
    const isHighTier = scoreTier === 'haneman' || scoreTier === 'baiman';
    stampHasBreathingGlow = isYakumanPlus;
    stampIsMajor = isYakumanPlus;

    const stampFill = isYakumanPlus ? 0x610d0d : isHighTier ? 0x5c2008 : 0x4a2a0a;
    const stampStroke = isYakumanPlus ? 0xff4538 : isHighTier ? 0xf27124 : MJ_PALETTE.amber;
    const stampTextColor = isYakumanPlus ? 0xfff3b0 : MJ_PALETTE.goldBright;

    const stampText = makeText(tier, fontSize, stampTextColor, {
      bold: true,
      anchorX: 0.5,
      anchorY: 0.5,
      strokeColor: 0x260805,
      strokeWidth: 3,
    });
    const stW = Math.max(82, Math.ceil(stampText.width + 28));
    const stH = Math.max(36, Math.ceil(stampText.height + 14));

    const grp = new Container();
    grp.eventMode = 'none';
    grp.rotation = -0.08;

    if (stampHasBreathingGlow) {
      stampGlowGfx = new Graphics();
      stampGlowGfx
        .roundRect(-stW * 0.5 - 7, -stH * 0.5 - 7, stW + 14, stH + 14, 11)
        .fill({ color: 0xff3b2f, alpha: 0.34 })
        .stroke({ color: MJ_PALETTE.goldBright, width: 2, alpha: 0.75 });
      stampGlowGfx.alpha = 0;
      grp.addChild(stampGlowGfx);
    }

    stampRingGfx = new Graphics();
    stampRingGfx
      .circle(0, 0, Math.max(stW, stH) * 0.42)
      .stroke({ color: MJ_PALETTE.goldBright, width: 2.6, alpha: 0.92 });
    stampRingGfx.alpha = 0;
    grp.addChild(stampRingGfx);

    const stampBody = new Graphics();
    stampBody
      .roundRect(-stW * 0.5, -stH * 0.5, stW, stH, 8)
      .fill({ color: stampFill, alpha: 0.96 })
      .stroke({ color: stampStroke, width: 2.6 });
    stampBody
      .roundRect(-stW * 0.5 + 3, -stH * 0.5 + 3, stW - 6, stH - 6, 5)
      .stroke({ color: MJ_PALETTE.goldBright, width: 1.2, alpha: 0.88 });
    grp.addChild(stampBody);
    grp.addChild(stampText);

    const sparkCount = isYakumanPlus ? 12 : 8;
    for (let sp = 0; sp < sparkCount; sp++) {
      const angle = (sp / sparkCount) * Math.PI * 2 + (sp % 2 === 0 ? 0.15 : -0.1);
      const speed = (isYakumanPlus ? 52 : 36) + (sp % 3) * 14;
      const sg = new Graphics();
      sg.poly([0, -3.5, 2.6, 0, 0, 3.5, -2.6, 0], true).fill({
        color: sp % 2 === 0 ? MJ_PALETTE.goldBright : stampStroke,
        alpha: 0.95,
      });
      sg.alpha = 0;
      grp.addChild(sg);
      stampSparks.push({
        gfx: sg,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 8,
        rotSpeed: (sp % 2 === 0 ? 1 : -1) * 4.5,
      });
    }

    return { container: grp, width: stW, height: stH };
  };

  // Helper: build refined Mahjong Soul yaku rows into a container
  const buildYakuRowsInto = (targetParent: Container, w: number, cols: number): number => {
    const gap = 10;
    const rowH = 30;
    const colW = cols === 2 ? Math.floor((w - gap) * 0.5) : w;

    winner.score.yaku.forEach((entry, idx) => {
      const col = cols === 2 ? idx % 2 : 0;
      const row = cols === 2 ? Math.floor(idx / 2) : idx;
      const yx = col * (colW + gap);
      const yy = row * (rowH + 5);

      const yGroup = new Container();
      yGroup.eventMode = 'none';
      yGroup.position.set(yx, yy);
      targetParent.addChild(yGroup);

      // Ink-wash horizontal backing + gold underline
      const yBg = new Graphics();
      yBg
        .roundRect(0, 0, colW, rowH, 6)
        .fill({ color: entry.yakuman ? 0x4f1c12 : 0x0b161e, alpha: entry.yakuman ? 0.88 : 0.68 });
      yBg
        .rect(6, rowH - 2, colW - 12, 1.5)
        .fill({ color: entry.yakuman ? MJ_PALETTE.goldBright : MJ_PALETTE.goldMuted, alpha: entry.yakuman ? 0.9 : 0.55 });
      yGroup.addChild(yBg);

      let yFlash: Graphics | null = null;
      if (entry.yakuman) {
        yFlash = new Graphics();
        yFlash
          .roundRect(0, 0, colW, rowH, 6)
          .fill({ color: MJ_PALETTE.goldBright, alpha: 0.34 })
          .stroke({ color: MJ_PALETTE.crimson, width: 1.8 });
        yFlash.alpha = 0;
        yGroup.addChild(yFlash);
      }

      const valStr = entry.yakuman
        ? entry.yakuman >= 3
          ? t('mahjong.result.tripleYakumanTag')
          : entry.yakuman === 2
            ? t('mahjong.result.doubleYakumanTag')
            : t('mahjong.result.yakumanTag')
        : `+${entry.han}`;
      const yVal = makeText(valStr, 12.5, entry.yakuman ? MJ_PALETTE.goldBright : MJ_PALETTE.inkDark, {
        bold: true,
        anchorX: 0.5,
        anchorY: 0.5,
      });
      const badgeW = Math.max(28, Math.ceil(yVal.width + 12));
      const badgeH = 20;
      const badgeX = colW - badgeW - 6;
      const badgeY = Math.round((rowH - badgeH) * 0.5);
      const valBg = new Graphics();
      valBg
        .roundRect(badgeX, badgeY, badgeW, badgeH, 10)
        .fill({ color: entry.yakuman ? MJ_PALETTE.crimson : MJ_PALETTE.goldBright, alpha: 0.95 })
        .stroke({ color: MJ_PALETTE.gold, width: 1 });
      yGroup.addChild(valBg);
      yVal.position.set(badgeX + badgeW * 0.5, badgeY + badgeH * 0.5);
      yGroup.addChild(yVal);

      const yName = makeText(t(`mahjong.yaku.${entry.id}`), 13.5, MJ_PALETTE.ivory, { bold: true });
      const maxNameW = Math.max(56, badgeX - 16);
      if (yName.width > maxNameW) yName.scale.set(maxNameW / yName.width);
      yName.position.set(10, Math.round((rowH - yName.height) * 0.5));
      yGroup.addChild(yName);

      yakuAnims.push({ group: yGroup, baseX: yx, valNode: yVal, flashGfx: yFlash });
    });

    const rows = cols === 2 ? Math.ceil(winner.score.yaku.length / 2) : winner.score.yaku.length;
    return rows * (rowH + 5);
  };

  let nextBtn: Container;

  if (isWide) {
    // ========================================================================
    // WIDE / LANDSCAPE MAHJONG SOUL CINEMA LAYOUT
    // ========================================================================
    const leftW = Math.round(stageW * 0.355);
    const rightX = Math.round(stageW * 0.365);
    const rightW = stageW - rightX - 18;

    // 1. Left Full-Body Portrait Stage (can pop slightly above top frame!)
    portraitStageGroup = new Container();
    portraitStageGroup.eventMode = 'none';
    stage.addChild(portraitStageGroup);

    // Bottom-clipped container (open on top so full-body head breaks frame slightly)
    const charClipMask = new Graphics();
    charClipMask.rect(-32, -54, leftW + 64, stageH + 54).fill({ color: 0xffffff });
    charClipMask.eventMode = 'none';
    portraitStageGroup.addChild(charClipMask);

    const charHolder = new Container();
    charHolder.eventMode = 'none';
    charHolder.mask = charClipMask;
    portraitStageGroup.addChild(charHolder);

    if (!winSeat.isHuman && winSeat.profile) {
      const fullTex = ctx.fullPortraitTexture?.(winSeat.profile.role, winSeat.profile.gender);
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
        showWinPortrait(spr);
      } else if (!awaitWinPortrait()) {
        const pSize = Math.min(leftW - 36, Math.round(stageH * 0.5));
        const portrait = createPortraitFrame({
          size: pSize,
          role: winSeat.profile.role,
          gender: winSeat.profile.gender,
          expression: 'happy',
          portraitTexture: ctx.portraitTexture,
          shape: 'rounded',
          borderColor: MJ_PALETTE.goldBright,
          borderWidth: 3,
        });
        portrait.position.set(Math.round((leftW - pSize) * 0.5), Math.round((stageH - pSize) * 0.42));
        charHolder.addChild(portrait);
      }
    } else {
      const fullTex = ctx.playerFullPortraitTexture('happy');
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
        showWinPortrait(spr);
      } else if (!awaitWinPortrait()) {
        const emblemSize = Math.min(Math.round(leftW * 0.72), Math.round(stageH * 0.52));
        const avatar = createPlayerAvatarFrame({
          size: emblemSize,
          playerAvatarTexture: ctx.playerAvatarTexture,
          expression: 'happy',
          playerName: ctx.playerName(),
          shape: 'rounded',
          borderColor: MJ_PALETTE.goldBright,
          borderWidth: 3,
        });
        avatar.position.set(Math.round((leftW - emblemSize) * 0.5), Math.round((stageH - emblemSize) * 0.42));
        charHolder.addChild(avatar);
      }
    }

    // Top-left round & honba ribbon pill
    const roundPill = createPill(subtitle, 0x1e1610, MJ_PALETTE.goldBright, {
      borderColor: MJ_PALETTE.gold,
      fontSize: 11.5,
      height: 24,
      padX: 10,
    });
    roundPill.container.position.set(14, 14);
    portraitStageGroup.addChild(roundPill.container);

    // Bottom-left slanted jade-gold nameplate
    const npW = Math.max(160, leftW - 22);
    const npH = !winSeat.isHuman && winSeat.profile ? 66 : 48;
    const npX = 12;
    const npY = stageH - npH - 12;
    const npBg = new Graphics();
    npBg
      .poly([0, 0, npW, 0, npW - 12, npH, 0, npH], true)
      .fill({ color: 0x14261e, alpha: 0.92 })
      .stroke({ color: MJ_PALETTE.goldBright, width: 1.8 });
    npBg.position.set(npX, npY);
    portraitStageGroup.addChild(npBg);

    const windBadge = createPill(
      windLabel(winSeat.seatWind),
      winSeat.seatWind === 0 ? MJ_PALETTE.crimsonDark : MJ_PALETTE.goldDark,
      MJ_PALETTE.goldBright,
      { borderColor: MJ_PALETTE.gold, fontSize: 12, height: 22, padX: 7 },
    );
    windBadge.container.position.set(npX + 10, npY + 9);
    portraitStageGroup.addChild(windBadge.container);

    const nameNode = makeText(winnerName, 18, MJ_PALETTE.ivory, { bold: true });
    const maxNameW = Math.max(60, npW - windBadge.width - 34);
    if (nameNode.width > maxNameW) nameNode.scale.set(maxNameW / nameNode.width);
    nameNode.position.set(npX + 10 + windBadge.width + 8, npY + 8);
    portraitStageGroup.addChild(nameNode);

    if (!winSeat.isHuman && winSeat.profile) {
      const quote = t(`mahjong.lines.${winSeat.profile.role}.${winSeat.profile.gender}.win`);
      const qNode = makeText(quote, 11, MJ_PALETTE.ivorySoft);
      const maxQW = Math.max(80, npW - 26);
      if (qNode.width > maxQW) qNode.scale.set(maxQW / qNode.width);
      qNode.position.set(npX + 10, npY + 38);
      portraitStageGroup.addChild(qNode);
    }

    // 2. Right Slanted Settlement Main Zone
    let ry = 14;

    // Multi-Ron winner switcher tabs (if >1 winner)
    if (result.winners.length > 1) {
      const tabGap = 6;
      const tabW = Math.min(168, Math.floor((rightW - tabGap * (result.winners.length - 1)) / result.winners.length));
      result.winners.forEach((w, idx) => {
        const seat = match.seats[w.seat];
        const wName = seat.isHuman
          ? ctx.playerName()
          : seat.profile
            ? characterName(seat.profile.role, seat.profile.gender)
            : windLabel(seat.seatWind);
        const tabBtn = createButton({
          width: tabW,
          height: 30,
          label: `${windLabel(seat.seatWind)} · ${wName}`,
          tone: idx === safeIdx ? 'gold' : 'plain',
          fontSize: 12,
          radius: 9,
          onTap: () => opts.onSelectWinnerTab(idx),
          markDirty: ctx.markDirty,
        });
        tabBtn.position.set(rightX + idx * (tabW + tabGap), ry);
        stage.addChild(tabBtn);
      });
      ry += 34;
    }

    // Top Row: Hand Tiles (left) + Red Ink Splash「自摸 / 荣和」(right)
    const splashW = Math.min(132, Math.max(96, Math.round(rightW * 0.22)));
    const splashH = Math.round(splashW * 0.62);
    const handAreaW = rightW - splashW - 10;
    const handH = buildHandRowInto(stage, rightX, ry + 4, handAreaW, 34);

    actionSplashGroup = buildActionSplash(splashW, splashH);
    actionSplashGroup.position.set(rightX + rightW - Math.round(splashW * 0.48), ry + Math.round(Math.max(handH, splashH) * 0.5));
    stage.addChild(actionSplashGroup);

    ry += Math.max(handH + 8, splashH + 4) + 6;

    // Second Row: Dora & Ura-Dora Strip
    const doraH = buildDoraStripInto(stage, rightX, ry, rightW, 22);
    ry += doraH + 10;

    // Bottom Bar & Score Zone heights reserved from bottom up
    const footerH = 54;
    const scoreZoneH = 66;
    const footerY = stageH - footerH - 12;
    const scoreZoneY = footerY - scoreZoneH - 8;

    // Middle Zone: Two-Column Yaku Scroll + Gold Han/Fu Medallion (`han-medallion.webp`)
    const yakuAreaH = Math.max(96, scoreZoneY - ry - 8);
    const medallionSize = Math.min(126, Math.max(92, Math.min(Math.round(rightW * 0.22), yakuAreaH)));
    const yakuW = rightW - medallionSize - 14;

    const yakuScroll = createScrollContainer({
      width: yakuW,
      height: yakuAreaH,
      onBackgroundTap: () => triggerSkipFn(),
      markDirty: ctx.markDirty,
    });
    yakuScroll.root.position.set(rightX, ry);
    stage.addChild(yakuScroll.root);
    scrollHandles.push(yakuScroll);
    disposables.push(() => yakuScroll.dispose());

    const yakuContentH = buildYakuRowsInto(yakuScroll.content, yakuW - 8, yakuW >= 340 ? 2 : 1);
    yakuScroll.setContentHeight(yakuContentH + 4);

    medallionGroup = buildHanMedallion(medallionSize);
    medallionGroup.position.set(
      rightX + rightW - Math.round(medallionSize * 0.52),
      ry + Math.round(yakuAreaH * 0.5),
    );
    stage.addChild(medallionGroup);

    // Lower Core Score Zone: Limit Tier Stamp + Huge Luminous Ivory/Gold Score Roll-Up
    const scoreBandBg = new Graphics();
    scoreBandBg
      .roundRect(rightX, scoreZoneY, rightW, scoreZoneH, 12)
      .fill({ color: 0x0b161f, alpha: 0.72 })
      .stroke({ color: MJ_PALETTE.gold, width: 1.3, alpha: 0.72 });
    stage.addChild(scoreBandBg);

    const builtStamp = buildLimitTierStamp(22);
    if (builtStamp) {
      stampGroup = builtStamp.container;
      stampGroup.position.set(
        rightX + Math.round(builtStamp.width * 0.5) + 18,
        scoreZoneY + Math.round(scoreZoneH * 0.5),
      );
      stage.addChild(stampGroup);
    }

    gainTextNode = makeText(
      t('mahjong.result.pointsUnit', { n: formatPoints(gainPtsTarget) }),
      stageW >= 820 ? 38 : 30,
      MJ_PALETTE.ivory,
      {
        bold: true,
        anchorX: 1,
        anchorY: 0.5,
        strokeColor: MJ_PALETTE.goldDark,
        strokeWidth: 4,
      },
    );
    const maxGainW = Math.max(140, rightW - (builtStamp ? builtStamp.width + 44 : 28));
    if (gainTextNode.width > maxGainW) {
      gainTextNode.scale.set(maxGainW / gainTextNode.width);
    }
    gainTextNode.position.set(rightX + rightW - 18, scoreZoneY + Math.round(scoreZoneH * 0.5));
    stage.addChild(gainTextNode);

    // Bottom Bar: Compact 4-Seat Score Flow Strip (left) + Next Round CTA Button (right)
    const nextBtnW = Math.min(168, Math.max(122, Math.round(rightW * 0.27)));
    const seatsAreaW = rightW - nextBtnW - 12;
    const seatCount = match.playerCount;
    const seatGap = 6;
    const seatCardW = Math.floor((seatsAreaW - seatGap * (seatCount - 1)) / seatCount);

    for (let s = 0; s < seatCount; s++) {
      const seat = match.seats[s];
      const delta = result.scoreDeltas[s] ?? 0;
      const afterScore = result.scoresAfter[s] ?? seat.score;
      const beforeScore = afterScore - delta;

      const sGroup = new Container();
      sGroup.eventMode = 'none';
      sGroup.position.set(rightX + s * (seatCardW + seatGap), footerY);
      stage.addChild(sGroup);

      const sBg = new Graphics();
      sBg
        .roundRect(0, 0, seatCardW, footerH, 9)
        .fill({ color: delta > 0 ? 0x143326 : delta < 0 ? 0x331919 : 0x162129, alpha: 0.92 })
        .stroke({
          color: delta > 0 ? MJ_PALETTE.emerald : delta < 0 ? MJ_PALETTE.crimson : MJ_PALETTE.goldMuted,
          width: 1.1,
        });
      sGroup.addChild(sBg);

      const sName = seat.isHuman
        ? ctx.playerName()
        : seat.profile
          ? characterName(seat.profile.role, seat.profile.gender)
          : windLabel(seat.seatWind);
      const topLbl = makeText(`${windLabel(seat.seatWind)} ${sName}`, 10.5, MJ_PALETTE.ivorySoft, { bold: true });
      if (topLbl.width > seatCardW - 12) topLbl.scale.set((seatCardW - 12) / topLbl.width);
      topLbl.position.set(6, 5);
      sGroup.addChild(topLbl);

      const scoreNode = makeText(formatPoints(afterScore), 12.5, MJ_PALETTE.ivory, { bold: true });
      if (scoreNode.width > seatCardW - 12) scoreNode.scale.set((seatCardW - 12) / scoreNode.width);
      scoreNode.position.set(6, 21);
      sGroup.addChild(scoreNode);

      const deltaColor = delta > 0 ? 0x62f0a0 : delta < 0 ? 0xff7b73 : MJ_PALETTE.muted;
      const deltaNode = makeText(formatSignedPoints(delta), 11, deltaColor, {
        bold: true,
        anchorX: 1,
        anchorY: 0.5,
      });
      if (deltaNode.width > seatCardW - 12) deltaNode.scale.set((seatCardW - 12) / deltaNode.width);
      deltaNode.position.set(seatCardW - 6, footerH - 11);
      sGroup.addChild(deltaNode);

      seatAnims.push({
        group: sGroup,
        baseY: footerY,
        scoreNode,
        deltaNode,
        beforeScore,
        afterScore,
        delta,
      });
    }

    nextBtn = createButton({
      width: nextBtnW,
      height: footerH,
      label: result.matchEndsAfterRound ? t('mahjong.result.toFinal') : t('mahjong.result.nextRound'),
      tone: 'gold',
      fontSize: 15,
      radius: 12,
      bold: true,
      onTap: opts.onAdvance,
      markDirty: ctx.markDirty,
    });
    nextBtn.position.set(rightX + rightW - nextBtnW, footerY);
    stage.addChild(nextBtn);
  } else {
    // ========================================================================
    // PORTRAIT / NARROW MAHJONG SOUL VARIANT
    // ========================================================================
    const heroH = Math.min(168, Math.max(132, Math.round(stageH * 0.28)));
    const leftW = Math.round(stageW * 0.38);

    portraitStageGroup = new Container();
    portraitStageGroup.eventMode = 'none';
    stage.addChild(portraitStageGroup);

    const charMask = new Graphics();
    charMask.rect(-12, -32, leftW + 24, heroH + 32).fill({ color: 0xffffff });
    charMask.eventMode = 'none';
    portraitStageGroup.addChild(charMask);

    const charHolder = new Container();
    charHolder.eventMode = 'none';
    charHolder.mask = charMask;
    portraitStageGroup.addChild(charHolder);

    if (!winSeat.isHuman && winSeat.profile) {
      const fullTex = ctx.fullPortraitTexture?.(winSeat.profile.role, winSeat.profile.gender);
      if (fullTex && !fullTex.destroyed) {
        const spr = new Sprite({ texture: fullTex, roundPixels: true });
        spr.eventMode = 'none';
        const tw = Math.max(1, fullTex.width || 1);
        const th = Math.max(1, fullTex.height || 1);
        const targetH = Math.round(heroH * 1.45);
        const targetW = Math.round(tw * (targetH / th));
        spr.anchor.set(0.5, 0);
        spr.width = targetW;
        spr.height = targetH;
        spr.position.set(Math.round(leftW * 0.5), -10);
        charHolder.addChild(spr);
        showWinPortrait(spr);
      } else if (!awaitWinPortrait()) {
        const pSize = Math.min(leftW - 18, heroH - 36);
        const portrait = createPortraitFrame({
          size: pSize,
          role: winSeat.profile.role,
          gender: winSeat.profile.gender,
          expression: 'happy',
          portraitTexture: ctx.portraitTexture,
          shape: 'rounded',
          borderColor: MJ_PALETTE.goldBright,
          borderWidth: 2.5,
        });
        portrait.position.set(Math.round((leftW - pSize) * 0.5), 10);
        charHolder.addChild(portrait);
      }
    } else {
      const fullTex = ctx.playerFullPortraitTexture('happy');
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
        showWinPortrait(spr);
      } else if (!awaitWinPortrait()) {
        const eSize = Math.min(leftW - 22, heroH - 42);
        const avatar = createPlayerAvatarFrame({
          size: eSize,
          playerAvatarTexture: ctx.playerAvatarTexture,
          expression: 'happy',
          playerName: ctx.playerName(),
          shape: 'rounded',
          borderColor: MJ_PALETTE.goldBright,
          borderWidth: 2.5,
        });
        avatar.position.set(Math.round((leftW - eSize) * 0.5), Math.round((heroH - 28 - eSize) * 0.5) + 4);
        charHolder.addChild(avatar);
      }
    }

    // Bottom-left compact nameplate on portrait hero
    const npH = 26;
    const npBg = new Graphics();
    npBg
      .poly([0, 0, leftW - 6, 0, leftW - 14, npH, 0, npH], true)
      .fill({ color: 0x14261e, alpha: 0.92 })
      .stroke({ color: MJ_PALETTE.goldBright, width: 1.4 });
    npBg.position.set(6, heroH - npH - 4);
    portraitStageGroup.addChild(npBg);

    const npText = makeText(`${windLabel(winSeat.seatWind)} · ${winnerName}`, 12, MJ_PALETTE.ivory, { bold: true });
    if (npText.width > leftW - 24) npText.scale.set((leftW - 24) / npText.width);
    npText.position.set(12, heroH - npH - 4 + Math.round((npH - npText.height) * 0.5));
    portraitStageGroup.addChild(npText);

    // Right side of portrait hero: Splash + Medallion + Tier Stamp + Big Score
    const rx = leftW + 4;
    const rw = stageW - rx - 10;

    const roundPill = createPill(subtitle, 0x1e1610, MJ_PALETTE.goldBright, {
      borderColor: MJ_PALETTE.goldMuted,
      fontSize: 10,
      height: 20,
      padX: 7,
      maxWidth: rw,
    });
    roundPill.container.position.set(rx, 8);
    stage.addChild(roundPill.container);

    const splashW = Math.min(92, Math.round(rw * 0.46));
    const splashH = Math.round(splashW * 0.58);
    actionSplashGroup = buildActionSplash(splashW, splashH);
    actionSplashGroup.position.set(rx + Math.round(splashW * 0.5), 34 + Math.round(splashH * 0.5));
    stage.addChild(actionSplashGroup);

    const medSize = Math.min(72, Math.round(rw * 0.40));
    medallionGroup = buildHanMedallion(medSize);
    medallionGroup.position.set(rx + rw - Math.round(medSize * 0.52), 30 + Math.round(medSize * 0.5));
    stage.addChild(medallionGroup);

    const builtStamp = buildLimitTierStamp(15);
    if (builtStamp) {
      stampGroup = builtStamp.container;
      stampGroup.position.set(rx + Math.round(builtStamp.width * 0.5) + 2, heroH - 46);
      stage.addChild(stampGroup);
    }

    gainTextNode = makeText(
      t('mahjong.result.pointsUnit', { n: formatPoints(gainPtsTarget) }),
      24,
      MJ_PALETTE.ivory,
      {
        bold: true,
        anchorX: 1,
        anchorY: 0.5,
        strokeColor: MJ_PALETTE.goldDark,
        strokeWidth: 3.5,
      },
    );
    if (gainTextNode.width > rw - 4) gainTextNode.scale.set((rw - 4) / gainTextNode.width);
    gainTextNode.position.set(rx + rw, heroH - 18);
    stage.addChild(gainTextNode);

    // Scrollable Middle Body
    const footerH = 54;
    const scrollTop = heroH + 6;
    const scrollH = Math.max(100, stageH - scrollTop - footerH - 8);
    const bodyW = stageW - 20;
    const bodyScroll = createScrollContainer({
      width: bodyW,
      height: scrollH,
      onBackgroundTap: () => triggerSkipFn(),
      markDirty: ctx.markDirty,
    });
    bodyScroll.root.position.set(10, scrollTop);
    stage.addChild(bodyScroll.root);
    scrollHandles.push(bodyScroll);
    disposables.push(() => bodyScroll.dispose());

    const usableW = bodyW - 8;
    let curY = 2;

    if (result.winners.length > 1) {
      const tabW = Math.min(150, Math.floor((usableW - (result.winners.length - 1) * 6) / result.winners.length));
      result.winners.forEach((w, idx) => {
        const seat = match.seats[w.seat];
        const wName = seat.isHuman
          ? ctx.playerName()
          : seat.profile
            ? characterName(seat.profile.role, seat.profile.gender)
            : windLabel(seat.seatWind);
        const tabBtn = createButton({
          width: tabW,
          height: 30,
          label: `${windLabel(seat.seatWind)} · ${wName}`,
          tone: idx === safeIdx ? 'gold' : 'plain',
          fontSize: 11.5,
          radius: 9,
          onTap: () => opts.onSelectWinnerTab(idx),
          markDirty: ctx.markDirty,
        });
        tabBtn.position.set(idx * (tabW + 6), curY);
        bodyScroll.content.addChild(tabBtn);
      });
      curY += 34;
    }

    const handH = buildHandRowInto(bodyScroll.content, 0, curY, usableW, 28);
    curY += handH + 8;

    const doraH = buildDoraStripInto(bodyScroll.content, 0, curY, usableW, 19);
    curY += doraH + 8;

    const yakuWrap = new Container();
    yakuWrap.position.set(0, curY);
    bodyScroll.content.addChild(yakuWrap);
    curY += buildYakuRowsInto(yakuWrap, usableW, usableW >= 420 ? 2 : 1) + 8;

    for (let s = 0; s < match.playerCount; s++) {
      const seat = match.seats[s];
      const delta = result.scoreDeltas[s] ?? 0;
      const afterScore = result.scoresAfter[s] ?? seat.score;
      const beforeScore = afterScore - delta;
      const rowH = 38;

      const rGroup = new Container();
      rGroup.eventMode = 'none';
      rGroup.position.set(0, curY);
      bodyScroll.content.addChild(rGroup);

      const rBg = new Graphics();
      rBg
        .roundRect(0, 0, usableW, rowH, 8)
        .fill({ color: delta > 0 ? 0x143326 : delta < 0 ? 0x331919 : 0x162129, alpha: 0.92 })
        .stroke({
          color: delta > 0 ? MJ_PALETTE.emerald : delta < 0 ? MJ_PALETTE.crimson : MJ_PALETTE.goldMuted,
          width: 1,
        });
      rGroup.addChild(rBg);

      const sName = seat.isHuman
        ? ctx.playerName()
        : seat.profile
          ? characterName(seat.profile.role, seat.profile.gender)
          : windLabel(seat.seatWind);

      const deltaColor = delta > 0 ? 0x62f0a0 : delta < 0 ? 0xff7b73 : MJ_PALETTE.muted;
      const deltaNode = makeText(formatSignedPoints(delta), 13.5, deltaColor, {
        bold: true,
        anchorX: 1,
        anchorY: 0.5,
      });
      deltaNode.position.set(usableW - 10, Math.round(rowH * 0.5));
      rGroup.addChild(deltaNode);

      const scoreNode = makeText(formatPoints(afterScore), 12.5, MJ_PALETTE.ivorySoft, {
        anchorX: 1,
        anchorY: 0.5,
      });
      scoreNode.position.set(usableW - 10 - deltaNode.width - 12, Math.round(rowH * 0.5));
      rGroup.addChild(scoreNode);

      const nameLbl = makeText(`${windLabel(seat.seatWind)} · ${sName}`, 13, MJ_PALETTE.ivory, { bold: true });
      const maxNameW = Math.max(60, usableW - 10 - deltaNode.width - 12 - scoreNode.width - 20);
      if (nameLbl.width > maxNameW) nameLbl.scale.set(maxNameW / nameLbl.width);
      nameLbl.position.set(10, Math.round((rowH - nameLbl.height) * 0.5));
      rGroup.addChild(nameLbl);

      seatAnims.push({
        group: rGroup,
        baseY: curY,
        scoreNode,
        deltaNode,
        beforeScore,
        afterScore,
        delta,
      });
      curY += rowH + 5;
    }

    bodyScroll.setContentHeight(curY + 4);

    const btnW = Math.min(240, bodyW);
    nextBtn = createButton({
      width: btnW,
      height: 42,
      label: result.matchEndsAfterRound ? t('mahjong.result.toFinal') : t('mahjong.result.nextRound'),
      tone: 'gold',
      fontSize: 15,
      radius: 12,
      bold: true,
      onTap: opts.onAdvance,
      markDirty: ctx.markDirty,
    });
    nextBtn.position.set(Math.round((stageW - btnW) * 0.5), stageH - footerH + 4);
    stage.addChild(nextBtn);
  }

  // Deterministic 6-stage animation timeline
  const winTileStartMs = Math.min(400, 140 + closedTileAnims.length * 17 + 80);
  const hasUra = uraFlipItems.length > 0;
  const yakuStartMs = hasUra ? 640 : 560;
  const yakuStepMs =
    yakuAnims.length <= 1 ? 0 : Math.min(105, Math.floor(780 / Math.max(1, yakuAnims.length)));
  const yakuEndMs = yakuStartMs + Math.max(0, yakuAnims.length - 1) * yakuStepMs + 175;
  const scoreStartMs = yakuEndMs + 90;
  const stampStartMs = scoreStartMs + 60;
  const deltaStartMs = scoreStartMs + 220;
  const mainEndMs = Math.max(
    scoreStartMs + 640,
    stampGroup ? stampStartMs + 700 : 0,
    deltaStartMs + Math.max(0, seatAnims.length - 1) * 55 + 480,
  );
  const totalActiveEndMs = stampHasBreathingGlow ? mainEndMs + 2200 : mainEndMs;

  let sfxUraPlayed = false;
  let sfxStampPlayed = false;
  let sfxYakuCount = 0;
  let settledFinalFrame = false;

  const applyFrame = (elapsed: number, silent: boolean): void => {
    // Stage 1: Scrim + Cinema Stage Elastic Entrance + Portrait Slide-In + Action Splash
    scrim.alpha = easeOutCubic(clamp01(elapsed / 180));

    const cardP = clamp01(elapsed / 240);
    const cardScale = 0.92 + 0.08 * easeOutBack(cardP, 1.2);
    stage.scale.set(cardScale, cardScale);
    stage.y = baseStageY + (1 - easeOutCubic(cardP)) * 14;
    stage.alpha = clamp01(elapsed / 160);

    const sheenP = clamp01((elapsed - 90) / 360);
    if (sheenP > 0 && sheenP < 1) {
      cardSheenGfx.x = -50 + sheenP * (stageW + 110);
      cardSheenGfx.alpha = Math.sin(sheenP * Math.PI) * 0.44;
    } else {
      cardSheenGfx.alpha = 0;
    }

    if (portraitStageGroup) {
      const pSlide = clamp01((elapsed - 50) / 280);
      portraitStageGroup.x = -(1 - easeOutCubic(pSlide)) * 44;
      portraitStageGroup.alpha = easeOutCubic(pSlide);
    }
    if (actionSplashGroup) {
      const sp = clamp01((elapsed - 120) / 220);
      actionSplashGroup.alpha = easeOutCubic(sp);
      const s = 1.45 - 0.45 * easeOutBack(sp, 1.35);
      actionSplashGroup.scale.set(s, s);
    }

    // Stage 2: Hand tiles wave + Melds + Winning Tile slam & star flare
    for (let i = 0; i < closedTileAnims.length; i++) {
      const item = closedTileAnims[i];
      const p = clamp01((elapsed - (140 + i * 17)) / 160);
      item.node.alpha = easeOutCubic(p);
      item.node.y = item.baseY + (1 - easeOutBack(p, 1.05)) * 14;
    }
    const meldStart = 140 + closedTileAnims.length * 17 + 30;
    for (let i = 0; i < meldAnims.length; i++) {
      const item = meldAnims[i];
      const p = clamp01((elapsed - (meldStart + i * 45)) / 170);
      item.node.alpha = easeOutCubic(p);
      item.node.y = item.baseY + (1 - easeOutCubic(p)) * 12;
    }
    if (winTileGroup) {
      const wp = clamp01((elapsed - winTileStartMs) / 200);
      winTileGroup.alpha = clamp01(wp * 2.2);
      const wScale = wp >= 1 ? 1 : 1.24 - 0.24 * easeOutBack(wp, 1.25);
      winTileGroup.scale.set(wScale, wScale);
      winTileGroup.y = winTileBaseY - (1 - easeOutBack(wp, 1.2)) * 22;

      const flareP = clamp01((elapsed - (winTileStartMs + 110)) / 330);
      if (winHighlightGfx) {
        winHighlightGfx.alpha = flareP > 0 && flareP < 1 ? 0.55 + 0.45 * Math.sin(flareP * Math.PI) : wp > 0 ? 1 : 0;
      }
      if (winStarGfx) {
        if (flareP > 0 && flareP < 1) {
          const ss = 0.35 + 1.0 * easeOutCubic(flareP);
          winStarGfx.scale.set(ss, ss);
          winStarGfx.alpha = Math.sin(flareP * Math.PI) * 0.95;
        } else {
          winStarGfx.alpha = 0;
        }
      }
    }

    // Stage 3: Dora pop-in + Ura-Dora 3D flip
    if (doraStripGroup) {
      doraStripGroup.alpha = easeOutCubic(clamp01((elapsed - 340) / 140));
    }
    for (let i = 0; i < doraPopNodes.length; i++) {
      const p = clamp01((elapsed - (380 + i * 55)) / 160);
      const s = 0.4 + 0.6 * easeOutBack(p, 1.5);
      doraPopNodes[i].scale.set(s, s);
      doraPopNodes[i].alpha = easeOutCubic(p);
    }
    for (let i = 0; i < uraFlipItems.length; i++) {
      const item = uraFlipItems[i];
      const popP = clamp01((elapsed - (400 + i * 45)) / 120);
      const flipStart = 530 + i * 65;
      const flipP = clamp01((elapsed - flipStart) / 210);
      if (!silent && !sfxUraPlayed && flipP >= 0.45) {
        sfxUraPlayed = true;
        opts.playSfx?.('tile');
      }
      if (flipP <= 0) {
        const ps = 0.4 + 0.6 * easeOutBack(popP, 1.3);
        item.holder.scale.set(ps, ps);
        item.holder.y = item.baseY;
        item.holder.alpha = easeOutCubic(popP);
        item.backSpr.visible = true;
        item.frontSpr.visible = false;
        item.flashGfx.alpha = 0;
      } else if (flipP < 0.5) {
        const sx = Math.max(0.04, 1 - flipP * 2);
        item.holder.scale.set(sx, 1);
        item.holder.y = item.baseY - Math.sin(flipP * Math.PI) * 4;
        item.holder.alpha = 1;
        item.backSpr.visible = true;
        item.frontSpr.visible = false;
        item.flashGfx.alpha = flipP * 1.4;
      } else {
        const sx = Math.max(0.04, (flipP - 0.5) * 2);
        item.holder.scale.set(sx, 1);
        item.holder.y = item.baseY - Math.sin(flipP * Math.PI) * 4;
        item.holder.alpha = 1;
        item.backSpr.visible = false;
        item.frontSpr.visible = true;
        item.flashGfx.alpha = Math.sin(flipP * Math.PI) * 0.85;
      }
    }

    // Stage 4: Yaku staggered roll-call
    for (let i = 0; i < yakuAnims.length; i++) {
      const item = yakuAnims[i];
      const t0 = yakuStartMs + i * yakuStepMs;
      const p = clamp01((elapsed - t0) / 175);
      if (!silent && p > 0.05 && i < 3 && sfxYakuCount <= i) {
        sfxYakuCount = i + 1;
        opts.playSfx?.('tile');
      }
      item.group.alpha = easeOutCubic(p);
      item.group.x = item.baseX - (1 - easeOutCubic(p)) * 18;
      const vs = 0.72 + 0.28 * easeOutBack(p, 1.8);
      item.valNode.scale.set(vs, vs);
      if (item.flashGfx) {
        item.flashGfx.alpha = p > 0 && p < 1 ? Math.sin(p * Math.PI) * 0.75 : 0;
      }
    }

    // Stage 5: Gold Medallion reveal + Score Roll-up + Limit Tier Stamp Slam
    if (medallionGroup) {
      const mp = clamp01((elapsed - (scoreStartMs - 60)) / 240);
      medallionGroup.alpha = easeOutCubic(mp);
      const ms = 0.55 + 0.45 * easeOutBack(mp, 1.55);
      medallionGroup.scale.set(ms, ms);
    }
    if (gainTextNode) {
      const rollP = clamp01((elapsed - scoreStartMs) / 460);
      gainTextNode.alpha = clamp01(rollP * 4);
      const curPts = rollP >= 1 ? gainPtsTarget : Math.round(gainPtsTarget * easeOutExpo(rollP));
      setTextIfChanged(gainTextNode, t('mahjong.result.pointsUnit', { n: formatPoints(curPts) }));
      const bounceP = clamp01((elapsed - (scoreStartMs + 440)) / 180);
      const gs = bounceP > 0 && bounceP < 1 ? 1 + 0.14 * Math.sin(bounceP * Math.PI) : 1;
      gainTextNode.scale.set(gs, gs);
    }
    if (stampGroup) {
      const slamP = clamp01((elapsed - stampStartMs) / 200);
      if (!silent && !sfxStampPlayed && slamP >= 0.65) {
        sfxStampPlayed = true;
        opts.playSfx?.(stampIsMajor ? 'win' : 'call');
      }
      if (slamP <= 0) {
        stampGroup.alpha = 0;
        stampGroup.scale.set(2.2, 2.2);
      } else {
        stampGroup.alpha = clamp01(slamP * 2.5);
        const s = slamP >= 1 ? 1 : 2.2 - 1.2 * easeOutBack(slamP, 1.15);
        stampGroup.scale.set(s, s);
      }

      const waveP = clamp01((elapsed - (stampStartMs + 140)) / 420);
      if (stampRingGfx) {
        if (waveP > 0 && waveP < 1) {
          const rs = 0.6 + 1.55 * easeOutCubic(waveP);
          stampRingGfx.scale.set(rs, rs);
          stampRingGfx.alpha = (1 - waveP) * 0.9;
        } else {
          stampRingGfx.alpha = 0;
        }
      }

      const sparkP = clamp01((elapsed - (stampStartMs + 140)) / 540);
      for (let sp = 0; sp < stampSparks.length; sp++) {
        const sk = stampSparks[sp];
        if (sparkP > 0 && sparkP < 1) {
          const ep = easeOutCubic(sparkP);
          sk.gfx.position.set(sk.vx * ep, sk.vy * ep + sparkP * sparkP * 18);
          sk.gfx.rotation = sparkP * sk.rotSpeed;
          sk.gfx.alpha = (1 - sparkP) * 0.95;
        } else {
          sk.gfx.alpha = 0;
        }
      }

      if (stampGlowGfx) {
        if (slamP >= 1 && !skipped && elapsed < totalActiveEndMs) {
          const fadeTail = elapsed > mainEndMs ? 1 - clamp01((elapsed - mainEndMs) / 2200) : 1;
          stampGlowGfx.alpha = (0.35 + 0.35 * Math.sin(elapsed * 0.007)) * fadeTail;
        } else {
          stampGlowGfx.alpha = slamP >= 1 ? 0.25 : 0;
        }
      }
    }

    // Stage 6: 4-Seat Score Flow
    for (let s = 0; s < seatAnims.length; s++) {
      const item = seatAnims[s];
      const t0 = deltaStartMs + s * 55;
      const rowP = clamp01((elapsed - t0) / 160);
      item.group.alpha = easeOutCubic(rowP);
      item.group.y = item.baseY + (1 - easeOutCubic(rowP)) * 8;

      const scoreP = clamp01((elapsed - (t0 + 40)) / 420);
      const curScore =
        scoreP >= 1
          ? item.afterScore
          : Math.round(item.beforeScore + (item.afterScore - item.beforeScore) * easeOutCubic(scoreP));
      setTextIfChanged(item.scoreNode, formatPoints(curScore));

      const deltaP = clamp01((elapsed - (t0 + 110)) / 230);
      item.deltaNode.alpha = easeOutCubic(deltaP);
      const ds = 0.6 + 0.4 * easeOutBack(deltaP, 1.7);
      item.deltaNode.scale.set(ds, ds);
    }
  };

  triggerSkipFn = (): boolean => {
    if (skipped || settledFinalFrame) return false;
    skipped = true;
    settledFinalFrame = true;
    opts.onAnimationSkipped?.();
    applyFrame(Infinity, true);
    ctx.markDirty();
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
      if (overlayDoraShimmers.length > 0) {
        for (let i = 0; i < overlayDoraShimmers.length; i++) {
          overlayDoraShimmers[i].update(now);
        }
        dirty = true;
      }
      if (animatePortraitFade(now)) dirty = true;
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

function buildDrawRoundResultOverlay(
  parent: Container,
  ctx: MahjongOverlayContext,
  opts: {
    match: MahjongMatch;
    result: RoundResult;
    onAdvance: () => void;
    animStartAt?: number;
    skipAnimation?: boolean;
    onAnimationSkipped?: () => void;
    playSfx?: (kind: OverlaySfxKind) => void;
  },
): OverlayHandle {
  const { match, result } = opts;
  const title = drawKindTitle(result.drawKind);
  const isDrawKyuushu = result.kind === 'draw' && result.drawKind === 'kyuushu';
  const rawKyuushuSeat = isDrawKyuushu
    ? (result.drawSeat ??
        (match.lastEvent?.kind === 'draw_round' ? match.lastEvent.seat : match.turnSeat))
    : null;
  const kyuushuSeat =
    rawKyuushuSeat !== null &&
    Number.isInteger(rawKyuushuSeat) &&
    rawKyuushuSeat >= 0 &&
    rawKyuushuSeat < match.playerCount
      ? rawKyuushuSeat
      : null;
  const seatDisplayName = (s: number): string => {
    const seat = match.seats[s];
    return seat.isHuman
      ? ctx.playerName()
      : seat.profile
        ? characterName(seat.profile.role, seat.profile.gender)
        : windLabel(seat.seatWind);
  };
  const baseSubtitle = `${roundLabel(result.roundWind, result.roundNumber)} · ${t('mahjong.table.honba', { n: result.honba })}`;
  const subtitle =
    isDrawKyuushu && kyuushuSeat !== null
      ? `${baseSubtitle} · ${seatDisplayName(kyuushuSeat)}`
      : baseSubtitle;

  let skipped = Boolean(opts.skipAnimation);
  const startAt = opts.animStartAt ?? performance.now();
  let triggerSkipFn: () => boolean = () => false;

  const isWide = ctx.width >= 680;
  const availW = Math.max(296, ctx.width - ctx.inset.left - ctx.inset.right - 16);
  const availH = Math.max(320, ctx.height - ctx.inset.top - ctx.inset.bottom - 16);
  const stageW = isWide ? Math.min(920, availW) : availW;
  const stageH = isWide ? Math.min(580, availH) : Math.min(640, availH);
  const stageX = Math.round(ctx.inset.left + (ctx.width - ctx.inset.left - ctx.inset.right - stageW) * 0.5);
  const stageY = Math.round(ctx.inset.top + (ctx.height - ctx.inset.top - ctx.inset.bottom - stageH) * 0.5);

  const scrim = new Graphics();
  scrim.rect(0, 0, ctx.width, ctx.height).fill({ color: 0x070504, alpha: 0.78 });
  scrim.eventMode = 'static';
  scrim.hitArea = new Rectangle(0, 0, ctx.width, ctx.height);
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
  outerShadow.roundRect(-4, 7, stageW + 8, stageH + 4, 18).fill({ color: 0x030201, alpha: 0.54 });
  stage.addChild(outerShadow);

  // Clipped stage surface: settlement-board.webp + calm dark-indigo gradient readability backing
  const boardMask = new Graphics();
  boardMask.roundRect(0, 0, stageW, stageH, 16).fill({ color: 0xffffff });
  boardMask.eventMode = 'none';
  stage.addChild(boardMask);

  const boardBgLayer = new Container();
  boardBgLayer.eventMode = 'none';
  boardBgLayer.mask = boardMask;
  stage.addChild(boardBgLayer);

  const fallbackBg = new Graphics();
  fallbackBg.rect(0, 0, stageW, stageH).fill({ color: 0x101a24 });
  boardBgLayer.addChild(fallbackBg);

  const boardTex = ctx.artTexture?.('art/mahjong/settlement-board.webp');
  if (boardTex && !boardTex.destroyed) {
    const boardSpr = new Sprite({ texture: boardTex, roundPixels: true });
    boardSpr.eventMode = 'none';
    fitCoverSprite(boardSpr, boardTex, stageW, stageH);
    boardBgLayer.addChild(boardSpr);
  }

  // Soft dark-indigo atmospheric readability veil (darker center/bottom, subtle warm top aura)
  const veil = new Graphics();
  veil.rect(0, 0, stageW, stageH).fill({ color: 0x0d1722, alpha: 0.78 });
  veil.rect(0, 0, stageW, isWide ? 104 : 90).fill({ color: 0x16222c, alpha: 0.42 });
  veil.rect(0, stageH - 72, stageW, 72).fill({ color: 0x091018, alpha: 0.52 });
  boardBgLayer.addChild(veil);

  // Single refined warm-gold outer border (no double wireframe, no corner clutter)
  const frameGfx = new Graphics();
  frameGfx.eventMode = 'none';
  frameGfx
    .roundRect(0, 0, stageW, stageH, 16)
    .stroke({ color: MJ_PALETTE.gold, width: 2, alpha: 0.92 });
  stage.addChild(frameGfx);

  // --- Top Ritual Header Zone ---
  const headerH = isWide ? 94 : 84;
  const headerCenterX = Math.round(stageW * 0.5);
  const headerCenterY = Math.round(headerH * 0.46);

  let splashGroup: Container | null = null;
  const splashTex = ctx.artTexture?.('art/mahjong/brush-splash-red.webp');
  if (splashTex && !splashTex.destroyed) {
    splashGroup = new Container();
    splashGroup.eventMode = 'none';
    splashGroup.position.set(headerCenterX, headerCenterY);
    const spr = new Sprite({ texture: splashTex, roundPixels: true });
    spr.anchor.set(0.5, 0.5);
    spr.width = isWide ? 340 : 244;
    spr.height = isWide ? 92 : 68;
    spr.alpha = 0.36;
    splashGroup.addChild(spr);
    stage.addChild(splashGroup);
  }

  const titleGroup = new Container();
  titleGroup.eventMode = 'none';
  titleGroup.position.set(headerCenterX, headerCenterY - (isWide ? 6 : 5));
  stage.addChild(titleGroup);

  const titleNode = makeText(title, isWide ? 34 : 26, 0xfff3d1, {
    bold: true,
    anchorX: 0.5,
    anchorY: 0.5,
    strokeColor: 0x140c06,
    strokeWidth: 4,
  });
  const maxTitleW = Math.max(120, stageW - 48);
  if (titleNode.width > maxTitleW) {
    titleNode.scale.set(maxTitleW / titleNode.width);
  }
  titleGroup.addChild(titleNode);

  const subPill = createPill(subtitle, 0x1a382c, MJ_PALETTE.goldBright, {
    fontSize: isWide ? 12 : 11,
    height: isWide ? 24 : 22,
    padX: 12,
  });
  const subPillGroup = new Container();
  subPillGroup.eventMode = 'none';
  subPillGroup.pivot.set(subPill.width * 0.5, subPill.height * 0.5);
  subPillGroup.position.set(headerCenterX, headerH - (isWide ? 14 : 12));
  subPillGroup.addChild(subPill.container);
  stage.addChild(subPillGroup);

  // Subtle horizontal divider separating header & reveal list
  const headerDiv = new Graphics();
  headerDiv.eventMode = 'none';
  headerDiv.rect(24, headerH + 2, stageW - 48, 1).fill({ color: MJ_PALETTE.gold, alpha: 0.28 });
  stage.addChild(headerDiv);

  // --- Middle Four-Player Tenpai Reveal Zone ---
  const footerH = 62;
  const bodyPadX = isWide ? 24 : 12;
  const bodyTop = headerH + 12;
  const bodyW = stageW - bodyPadX * 2;
  const bodyH = Math.max(140, stageH - bodyTop - footerH - 8);

  const scroll = createScrollContainer({
    width: bodyW,
    height: bodyH,
    onBackgroundTap: () => {
      triggerSkipFn();
    },
    markDirty: ctx.markDirty,
  });
  scroll.root.position.set(bodyPadX, bodyTop);
  stage.addChild(scroll.root);

  const usableW = bodyW - 8;
  const seatCount = match.playerCount;
  const isDrawExhaustive = result.kind === 'draw' && result.drawKind === 'exhaustive';

  // Build active dora set from match dora indicators for shimmering tenpai hands
  const roundDoraTypes = new Set<TileType>();
  for (const ind of match.doraIndicators) {
    roundDoraTypes.add(doraFromIndicator(ind, match.mode));
  }
  const isRoundDora = (tile: TileInstance): boolean =>
    Boolean(tile.red) ||
    roundDoraTypes.has(tile.type) ||
    (match.mode === '3p' && tile.type === 30);
  const overlayDoraShimmers: DoraShimmerHandle[] = [];
  const shimmerPhase = { count: 0 };

  const seatAnims: Array<{
    group: Container;
    baseY: number;
    scoreNode: Text;
    deltaNode: Text;
    beforeScore: number;
    afterScore: number;
    delta: number;
    stampHolder: Container | null;
    stampFlash: Graphics | null;
    revealedTiles: Array<{ node: Container | Sprite; baseY: number }>;
  }> = [];

  let curY = 2;
  const rowGap = isWide ? 10 : 8;

  for (let s = 0; s < seatCount; s++) {
    const seat = match.seats[s];
    const isTenpai = result.tenpaiSeats.includes(s);
    const isNagashi = result.nagashiSeats.includes(s);
    const delta = result.scoreDeltas[s] ?? 0;
    const afterScore = result.scoresAfter[s] ?? seat.score;
    const beforeScore = afterScore - delta;

    const isKyuushuDeclarant = isDrawKyuushu && s === kyuushuSeat;
    const showRevealedHand = (isDrawExhaustive && isTenpai) || isKyuushuDeclarant;
    const tenpaiWaits =
      isDrawExhaustive && isTenpai
        ? getWaitingTiles(toCounts(seat.hand), seat.melds.length, match.mode)
        : [];
    const headerRowH = isWide ? 56 : 52;
    const revTileW = showRevealedHand
      ? Math.max(17, Math.min(isWide ? 28 : 22, Math.floor((usableW - 36) / 16)))
      : 0;
    const revTileH = showRevealedHand ? Math.round(revTileW / MAHJONG_TILE_RATIO) : 0;
    const waitTileW =
      tenpaiWaits.length > 0 ? Math.max(16, Math.min(isWide ? 24 : 20, revTileW)) : 0;
    const waitTileH = waitTileW > 0 ? Math.round(waitTileW / MAHJONG_TILE_RATIO) : 0;
    const waitRowH = waitTileH > 0 ? waitTileH + 10 : 0;
    const rowH = showRevealedHand
      ? tenpaiWaits.length > 0
        ? headerRowH + revTileH + 12 + waitRowH + 10
        : headerRowH + revTileH + 14
      : headerRowH + 8;
    const rowBaseY = curY;

    const rowGroup = new Container();
    rowGroup.eventMode = 'none';
    rowGroup.position.set(0, rowBaseY);
    scroll.content.addChild(rowGroup);

    // Solid frosted jade-indigo / dark-indigo card (no wireframe outline)
    const cardFill =
      isNagashi || isKyuushuDeclarant
        ? 0x362814
        : isTenpai
          ? 0x15362b
          : 0x18222f;
    const accentBar =
      isNagashi || isKyuushuDeclarant
        ? MJ_PALETTE.goldBright
        : isTenpai
          ? 0x34c77b
          : 0x4b5c70;

    const rBg = new Graphics();
    rBg.roundRect(0, 3, usableW, rowH, 12).fill({ color: 0x05090e, alpha: 0.34 });
    rBg.roundRect(0, 0, usableW, rowH, 12).fill({ color: cardFill, alpha: 0.94 });
    // Left vertical status highlight bar
    rBg.roundRect(0, 8, 4.5, rowH - 16, 2.5).fill({ color: accentBar, alpha: 0.96 });
    rowGroup.addChild(rBg);

    // Left: Role Avatar + Seat Wind Badge + Name
    const avatarSize = isWide ? 44 : 40;
    const avatarX = 14;
    const avatarY = Math.round((headerRowH - avatarSize) * 0.5) + 4;
    const expr: MahjongExpression = isNagashi ? 'happy' : isTenpai ? 'smile' : isDrawExhaustive ? 'sad' : 'smile';
    if (!seat.isHuman && seat.profile) {
      const portrait = createPortraitFrame({
        size: avatarSize,
        role: seat.profile.role,
        gender: seat.profile.gender,
        expression: expr,
        portraitTexture: ctx.portraitTexture,
        shape: 'rounded',
        borderColor: isTenpai || isNagashi || isKyuushuDeclarant ? accentBar : 0x627488,
        borderWidth: 2,
      });
      portrait.position.set(avatarX, avatarY);
      rowGroup.addChild(portrait);
    } else {
      const playerAvatar = createPlayerAvatarFrame({
        size: avatarSize,
        playerAvatarTexture: ctx.playerAvatarTexture,
        expression: expr,
        playerName: ctx.playerName(),
        shape: 'rounded',
        borderColor: isTenpai || isNagashi || isKyuushuDeclarant ? accentBar : MJ_PALETTE.gold,
        borderWidth: 2,
      });
      playerAvatar.position.set(avatarX, avatarY);
      rowGroup.addChild(playerAvatar);
    }

    const infoX = avatarX + avatarSize + 10;
    const wPill = createPill(
      windLabel(seat.seatWind),
      isTenpai ? 0x1d523e : isKyuushuDeclarant ? 0x4a3519 : 0x263242,
      MJ_PALETTE.goldBright,
      { fontSize: 11, height: 21, padX: 7 },
    );
    wPill.container.position.set(infoX, Math.round(headerRowH * 0.5 - 10) + 4);
    rowGroup.addChild(wPill.container);

    const sName = seatDisplayName(s);
    const nameNode = makeText(sName, isWide ? 16 : 14, MJ_PALETTE.ivory, { bold: true });
    const nameX = infoX + wPill.width + 8;

    // Right: Dynamic score & bouncing delta
    const deltaColor = delta > 0 ? 0x62f0a0 : delta < 0 ? 0xff7b73 : 0x9aa6b2;
    const deltaNode = makeText(formatSignedPoints(delta), isWide ? 17 : 15, deltaColor, {
      bold: true,
      anchorX: 1,
      anchorY: 0.5,
    });
    deltaNode.position.set(usableW - 14, Math.round(headerRowH * 0.5 - 8) + 4);
    rowGroup.addChild(deltaNode);

    const scoreNode = makeText(formatPoints(afterScore), isWide ? 14 : 12.5, 0xd8e0e8, {
      bold: true,
      anchorX: 1,
      anchorY: 0.5,
    });
    scoreNode.position.set(usableW - 14, Math.round(headerRowH * 0.5 + 12) + 4);
    rowGroup.addChild(scoreNode);

    const rightReserve = Math.max(deltaNode.width, scoreNode.width) + 26;

    // Center-Right: Flipping Solid Tenpai / Noten / Kyuushu Stamp (+ Nagashi Mangan Gold Badge)
    let stampHolder: Container | null = null;
    let stampFlash: Graphics | null = null;
    let stampLeftEdge = usableW - rightReserve;

    if (isDrawExhaustive || isKyuushuDeclarant) {
      const stampLabel = isKyuushuDeclarant
        ? t('mahjong.actions.kyuushu')
        : isTenpai
          ? t('mahjong.table.tenpai')
          : t('mahjong.table.noten');
      const stampBgCol = isKyuushuDeclarant
        ? MJ_PALETTE.goldBtn
        : isTenpai
          ? 0x1d8a54
          : 0x333f4d;
      const stampTxtCol = isKyuushuDeclarant
        ? MJ_PALETTE.inkDark
        : isTenpai
          ? 0xffe999
          : 0xb5c0cc;
      const stampText = makeText(stampLabel, isWide ? 14 : 12, stampTxtCol, {
        bold: true,
        anchorX: 0.5,
        anchorY: 0.5,
      });
      const stW = Math.max(isWide ? 72 : 56, Math.ceil(stampText.width + (isWide ? 24 : 16)));
      const stH = isWide ? 30 : 26;

      stampHolder = new Container();
      stampHolder.eventMode = 'none';
      const stCenterX = usableW - rightReserve - stW * 0.5 - 8;
      const stCenterY = Math.round(headerRowH * 0.5) + 4;
      stampHolder.position.set(stCenterX, stCenterY);

      const stBody = new Graphics();
      stBody.roundRect(-stW * 0.5, -stH * 0.5 + 2, stW, stH, 8).fill({ color: 0x071018, alpha: 0.35 });
      stBody.roundRect(-stW * 0.5, -stH * 0.5, stW, stH, 8).fill({ color: stampBgCol, alpha: 0.98 });
      stampHolder.addChild(stBody);
      stampHolder.addChild(stampText);

      if (isTenpai || isNagashi || isKyuushuDeclarant) {
        stampFlash = new Graphics();
        stampFlash
          .roundRect(-stW * 0.5 - 4, -stH * 0.5 - 4, stW + 8, stH + 8, 10)
          .fill({ color: isNagashi || isKyuushuDeclarant ? MJ_PALETTE.goldBright : 0x52f2a2, alpha: 0.42 });
        stampFlash.alpha = 0;
        stampHolder.addChild(stampFlash);
      }

      rowGroup.addChild(stampHolder);
      stampLeftEdge = stCenterX - stW * 0.5 - 8;
    }

    if (isNagashi) {
      const ngPill = createPill(
        t('mahjong.yaku.nagashiMangan'),
        MJ_PALETTE.goldBtn,
        MJ_PALETTE.inkDark,
        { fontSize: isWide ? 11.5 : 10, height: isWide ? 24 : 21, padX: 9, bold: true },
      );
      const ngX = stampLeftEdge - ngPill.width - 4;
      if (ngX > nameX + 42) {
        ngPill.container.position.set(ngX, Math.round((headerRowH - ngPill.height) * 0.5) + 4);
        rowGroup.addChild(ngPill.container);
        stampLeftEdge = ngX - 6;
      }
    }

    const maxNameW = Math.max(48, stampLeftEdge - nameX - 6);
    if (nameNode.width > maxNameW) nameNode.scale.set(maxNameW / nameNode.width);
    nameNode.position.set(nameX, Math.round((headerRowH - nameNode.height) * 0.5) + 4);
    rowGroup.addChild(nameNode);

    // Exhaustive Draw Tenpai Hand + Melds / Kyuushu Declarant 14-Tile Hand (wave reveal left-to-right)
    const revealedTiles: Array<{ node: Container | Sprite; baseY: number }> = [];
    if (showRevealedHand) {
      const handContainer = new Container();
      handContainer.eventMode = 'none';
      const revSorted = sortTiles(
        isKyuushuDeclarant && seat.drawnTile ? [...seat.hand, seat.drawnTile] : seat.hand,
      );
      let rx = 0;
      const ry = headerRowH + 4;

      for (const tile of revSorted) {
        const spr = createTileSprite(ctx.atlas, tile.type, tile.red, revTileW);
        const isDoraTile = isRoundDora(tile);
        const isKyuushuHighlight = isKyuushuDeclarant && isTerminalOrHonor(tile.type);
        if (isDoraTile || isKyuushuHighlight) {
          const wrap = new Container();
          wrap.eventMode = 'none';
          wrap.position.set(rx, 0);
          if (isKyuushuHighlight) {
            const kFrame = new Graphics();
            kFrame
              .roundRect(-1.2, -1.2, spr.visualW + 2.4, spr.visualH + 2.4, 3.5)
              .stroke({ color: MJ_PALETTE.goldBright, width: 1.2, alpha: 0.78 });
            wrap.addChild(kFrame);
          }
          spr.node.position.set(0, 0);
          wrap.addChild(spr.node);
          if (isDoraTile) {
            overlayDoraShimmers.push(
              attachDoraShimmer(wrap, 0, 0, spr.visualW, spr.visualH, shimmerPhase.count++ * 0.18),
            );
          }
          handContainer.addChild(wrap);
          revealedTiles.push({ node: wrap, baseY: 0 });
        } else {
          spr.node.position.set(rx, 0);
          handContainer.addChild(spr.node);
          revealedTiles.push({ node: spr.node, baseY: 0 });
        }
        rx += spr.visualW + (isKyuushuDeclarant ? 2.5 : 1.5);
      }

      for (const meld of seat.melds) {
        rx += 6;
        const strip = buildMeldStrip(
          ctx.atlas,
          meld,
          Math.round(revTileW * 0.92),
          null,
          isRoundDora,
          overlayDoraShimmers,
          shimmerPhase,
        );
        const my = Math.max(0, revTileH - strip.height);
        strip.container.position.set(rx, my);
        handContainer.addChild(strip.container);
        revealedTiles.push({ node: strip.container, baseY: my });
        rx += strip.width;
      }

      const maxRowW = usableW - 28;
      if (rx > maxRowW && rx > 0) {
        handContainer.scale.set(maxRowW / rx);
      }
      handContainer.position.set(14, ry);
      rowGroup.addChild(handContainer);

      if (tenpaiWaits.length > 0) {
        const waitStripX = 14;
        const waitStripW = usableW - 28;
        const waitStripY = headerRowH + revTileH + 10;

        const waitBg = new Graphics();
        waitBg
          .roundRect(waitStripX, waitStripY, waitStripW, waitRowH, 8)
          .fill({ color: 0x0c241b, alpha: 0.78 })
          .stroke({ color: 0x2d7a57, width: 1, alpha: 0.65 });
        rowGroup.addChild(waitBg);

        const waitPill = createPill(
          t('mahjong.table.tenpaiBadge'),
          0x1d8a54,
          0xffe999,
          { fontSize: isWide ? 11.5 : 10.5, height: isWide ? 22 : 20, padX: 8, bold: true },
        );
        waitPill.container.position.set(
          waitStripX + 8,
          waitStripY + Math.round((waitRowH - waitPill.height) * 0.5),
        );
        rowGroup.addChild(waitPill.container);

        const waitTilesX = waitStripX + 8 + waitPill.width + 8;
        const maxWaitW = Math.max(40, waitStripX + waitStripW - 8 - waitTilesX);
        const waitTilesWrap = new Container();
        waitTilesWrap.eventMode = 'none';

        let wx = 0;
        let maxWaitVisualH = waitTileH;
        for (let wi = 0; wi < tenpaiWaits.length; wi++) {
          const waitType = tenpaiWaits[wi];
          const spr = createTileSprite(ctx.atlas, waitType, false, waitTileW);
          const wrap = new Container();
          wrap.eventMode = 'none';
          wrap.position.set(wx, 0);

          const frame = new Graphics();
          frame
            .roundRect(-1.5, -1.5, spr.visualW + 3, spr.visualH + 3, 4)
            .stroke({ color: MJ_PALETTE.goldBright, width: 1.3, alpha: 0.82 });
          wrap.addChild(frame);

          spr.node.position.set(0, 0);
          wrap.addChild(spr.node);

          if (roundDoraTypes.has(waitType) || (match.mode === '3p' && waitType === 30)) {
            overlayDoraShimmers.push(
              attachDoraShimmer(wrap, 0, 0, spr.visualW, spr.visualH, shimmerPhase.count++ * 0.18),
            );
          }

          waitTilesWrap.addChild(wrap);
          revealedTiles.push({ node: wrap, baseY: 0 });
          maxWaitVisualH = Math.max(maxWaitVisualH, spr.visualH);
          wx += spr.visualW + (wi < tenpaiWaits.length - 1 ? 3 : 0);
        }

        let waitScale = 1;
        if (wx > maxWaitW && wx > 0) {
          waitScale = maxWaitW / wx;
          waitTilesWrap.scale.set(waitScale);
        }
        waitTilesWrap.position.set(
          waitTilesX,
          waitStripY + Math.round((waitRowH - maxWaitVisualH * waitScale) * 0.5),
        );
        rowGroup.addChild(waitTilesWrap);
      }
    }

    seatAnims.push({
      group: rowGroup,
      baseY: rowBaseY,
      scoreNode,
      deltaNode,
      beforeScore,
      afterScore,
      delta,
      stampHolder,
      stampFlash,
      revealedTiles,
    });

    curY += rowH + rowGap;
  }

  scroll.setContentHeight(curY + 4);

  // --- Bottom Action Bar ---
  const btnW = isWide ? 228 : Math.min(240, stageW - 36);
  const nextBtn = createButton({
    width: btnW,
    height: 44,
    label: result.matchEndsAfterRound ? t('mahjong.result.toFinal') : t('mahjong.result.nextRound'),
    tone: 'gold',
    fontSize: 16,
    radius: 12,
    bold: true,
    onTap: opts.onAdvance,
    markDirty: ctx.markDirty,
  });
  nextBtn.position.set(
    isWide ? stageW - bodyPadX - btnW : Math.round((stageW - btnW) * 0.5),
    stageH - footerH + Math.round((footerH - 44) * 0.5),
  );
  stage.addChild(nextBtn);

  // Deterministic Timeline
  const revealStartMs = 240;
  const seatStepMs = 115;
  const maxRevealTiles = seatAnims.reduce((m, s) => Math.max(m, s.revealedTiles.length), 0);
  const totalActiveEndMs =
    revealStartMs + Math.max(0, seatCount - 1) * seatStepMs + 140 + Math.max(460, maxRevealTiles * 18 + 200);

  let settledFinalFrame = false;

  const applyFrame = (elapsed: number): void => {
    // Stage 1 (0-260ms): Scrim + Stage entrance + Ritual Title & Ink Splash pop
    scrim.alpha = easeOutCubic(clamp01(elapsed / 200));

    const stageP = clamp01(elapsed / 240);
    const sScale = 0.95 + 0.05 * easeOutCubic(stageP);
    stage.scale.set(sScale, sScale);
    stage.y = baseStageY + (1 - easeOutCubic(stageP)) * 12;
    stage.alpha = easeOutCubic(stageP);

    const titleP = clamp01(elapsed / 260);
    const tScale = 0.72 + 0.28 * easeOutBack(titleP, 1.35);
    titleGroup.scale.set(tScale, tScale);
    titleGroup.alpha = clamp01(elapsed / 150);

    if (splashGroup) {
      const spP = clamp01(elapsed / 260);
      const spS = 0.76 + 0.24 * easeOutCubic(spP);
      splashGroup.scale.set(spS, spS);
      splashGroup.alpha = easeOutCubic(spP);
    }

    const subP = clamp01((elapsed - 90) / 200);
    subPillGroup.alpha = easeOutCubic(subP);
    const subS = 0.86 + 0.14 * easeOutBack(subP, 1.2);
    subPillGroup.scale.set(subS, subS);

    // Stage 2: Per-seat Tenpai Stamp Flip + Wave Hand Reveal + Rolling Score & Bouncing Delta
    for (let s = 0; s < seatAnims.length; s++) {
      const item = seatAnims[s];
      const t0 = revealStartMs + s * seatStepMs;
      const rowP = clamp01((elapsed - t0) / 180);
      item.group.alpha = easeOutCubic(rowP);
      item.group.y = item.baseY + (1 - easeOutCubic(rowP)) * 10;

      if (item.stampHolder) {
        const sp = clamp01((elapsed - (t0 + 60)) / 220);
        item.stampHolder.alpha = clamp01(sp * 1.8);
        const flipX = Math.max(0.04, easeOutBack(sp, 1.35));
        const popY = 0.85 + 0.15 * easeOutBack(sp, 1.15);
        item.stampHolder.scale.set(flipX, popY);
      }
      if (item.stampFlash) {
        const fp = clamp01((elapsed - (t0 + 90)) / 300);
        item.stampFlash.alpha = fp > 0 && fp < 1 ? Math.sin(fp * Math.PI) * 0.85 : 0;
      }

      for (let ti = 0; ti < item.revealedTiles.length; ti++) {
        const rt = item.revealedTiles[ti];
        const rp = clamp01((elapsed - (t0 + 110 + ti * 16)) / 160);
        rt.node.alpha = easeOutCubic(rp);
        rt.node.y = rt.baseY + (1 - easeOutCubic(rp)) * 9;
      }

      const scoreP = clamp01((elapsed - (t0 + 95)) / 420);
      const curScore =
        scoreP >= 1
          ? item.afterScore
          : Math.round(item.beforeScore + (item.afterScore - item.beforeScore) * easeOutCubic(scoreP));
      setTextIfChanged(item.scoreNode, formatPoints(curScore));

      const deltaP = clamp01((elapsed - (t0 + 145)) / 230);
      item.deltaNode.alpha = easeOutCubic(deltaP);
      const ds = 0.62 + 0.38 * easeOutBack(deltaP, 1.6);
      item.deltaNode.scale.set(ds, ds);
    }
  };

  triggerSkipFn = (): boolean => {
    if (skipped || settledFinalFrame) return false;
    skipped = true;
    settledFinalFrame = true;
    opts.onAnimationSkipped?.();
    applyFrame(Infinity);
    ctx.markDirty();
    return true;
  };

  const initialElapsed = skipped ? Infinity : Math.max(0, performance.now() - startAt);
  applyFrame(initialElapsed);
  if (skipped || initialElapsed >= totalActiveEndMs) {
    settledFinalFrame = true;
  }

  return {
    update(now: number): boolean {
      let dirty = scroll.update(now);
      if (overlayDoraShimmers.length > 0) {
        for (let i = 0; i < overlayDoraShimmers.length; i++) {
          overlayDoraShimmers[i].update(now);
        }
        dirty = true;
      }
      if (settledFinalFrame) return dirty;
      const elapsed = skipped ? Infinity : Math.max(0, now - startAt);
      applyFrame(elapsed);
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
      scroll.dispose();
    },
  };
}

export function buildRoundResultOverlay(
  parent: Container,
  ctx: MahjongOverlayContext,
  opts: {
    match: MahjongMatch;
    result: RoundResult;
    winnerTabIndex: number;
    onSelectWinnerTab: (index: number) => void;
    onAdvance: () => void;
    animStartAt?: number;
    skipAnimation?: boolean;
    onAnimationSkipped?: () => void;
    playSfx?: (kind: OverlaySfxKind) => void;
  },
): OverlayHandle {
  const { result } = opts;

  if (result.kind === 'win' && result.winners.length > 0) {
    return buildWinRoundResultOverlay(parent, ctx, opts);
  }
  return buildDrawRoundResultOverlay(parent, ctx, opts);
}

// ============================================================================
// 3b. Score Flow Transfer Overlay (Mahjong Soul Point Transfer Stage)
// ============================================================================
export function buildScoreFlowOverlay(
  parent: Container,
  ctx: MahjongOverlayContext,
  opts: {
    match: MahjongMatch;
    result: RoundResult;
    animStartAt?: number;
    skipAnimation?: boolean;
    onAnimationSkipped?: () => void;
    onConfirm: () => void;
    playSfx?: (kind: OverlaySfxKind) => void;
  },
): OverlayHandle {
  const { match, result } = opts;
  const seatCount = match.playerCount;
  const isWide = ctx.width >= 680 || ctx.width > ctx.height;

  let skipped = Boolean(opts.skipAnimation);
  const startAt = opts.animStartAt ?? performance.now();
  let settledFinalFrame = false;
  let triggerSkipFn: () => boolean = () => false;

  // Soft dark scrim letting the 3D table dimly show underneath
  const scrim = new Graphics();
  scrim.rect(0, 0, ctx.width, ctx.height).fill({ color: 0x050911, alpha: 0.60 });
  scrim.eventMode = 'static';
  scrim.cursor = 'pointer';
  scrim.hitArea = new Rectangle(0, 0, ctx.width, ctx.height);
  scrim.on('pointertap', (ev: FederatedPointerEvent) => {
    ev.stopPropagation();
    if (!triggerSkipFn()) {
      opts.onConfirm();
    }
  });
  parent.addChild(scrim);

  const availL = ctx.inset.left + 12;
  const availR = ctx.width - ctx.inset.right - 12;
  const availT = ctx.inset.top + 10;
  const availB = ctx.height - ctx.inset.bottom - 12;
  const availW = Math.max(280, availR - availL);
  const cx = Math.round((availL + availR) * 0.5);

  // Top-center bold warm-gold round & honba title (no dark pill background, Mahjong Soul style)
  const subtitle = `${roundLabel(result.roundWind, result.roundNumber)}  ${t('mahjong.table.honba', { n: result.honba })}`;
  const headerGroup = new Container();
  headerGroup.eventMode = 'none';
  const titleFontSize = isWide ? 26 : 19;
  const headerGlow = makeText(subtitle, titleFontSize, 0xffd66e, {
    bold: true,
    anchorX: 0.5,
    anchorY: 0.5,
    strokeColor: 0xffc64b,
    strokeWidth: isWide ? 9 : 6.5,
  });
  headerGlow.alpha = 0.24;
  headerGroup.addChild(headerGlow);

  const headerText = makeText(subtitle, titleFontSize, 0xffe99a, {
    bold: true,
    anchorX: 0.5,
    anchorY: 0.5,
    strokeColor: 0x2a1405,
    strokeWidth: isWide ? 5.5 : 4,
  });
  headerGroup.addChild(headerText);

  const maxTitleW = Math.max(180, availW - 24);
  if (headerText.width > maxTitleW) {
    const s = maxTitleW / headerText.width;
    headerGlow.scale.set(s);
    headerText.scale.set(s);
  }
  const titleCenterY = availT + (isWide ? 22 : 16);
  headerGroup.position.set(cx, titleCenterY);
  parent.addChild(headerGroup);

  // Compute post-round rankings (1..seatCount)
  const sortedSeats = Array.from({ length: seatCount }, (_, s) => ({
    seat: s,
    score: result.scoresAfter[s] ?? match.seats[s]?.score ?? 0,
  })).sort((a, b) => (b.score !== a.score ? b.score - a.score : a.seat - b.seat));
  const seatRanks = new Array<number>(seatCount).fill(1);
  sortedSeats.forEach((item, idx) => {
    seatRanks[item.seat] = idx + 1;
  });

  // Clean rectangular score card dimensions with balanced horizontal/vertical spacing in both orientations
  const confirmBtnH = isWide ? 46 : 42;
  const estTopPad = titleCenterY + (isWide ? 26 : 18) + (isWide ? 14 : 10);
  const estBotPad = availB - confirmBtnH - (isWide ? 18 : 16);
  const totalVertSpan = Math.max(160, estBotPad - estTopPad);

  let cardW: number;
  let cardH: number;
  if (isWide) {
    const rowCount = seatCount === 4 ? 3 : 2;
    const gapCount = rowCount - 1;
    const rawCardH = Math.min(114, Math.max(56, Math.round(totalVertSpan / (rowCount + gapCount * 0.85))));
    cardH = rawCardH - (rawCardH % 2);
    const maxWideCardW = Math.floor((availW - 80) * 0.5);
    const rawCardW = Math.min(290, maxWideCardW, Math.max(144, Math.round(cardH * 2.52)));
    cardW = rawCardW - (rawCardW % 2);
  } else {
    const desiredHorizGap = Math.max(54, Math.round(availW * 0.24));
    const rawCardW = Math.min(176, Math.max(118, Math.floor((availW - desiredHorizGap) * 0.5)));
    cardW = rawCardW - (rawCardW % 2);
    const rawCardH = Math.round(cardW * 0.48);
    cardH = rawCardH - (rawCardH % 2);
  }
  const halfW = cardW * 0.5;
  const halfH = cardH * 0.5;
  const isCompactCard = !isWide || cardH < 86;
  const cardR = isCompactCard ? 9 : 12;

  const avatarSize = Math.round(
    Math.min(isWide ? 72 : 46, Math.max(32, cardH * (isWide ? 0.58 : 0.56))),
  );
  const avatarProtrude = Math.round(
    Math.min(isWide ? 14 : 10, Math.max(7, avatarSize * 0.22)),
  );
  const avatarX = Math.round(
    halfW - avatarSize - (isWide ? Math.max(8, Math.round(cardW * 0.05)) : 7),
  );

  // Balanced multi-seat layout framing the central table with equal horizontal/vertical gaps
  const topSafeY = titleCenterY + (isWide ? 26 : 18) + avatarProtrude + halfH;
  const botSafeY = availB - confirmBtnH - 18 - halfH;
  const centerY = Math.round((topSafeY + botSafeY) * 0.5);

  let leftCardX: number;
  let rightCardX: number;
  let offsetY: number;
  if (isWide) {
    const rowCount = seatCount === 4 ? 3 : 2;
    const gapCount = rowCount - 1;
    const actualVertSpan = Math.max(cardH * rowCount + 24 * gapCount, botSafeY - topSafeY + cardH);
    const maxVertGap = Math.max(24, Math.floor((actualVertSpan - rowCount * cardH) / gapCount));
    const maxHorizGap = Math.max(48, Math.floor(availW - cardW * 2 - 20));
    const vertGap = Math.max(24, Math.min(maxVertGap, Math.round(cardH * 1.15), maxHorizGap));
    const horizGap = Math.min(maxHorizGap, Math.max(52, vertGap));
    const offsetX = Math.round(halfW + horizGap * 0.5);
    leftCardX = cx - offsetX;
    rightCardX = cx + offsetX;
    offsetY = cardH + vertGap;
  } else {
    const maxOffsetY = Math.max(Math.round(cardH * 0.75), Math.floor((botSafeY - topSafeY) * 0.5));
    leftCardX = availL + halfW;
    rightCardX = availR - halfW;
    const actualHorizGap = Math.max(40, (rightCardX - halfW) - (leftCardX + halfW));
    const desiredOffsetY = cardH + actualHorizGap;
    offsetY = Math.round(Math.min(desiredOffsetY, maxOffsetY));
  }

  let topCardY = centerY - offsetY;
  let midCardY = centerY;
  let botCardY = centerY + offsetY;
  if (seatCount === 3) {
    const halfOffY = Math.round(offsetY * 0.5);
    midCardY = centerY - halfOffY;
    botCardY = centerY + (offsetY - halfOffY);
    topCardY = midCardY;
  }
  const cy = centerY;

  type SeatSlotPos = { x: number; y: number; side: 'bottom' | 'right' | 'top' | 'left' };
  const seatPos: SeatSlotPos[] = [];
  for (let s = 0; s < seatCount; s++) {
    if (s === 0) {
      seatPos.push({ x: cx, y: botCardY, side: 'bottom' });
    } else if (s === 1) {
      seatPos.push({ x: rightCardX, y: midCardY, side: 'right' });
    } else if (seatCount === 4 && s === 2) {
      seatPos.push({ x: cx, y: topCardY, side: 'top' });
    } else {
      seatPos.push({ x: leftCardX, y: midCardY, side: 'left' });
    }
  }

  // Layer order: cardsLayer (bottom) -> arrowLayer (top)
  const cardsLayer = new Container();
  cardsLayer.eventMode = 'none';
  parent.addChild(cardsLayer);

  const arrowLayer = new Container();
  arrowLayer.eventMode = 'none';
  parent.addChild(arrowLayer);

  type ScoreFlowCardAnim = {
    seat: number;
    group: Container;
    baseY: number;
    scoreNode: Text;
    scoreBaseScale: number;
    glowGfx: Graphics | null;
    beforeScore: number;
    afterScore: number;
    delta: number;
  };
  const cardAnims: ScoreFlowCardAnim[] = [];

  for (let s = 0; s < seatCount; s++) {
    const seat = match.seats[s];
    const pos = seatPos[s];
    const delta = result.scoreDeltas[s] ?? 0;
    const afterScore = result.scoresAfter[s] ?? seat.score;
    const beforeScore = afterScore - delta;
    const rank = seatRanks[s];
    const isFirst = rank === 1;

    const group = new Container();
    group.eventMode = 'none';
    group.position.set(pos.x, pos.y);
    cardsLayer.addChild(group);

    // Optional receiver warm-gold outer glow halo (clean rounded rectangle)
    let glowGfx: Graphics | null = null;
    if (delta > 0) {
      glowGfx = new Graphics();
      glowGfx
        .roundRect(-halfW - 6, -halfH - 6, cardW + 12, cardH + 12, cardR + 4)
        .fill({ color: MJ_PALETTE.goldBright, alpha: 0.20 })
        .stroke({ color: MJ_PALETTE.goldBright, width: 2.5, alpha: 0.85 });
      glowGfx.alpha = 0;
      group.addChild(glowGfx);
    }

    // Clean rounded-rectangle dark-indigo score card with midnight header bar & gold trim
    const topBarH = Math.round(cardH * 0.28);
    const topBarY = -halfH + topBarH;
    const topR = Math.min(cardR, topBarH);
    const body = new Graphics();
    // Drop shadow
    body
      .roundRect(-halfW + 3, -halfH + 5, cardW, cardH, cardR)
      .fill({ color: 0x02040a, alpha: 0.46 });
    // Main smooth indigo rounded-rectangle body
    body
      .roundRect(-halfW, -halfH, cardW, cardH, cardR)
      .fill({ color: isFirst ? 0x223859 : 0x1b2c48, alpha: 0.94 });
    // Darker midnight-navy top header strip (rounded top corners, square bottom edge)
    body
      .moveTo(-halfW + 1, -halfH + topR)
      .quadraticCurveTo(-halfW + 1, -halfH + 1, -halfW + topR, -halfH + 1)
      .lineTo(halfW - topR, -halfH + 1)
      .quadraticCurveTo(halfW - 1, -halfH + 1, halfW - 1, -halfH + topR)
      .lineTo(halfW - 1, topBarY)
      .lineTo(-halfW + 1, topBarY)
      .closePath()
      .fill({ color: 0x101c30, alpha: 0.96 });
    // Crisp horizontal gold divider line
    body
      .moveTo(-halfW + 1, topBarY)
      .lineTo(halfW - 1, topBarY)
      .stroke({ color: 0xdcc796, width: 1.5, alpha: 0.9 });
    // Clean single smooth pale-gold outer outline
    body
      .roundRect(-halfW, -halfH, cardW, cardH, cardR)
      .stroke({
        color: isFirst ? MJ_PALETTE.goldBright : 0xd6c39a,
        width: isCompactCard ? 2.0 : 2.5,
        alpha: 0.96,
      });
    group.addChild(body);

    // Top-right large protruding rounded-square avatar
    const avatarY = Math.round(-halfH - avatarProtrude);
    const target: MahjongExpression = delta > 0 ? 'happy' : delta < 0 ? 'sad' : 'smile';
    // The first expression that can be drawn stays until this screen ends: no swap on a late load.
    let expr = ctx.scoreFlowExpressions.get(s);
    if (!expr) {
      const { profile } = seat;
      const ready = (e: MahjongExpression): boolean => {
        if (seat.isHuman || !profile) return ctx.playerAvatarReady(e);
        const tex = ctx.portraitTexture(profile.role, profile.gender, e);
        return Boolean(tex && !tex.destroyed);
      };
      expr = ready(target) ? target : ready('smile') ? 'smile' : undefined;
      if (expr) ctx.scoreFlowExpressions.set(s, expr);
      else expr = target;
    }
    if (!seat.isHuman && seat.profile) {
      const portrait = createPortraitFrame({
        size: avatarSize,
        role: seat.profile.role,
        gender: seat.profile.gender,
        expression: expr,
        portraitTexture: ctx.portraitTexture,
        shape: 'rounded',
        borderColor: isFirst ? MJ_PALETTE.goldBright : MJ_PALETTE.gold,
        borderWidth: isCompactCard ? 2 : 2.5,
      });
      portrait.position.set(avatarX, avatarY);
      group.addChild(portrait);
    } else {
      const pAvatar = createPlayerAvatarFrame({
        size: avatarSize,
        playerAvatarTexture: ctx.playerAvatarTexture,
        expression: expr,
        playerName: ctx.playerName(),
        shape: 'rounded',
        borderColor: isFirst ? MJ_PALETTE.goldBright : MJ_PALETTE.gold,
        borderWidth: isCompactCard ? 2 : 2.5,
      });
      pAvatar.position.set(avatarX, avatarY);
      group.addChild(pAvatar);
    }

    // Top dark indigo header band (~28% height): bright white bold character name
    const sName = seat.isHuman
      ? ctx.playerName()
      : seat.profile
        ? characterName(seat.profile.role, seat.profile.gender)
        : windLabel(seat.seatWind);
    const nameFontSize = Math.max(
      10.5,
      Math.min(isWide ? 15.5 : 12, Math.round(cardH * 0.145 * 2) / 2),
    );
    const nameNode = makeText(sName, nameFontSize, 0xf6f8ff, {
      bold: true,
      anchorX: 0,
      anchorY: 0.5,
      strokeColor: 0x0a1324,
      strokeWidth: isCompactCard ? 2 : 2.5,
    });
    const nameLeftX = Math.round(-halfW + cardW * 0.065);
    const maxNameW = Math.max(44, avatarX - nameLeftX - 6);
    if (nameNode.width > maxNameW) nameNode.scale.set(maxNameW / nameNode.width);
    nameNode.position.set(nameLeftX, Math.round(-halfH + topBarH * 0.5));
    group.addChild(nameNode);

    // Bottom-left giant bold rank number (e.g. giant "1" + small "位" or localized rankLabel)
    const rankStr = t('mahjong.result.rankLabel', { n: rank });
    const rankMatch = /^(.*?)(\d+)(.*)$/.exec(rankStr);
    const rankFill = isFirst ? 0xffe07a : 0xf2f6ff;
    const rankStroke = isFirst ? 0x3b1f05 : 0x0b172c;
    const rankContainer = new Container();
    rankContainer.eventMode = 'none';
    const bigNumSize = Math.max(
      22,
      Math.min(isWide ? 44 : 28, Math.round(cardH * 0.40)),
    );
    const subRankSize = Math.max(
      10,
      Math.min(isWide ? 16 : 11.5, Math.round(bigNumSize * 0.38)),
    );
    const bigStrokeW = isCompactCard ? 3.8 : 6;
    const subStrokeW = isCompactCard ? 2.4 : 3.5;

    if (rankMatch) {
      const prefix = rankMatch[1].trim();
      const digit = rankMatch[2];
      const suffix = rankMatch[3].trim();
      let rx = 0;

      // Keep optional prefix subtle when present (skip leading "第" for clean Mahjong Soul "1位" punch if suffix exists)
      if (prefix && !suffix) {
        const preNode = makeText(prefix, subRankSize, rankFill, {
          bold: true,
          anchorX: 0,
          anchorY: 1,
          strokeColor: rankStroke,
          strokeWidth: subStrokeW,
        });
        preNode.position.set(rx, -Math.round(bigNumSize * 0.08));
        rankContainer.addChild(preNode);
        rx += preNode.width + 2;
      }

      const numNode = makeText(digit, bigNumSize, rankFill, {
        bold: true,
        anchorX: 0,
        anchorY: 1,
        strokeColor: rankStroke,
        strokeWidth: bigStrokeW,
      });
      numNode.position.set(rx, 0);
      rankContainer.addChild(numNode);
      rx += numNode.width + (isCompactCard ? 1 : 2);

      if (suffix) {
        const sufNode = makeText(suffix, subRankSize, rankFill, {
          bold: true,
          anchorX: 0,
          anchorY: 1,
          strokeColor: rankStroke,
          strokeWidth: subStrokeW,
        });
        sufNode.position.set(rx, -Math.round(bigNumSize * 0.14));
        rankContainer.addChild(sufNode);
      }
    } else {
      const fallbackRank = makeText(rankStr, isCompactCard ? 19 : 32, rankFill, {
        bold: true,
        anchorX: 0,
        anchorY: 1,
        strokeColor: rankStroke,
        strokeWidth: isCompactCard ? 3.2 : 5,
      });
      rankContainer.addChild(fallbackRank);
    }

    const maxRankW = Math.round(cardW * 0.28);
    if (rankContainer.width > maxRankW) {
      rankContainer.scale.set(maxRankW / rankContainer.width);
    }
    rankContainer.position.set(
      Math.round(-halfW + cardW * 0.065),
      Math.round(halfH - cardH * 0.11),
    );
    group.addChild(rankContainer);

    // Bottom-right giant rolling score counter (created in pure white for zero-cost tint shifts)
    const scoreFontSize = Math.max(
      17,
      Math.min(isWide ? 34 : 21, Math.round(cardH * 0.30)),
    );
    const beforeScoreStr = formatPoints(beforeScore);
    const afterScoreStr = formatPoints(afterScore);
    const scoreNode = makeText(afterScoreStr, scoreFontSize, 0xffffff, {
      bold: true,
      anchorX: 1,
      anchorY: 1,
      strokeColor: 0x0b1526,
      strokeWidth: isCompactCard ? 3.2 : 5,
    });
    const afterScoreW = scoreNode.width;
    scoreNode.text = beforeScoreStr;
    const maxMeasuredScoreW = Math.max(afterScoreW, scoreNode.width);
    const scoreRightX = Math.round(halfW - cardW * 0.065);
    const maxScoreW = Math.round(cardW * 0.56);
    const scoreBaseScale = maxMeasuredScoreW > maxScoreW ? maxScoreW / maxMeasuredScoreW : 1;
    scoreNode.scale.set(scoreBaseScale);
    scoreNode.tint = beforeScore < 0 ? 0xffb8b0 : 0xffffff;
    scoreNode.position.set(scoreRightX, Math.round(halfH - cardH * 0.11));
    group.addChild(scoreNode);

    cardAnims.push({
      seat: s,
      group,
      baseY: pos.y,
      scoreNode,
      scoreBaseScale,
      glowGfx,
      beforeScore,
      afterScore,
      delta,
    });
  }

  // Minimal-edge non-crossing clockwise nearest-neighbor flow matching
  type FlowPair = { from: number; to: number };
  type FlowArrowSpec = {
    gfx: Graphics;
    x0: number;
    y0: number;
    cxCtrl: number;
    cyCtrl: number;
    x1: number;
    y1: number;
  };
  const flowArrows: FlowArrowSpec[] = [];

  // Sort seats in clockwise order around table center (screen Y down -> ascending atan2 is clockwise)
  const cwSeats = Array.from({ length: seatCount }, (_, s) => ({
    seat: s,
    angle: Math.atan2(seatPos[s].y - cy, seatPos[s].x - cx),
  })).sort((a, b) => a.angle - b.angle);

  const payerRem = new Map<number, number>();
  const receiverRem = new Map<number, number>();
  for (let i = 0; i < cwSeats.length; i++) {
    const s = cwSeats[i].seat;
    const d = result.scoreDeltas[s] ?? 0;
    if (d < 0) payerRem.set(s, -d);
    else if (d > 0) receiverRem.set(s, d);
  }

  const flowPairs: FlowPair[] = [];
  const edgeSeen = new Set<string>();
  const recordFlow = (from: number, to: number): void => {
    const remP = payerRem.get(from) ?? 0;
    const remR = receiverRem.get(to) ?? 0;
    if (remP <= 0 || remR <= 0) return;
    const pay = Math.min(remP, remR);
    payerRem.set(from, remP - pay);
    receiverRem.set(to, remR - pay);
    const key = `${from}->${to}`;
    if (!edgeSeen.has(key)) {
      edgeSeen.add(key);
      flowPairs.push({ from, to });
    }
  };

  // Pass 1: clockwise immediate neighbors (eliminates crossings in alternating 2v2 & adjacent 2v2)
  for (let i = 0; i < cwSeats.length; i++) {
    const from = cwSeats[i].seat;
    const to = cwSeats[(i + 1) % seatCount].seat;
    if ((payerRem.get(from) ?? 0) > 0 && (receiverRem.get(to) ?? 0) > 0) {
      recordFlow(from, to);
    }
  }
  // Pass 2: counter-clockwise immediate neighbors
  for (let i = 0; i < cwSeats.length; i++) {
    const from = cwSeats[i].seat;
    const to = cwSeats[(i - 1 + seatCount) % seatCount].seat;
    if ((payerRem.get(from) ?? 0) > 0 && (receiverRem.get(to) ?? 0) > 0) {
      recordFlow(from, to);
    }
  }
  // Pass 3: remaining amounts matched greedily by shortest screen distance
  const remainingCandidates: Array<{ from: number; to: number; dist: number }> = [];
  for (const from of payerRem.keys()) {
    for (const to of receiverRem.keys()) {
      const dist = Math.hypot(seatPos[to].x - seatPos[from].x, seatPos[to].y - seatPos[from].y);
      remainingCandidates.push({ from, to, dist });
    }
  }
  remainingCandidates.sort((a, b) => a.dist - b.dist);
  for (let i = 0; i < remainingCandidates.length; i++) {
    const cand = remainingCandidates[i];
    if ((payerRem.get(cand.from) ?? 0) > 0 && (receiverRem.get(cand.to) ?? 0) > 0) {
      recordFlow(cand.from, cand.to);
    }
  }

  type CardEdge = 'top' | 'bottom' | 'left' | 'right';
  const isOppositeSide = (a: SeatSlotPos['side'], b: SeatSlotPos['side']): boolean =>
    (a === 'bottom' && b === 'top') ||
    (a === 'top' && b === 'bottom') ||
    (a === 'left' && b === 'right') ||
    (a === 'right' && b === 'left');

  const rayBoxExit = (
    pos: SeatSlotPos,
    vx: number,
    vy: number,
    expandPad: number,
  ): { x: number; y: number; localX: number; localY: number; edge: CardEdge } => {
    const extW = halfW + expandPad;
    const extH = halfH + expandPad;
    const ax = Math.abs(vx);
    const ay = Math.abs(vy);
    const tx = ax > 1e-4 ? extW / ax : Infinity;
    const ty = ay > 1e-4 ? extH / ay : Infinity;
    const tOut = Math.min(tx, ty);
    const localX = vx * tOut;
    const localY = vy * tOut;
    const edge: CardEdge =
      tx < ty ? (vx >= 0 ? 'right' : 'left') : vy >= 0 ? 'bottom' : 'top';
    return {
      x: pos.x + localX,
      y: pos.y + localY,
      localX,
      localY,
      edge,
    };
  };

  const rectRayAnchor = (
    fromPos: SeatSlotPos,
    toPos: SeatSlotPos,
    expandPad: number,
  ): { p0: { x: number; y: number }; p1: { x: number; y: number }; inEdge: CardEdge; isOpposite: boolean } => {
    const dx = toPos.x - fromPos.x;
    const dy = toPos.y - fromPos.y;
    const outHit = rayBoxExit(fromPos, dx, dy, expandPad);
    const inHit = rayBoxExit(toPos, -dx, -dy, expandPad);

    const p0 = { x: outHit.x, y: outHit.y };
    if (
      outHit.localX >= avatarX - 2 &&
      outHit.localX <= avatarX + avatarSize + 2 &&
      outHit.localY < -halfH + 2
    ) {
      const liftedY = fromPos.y - halfH - avatarProtrude - 3;
      if (dy >= 0 || liftedY >= toPos.y) {
        p0.y = liftedY;
      }
    }

    const p1 = { x: inHit.x, y: inHit.y };
    if (
      inHit.localX >= avatarX - 2 &&
      inHit.localX <= avatarX + avatarSize + 2 &&
      inHit.localY < -halfH + 2
    ) {
      const liftedY = toPos.y - halfH - avatarProtrude - 3;
      const forwardDot = (p1.x - p0.x) * dx + (liftedY - p0.y) * dy;
      if (forwardDot > 0 && (dy <= 0 || liftedY >= p0.y - 4)) {
        p1.y = liftedY;
      } else {
        p1.x = toPos.x + Math.max(-halfW + 8, avatarX - 5);
      }
    }

    return {
      p0,
      p1,
      inEdge: inHit.edge,
      isOpposite: isOppositeSide(fromPos.side, toPos.side),
    };
  };

  const expandPad = isCompactCard ? 3 : 4;
  const anchorResults = flowPairs.map((fp) =>
    rectRayAnchor(seatPos[fp.from], seatPos[fp.to], expandPad),
  );
  const incomingByTargetEdge = new Map<string, number[]>();
  flowPairs.forEach((fp, idx) => {
    const key = `${fp.to}:${anchorResults[idx].inEdge}`;
    const list = incomingByTargetEdge.get(key) ?? [];
    list.push(idx);
    incomingByTargetEdge.set(key, list);
  });
  // Keep multi-arrow fan order deterministic and crossing-free along the receiving edge
  for (const [key, list] of incomingByTargetEdge.entries()) {
    if (list.length <= 1) continue;
    const edge = key.split(':')[1] as CardEdge;
    list.sort((a, b) => {
      const fa = seatPos[flowPairs[a].from];
      const fb = seatPos[flowPairs[b].from];
      return edge === 'top' || edge === 'bottom' ? fa.x - fb.x : fa.y - fb.y;
    });
  }

  flowPairs.forEach((fp, idx) => {
    const fromPos = seatPos[fp.from];
    const toPos = seatPos[fp.to];
    const { p0, p1, inEdge, isOpposite } = anchorResults[idx];

    // Fan multiple incoming arrows slightly along the normal to (dx, dy), clamped to the card edge
    const siblings = incomingByTargetEdge.get(`${fp.to}:${inEdge}`) ?? [];
    if (siblings.length > 1) {
      const rankInGroup = siblings.indexOf(idx);
      const spread = (rankInGroup - (siblings.length - 1) * 0.5) * (isWide ? 12 : 8);
      const vdx = toPos.x - fromPos.x;
      const vdy = toPos.y - fromPos.y;
      const vlen = Math.max(1, Math.hypot(vdx, vdy));
      let perpX = -vdy / vlen;
      let perpY = vdx / vlen;
      if (inEdge === 'top' || inEdge === 'bottom') {
        if (perpX < 0) {
          perpX = -perpX;
          perpY = -perpY;
        }
        p1.x = Math.max(
          toPos.x - halfW + 8,
          Math.min(toPos.x + halfW - 8, p1.x + perpX * spread),
        );
        if (
          inEdge === 'top' &&
          p1.x - toPos.x >= avatarX - 2 &&
          p1.x - toPos.x <= avatarX + avatarSize + 2 &&
          p1.y < toPos.y - halfH + 2
        ) {
          const liftedY = toPos.y - halfH - avatarProtrude - 3;
          if (vdy <= 0 || liftedY >= p0.y - 4) {
            p1.y = Math.min(p1.y, liftedY);
          }
        }
      } else {
        if (perpY < 0) {
          perpX = -perpX;
          perpY = -perpY;
        }
        p1.y = Math.max(
          toPos.y - halfH + 8,
          Math.min(toPos.y + halfH - 8, p1.y + perpY * spread),
        );
      }
    }

    // Inset both tail and tip from card borders so neither end touches the gold trim
    const rawDx = p1.x - p0.x;
    const rawDy = p1.y - p0.y;
    const rawDist = Math.max(1, Math.hypot(rawDx, rawDy));
    const ux = rawDx / rawDist;
    const uy = rawDy / rawDist;
    const minArrowLen = isCompactCard ? 24 : 38;
    const availPull = Math.max(0, rawDist - minArrowLen);
    const desiredTailPull = isCompactCard ? 9 : 12;
    const desiredHeadPull = isCompactCard ? 13 : 17;
    const totalDesiredPull = desiredTailPull + desiredHeadPull;
    const pullScale = totalDesiredPull > 0 ? Math.min(1, availPull / totalDesiredPull) : 0;
    const tailPull = desiredTailPull * pullScale;
    const headPull = desiredHeadPull * pullScale;
    const sx0 = p0.x + ux * tailPull;
    const sy0 = p0.y + uy * tailPull;
    const sx1 = p1.x - ux * headPull;
    const sy1 = p1.y - uy * headPull;

    const mx = (sx0 + sx1) * 0.5;
    const my = (sy0 + sy1) * 0.5;
    const dx = sx1 - sx0;
    const dy = sy1 - sy0;
    const dist = Math.max(1, Math.hypot(dx, dy));
    let nx = -dy / dist;
    let ny = dx / dist;

    if (!isOpposite) {
      // Adjacent pairs curve gracefully outward away from table center
      const outwardDot = (mx - cx) * nx + (my - cy) * ny;
      if (outwardDot < 0) {
        nx = -nx;
        ny = -ny;
      }
    } else {
      // Opposite pairs curve cleanly to a consistent single side
      const preferRight = fromPos.side === 'bottom' || fromPos.side === 'top';
      if (preferRight && nx < 0) {
        nx = -nx;
        ny = -ny;
      } else if (!preferRight && ny < 0) {
        nx = -nx;
        ny = -ny;
      }
    }

    const maxSafeBow = Math.min(isCompactCard ? 24 : 42, dist * 0.14);
    const bow = maxSafeBow;

    const gfx = new Graphics();
    gfx.eventMode = 'none';
    arrowLayer.addChild(gfx);
    flowArrows.push({
      gfx,
      x0: sx0,
      y0: sy0,
      cxCtrl: mx + nx * bow,
      cyCtrl: my + ny * bow,
      x1: sx1,
      y1: sy1,
    });
  });

  const buildTaperedRibbonPoly = (
    pts: ReadonlyArray<{ x: number; y: number }>,
    normals: ReadonlyArray<{ nx: number; ny: number }>,
    tailHalfW: number,
    headHalfW: number,
  ): number[] => {
    const n = pts.length;
    const poly: number[] = [];
    for (let i = 0; i < n; i++) {
      const frac = n > 1 ? i / (n - 1) : 1;
      const hw = tailHalfW + (headHalfW - tailHalfW) * Math.pow(frac, 0.85);
      poly.push(pts[i].x + normals[i].nx * hw, pts[i].y + normals[i].ny * hw);
    }
    for (let i = n - 1; i >= 0; i--) {
      const frac = n > 1 ? i / (n - 1) : 1;
      const hw = tailHalfW + (headHalfW - tailHalfW) * Math.pow(frac, 0.85);
      poly.push(pts[i].x - normals[i].nx * hw, pts[i].y - normals[i].ny * hw);
    }
    return poly;
  };

  const sliceCurveToArcLen = (
    pts: ReadonlyArray<{ x: number; y: number }>,
    normals: ReadonlyArray<{ nx: number; ny: number }>,
    cumLen: ReadonlyArray<number>,
    targetLen: number,
  ): { pts: Array<{ x: number; y: number }>; normals: Array<{ nx: number; ny: number }> } | null => {
    if (targetLen <= 1.2 || pts.length < 2) return null;
    const outPts: Array<{ x: number; y: number }> = [pts[0]];
    const outNormals: Array<{ nx: number; ny: number }> = [normals[0]];
    for (let i = 1; i < pts.length; i++) {
      if (cumLen[i] < targetLen) {
        outPts.push(pts[i]);
        outNormals.push(normals[i]);
      } else {
        const segLen = Math.max(1e-4, cumLen[i] - cumLen[i - 1]);
        const frac = clamp01((targetLen - cumLen[i - 1]) / segLen);
        const x = pts[i - 1].x + (pts[i].x - pts[i - 1].x) * frac;
        const y = pts[i - 1].y + (pts[i].y - pts[i - 1].y) * frac;
        const rawNx = normals[i - 1].nx + (normals[i].nx - normals[i - 1].nx) * frac;
        const rawNy = normals[i - 1].ny + (normals[i].ny - normals[i - 1].ny) * frac;
        const nLen = Math.max(1e-4, Math.hypot(rawNx, rawNy));
        outPts.push({ x, y });
        outNormals.push({ nx: rawNx / nLen, ny: rawNy / nLen });
        break;
      }
    }
    return outPts.length >= 2 ? { pts: outPts, normals: outNormals } : null;
  };

  const drawCurvedFlowArrow = (spec: FlowArrowSpec, headT: number, pulse: number): void => {
    const g = spec.gfx;
    g.clear();
    if (headT <= 0.02) return;

    const steps = 28;
    const pts: Array<{ x: number; y: number }> = [];
    const normals: Array<{ nx: number; ny: number }> = [];
    const cumLen: number[] = [];
    let totalLen = 0;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * headT;
      const inv = 1 - t;
      const x = inv * inv * spec.x0 + 2 * inv * t * spec.cxCtrl + t * t * spec.x1;
      const y = inv * inv * spec.y0 + 2 * inv * t * spec.cyCtrl + t * t * spec.y1;
      const tx = 2 * inv * (spec.cxCtrl - spec.x0) + 2 * t * (spec.x1 - spec.cxCtrl);
      const ty = 2 * inv * (spec.cyCtrl - spec.y0) + 2 * t * (spec.y1 - spec.cyCtrl);
      const len = Math.max(0.001, Math.hypot(tx, ty));
      if (i > 0) {
        totalLen += Math.hypot(x - pts[i - 1].x, y - pts[i - 1].y);
      }
      pts.push({ x, y });
      normals.push({ nx: -ty / len, ny: tx / len });
      cumLen.push(totalLen);
    }

    const last = pts[pts.length - 1];
    const invEnd = 1 - headT;
    const endTx = 2 * invEnd * (spec.cxCtrl - spec.x0) + 2 * headT * (spec.x1 - spec.cxCtrl);
    const endTy = 2 * invEnd * (spec.cyCtrl - spec.y0) + 2 * headT * (spec.y1 - spec.cyCtrl);
    const endLen = Math.max(0.001, Math.hypot(endTx, endTy));
    const cosA = endTx / endLen;
    const sinA = endTy / endLen;
    const perpX = -sinA;
    const perpY = cosA;

    const baseScaleK = isCompactCard ? 0.76 : 1;
    const headAppear = clamp01(totalLen / (24 * baseScaleK));
    const scaleK = baseScaleK * (0.35 + 0.65 * easeOutCubic(headAppear));
    const headLen = 22 * scaleK;
    const headWingHalfW = 13.5 * scaleK;
    const tailHalfW = 1.0 * scaleK;
    // Strictly <= headWingHalfW * 0.44 so shaft can never protrude outside swallowtail sides
    const headBodyHalfW = Math.min(headWingHalfW * 0.42, (5.2 + pulse * 0.5) * scaleK);

    const makeSwallowtailPoly = (
      tipExt: number,
      wingBack: number,
      wingHalfW: number,
      notchBack: number,
    ): number[] => {
      const tx = last.x + cosA * tipExt;
      const ty = last.y + sinA * tipExt;
      const wbx = last.x - cosA * wingBack;
      const wby = last.y - sinA * wingBack;
      const nx = last.x - cosA * notchBack;
      const ny = last.y - sinA * notchBack;
      return [
        tx, ty,
        wbx + perpX * wingHalfW, wby + perpY * wingHalfW,
        nx, ny,
        wbx - perpX * wingHalfW, wby - perpY * wingHalfW,
      ];
    };

    const glowOut = 7.5 * scaleK;
    const glowMid = 3.8 * scaleK;
    const coreInset = 2.5 * scaleK;

    // Truncated shaft ribbons stopping strictly inside the swallowtail notch (never drawn to `last`)
    const shaftBody = sliceCurveToArcLen(pts, normals, cumLen, totalLen - headLen * 0.40);
    const shaftGlowOut = sliceCurveToArcLen(pts, normals, cumLen, totalLen - headLen * 0.46);
    const shaftGlowMid = sliceCurveToArcLen(pts, normals, cumLen, totalLen - headLen * 0.43);
    const shaftCore = sliceCurveToArcLen(pts, normals, cumLen, totalLen - headLen * 0.34);

    // Layer 1: Soft wide outer glow wrapping BOTH shaft and entire swallowtail arrowhead
    if (shaftGlowOut) {
      g.poly(
        buildTaperedRibbonPoly(
          shaftGlowOut.pts,
          shaftGlowOut.normals,
          tailHalfW + glowOut * 0.32,
          headBodyHalfW + glowOut * 0.72,
        ),
        true,
      ).fill({ color: 0xffd56c, alpha: 0.18 + pulse * 0.10 });
    }
    g.poly(
      makeSwallowtailPoly(
        4 * scaleK + glowOut * 1.4,
        headLen * 0.80 + glowOut * 0.7,
        headWingHalfW + glowOut * 1.25,
        headLen * 0.44 + glowOut * 0.6,
      ),
      true,
    ).fill({ color: 0xffd56c, alpha: 0.18 + pulse * 0.10 });

    // Layer 2: Warm-gold mid glow wrapping BOTH shaft and arrowhead
    if (shaftGlowMid) {
      g.poly(
        buildTaperedRibbonPoly(
          shaftGlowMid.pts,
          shaftGlowMid.normals,
          tailHalfW + glowMid * 0.28,
          headBodyHalfW + glowMid * 0.65,
        ),
        true,
      ).fill({ color: 0xffe07d, alpha: 0.38 + pulse * 0.12 });
    }
    g.poly(
      makeSwallowtailPoly(
        4 * scaleK + glowMid * 1.3,
        headLen * 0.80 + glowMid * 0.45,
        headWingHalfW + glowMid * 1.15,
        headLen * 0.44 + glowMid * 0.45,
      ),
      true,
    ).fill({ color: 0xffe07d, alpha: 0.38 + pulse * 0.12 });

    // Layer 3: Crisp cream-gold body shaft (truncated at notch) + main swallowtail arrowhead
    if (shaftBody) {
      g.poly(
        buildTaperedRibbonPoly(shaftBody.pts, shaftBody.normals, tailHalfW, headBodyHalfW),
        true,
      ).fill({ color: 0xffefb8, alpha: 0.90 + pulse * 0.08 });
    }
    g.poly(
      makeSwallowtailPoly(4 * scaleK, headLen * 0.80, headWingHalfW, headLen * 0.44),
      true,
    )
      .fill({ color: 0xfffcf2, alpha: 0.99 })
      .stroke({ color: 0xffe082, width: isWide ? 1.8 : 1.4, alpha: 0.95 });

    // Layer 4: Luminous white core flowing continuously from tail through notch into arrowhead core
    if (shaftCore) {
      g.poly(
        buildTaperedRibbonPoly(
          shaftCore.pts,
          shaftCore.normals,
          Math.max(0.55, tailHalfW * 0.55),
          headBodyHalfW * 0.46,
        ),
        true,
      ).fill({ color: 0xffffff, alpha: 0.98 });
    }
    g.poly(
      makeSwallowtailPoly(
        4 * scaleK - coreInset * 1.4,
        headLen * 0.60,
        Math.max(2 * scaleK, headWingHalfW - coreInset * 2.2),
        headLen * 0.36,
      ),
      true,
    ).fill({ color: 0xffffff, alpha: 0.98 });
  };

  // Bottom-right confirm CTA button (deep indigo-slate gilded 3D button)
  const confirmBtnW = isWide ? 196 : Math.min(194, availW - 24);
  const confirmBtn = createButton({
    width: confirmBtnW,
    height: confirmBtnH,
    label: result.matchEndsAfterRound ? t('mahjong.result.toFinal') : t('mahjong.result.nextRound'),
    bgColor: 0x1a2c47,
    bgHoverColor: 0x243d61,
    lipColor: 0x0d1829,
    borderColor: MJ_PALETTE.goldBright,
    borderWidth: 1.8,
    innerBorderColor: 0x8fb8e8,
    innerBorderAlpha: 0.34,
    textColor: 0xfff6e6,
    fontSize: 15.5,
    radius: 12,
    bold: true,
    onTap: opts.onConfirm,
    markDirty: ctx.markDirty,
  });
  confirmBtn.position.set(
    isWide ? availR - confirmBtnW - 8 : Math.round(cx - confirmBtnW * 0.5),
    availB - confirmBtnH - 2,
  );
  parent.addChild(confirmBtn);

  const arrowStartMs = 260;
  const arrowDurMs = 700;
  const scoreRollStartMs = 580;
  const scoreRollDurMs = 1500;
  const scoreRollEndMs = scoreRollStartMs + scoreRollDurMs;
  const scoreSettleDurMs = 240;
  const mainEndMs = 2320;
  const pulseEndMs = 3600;
  let sfxPlayed = false;

  const applyFrame = (elapsed: number, silent: boolean): void => {
    scrim.alpha = easeOutCubic(clamp01(elapsed / 180));

    const hdrP = clamp01(elapsed / 200);
    headerGroup.alpha = easeOutCubic(hdrP);
    const hdrS = 0.9 + 0.1 * easeOutBack(hdrP, 1.2);
    headerGroup.scale.set(hdrS, hdrS);

    // Cards entrance + progressive score roll-up
    for (let i = 0; i < cardAnims.length; i++) {
      const item = cardAnims[i];
      const enterP = clamp01((elapsed - i * 35) / 200);
      item.group.alpha = easeOutCubic(enterP);
      const s = 0.92 + 0.08 * easeOutBack(enterP, 1.15);
      item.group.scale.set(s, s);
      item.group.y = item.baseY + (1 - easeOutCubic(enterP)) * 10;

      const rollP = clamp01((elapsed - scoreRollStartMs) / scoreRollDurMs);
      let curScore: number;
      if (rollP <= 0) {
        curScore = item.beforeScore;
      } else if (rollP >= 1) {
        curScore = item.afterScore;
      } else {
        const raw = item.beforeScore + item.delta * easeInOutCubic(rollP);
        curScore = Math.abs(item.delta) >= 500 ? Math.round(raw / 100) * 100 : Math.round(raw);
      }
      setTextIfChanged(item.scoreNode, formatPoints(curScore));

      if (item.delta !== 0 && rollP > 0 && rollP < 1) {
        if (item.delta > 0) {
          item.scoreNode.tint = 0xffe87a;
          item.scoreNode.scale.set(item.scoreBaseScale * (1 + 0.10 * Math.sin(rollP * Math.PI)));
        } else {
          item.scoreNode.tint = 0xff8f85;
          item.scoreNode.scale.set(item.scoreBaseScale * (1 - 0.04 * Math.sin(rollP * Math.PI)));
        }
      } else if (!skipped && item.delta > 0 && rollP >= 1 && elapsed < scoreRollEndMs + scoreSettleDurMs) {
        const settleP = clamp01((elapsed - scoreRollEndMs) / scoreSettleDurMs);
        item.scoreNode.tint = 0xffe87a;
        item.scoreNode.scale.set(item.scoreBaseScale * (1 + 0.14 * Math.sin(settleP * Math.PI)));
      } else {
        item.scoreNode.tint = curScore < 0 ? 0xffb8b0 : 0xffffff;
        item.scoreNode.scale.set(item.scoreBaseScale);
      }

      if (item.glowGfx) {
        const gp = clamp01((elapsed - (scoreRollStartMs + 220)) / 320);
        if (gp > 0) {
          const tailFade = elapsed > mainEndMs ? 1 - clamp01((elapsed - mainEndMs) / (pulseEndMs - mainEndMs)) : 1;
          const wave = Number.isFinite(elapsed) ? 0.45 + 0.35 * Math.sin(elapsed * 0.007) : 0.6;
          item.glowGfx.alpha = gp * wave * (skipped ? 0.35 : tailFade);
        } else {
          item.glowGfx.alpha = 0;
        }
      }
    }

    // Glowing curved arrows shoot from payer -> receiver during 260ms -> 960ms
    const arrowP = clamp01((elapsed - arrowStartMs) / arrowDurMs);
    if (!silent && !sfxPlayed && arrowP >= 0.25) {
      sfxPlayed = true;
      opts.playSfx?.('scoreFlow');
    }
    const headT = easeOutCubic(arrowP);
    const pulse =
      arrowP >= 1 && !skipped && elapsed < pulseEndMs
        ? 0.5 + 0.5 * Math.sin((elapsed - (arrowStartMs + arrowDurMs)) * 0.008)
        : 0;
    for (let i = 0; i < flowArrows.length; i++) {
      drawCurvedFlowArrow(flowArrows[i], headT, pulse);
    }
  };

  triggerSkipFn = (): boolean => {
    if (skipped || settledFinalFrame) return false;
    skipped = true;
    settledFinalFrame = true;
    opts.onAnimationSkipped?.();
    applyFrame(Infinity, true);
    ctx.markDirty();
    return true;
  };

  const initialElapsed = skipped ? Infinity : Math.max(0, performance.now() - startAt);
  applyFrame(initialElapsed, true);
  if (skipped || initialElapsed >= pulseEndMs) {
    settledFinalFrame = true;
  }

  return {
    update(now: number): boolean {
      if (settledFinalFrame) return false;
      const elapsed = skipped ? Infinity : Math.max(0, now - startAt);
      applyFrame(elapsed, false);
      if (skipped || elapsed >= pulseEndMs) {
        settledFinalFrame = true;
        return true;
      }
      return true;
    },
    skipAnimation(): boolean {
      return triggerSkipFn();
    },
    dispose() {},
  };
}

// ============================================================================
// 4. Final Match Ranking Overlay (Mahjong Soul Cinema Stage, No Uma)
// ============================================================================
export function buildFinalResultOverlay(
  parent: Container,
  ctx: MahjongOverlayContext,
  opts: {
    result: MatchResult;
    settlement?: MahjongSettlementSummary | null;
    canPlayAgain?: boolean;
    playAgainDisabledLabel?: string;
    onPlayAgain?: () => void;
    onBackLobby: () => void;
    animStartAt?: number;
    skipAnimation?: boolean;
    onAnimationSkipped?: () => void;
    playSfx?: (kind: OverlaySfxKind) => void;
  },
): OverlayHandle {
  const { result } = opts;
  const champ = result.rankings[0];
  const humanRank = result.rankings.find((r) => r.isHuman)?.rank ?? 4;
  const isHumanChamp = humanRank === 1;

  let skipped = Boolean(opts.skipAnimation);
  const startAt = opts.animStartAt ?? performance.now();
  let triggerSkipFn: () => boolean = () => false;

  const isWide = ctx.width >= 680;
  const availW = Math.max(296, ctx.width - ctx.inset.left - ctx.inset.right - 16);
  const availH = Math.max(320, ctx.height - ctx.inset.top - ctx.inset.bottom - 16);
  const stageW = isWide ? Math.min(1020, availW) : availW;
  const stageH = isWide ? Math.min(590, availH) : availH;
  const stageX = Math.round(ctx.inset.left + (ctx.width - ctx.inset.left - ctx.inset.right - stageW) * 0.5);
  const stageY = Math.round(ctx.inset.top + (ctx.height - ctx.inset.top - ctx.inset.bottom - stageH) * 0.5);

  const scrim = new Graphics();
  scrim.rect(0, 0, ctx.width, ctx.height).fill({ color: 0x070504, alpha: 0.78 });
  scrim.eventMode = 'static';
  scrim.hitArea = new Rectangle(0, 0, ctx.width, ctx.height);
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

  // Clipped settlement-board.webp + slanted deep indigo readability layer
  const boardMask = new Graphics();
  boardMask.roundRect(0, 0, stageW, stageH, 16).fill({ color: 0xffffff });
  boardMask.eventMode = 'none';
  stage.addChild(boardMask);

  const boardBgLayer = new Container();
  boardBgLayer.eventMode = 'none';
  boardBgLayer.mask = boardMask;
  stage.addChild(boardBgLayer);

  const fallbackBg = new Graphics();
  fallbackBg.rect(0, 0, stageW, stageH).fill({ color: 0x261b12 });
  if (isWide) {
    const slantTopX = Math.round(stageW * 0.36);
    const slantBotX = Math.round(stageW * 0.30);
    fallbackBg
      .poly([slantTopX, 0, stageW, 0, stageW, stageH, slantBotX, stageH], true)
      .fill({ color: 0x101d24, alpha: 0.98 });
  } else {
    const splitY = Math.min(168, Math.round(stageH * 0.28));
    fallbackBg.rect(0, splitY, stageW, stageH - splitY).fill({ color: 0x101d24, alpha: 0.96 });
  }
  boardBgLayer.addChild(fallbackBg);

  const boardTex = ctx.artTexture?.('art/mahjong/settlement-board.webp');
  if (boardTex && !boardTex.destroyed) {
    const boardSpr = new Sprite({ texture: boardTex, roundPixels: true });
    boardSpr.eventMode = 'none';
    fitCoverSprite(boardSpr, boardTex, stageW, stageH);
    boardBgLayer.addChild(boardSpr);

    const readVeil = new Graphics();
    if (isWide) {
      const slantTopX = Math.round(stageW * 0.36);
      const slantBotX = Math.round(stageW * 0.30);
      readVeil
        .poly([slantTopX, 0, stageW, 0, stageW, stageH, slantBotX, stageH], true)
        .fill({ color: 0x0b151c, alpha: 0.68 });
      readVeil
        .moveTo(slantTopX, 0)
        .lineTo(slantBotX, stageH)
        .stroke({ color: MJ_PALETTE.goldBright, width: 1.8, alpha: 0.65 });
    } else {
      const splitY = Math.min(168, Math.round(stageH * 0.28));
      readVeil.rect(0, 0, stageW, splitY).fill({ color: 0x0a0d12, alpha: 0.34 });
      readVeil.rect(0, splitY, stageW, stageH - splitY).fill({ color: 0x0b151c, alpha: 0.76 });
    }
    boardBgLayer.addChild(readVeil);
  }

  // Single warm-gold outer border
  const frameGfx = new Graphics();
  frameGfx.eventMode = 'none';
  frameGfx
    .roundRect(0, 0, stageW, stageH, 16)
    .stroke({ color: MJ_PALETTE.gold, width: 2.2, alpha: 0.96 });
  stage.addChild(frameGfx);

  // Top entrance golden sheen
  const cardSheenMask = new Graphics();
  cardSheenMask.roundRect(0, 0, stageW, 56, 16).fill({ color: 0xffffff });
  cardSheenMask.eventMode = 'none';
  stage.addChild(cardSheenMask);

  const cardSheenWrap = new Container();
  cardSheenWrap.eventMode = 'none';
  cardSheenWrap.mask = cardSheenMask;
  stage.addChild(cardSheenWrap);

  const cardSheenGfx = new Graphics();
  cardSheenGfx
    .poly([-34, 0, 32, 0, 4, 56, -62, 56], true)
    .fill({ color: MJ_PALETTE.goldBright, alpha: 0.44 });
  cardSheenGfx.eventMode = 'none';
  cardSheenGfx.alpha = 0;
  cardSheenWrap.addChild(cardSheenGfx);

  // Animation refs
  const disposables: Array<() => void> = [];
  const scrollHandles: ScrollContainerHandle[] = [];
  let champStageGroup: Container | null = null;
  let titleSplashGroup: Container | null = null;

  const rankColors = [0xdba544, 0x9fb0c2, 0xb87b4b, 0x5c6a78];
  const rankAnims: Array<{
    rank: number;
    group: Container;
    baseX: number;
    baseY: number;
    ptsText: Text;
    targetScore: number;
    sheenGfx: Graphics | null;
  }> = [];

  let coinBlockGroup: Container | null = null;
  let coinBlockBaseY = 0;
  const coinRowGroups: Array<{ group: Container; baseY: number }> = [];
  let coinDivGfx: Graphics | null = null;
  let coinNetRowGroup: Container | null = null;
  let coinNetValNode: Text | null = null;
  let coinNetGlowGfx: Graphics | null = null;
  const coinNetTarget: bigint = opts.settlement?.netCoins ?? 0n;

  // Helper: build Final Title header with trophy + red brush splash
  const buildFinalTitleHeader = (maxW: number, titleFs: number): { container: Container; height: number } => {
    const grp = new Container();
    grp.eventMode = 'none';
    const splashH = isWide ? 54 : 42;
    const splashW = Math.min(maxW, isWide ? 290 : 210);

    const splashTex = ctx.artTexture?.('art/mahjong/brush-splash-red.webp');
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
        .fill({ color: MJ_PALETTE.crimsonDark, alpha: 0.85 });
      grp.addChild(g);
    }

    const row = new Container();
    row.eventMode = 'none';
    let rx = 0;
    const trophyTex = ctx.uiIcon('mahjong-trophy');
    const iconSize = isWide ? 28 : 22;
    let iconSpr: Sprite | null = null;
    if (trophyTex && !trophyTex.destroyed) {
      iconSpr = new Sprite({ texture: trophyTex, roundPixels: true });
      iconSpr.width = iconSize;
      iconSpr.height = iconSize;
      row.addChild(iconSpr);
      rx = iconSize + 8;
    }

    const titleTxt = makeText(t('mahjong.result.finalTitle'), titleFs, MJ_PALETTE.goldBright, {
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
    row.position.set(-Math.round((totalW * fitScale) * 0.5), -Math.round((totalH * fitScale) * 0.5));
    grp.addChild(row);

    return { container: grp, height: splashH };
  };

  // Helper: build Rankings + Coin Settlement into a scrollable container
  const buildRankingsAndCoinsInto = (targetParent: Container, usableW: number, compactRow: boolean): number => {
    let curY = 2;

    for (const entry of result.rankings) {
      const isFirst = entry.rank === 1;
      const rowH = isFirst ? (compactRow ? 56 : 62) : (compactRow ? 48 : 52);
      const accent = rankColors[Math.min(rankColors.length - 1, entry.rank - 1)];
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
        .fill({ color: isFirst ? 0x2c2214 : 0x12212d, alpha: 0.94 });
      if (isFirst) {
        rBg.stroke({ color: MJ_PALETTE.goldBright, width: 1.8, alpha: 0.96 });
      } else {
        rBg.stroke({ color: 0x2a4054, width: 1, alpha: 0.72 });
      }
      // Left accent bar
      rBg.roundRect(0, 7, 4, rowH - 14, 2).fill({ color: accent, alpha: 0.95 });
      rowGroup.addChild(rBg);

      let sheenGfx: Graphics | null = null;
      if (isFirst) {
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
          .fill({ color: MJ_PALETTE.goldBright, alpha: 0.36 });
        sheenGfx.alpha = 0;
        sheenWrap.addChild(sheenGfx);
      }

      const rankPill = createPill(
        t('mahjong.result.rankLabel', { n: entry.rank }),
        accent,
        entry.rank <= 2 ? MJ_PALETTE.inkDark : MJ_PALETTE.ivory,
        { fontSize: compactRow ? 11 : 12, height: compactRow ? 22 : 24, padX: 8, bold: true },
      );
      rankPill.container.position.set(12, Math.round((rowH - rankPill.height) * 0.5));
      rowGroup.addChild(rankPill.container);

      const avatarX = 12 + rankPill.width + 10;
      const avatarSize = rowH - 12;
      const expr: MahjongExpression =
        entry.rank === 1 ? 'happy' : entry.rank === result.rankings.length ? 'sad' : 'smile';
      if (!entry.isHuman && entry.profile) {
        const portrait = createPortraitFrame({
          size: avatarSize,
          role: entry.profile.role,
          gender: entry.profile.gender,
          expression: expr,
          portraitTexture: ctx.portraitTexture,
          shape: 'rounded',
          borderColor: accent,
          borderWidth: 2,
        });
        portrait.position.set(avatarX, 6);
        rowGroup.addChild(portrait);
      } else {
        const playerAvatar = createPlayerAvatarFrame({
          size: avatarSize,
          playerAvatarTexture: ctx.playerAvatarTexture,
          expression: expr,
          playerName: ctx.playerName(),
          shape: 'rounded',
          borderColor: accent,
          borderWidth: 2,
        });
        playerAvatar.position.set(avatarX, 6);
        rowGroup.addChild(playerAvatar);
      }

      const ptsText = makeText(
        t('mahjong.result.pointsUnit', { n: formatPoints(entry.score) }),
        isFirst ? (compactRow ? 17 : 20) : (compactRow ? 15 : 17),
        isFirst ? MJ_PALETTE.goldBright : MJ_PALETTE.ivory,
        {
          bold: true,
          anchorX: 1,
          anchorY: 0.5,
          strokeColor: 0x0b1016,
          strokeWidth: 2.5,
        },
      );
      ptsText.position.set(usableW - 14, Math.round(rowH * 0.5));
      rowGroup.addChild(ptsText);

      const nameX = avatarX + avatarSize + 10;
      const nameStr = entry.isHuman
        ? ctx.playerName()
        : entry.profile
          ? characterName(entry.profile.role, entry.profile.gender)
          : t('mahjong.result.rankLabel', { n: entry.rank });
      const nameNode = makeText(
        nameStr,
        isFirst ? (compactRow ? 15 : 17) : (compactRow ? 14 : 15),
        isFirst ? 0xfff5d6 : MJ_PALETTE.ivory,
        { bold: true },
      );
      const maxNameW = Math.max(48, usableW - 14 - ptsText.width - 14 - nameX);
      if (nameNode.width > maxNameW) nameNode.scale.set(maxNameW / nameNode.width);
      nameNode.position.set(nameX, Math.round((rowH - nameNode.height) * 0.5));
      rowGroup.addChild(nameNode);

      rankAnims.push({
        rank: entry.rank,
        group: rowGroup,
        baseX: rowCenterX,
        baseY: rowCenterY,
        ptsText,
        targetScore: entry.score,
        sheenGfx,
      });

      curY += rowH + 7;
    }

    // Coin Settlement Breakdown Block (deep jade-indigo translucent + warm gold thin border)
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
      const netRowH = 32;
      const blockH = blockHeaderH + rows.length * rowStep + 10 + netRowH + 8;

      coinBlockBaseY = curY + 2;
      coinBlockGroup = new Container();
      coinBlockGroup.eventMode = 'none';
      coinBlockGroup.position.set(0, coinBlockBaseY);
      targetParent.addChild(coinBlockGroup);

      const cBg = new Graphics();
      cBg.roundRect(0, 2, usableW, blockH, 12).fill({ color: 0x04080d, alpha: 0.34 });
      cBg
        .roundRect(0, 0, usableW, blockH, 12)
        .fill({ color: 0x0d1b24, alpha: 0.88 })
        .stroke({ color: MJ_PALETTE.goldMuted, width: 1.2, alpha: 0.86 });
      coinBlockGroup.addChild(cBg);

      let titleX = 14;
      const coinTex = ctx.uiIcon('coin');
      if (coinTex && !coinTex.destroyed) {
        const cSpr = new Sprite({ texture: coinTex, roundPixels: true });
        cSpr.width = 16;
        cSpr.height = 16;
        cSpr.position.set(titleX, 7);
        cSpr.eventMode = 'none';
        coinBlockGroup.addChild(cSpr);
        titleX += 20;
      }
      const cTitle = makeText(t('mahjong.result.coinTitle'), 13, MJ_PALETTE.goldBright, { bold: true });
      cTitle.position.set(titleX, 7);
      coinBlockGroup.addChild(cTitle);

      let ry = blockHeaderH;
      for (const row of rows) {
        const rg = new Container();
        rg.eventMode = 'none';
        rg.position.set(0, ry);
        const lbl = makeText(row.label, 12, 0xb8c6d4, { bold: row.bold });
        const val = makeText(row.value, 12.5, row.color, { bold: row.bold ?? true, anchorX: 1 });
        const maxLblW = Math.max(60, usableW - val.width - 34);
        if (lbl.width > maxLblW) lbl.scale.set(maxLblW / lbl.width);
        lbl.position.set(14, 0);
        val.position.set(usableW - 14, 0);
        rg.addChild(lbl);
        rg.addChild(val);
        coinBlockGroup.addChild(rg);
        coinRowGroups.push({ group: rg, baseY: ry });
        ry += rowStep;
      }

      coinDivGfx = new Graphics();
      coinDivGfx.rect(0, 0, usableW - 28, 1.2).fill({ color: MJ_PALETTE.gold, alpha: 0.45 });
      coinDivGfx.position.set(14, ry + 3);
      coinBlockGroup.addChild(coinDivGfx);
      ry += 11;

      coinNetRowGroup = new Container();
      coinNetRowGroup.eventMode = 'none';
      coinNetRowGroup.position.set(0, ry);
      coinBlockGroup.addChild(coinNetRowGroup);

      const netColor = st.netCoins > 0n ? 0x62f0a0 : st.netCoins < 0n ? 0xff7b73 : MJ_PALETTE.ivorySoft;
      const netLbl = makeText(t('mahjong.result.coinNet'), 13.5, MJ_PALETTE.ivory, { bold: true });
      coinNetValNode = makeText(
        t('mahjong.result.coinUnit', { amount: formatSignedCoins(st.netCoins) }),
        18,
        netColor,
        { bold: true, anchorX: 1, anchorY: 0.5, strokeColor: 0x071016, strokeWidth: 2.5 },
      );
      const maxNetLblW = Math.max(60, usableW - coinNetValNode.width - 34);
      if (netLbl.width > maxNetLblW) netLbl.scale.set(maxNetLblW / netLbl.width);
      netLbl.position.set(14, 4);
      coinNetValNode.position.set(usableW - 14, 13);

      if (st.netCoins > 0n) {
        coinNetGlowGfx = new Graphics();
        coinNetGlowGfx
          .roundRect(usableW - 14 - coinNetValNode.width - 10, 0, coinNetValNode.width + 20, 26, 9)
          .fill({ color: 0x35d484, alpha: 0.22 });
        coinNetGlowGfx.alpha = 0;
        coinNetRowGroup.addChild(coinNetGlowGfx);
      }

      coinNetRowGroup.addChild(netLbl);
      coinNetRowGroup.addChild(coinNetValNode);

      curY += blockH + 8;
    }

    return curY;
  };

  let lobbyBtn: Container;

  const champName = champ
    ? champ.isHuman
      ? ctx.playerName()
      : champ.profile
        ? characterName(champ.profile.role, champ.profile.gender)
        : t('mahjong.result.rankLabel', { n: 1 })
    : '';
  const champQuote =
    champ && !champ.isHuman && champ.profile
      ? t(`mahjong.lines.${champ.profile.role}.${champ.profile.gender}.matchWin`)
      : null;

  if (isWide) {
    // ========================================================================
    // WIDE / LANDSCAPE MAHJONG SOUL FINAL STAGE
    // ========================================================================
    const leftW = Math.round(stageW * 0.355);
    const rightX = Math.round(stageW * 0.375);
    const rightW = stageW - rightX - 20;

    // Left Stage: Champion Full-Body Portrait OR Hi-Res Manor Emblem (NO sun rays!)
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

    if (champ && !champ.isHuman && champ.profile) {
      const fullTex = ctx.fullPortraitTexture?.(champ.profile.role, champ.profile.gender);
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
          portraitTexture: ctx.portraitTexture,
          shape: 'rounded',
          borderColor: MJ_PALETTE.goldBright,
          borderWidth: 3,
        });
        portrait.position.set(Math.round((leftW - pSize) * 0.5), Math.round((stageH - pSize) * 0.42));
        charHolder.addChild(portrait);
      }
    } else {
      const fullTex = ctx.playerFullPortraitTexture('happy');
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
          playerAvatarTexture: ctx.playerAvatarTexture,
          expression: 'happy',
          playerName: ctx.playerName(),
          shape: 'rounded',
          borderColor: MJ_PALETTE.goldBright,
          borderWidth: 3,
        });
        avatar.position.set(Math.round((leftW - emblemSize) * 0.5), Math.round((stageH - emblemSize) * 0.40));
        charHolder.addChild(avatar);
      }
    }

    // Bottom-left slanted jade-gold Champion Nameplate
    const npW = Math.max(170, leftW - 22);
    const quoteNode = champQuote
      ? makeText(champQuote, 11.5, MJ_PALETTE.ivorySoft, { wordWrapWidth: npW - 28 })
      : null;
    const npH = quoteNode ? Math.max(72, Math.ceil(42 + quoteNode.height + 10)) : 50;
    const npX = 12;
    const npY = stageH - npH - 12;

    const npBg = new Graphics();
    npBg
      .poly([0, 0, npW, 0, npW - 12, npH, 0, npH], true)
      .fill({ color: 0x14261e, alpha: 0.93 })
      .stroke({ color: MJ_PALETTE.goldBright, width: 1.8 });
    npBg.position.set(npX, npY);
    champStageGroup.addChild(npBg);

    const rank1Pill = createPill(
      t('mahjong.result.rankLabel', { n: 1 }),
      MJ_PALETTE.gold,
      MJ_PALETTE.inkDark,
      { fontSize: 12, height: 22, padX: 8, bold: true },
    );
    rank1Pill.container.position.set(npX + 10, npY + 10);
    champStageGroup.addChild(rank1Pill.container);

    const champNameNode = makeText(champName, 18, MJ_PALETTE.ivory, { bold: true });
    const maxChampNameW = Math.max(60, npW - rank1Pill.width - 34);
    if (champNameNode.width > maxChampNameW) champNameNode.scale.set(maxChampNameW / champNameNode.width);
    champNameNode.position.set(npX + 10 + rank1Pill.width + 8, npY + 9);
    champStageGroup.addChild(champNameNode);

    if (quoteNode) {
      quoteNode.position.set(npX + 10, npY + 40);
      champStageGroup.addChild(quoteNode);
    }

    // Right Stage Top Header: Trophy + Red Brush Splash + Final Title
    const builtHdr = buildFinalTitleHeader(rightW - 16, 28);
    titleSplashGroup = builtHdr.container;
    titleSplashGroup.position.set(rightX + Math.round(rightW * 0.5), 14 + Math.round(builtHdr.height * 0.5));
    stage.addChild(titleSplashGroup);

    const bodyTop = 14 + builtHdr.height + 10;
    const footerH = 54;
    const scrollH = Math.max(140, stageH - bodyTop - footerH - 14);
    const bodyScroll = createScrollContainer({
      width: rightW,
      height: scrollH,
      onBackgroundTap: () => triggerSkipFn(),
      markDirty: ctx.markDirty,
    });
    bodyScroll.root.position.set(rightX, bodyTop);
    stage.addChild(bodyScroll.root);
    scrollHandles.push(bodyScroll);
    disposables.push(() => bodyScroll.dispose());

    const contentH = buildRankingsAndCoinsInto(bodyScroll.content, rightW - 8, false);
    bodyScroll.setContentHeight(contentH + 4);

    // Bottom-Right CTA Button (sole "Back to Lobby" action)
    const btnW = Math.min(210, rightW - 20);
    const btnH = 44;
    const btnY = stageH - footerH + 2;

    lobbyBtn = createButton({
      width: btnW,
      height: btnH,
      label: t('mahjong.result.backLobby'),
      tone: 'gold',
      fontSize: 15.5,
      radius: 12,
      bold: true,
      onTap: opts.onBackLobby,
      markDirty: ctx.markDirty,
    });
    lobbyBtn.position.set(rightX + rightW - btnW, btnY);
    stage.addChild(lobbyBtn);
  } else {
    // ========================================================================
    // PORTRAIT / NARROW MAHJONG SOUL FINAL STAGE
    // ========================================================================
    const heroH = Math.min(162, Math.max(128, Math.round(stageH * 0.27)));
    const leftW = Math.round(stageW * 0.36);

    champStageGroup = new Container();
    champStageGroup.eventMode = 'none';
    stage.addChild(champStageGroup);

    const charMask = new Graphics();
    charMask.rect(-10, -24, leftW + 20, heroH + 24).fill({ color: 0xffffff });
    charMask.eventMode = 'none';
    champStageGroup.addChild(charMask);

    const charHolder = new Container();
    charHolder.eventMode = 'none';
    charHolder.mask = charMask;
    champStageGroup.addChild(charHolder);

    if (champ && !champ.isHuman && champ.profile) {
      const fullTex = ctx.fullPortraitTexture?.(champ.profile.role, champ.profile.gender);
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
          portraitTexture: ctx.portraitTexture,
          shape: 'rounded',
          borderColor: MJ_PALETTE.goldBright,
          borderWidth: 2.5,
        });
        portrait.position.set(Math.round((leftW - pSize) * 0.5), 10);
        charHolder.addChild(portrait);
      }
    } else {
      const fullTex = ctx.playerFullPortraitTexture('happy');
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
          playerAvatarTexture: ctx.playerAvatarTexture,
          expression: 'happy',
          playerName: ctx.playerName(),
          shape: 'rounded',
          borderColor: MJ_PALETTE.goldBright,
          borderWidth: 2.5,
        });
        avatar.position.set(Math.round((leftW - eSize) * 0.5), Math.round((heroH - 26 - eSize) * 0.5) + 4);
        charHolder.addChild(avatar);
      }
    }

    const npH = 25;
    const npBg = new Graphics();
    npBg
      .poly([0, 0, leftW - 6, 0, leftW - 14, npH, 0, npH], true)
      .fill({ color: 0x14261e, alpha: 0.92 })
      .stroke({ color: MJ_PALETTE.goldBright, width: 1.4 });
    npBg.position.set(6, heroH - npH - 4);
    champStageGroup.addChild(npBg);

    const npText = makeText(`${t('mahjong.result.rankLabel', { n: 1 })} · ${champName}`, 11.5, MJ_PALETTE.ivory, {
      bold: true,
    });
    if (npText.width > leftW - 22) npText.scale.set((leftW - 22) / npText.width);
    npText.position.set(11, heroH - npH - 4 + Math.round((npH - npText.height) * 0.5));
    champStageGroup.addChild(npText);

    const rx = leftW + 4;
    const rw = stageW - rx - 10;
    const builtHdr = buildFinalTitleHeader(rw, 22);
    titleSplashGroup = builtHdr.container;
    titleSplashGroup.position.set(rx + Math.round(rw * 0.5), 12 + Math.round(builtHdr.height * 0.5));
    stage.addChild(titleSplashGroup);

    if (champQuote) {
      const qTxt = makeText(champQuote, 11, MJ_PALETTE.ivorySoft, {
        wordWrapWidth: rw - 8,
        align: 'center',
        anchorX: 0.5,
      });
      const maxQH = Math.max(30, heroH - (16 + builtHdr.height) - 8);
      if (qTxt.height > maxQH) qTxt.scale.set(maxQH / qTxt.height);
      qTxt.position.set(rx + Math.round(rw * 0.5), 16 + builtHdr.height + Math.round((maxQH - qTxt.height) * 0.5));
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
      markDirty: ctx.markDirty,
    });
    bodyScroll.root.position.set(10, scrollTop);
    stage.addChild(bodyScroll.root);
    scrollHandles.push(bodyScroll);
    disposables.push(() => bodyScroll.dispose());

    const contentH = buildRankingsAndCoinsInto(bodyScroll.content, bodyW - 8, true);
    bodyScroll.setContentHeight(contentH + 4);

    const btnW = Math.min(220, bodyW);
    const btnH = 44;
    const btnY = stageH - footerH + 7;

    lobbyBtn = createButton({
      width: btnW,
      height: btnH,
      label: t('mahjong.result.backLobby'),
      tone: 'gold',
      fontSize: 15,
      radius: 12,
      bold: true,
      onTap: opts.onBackLobby,
      markDirty: ctx.markDirty,
    });
    lobbyBtn.position.set(Math.round((stageW - btnW) * 0.5), btnY);
    stage.addChild(lobbyBtn);
  }

  // Pre-allocated golden confetti pool for Human Champion (natural ~3.6s fall)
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

  if (isHumanChamp) {
    const colors = [MJ_PALETTE.goldBright, MJ_PALETTE.gold, 0xfff7d6, 0x62f0a0, 0xff7b73];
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
  const totalRanks = Math.max(1, rankAnims.length);
  const rank1StartMs = 220 + Math.max(0, totalRanks - 1) * 135 + 120;
  const coinStartMs = rank1StartMs + 260;
  const coinDivStartMs = coinStartMs + 100 + coinRowGroups.length * 85 + 40;
  const coinNetStartMs = coinDivStartMs + 80;
  const footerStartMs = opts.settlement ? coinNetStartMs + 340 : rank1StartMs + 400;
  const mainEndMs = footerStartMs + 300;
  const confettiStartMs = rank1StartMs + 40;
  const totalActiveEndMs = isHumanChamp
    ? Math.max(mainEndMs, confettiStartMs + 3600)
    : mainEndMs;

  let sfxChampPlayed = false;
  let settledFinalFrame = false;

  const applyFrame = (elapsed: number, silent: boolean): void => {
    // Stage 1: Scrim + Cinema Stage Entrance + Champion Slide-In + Title Splash
    scrim.alpha = easeOutCubic(clamp01(elapsed / 180));

    const cardP = clamp01(elapsed / 240);
    const cardScale = 0.93 + 0.07 * easeOutBack(cardP, 1.15);
    stage.scale.set(cardScale, cardScale);
    stage.y = baseStageY + (1 - easeOutCubic(cardP)) * 14;
    stage.alpha = clamp01(elapsed / 160);

    const sheenP = clamp01((elapsed - 90) / 360);
    if (sheenP > 0 && sheenP < 1) {
      cardSheenGfx.x = -50 + sheenP * (stageW + 110);
      cardSheenGfx.alpha = Math.sin(sheenP * Math.PI) * 0.44;
    } else {
      cardSheenGfx.alpha = 0;
    }

    if (champStageGroup) {
      const pSlide = clamp01((elapsed - 50) / 280);
      champStageGroup.x = -(1 - easeOutCubic(pSlide)) * 42;
      champStageGroup.alpha = easeOutCubic(pSlide);
    }
    if (titleSplashGroup) {
      const sp = clamp01((elapsed - 100) / 220);
      titleSplashGroup.alpha = easeOutCubic(sp);
      const s = 1.32 - 0.32 * easeOutBack(sp, 1.25);
      titleSplashGroup.scale.set(s, s);
    }

    // Stage 2: Reverse-order ranking reveal (4th -> 3rd -> 2nd -> 1st climax!)
    for (let i = 0; i < rankAnims.length; i++) {
      const item = rankAnims[i];
      const isFirst = item.rank === 1;
      const revealIdx = totalRanks - item.rank;
      const t0 = isFirst ? rank1StartMs : 220 + revealIdx * 135;

      if (isFirst) {
        const p = clamp01((elapsed - t0) / 240);
        if (!silent && !sfxChampPlayed && isHumanChamp && p > 0.1) {
          sfxChampPlayed = true;
          opts.playSfx?.('win');
        }
        item.group.alpha = easeOutCubic(p);
        const s = 0.88 + 0.12 * easeOutBack(p, 1.55);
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
        item.group.alpha = easeOutCubic(p);
        item.group.scale.set(1, 1);
        item.group.position.set(item.baseX + (1 - easeOutCubic(p)) * 22, item.baseY);
      }

      const ptsP = clamp01((elapsed - (t0 + 40)) / 340);
      const curScore = ptsP >= 1 ? item.targetScore : Math.round(item.targetScore * easeOutCubic(ptsP));
      setTextIfChanged(item.ptsText, t('mahjong.result.pointsUnit', { n: formatPoints(curScore) }));
    }

    // Stage 3: Coin Settlement breakdown + Net Coins roll-up
    if (coinBlockGroup) {
      const cp = clamp01((elapsed - coinStartMs) / 200);
      coinBlockGroup.alpha = easeOutCubic(cp);
      coinBlockGroup.y = coinBlockBaseY + (1 - easeOutCubic(cp)) * 12;

      for (let i = 0; i < coinRowGroups.length; i++) {
        const rg = coinRowGroups[i];
        const rp = clamp01((elapsed - (coinStartMs + 100 + i * 85)) / 160);
        rg.group.alpha = easeOutCubic(rp);
        rg.group.y = rg.baseY + (1 - easeOutCubic(rp)) * 6;
      }

      if (coinDivGfx) {
        const dvp = clamp01((elapsed - coinDivStartMs) / 180);
        coinDivGfx.scale.set(easeOutCubic(dvp), 1);
      }

      if (coinNetRowGroup && coinNetValNode) {
        const np = clamp01((elapsed - coinNetStartMs) / 460);
        coinNetRowGroup.alpha = clamp01(np * 3.5);
        const curNet = np >= 1 ? coinNetTarget : lerpBigInt(0n, coinNetTarget, easeOutExpo(np));
        setTextIfChanged(
          coinNetValNode,
          t('mahjong.result.coinUnit', { amount: formatSignedCoins(curNet) }),
        );
        if (coinNetTarget > 0n) {
          const bp = clamp01((elapsed - (coinNetStartMs + 430)) / 210);
          const ns = bp > 0 && bp < 1 ? 1 + 0.16 * Math.sin(bp * Math.PI) : 1;
          coinNetValNode.scale.set(ns, ns);
          if (coinNetGlowGfx) {
            coinNetGlowGfx.alpha = bp > 0 && bp < 1 ? Math.sin(bp * Math.PI) * 0.85 : 0;
          }
        } else {
          coinNetValNode.scale.set(1, 1);
        }
      }
    }

    // Stage 4: Footer button smooth brighten (clickable throughout)
    const fp = clamp01((elapsed - footerStartMs) / 220);
    const btnAlpha = 0.45 + 0.55 * easeOutCubic(fp);
    lobbyBtn.alpha = btnAlpha;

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
    ctx.markDirty();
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

  const body = makeText(bodyStr, 14, 0xf5ebd8, {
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
    bgColor: 0x453528,
    bgHoverColor: 0x584434,
    lipColor: 0x1a110b,
    borderColor: 0x9e7d4b,
    textColor: 0xfff5e4,
    fontSize: 14,
    radius: 11,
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
    tone: 'crimson',
    fontSize: 14,
    radius: 11,
    bold: true,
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
