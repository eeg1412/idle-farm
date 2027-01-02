import {
  CanvasSource,
  CanvasTextMetrics,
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
import managerPortraits from '../content/manager-portraits.json' with { type: 'json' };
import { localeTypography, t } from '../i18n/index.ts';
import { drawPixelIcon, drawnIcons, type DrawnIcon } from './drawn-icons.ts';

// Widgets shared by the entertainment buildings (Mahjong Parlor, Board Game Club).
// Game rules, tables and page layout stay in each building's own files.

export type EntertainmentExpression = 'smile' | 'happy' | 'angry' | 'sad';

export type EntertainmentViewport = {
  width: number;
  height: number;
  inset: { top: number; bottom: number; left: number; right: number };
};

export type OverlayHandle = {
  update?(now: number): boolean;
  skipAnimation?(): boolean;
  dispose(): void;
};

type PortraitMetric = {
  width: number;
  height: number;
  faceX: number;
  inkLeft: number;
  inkRight: number;
};

export const PORTRAIT_METRICS = managerPortraits as Record<string, Record<string, PortraitMetric>>;

export const ENTERTAINMENT_PALETTE = {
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

// ── Small helpers ────────────────────────────────────────────────────────────

export function clamp01(v: number): number {
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

export function coverSprite(sprite: Sprite, tex: Texture, w: number, h: number): void {
  const tw = Math.max(1, tex.width || 1);
  const th = Math.max(1, tex.height || 1);
  const scale = Math.max(w / tw, h / th);
  sprite.width = Math.ceil(tw * scale);
  sprite.height = Math.ceil(th * scale);
  sprite.x = Math.round((w - sprite.width) * 0.5);
  sprite.y = Math.round((h - sprite.height) * 0.5);
}

export function clearContainer(container: Container): void {
  const removed = container.removeChildren();
  for (let i = 0; i < removed.length; i++) {
    removed[i].destroy({ children: true });
  }
}

export function pickRandomDistinct<T>(list: readonly T[], count: number): T[] {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy.slice(0, Math.min(count, copy.length));
}

export function entertainmentFontFamily(): string {
  return localeTypography().fontFamily;
}

export function characterName(role: string, gender: string): string {
  return t(`managers.roles.${role}.${gender}.name`);
}

export function characterTitle(role: string): string {
  return t(`managers.roles.${role}.title`);
}

// ── Text, flat buttons, pills & portraits ────────────────────────────────────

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
    fontFamily: entertainmentFontFamily(),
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

const LINE_START_FORBIDDEN = /^[，。、！？；：…—）」』》”’,.!?;:)\]।]/;

/** Narrows the wrap until no line after the first starts with closing punctuation, which takes the character before it along. */
export function keepPunctuationOffLineStart(text: string, style: TextStyle): void {
  for (let tries = 0; tries < 3; tries++) {
    const { lines } = CanvasTextMetrics.measureText(text, style);
    if (!lines.slice(1).some((line) => LINE_START_FORBIDDEN.test(line))) return;
    style.wordWrapWidth -= style.fontSize;
  }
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
  color: number = ENTERTAINMENT_PALETTE.goldBright,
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
            ? ENTERTAINMENT_PALETTE.inkDark
            : opts.bgColor !== undefined
              ? ENTERTAINMENT_PALETTE.ivory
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
  expression: EntertainmentExpression;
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
  }

  const border = new Graphics();
  const bw = opts.borderWidth ?? 2;
  if (shape === 'circle') {
    border.circle(size * 0.5, size * 0.5, size * 0.5 - bw * 0.5)
      .stroke({ color: opts.borderColor ?? ENTERTAINMENT_PALETTE.gold, width: bw });
  } else {
    border.roundRect(bw * 0.5, bw * 0.5, size - bw, size - bw, radius)
      .stroke({ color: opts.borderColor ?? ENTERTAINMENT_PALETTE.gold, width: bw });
  }
  root.addChild(border);

  return root;
}

export function createHalfBodyPortrait(opts: {
  width: number;
  height: number;
  role: string;
  gender: string;
  expression: EntertainmentExpression;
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
  }

  return root;
}

/** A thin rim just outside a rounded portrait frame of `size`, at the same position as the frame. */
export function createPortraitRim(size: number, color: number): Graphics {
  const rim = new Graphics();
  rim
    .roundRect(-0.75, -0.75, size + 1.5, size + 1.5, Math.round(size * 0.22) + 0.75)
    .stroke({ color, width: 1.5, alpha: 0.95 });
  rim.eventMode = 'none';
  return rim;
}

export type PlayerAvatarFrameOptions = {
  size: number;
  playerAvatarTexture: (expression: EntertainmentExpression) => Texture | undefined;
  expression?: EntertainmentExpression;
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
  const borderCol = opts.borderColor ?? ENTERTAINMENT_PALETTE.gold;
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
    const zoom = 1.26;
    spr.width = Math.round(size * zoom);
    spr.height = Math.round(size * zoom);
    spr.x = Math.round((size - spr.width) * 0.5);
    spr.y = Math.round(-size * 0.13);
    clipped.addChild(spr);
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
    thumb.roundRect(width - 5, 0, 5, thumbH, 2.5).fill({ color: ENTERTAINMENT_PALETTE.gold });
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

// ── 2× HD Canvas2D textures: the bucket's owner releases them ────────────────

export function clearDynamicTextures(bucket: Texture[]): void {
  if (bucket.length === 0) return;
  for (let i = 0; i < bucket.length; i++) {
    const tex = bucket[i];
    if (!tex || tex.destroyed) continue;
    const res = tex.source?.resource as HTMLCanvasElement | null | undefined;
    tex.destroy(true);
    if (res && 'width' in res) {
      res.width = 0;
      res.height = 0;
    }
  }
  bucket.length = 0;
}

export function createDynamicCanvasTex(
  bucket: Texture[],
  width: number,
  height: number,
  label: string,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
): Texture {
  const w = Math.max(2, Math.ceil(width));
  const h = Math.max(2, Math.ceil(height));
  const source = new CanvasSource({
    width: w,
    height: h,
    resolution: 2,
    transparent: true,
    scaleMode: 'linear',
    label,
  });
  const ctx = source.context2D;
  ctx.save();
  ctx.scale(2, 2);
  ctx.clearRect(0, 0, w, h);
  draw(ctx, w, h);
  ctx.restore();
  source.update();
  const tex = new Texture({ source, label });
  bucket.push(tex);
  return tex;
}

export function roundedRect2d(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rad = Math.max(0, Math.min(r, w * 0.5, h * 0.5));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.arcTo(x + w, y, x + w, y + rad, rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.arcTo(x + w, y + h, x + w - rad, y + h, rad);
  ctx.lineTo(x + rad, y + h);
  ctx.arcTo(x, y + h, x, y + h - rad, rad);
  ctx.lineTo(x, y + rad);
  ctx.arcTo(x, y, x + rad, y, rad);
  ctx.closePath();
}

const PANEL_PAD = 10;

// Deep walnut beveled panel / subcard with 1.8px antique-bronze border + fine inner line
export function makePanelTex(
  bucket: Texture[],
  w: number,
  h: number,
  pOpts?: { radius?: number; subCard?: boolean; pad?: number; warmHighlight?: boolean },
): { tex: Texture; pad: number } {
  const pad = pOpts?.pad ?? PANEL_PAD;
  const r = pOpts?.radius ?? 14;
  const subCard = Boolean(pOpts?.subCard);
  const warmHighlight = Boolean(pOpts?.warmHighlight);

  const tex = createDynamicCanvasTex(
    bucket,
    w + pad * 2,
    h + pad * 2,
    subCard ? 'bg-walnut-subcard' : 'bg-walnut-panel',
    (ctx) => {
      // Soft drop shadow
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.52)';
      ctx.shadowBlur = subCard ? 9 : 13;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = subCard ? 3 : 4.5;
      roundedRect2d(ctx, pad, pad, w, h, r);
      ctx.fillStyle = subCard ? '#261c15' : '#1e1610';
      ctx.fill();
      ctx.restore();

      // Warm dark walnut gradient surface + gentle top illumination
      ctx.save();
      roundedRect2d(ctx, pad, pad, w, h, r);
      ctx.clip();

      const bodyGrad = ctx.createLinearGradient(0, pad, 0, pad + h);
      if (warmHighlight) {
        bodyGrad.addColorStop(0, '#41301d');
        bodyGrad.addColorStop(0.55, '#312316');
        bodyGrad.addColorStop(1, '#261b12');
      } else if (subCard) {
        bodyGrad.addColorStop(0, '#36291f');
        bodyGrad.addColorStop(0.5, '#2e2219');
        bodyGrad.addColorStop(1, '#261c15');
      } else {
        bodyGrad.addColorStop(0, '#2b2119');
        bodyGrad.addColorStop(0.5, '#241b14');
        bodyGrad.addColorStop(1, '#1e1610');
      }
      ctx.fillStyle = bodyGrad;
      ctx.fillRect(pad, pad, w, h);

      const warmTopH = Math.min(h * 0.42, 68);
      const warmTop = ctx.createLinearGradient(0, pad, 0, pad + warmTopH);
      warmTop.addColorStop(0, warmHighlight ? 'rgba(255, 224, 148, 0.12)' : 'rgba(255, 228, 175, 0.06)');
      warmTop.addColorStop(1, 'rgba(255, 228, 175, 0)');
      ctx.fillStyle = warmTop;
      ctx.fillRect(pad, pad, w, warmTopH);

      const btmShade = ctx.createLinearGradient(0, pad + h * 0.82, 0, pad + h);
      btmShade.addColorStop(0, 'rgba(0, 0, 0, 0)');
      btmShade.addColorStop(1, 'rgba(0, 0, 0, 0.14)');
      ctx.fillStyle = btmShade;
      ctx.fillRect(pad, pad + h * 0.82, w, h * 0.18);
      ctx.restore();

      // 1.8px antique-bronze gradient outer border
      const borderGrad = ctx.createLinearGradient(0, pad, 0, pad + h);
      if (warmHighlight) {
        borderGrad.addColorStop(0, '#e8c474');
        borderGrad.addColorStop(0.55, '#b88b3d');
        borderGrad.addColorStop(1, '#755320');
      } else {
        borderGrad.addColorStop(0, '#c4a166');
        borderGrad.addColorStop(0.5, '#8c6c3c');
        borderGrad.addColorStop(1, '#563f22');
      }
      roundedRect2d(ctx, pad + 0.9, pad + 0.9, w - 1.8, h - 1.8, Math.max(2, r - 0.9));
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = borderGrad;
      ctx.stroke();

      // Subtle top rim highlight along bronze chamfer
      if (w > r * 2 + 8) {
        const rimGrad = ctx.createLinearGradient(pad + r, 0, pad + w - r, 0);
        rimGrad.addColorStop(0, 'rgba(255, 232, 180, 0)');
        rimGrad.addColorStop(0.5, 'rgba(255, 232, 180, 0.24)');
        rimGrad.addColorStop(1, 'rgba(255, 232, 180, 0)');
        ctx.beginPath();
        ctx.moveTo(pad + r, pad + 1.3);
        ctx.lineTo(pad + w - r, pad + 1.3);
        ctx.strokeStyle = rimGrad;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      // Delicate 0.9px inner hairline
      const grooveInset = 3.8;
      if (w > grooveInset * 2 + 8 && h > grooveInset * 2 + 8) {
        roundedRect2d(
          ctx,
          pad + grooveInset,
          pad + grooveInset,
          w - grooveInset * 2,
          h - grooveInset * 2,
          Math.max(2, r - grooveInset),
        );
        ctx.lineWidth = 0.9;
        ctx.strokeStyle = warmHighlight
          ? 'rgba(242, 200, 114, 0.26)'
          : 'rgba(184, 148, 92, 0.22)';
        ctx.stroke();
      }
    },
  );
  return { tex, pad };
}

export type ButtonState = 'normal' | 'hover' | 'pressed' | 'disabled';

export type TextureButtonKind = 'gold' | 'walnut' | 'crimson';

// Brushed champagne-gold button (#e2c282 -> #8f6326)
function makeGoldMetalBtnTex(
  bucket: Texture[],
  w: number,
  h: number,
  r: number,
  state: ButtonState,
): Texture {
  return createDynamicCanvasTex(bucket, w, h, `bg-gold-btn-${state}`, (ctx) => {
    const bx = 0.75;
    const bw = w - 1.5;
    const lipH = state === 'pressed' ? 1 : 2.2;
    const faceY = state === 'pressed' ? 2.0 : 0.75;
    const faceH = Math.max(4, h - 1.5 - lipH);

    roundedRect2d(ctx, bx, faceY + lipH, bw, faceH, r);
    ctx.fillStyle = state === 'disabled' ? '#3d3326' : '#5b3e15';
    ctx.fill();

    ctx.save();
    roundedRect2d(ctx, bx, faceY, bw, faceH, r);
    ctx.clip();

    const grad = ctx.createLinearGradient(0, faceY, 0, faceY + faceH);
    if (state === 'disabled') {
      grad.addColorStop(0, '#786c58');
      grad.addColorStop(1, '#594e3f');
    } else if (state === 'hover') {
      grad.addColorStop(0, '#edd092');
      grad.addColorStop(0.45, '#d8ae64');
      grad.addColorStop(0.82, '#bc8e46');
      grad.addColorStop(1, '#9b6e2f');
    } else if (state === 'pressed') {
      grad.addColorStop(0, '#c49b56');
      grad.addColorStop(0.55, '#aa7f38');
      grad.addColorStop(1, '#825920');
    } else {
      grad.addColorStop(0, '#e2c282');
      grad.addColorStop(0.45, '#cca158');
      grad.addColorStop(0.82, '#b0823c');
      grad.addColorStop(1, '#8f6326');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(bx, faceY, bw, faceH);

    // Ultra-subtle brushed metal horizontal grain
    if (state !== 'disabled') {
      const lineCount = 16;
      for (let i = 0; i < lineCount; i++) {
        const ly = faceY + ((i + 0.5) / lineCount) * faceH;
        ctx.fillStyle =
          i % 2 === 0 ? 'rgba(255, 244, 210, 0.035)' : 'rgba(72, 46, 10, 0.035)';
        ctx.fillRect(bx, ly, bw, 1);
      }

      const ridgeGrad = ctx.createLinearGradient(bx + r * 0.4, 0, bx + bw - r * 0.4, 0);
      ridgeGrad.addColorStop(0, 'rgba(255, 236, 185, 0)');
      ridgeGrad.addColorStop(0.2, 'rgba(255, 236, 185, 0.52)');
      ridgeGrad.addColorStop(0.8, 'rgba(255, 236, 185, 0.52)');
      ridgeGrad.addColorStop(1, 'rgba(255, 236, 185, 0)');
      ctx.fillStyle = ridgeGrad;
      ctx.fillRect(bx + 2, faceY + 1, bw - 4, 1);
    }
    ctx.restore();

    const borderGrad = ctx.createLinearGradient(0, faceY, 0, faceY + faceH);
    if (state === 'disabled') {
      borderGrad.addColorStop(0, '#8d816c');
      borderGrad.addColorStop(1, '#584e40');
    } else {
      borderGrad.addColorStop(0, '#e8c67e');
      borderGrad.addColorStop(1, '#845c22');
    }
    roundedRect2d(ctx, bx, faceY, bw, faceH, r);
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = borderGrad;
    ctx.stroke();
  });
}

// Matte dark walnut button (#503f30 -> #291f17)
function makeWalnutBtnTex(
  bucket: Texture[],
  w: number,
  h: number,
  r: number,
  state: ButtonState,
): Texture {
  return createDynamicCanvasTex(bucket, w, h, `bg-walnut-btn-${state}`, (ctx) => {
    const bx = 0.75;
    const bw = w - 1.5;
    const lipH = state === 'pressed' ? 1 : 2.2;
    const faceY = state === 'pressed' ? 2.0 : 0.75;
    const faceH = Math.max(4, h - 1.5 - lipH);

    roundedRect2d(ctx, bx, faceY + lipH, bw, faceH, r);
    ctx.fillStyle = '#140e09';
    ctx.fill();

    ctx.save();
    roundedRect2d(ctx, bx, faceY, bw, faceH, r);
    ctx.clip();

    const grad = ctx.createLinearGradient(0, faceY, 0, faceY + faceH);
    if (state === 'disabled') {
      grad.addColorStop(0, '#362d26');
      grad.addColorStop(1, '#261f1a');
    } else if (state === 'hover') {
      grad.addColorStop(0, '#5e4b3a');
      grad.addColorStop(0.5, '#48372a');
      grad.addColorStop(1, '#34271d');
    } else if (state === 'pressed') {
      grad.addColorStop(0, '#3a2d22');
      grad.addColorStop(1, '#291f17');
    } else {
      grad.addColorStop(0, '#503f30');
      grad.addColorStop(0.5, '#3a2d22');
      grad.addColorStop(1, '#291f17');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(bx, faceY, bw, faceH);

    if (state !== 'disabled') {
      const ridgeGrad = ctx.createLinearGradient(bx + r * 0.4, 0, bx + bw - r * 0.4, 0);
      ridgeGrad.addColorStop(0, 'rgba(133, 106, 79, 0)');
      ridgeGrad.addColorStop(0.2, 'rgba(133, 106, 79, 0.70)');
      ridgeGrad.addColorStop(0.8, 'rgba(133, 106, 79, 0.70)');
      ridgeGrad.addColorStop(1, 'rgba(133, 106, 79, 0)');
      ctx.fillStyle = ridgeGrad;
      ctx.fillRect(bx + 2, faceY + 1, bw - 4, 1);
    }
    ctx.restore();

    const borderGrad = ctx.createLinearGradient(0, faceY, 0, faceY + faceH);
    borderGrad.addColorStop(0, state === 'disabled' ? '#695a49' : '#b08f5c');
    borderGrad.addColorStop(1, state === 'disabled' ? '#42382d' : '#634b2b');
    roundedRect2d(ctx, bx, faceY, bw, faceH, r);
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = borderGrad;
    ctx.stroke();

    if (bw > 16 && faceH > 14 && state !== 'disabled') {
      roundedRect2d(ctx, bx + 2.6, faceY + 2.6, bw - 5.2, faceH - 5.2, Math.max(2, r - 2.6));
      ctx.lineWidth = 0.75;
      ctx.strokeStyle = 'rgba(205, 170, 114, 0.22)';
      ctx.stroke();
    }
  });
}

// Deep crimson wood button (#5a2220 -> #361211)
function makeCrimsonBtnTex(
  bucket: Texture[],
  w: number,
  h: number,
  r: number,
  state: ButtonState,
): Texture {
  return createDynamicCanvasTex(bucket, w, h, `bg-crimson-btn-${state}`, (ctx) => {
    const bx = 0.75;
    const bw = w - 1.5;
    const lipH = state === 'pressed' ? 1 : 2.2;
    const faceY = state === 'pressed' ? 2.0 : 0.75;
    const faceH = Math.max(4, h - 1.5 - lipH);

    roundedRect2d(ctx, bx, faceY + lipH, bw, faceH, r);
    ctx.fillStyle = '#220a09';
    ctx.fill();

    ctx.save();
    roundedRect2d(ctx, bx, faceY, bw, faceH, r);
    ctx.clip();

    const grad = ctx.createLinearGradient(0, faceY, 0, faceY + faceH);
    if (state === 'disabled') {
      grad.addColorStop(0, '#442625');
      grad.addColorStop(1, '#2e1817');
    } else if (state === 'hover') {
      grad.addColorStop(0, '#702c29');
      grad.addColorStop(0.5, '#59201e');
      grad.addColorStop(1, '#441716');
    } else if (state === 'pressed') {
      grad.addColorStop(0, '#4a1b19');
      grad.addColorStop(1, '#2f100f');
    } else {
      grad.addColorStop(0, '#5a2220');
      grad.addColorStop(0.5, '#481a18');
      grad.addColorStop(1, '#361211');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(bx, faceY, bw, faceH);

    if (state !== 'disabled') {
      const ridgeGrad = ctx.createLinearGradient(bx + r * 0.4, 0, bx + bw - r * 0.4, 0);
      ridgeGrad.addColorStop(0, 'rgba(218, 128, 118, 0)');
      ridgeGrad.addColorStop(0.2, 'rgba(218, 128, 118, 0.42)');
      ridgeGrad.addColorStop(0.8, 'rgba(218, 128, 118, 0.42)');
      ridgeGrad.addColorStop(1, 'rgba(218, 128, 118, 0)');
      ctx.fillStyle = ridgeGrad;
      ctx.fillRect(bx + 2, faceY + 1, bw - 4, 1);
    }
    ctx.restore();

    const borderGrad = ctx.createLinearGradient(0, faceY, 0, faceY + faceH);
    borderGrad.addColorStop(0, state === 'disabled' ? '#6d4745' : '#b86258');
    borderGrad.addColorStop(1, state === 'disabled' ? '#472a29' : '#6c2d28');
    roundedRect2d(ctx, bx, faceY, bw, faceH, r);
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = borderGrad;
    ctx.stroke();
  });
}

export type ButtonTexTriplet = {
  normal: Texture;
  hover: Texture;
  pressed: Texture;
  disabled?: Texture;
};

export function makeButtonTex(
  bucket: Texture[],
  kind: TextureButtonKind,
  w: number,
  h: number,
  r: number,
  state: ButtonState,
): Texture {
  const draw =
    kind === 'gold'
      ? makeGoldMetalBtnTex
      : kind === 'crimson'
        ? makeCrimsonBtnTex
        : makeWalnutBtnTex;
  return draw(bucket, w, h, r, state);
}

export function makeButtonTriplet(
  bucket: Texture[],
  kind: TextureButtonKind,
  w: number,
  h: number,
  r: number,
  withDisabled = false,
): ButtonTexTriplet {
  return {
    normal: makeButtonTex(bucket, kind, w, h, r, 'normal'),
    hover: makeButtonTex(bucket, kind, w, h, r, 'hover'),
    pressed: makeButtonTex(bucket, kind, w, h, r, 'pressed'),
    disabled: withDisabled ? makeButtonTex(bucket, kind, w, h, r, 'disabled') : undefined,
  };
}

export type TextureButtonOptions = {
  width: number;
  height: number;
  textures: ButtonTexTriplet;
  label?: string;
  icon?: Texture;
  /** Icon drawn in code, for icons without an image file; used when `icon` is absent. */
  drawnIcon?: DrawnIcon;
  iconSize?: number;
  iconGap?: number;
  /** Width kept free beside the icon and label before the label shrinks. */
  labelReserve?: number;
  minLabelWidth?: number;
  fontSize?: number;
  textColor: number;
  disabledTextColor?: number;
  textStrokeColor?: number;
  textStrokeWidth?: number;
  /** How far the textures reach beyond the button on every side. */
  pad?: number;
  contentShiftY?: number;
  pressShiftY?: number;
  disabledAlpha?: number;
  disabled?: boolean;
  onTap?: () => void;
  markDirty: () => void;
};

export function createTextureButton(opts: TextureButtonOptions): Container {
  const btnRoot = new Container();
  const disabled = Boolean(opts.disabled);
  const pad = opts.pad ?? 0;
  const { normal, hover, pressed: pressedTex, disabled: disabledTex } = opts.textures;

  const bgSpr = new Sprite({
    texture: disabled ? (disabledTex ?? normal) : normal,
    roundPixels: true,
  });
  bgSpr.width = opts.width + pad * 2;
  bgSpr.height = opts.height + pad * 2;
  bgSpr.position.set(-pad, -pad);
  bgSpr.eventMode = 'none';
  btnRoot.addChild(bgSpr);

  const content = new Container();
  content.eventMode = 'none';
  btnRoot.addChild(content);

  const hasTexIcon = Boolean(opts.icon && !opts.icon.destroyed);
  const hasDrawnIcon = !hasTexIcon && Boolean(opts.drawnIcon);
  const hasIcon = hasTexIcon || hasDrawnIcon;
  const iconSz = hasIcon ? (opts.iconSize ?? Math.round(opts.height * 0.48)) : 0;
  const hasLabel = Boolean(opts.label);
  const iconGap = hasIcon && hasLabel ? (opts.iconGap ?? 5) : 0;

  let labelNode: ReturnType<typeof makeText> | null = null;
  if (opts.label) {
    labelNode = makeText(
      opts.label,
      opts.fontSize ?? 14,
      disabled ? (opts.disabledTextColor ?? 0x9c9082) : opts.textColor,
      { bold: true, strokeColor: opts.textStrokeColor, strokeWidth: opts.textStrokeWidth },
    );
    const maxLabelW = Math.max(
      opts.minLabelWidth ?? 20,
      opts.width - iconSz - iconGap - (opts.labelReserve ?? 14),
    );
    if (labelNode.width > maxLabelW) {
      labelNode.scale.set(maxLabelW / labelNode.width);
    }
  }

  const totalW = iconSz + iconGap + (labelNode ? labelNode.width : 0);
  const startX = Math.round((opts.width - totalW) * 0.5);
  const shiftY = opts.contentShiftY ?? -1;

  if (hasTexIcon && opts.icon) {
    const iconSpr = new Sprite({ texture: opts.icon, roundPixels: true });
    iconSpr.width = iconSz;
    iconSpr.height = iconSz;
    iconSpr.position.set(startX, Math.round((opts.height - iconSz) * 0.5) + shiftY);
    iconSpr.eventMode = 'none';
    content.addChild(iconSpr);
  } else if (hasDrawnIcon && opts.drawnIcon) {
    drawPixelIcon(
      content,
      opts.drawnIcon,
      startX,
      Math.round((opts.height - iconSz) * 0.5) + shiftY,
      iconSz,
      iconSz,
    );
  }

  if (labelNode) {
    labelNode.position.set(
      startX + iconSz + iconGap,
      Math.round((opts.height - labelNode.height) * 0.5) + shiftY,
    );
    content.addChild(labelNode);
  }

  if (disabled) {
    btnRoot.eventMode = 'none';
    content.alpha = opts.disabledAlpha ?? 0.65;
    return btnRoot;
  }

  btnRoot.eventMode = 'static';
  btnRoot.cursor = 'pointer';
  btnRoot.hitArea = new Rectangle(0, 0, opts.width, opts.height);

  let isHovered = false;
  let isPressed = false;
  const syncVisual = () => {
    if (btnRoot.destroyed || bgSpr.destroyed) return;
    bgSpr.texture = isPressed ? pressedTex : isHovered ? hover : normal;
    content.y = isPressed ? (opts.pressShiftY ?? 1.4) : 0;
    opts.markDirty();
  };

  btnRoot.on('pointerover', () => {
    if (!isHovered) {
      isHovered = true;
      syncVisual();
    }
  });
  btnRoot.on('pointerout', () => {
    if (isHovered || isPressed) {
      isHovered = false;
      isPressed = false;
      syncVisual();
    }
  });
  btnRoot.on('pointerdown', () => {
    isPressed = true;
    syncVisual();
  });
  btnRoot.on('pointerup', () => {
    if (isPressed) {
      isPressed = false;
      syncVisual();
    }
  });
  btnRoot.on('pointerupoutside', () => {
    if (isPressed || isHovered) {
      isPressed = false;
      isHovered = false;
      syncVisual();
    }
  });
  btnRoot.on('pointertap', (ev: FederatedPointerEvent) => {
    ev.stopPropagation();
    isPressed = false;
    syncVisual();
    opts.onTap?.();
  });

  return btnRoot;
}

// ── Drop-down select box ─────────────────────────────────────────────────────

const SELECT_ROW_MIN_H = 44;
const SELECT_LIST_PAD = 6;
const SELECT_ROW_GAP = 4;
const SELECT_LIST_GAP = 6;
const SELECT_LIST_MARGIN = 6;
const SELECT_IVORY = 0xf7ebd6;

export type SelectBoxOption = {
  label: string;
  icon?: Texture;
  active: boolean;
  /** Not called for the active option, whose tap only closes the list. */
  onSelect: () => void;
};

export type SelectBoxHandle = {
  /** The closed box; the caller positions it. */
  readonly root: Container;
  isOpen(): boolean;
  /** Reopens the list after a rebuild; call it once `root` is in its final place. */
  open(): void;
  close(): void;
  update(now: number): boolean;
  /** Call before the nodes of the page are cleared. */
  dispose(): void;
};

/** A button showing the active option; a tap lists all of them above everything in `listLayer`. */
export function createSelectBox(opts: {
  width: number;
  height: number;
  textures: ButtonTexTriplet;
  options: readonly SelectBoxOption[];
  iconSize: number;
  fontSize: number;
  rowHeight?: number;
  /** How far taps count beyond the box on every side. */
  hitPad?: number;
  /** Covers the viewport from its origin and clips nothing. */
  listLayer: Container;
  viewport: EntertainmentViewport;
  /** The player opened or closed the list; `open` and `close` do not report. */
  onOpenChange?: (open: boolean) => void;
  markDirty: () => void;
}): SelectBoxHandle {
  const { width, height, options, iconSize } = opts;
  const padX = 12;
  const iconGap = 8;
  const markW = 16;

  // Icon slots stay reserved while icons load, so labels do not move when they arrive.
  const addIconAndLabel = (
    parent: Container,
    option: SelectBoxOption,
    rowW: number,
    rowH: number,
    color: number,
  ): void => {
    if (option.icon && !option.icon.destroyed) {
      const icon = new Sprite({ texture: option.icon, roundPixels: true });
      icon.width = iconSize;
      icon.height = iconSize;
      icon.position.set(padX, Math.round((rowH - iconSize) * 0.5));
      icon.eventMode = 'none';
      parent.addChild(icon);
    }
    const labelX = padX + iconSize + iconGap;
    const label = makeText(option.label, opts.fontSize, color, { bold: true });
    const maxLabelW = Math.max(24, rowW - labelX - iconGap - markW - padX);
    if (label.width > maxLabelW) label.scale.set(maxLabelW / label.width);
    label.position.set(labelX, Math.round((rowH - label.height) * 0.5));
    parent.addChild(label);
  };

  const root = createTextureButton({
    width,
    height,
    textures: opts.textures,
    textColor: SELECT_IVORY,
    onTap: () => {
      showList();
      opts.onOpenChange?.(true);
    },
    markDirty: opts.markDirty,
  });
  const hitPad = opts.hitPad ?? 0;
  root.hitArea = new Rectangle(-hitPad, -hitPad, width + hitPad * 2, height + hitPad * 2);

  const face = new Container();
  face.eventMode = 'none';
  root.addChild(face);
  const current = options.find((option) => option.active);
  if (current) addIconAndLabel(face, current, width, height - 2, SELECT_IVORY);
  const chevron = new Graphics();
  chevron.position.set(width - padX - markW * 0.5, height * 0.5 - 1);
  face.addChild(chevron);
  const drawChevron = (opened: boolean): void => {
    const tip = opened ? -3 : 3;
    chevron
      .clear()
      .moveTo(-6, -tip)
      .lineTo(0, tip)
      .lineTo(6, -tip)
      .stroke({ color: ENTERTAINMENT_PALETTE.goldBright, width: 2.4, cap: 'round', join: 'round' });
  };
  drawChevron(false);

  const pressFace = (y: number) => () => {
    if (!face.destroyed) face.y = y;
  };
  root.on('pointerdown', pressFace(1.4));
  for (const event of ['pointerup', 'pointerupoutside', 'pointerout'] as const) root.on(event, pressFace(0));

  const listTextures: Texture[] = [];
  let list: { holder: Container; scroll: ScrollContainerHandle } | null = null;

  function hideList(): void {
    if (!list) return;
    const { holder, scroll } = list;
    list = null;
    scroll.dispose();
    if (!holder.destroyed) {
      holder.parent?.removeChild(holder);
      holder.destroy({ children: true });
    }
    clearDynamicTextures(listTextures);
    if (!chevron.destroyed) drawChevron(false);
    opts.markDirty();
  }

  function dismissList(): void {
    if (!list) return;
    hideList();
    opts.onOpenChange?.(false);
  }

  function showList(): void {
    if (list || root.destroyed) return;
    const { width: W, height: H, inset } = opts.viewport;
    const left = inset.left + SELECT_LIST_MARGIN;
    const right = W - inset.right - SELECT_LIST_MARGIN;
    const top = inset.top + SELECT_LIST_MARGIN;
    const bottom = H - inset.bottom - SELECT_LIST_MARGIN;
    const box = opts.listLayer.toLocal({ x: 0, y: 0 }, root);
    const boxBottom = box.y + height;

    const rowH = Math.max(SELECT_ROW_MIN_H, opts.rowHeight ?? 0);
    const rowsH = options.length * (rowH + SELECT_ROW_GAP) - SELECT_ROW_GAP;
    const fullH = rowsH + SELECT_LIST_PAD * 2;
    const below = bottom - boxBottom - SELECT_LIST_GAP;
    const above = box.y - SELECT_LIST_GAP - top;
    const opensDown = below >= fullH || below >= above;
    const room = opensDown ? below : above;
    let listH = Math.min(fullH, Math.floor(room));
    let listY = opensDown ? boxBottom + SELECT_LIST_GAP : box.y - SELECT_LIST_GAP - listH;
    if (room < Math.min(fullH, rowH + SELECT_LIST_PAD * 2)) {
      // No side holds even one row, so the list may cover the box.
      listH = Math.min(fullH, bottom - top);
      listY = Math.max(top, Math.min(bottom - listH, listY));
    }
    const listW = Math.min(width, right - left);
    const listX = Math.max(left, Math.min(right - listW, box.x));

    const holder = new Container();
    // Taps and gestures outside the list close it and reach nothing below.
    const catcher = new Container();
    catcher.eventMode = 'static';
    catcher.hitArea = new Rectangle(0, 0, W, H);
    let press: { pointerId: number; x: number; y: number } | null = null;
    catcher.on('pointerdown', (ev: FederatedPointerEvent) => {
      press = { pointerId: ev.pointerId, x: ev.global.x, y: ev.global.y };
    });
    catcher.on('globalpointermove', (ev: FederatedPointerEvent) => {
      if (!press || ev.pointerId !== press.pointerId) return;
      if (Math.hypot(ev.global.x - press.x, ev.global.y - press.y) > 7) dismissList();
    });
    const endPress = () => {
      press = null;
    };
    for (const event of ['pointerup', 'pointerupoutside', 'pointercancel'] as const) catcher.on(event, endPress);
    catcher.on('wheel', (ev: FederatedWheelEvent) => {
      ev.stopPropagation();
      dismissList();
    });
    catcher.on('pointertap', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      dismissList();
    });
    holder.addChild(catcher);

    const panelNode = new Container();
    panelNode.position.set(listX, listY);
    panelNode.eventMode = 'static';
    panelNode.hitArea = new Rectangle(0, 0, listW, listH);
    const stop = (ev: FederatedPointerEvent) => ev.stopPropagation();
    panelNode.on('pointertap', stop);
    panelNode.on('wheel', stop);
    holder.addChild(panelNode);

    const panel = makePanelTex(listTextures, listW, listH, { radius: 12, pad: 12 });
    const panelSpr = new Sprite({ texture: panel.tex, roundPixels: true });
    panelSpr.position.set(-panel.pad, -panel.pad);
    panelSpr.eventMode = 'none';
    panelNode.addChild(panelSpr);

    const viewW = listW - SELECT_LIST_PAD * 2;
    const viewH = listH - SELECT_LIST_PAD * 2;
    const activeIdx = options.findIndex((option) => option.active);
    const scroll = createScrollContainer({
      width: viewW,
      height: viewH,
      initialScroll: activeIdx * (rowH + SELECT_ROW_GAP) + rowH - viewH,
      markDirty: opts.markDirty,
    });
    scroll.root.position.set(SELECT_LIST_PAD, SELECT_LIST_PAD);
    panelNode.addChild(scroll.root);

    // The scrollbar needs its own strip beside the rows.
    const rowW = rowsH > viewH ? viewW - 10 : viewW;
    options.forEach((option, idx) => {
      const row = new Container();
      row.position.set(0, idx * (rowH + SELECT_ROW_GAP));
      row.eventMode = 'static';
      row.cursor = 'pointer';
      row.hitArea = new Rectangle(0, 0, rowW, rowH);

      const bg = new Graphics();
      bg.eventMode = 'none';
      const drawBg = (hovered: boolean): void => {
        const fill = option.active ? (hovered ? 0x4b3824 : 0x3f2e1d) : hovered ? 0x3f3024 : 0x30241b;
        const border = option.active ? ENTERTAINMENT_PALETTE.gold : hovered ? 0xb59159 : 0x6b5133;
        bg.clear()
          .roundRect(1, 1, rowW - 2, rowH - 2, 9)
          .fill({ color: fill, alpha: 0.96 })
          .stroke({ color: border, width: option.active ? 1.8 : 1.1 });
      };
      drawBg(false);
      row.addChild(bg);
      addIconAndLabel(row, option, rowW, rowH, option.active ? ENTERTAINMENT_PALETTE.goldBright : SELECT_IVORY);
      if (option.active) {
        const check = new Graphics();
        check.eventMode = 'none';
        check.position.set(rowW - padX - markW * 0.5, rowH * 0.5);
        check
          .moveTo(-6.5, 0.5)
          .lineTo(-2, 5)
          .lineTo(6.5, -5)
          .stroke({ color: ENTERTAINMENT_PALETTE.goldBright, width: 2.8, cap: 'round', join: 'round' });
        row.addChild(check);
      }

      const hover = (hovered: boolean) => () => {
        if (bg.destroyed) return;
        drawBg(hovered);
        opts.markDirty();
      };
      row.on('pointerover', hover(true));
      row.on('pointerout', hover(false));
      row.on('pointertap', (ev: FederatedPointerEvent) => {
        ev.stopPropagation();
        dismissList();
        if (!option.active) option.onSelect();
      });
      scroll.content.addChild(row);
    });
    scroll.setContentHeight(rowsH);

    list = { holder, scroll };
    opts.listLayer.addChild(holder);
    drawChevron(true);
    opts.markDirty();
  }

  return {
    root,
    isOpen: () => list !== null,
    open: showList,
    close: hideList,
    update: (now) => (list ? list.scroll.update(now) : false),
    dispose: hideList,
  };
}

// ── Modal frame & confirm dialog ─────────────────────────────────────────────

const MODAL_HEADER_H = 46;
const MODAL_BODY_TOP = MODAL_HEADER_H + 12;
const MODAL_BODY_BOTTOM = 14;
const MODAL_IVORY = 0xf7ebd6;

export type EntertainmentModalFrame = {
  card: Container;
  bodyX: number;
  bodyY: number;
  bodyW: number;
  bodyH: number;
  cardW: number;
  cardH: number;
};

function modalAvailableWidth(viewport: EntertainmentViewport): number {
  return Math.max(280, viewport.width - viewport.inset.left - viewport.inset.right - 20);
}

export function createEntertainmentModal(
  parent: Container,
  opts: {
    viewport: EntertainmentViewport;
    textures: Texture[];
    maxWidth: number;
    maxHeight: number;
    title: string;
    titleIcon?: Texture;
    subtitlePill?: string;
    bodyPadX?: number;
    /** Shows the close button disabled and ignores taps on the scrim. */
    busy?: boolean;
    onClose?: () => void;
    closeOnScrim?: boolean;
    markDirty: () => void;
  },
): EntertainmentModalFrame {
  const { width: W, height: H, inset } = opts.viewport;
  const busy = Boolean(opts.busy);

  const scrim = new Graphics();
  scrim.rect(0, 0, W, H).fill({ color: 0x090503, alpha: 0.72 });
  scrim.eventMode = 'static';
  scrim.hitArea = new Rectangle(0, 0, W, H);
  scrim.on('pointertap', (ev: FederatedPointerEvent) => {
    ev.stopPropagation();
    if (opts.closeOnScrim && !busy) opts.onClose?.();
  });
  parent.addChild(scrim);

  const availH = Math.max(200, H - inset.top - inset.bottom - 20);
  const cardW = Math.min(opts.maxWidth, modalAvailableWidth(opts.viewport));
  const cardH = Math.min(opts.maxHeight, availH);
  const cardX = Math.round(inset.left + (W - inset.left - inset.right - cardW) * 0.5);
  const cardY = Math.round(inset.top + (H - inset.top - inset.bottom - cardH) * 0.5);

  const card = new Container();
  card.position.set(cardX, cardY);
  card.eventMode = 'static';
  card.hitArea = new Rectangle(0, 0, cardW, cardH);
  card.on('pointertap', (ev: FederatedPointerEvent) => {
    ev.stopPropagation();
  });
  parent.addChild(card);

  // 2× HD Deep Walnut + Antique Bronze Panel Surface
  const panel = makePanelTex(opts.textures, cardW, cardH, { radius: 14, pad: 12 });
  const panelSpr = new Sprite({ texture: panel.tex, roundPixels: true });
  panelSpr.position.set(-panel.pad, -panel.pad);
  panelSpr.eventMode = 'none';
  card.addChild(panelSpr);

  // Clean Header: Centered bright gold title + top-right circular close button + 1px gold divider.
  // An icon and a pill are centered together with the title; the pill is left out if it cannot fit.
  const headerH = MODAL_HEADER_H;
  const titleMaxW = Math.max(120, cardW - 96);
  const titleNode = makeText(opts.title, cardW < 340 ? 16 : 17.5, ENTERTAINMENT_PALETTE.goldBright, {
    bold: true,
    strokeColor: 0x170d06,
    strokeWidth: 2.2,
  });

  const titleIconSize = 22;
  const hasTitleIcon = Boolean(opts.titleIcon && !opts.titleIcon.destroyed);
  const iconSpan = hasTitleIcon ? titleIconSize + 6 : 0;
  if (iconSpan + titleNode.width > titleMaxW) {
    titleNode.scale.set((titleMaxW - iconSpan) / titleNode.width);
  }

  let pill = opts.subtitlePill
    ? createPill(opts.subtitlePill, 0x15422e, 0xf5e2a6, {
        borderColor: 0x3f7a5c,
        fontSize: 11,
        height: 22,
      })
    : null;
  if (pill && iconSpan + titleNode.width + 8 + pill.width > titleMaxW) {
    pill.container.destroy({ children: true });
    pill = null;
  }

  const groupW = iconSpan + titleNode.width + (pill ? 8 + pill.width : 0);
  const groupX = Math.round((cardW - groupW) * 0.5);
  if (hasTitleIcon && opts.titleIcon) {
    const iconSpr = new Sprite({ texture: opts.titleIcon, roundPixels: true });
    iconSpr.width = titleIconSize;
    iconSpr.height = titleIconSize;
    iconSpr.position.set(groupX, Math.round((headerH - titleIconSize) * 0.5) + 2);
    iconSpr.eventMode = 'none';
    card.addChild(iconSpr);
  }
  titleNode.position.set(groupX + iconSpan, Math.round((headerH - titleNode.height) * 0.5) + 2);
  card.addChild(titleNode);
  if (pill) {
    pill.container.position.set(
      Math.round(titleNode.x + titleNode.width + 8),
      Math.round((headerH - pill.height) * 0.5) + 2,
    );
    card.addChild(pill.container);
  }

  if (opts.onClose) {
    const closeSize = 30;
    const closeTriplet = makeButtonTriplet(
      opts.textures,
      'walnut',
      closeSize,
      closeSize,
      Math.round(closeSize * 0.5),
      busy,
    );
    const closeIcon: DrawnIcon = {
      ...(drawnIcons.close as DrawnIcon),
      color: 0xfff5e4,
      outline: 0x1a1008,
    };
    const closeBtn = createTextureButton({
      width: closeSize,
      height: closeSize,
      textures: closeTriplet,
      drawnIcon: closeIcon,
      iconSize: 14,
      textColor: MODAL_IVORY,
      disabled: busy,
      onTap: opts.onClose,
      markDirty: opts.markDirty,
    });
    closeBtn.position.set(cardW - closeSize - 12, Math.round((headerH - closeSize) * 0.5) + 2);
    card.addChild(closeBtn);
  }

  const divider = new Graphics();
  divider
    .moveTo(16, headerH + 2)
    .lineTo(cardW - 16, headerH + 2)
    .stroke({ color: 0xc4a166, width: 1, alpha: 0.36 });
  divider.eventMode = 'none';
  card.addChild(divider);

  const bodyX = opts.bodyPadX ?? 16;
  const bodyY = MODAL_BODY_TOP;
  const bodyW = Math.max(200, cardW - bodyX * 2);
  const bodyH = Math.max(96, cardH - bodyY - MODAL_BODY_BOTTOM);

  return { card, bodyX, bodyY, bodyW, bodyH, cardW, cardH };
}

export function buildEntertainmentConfirm(
  parent: Container,
  opts: {
    viewport: EntertainmentViewport;
    textures: Texture[];
    title: string;
    body: string;
    cancelLabel: string;
    confirmLabel: string;
    busy?: boolean;
    onCancel: () => void;
    onConfirm: () => void;
    markDirty: () => void;
  },
): OverlayHandle {
  const maxWidth = 368;
  const btnH = 38;
  const btnMargin = 8;
  const busy = Boolean(opts.busy);

  // Measured before the frame, which grows when the text needs more than the default height.
  const cardW = Math.min(maxWidth, modalAvailableWidth(opts.viewport));
  const msg = makeText(opts.body, 14, MODAL_IVORY, {
    bold: false,
    align: 'center',
    wordWrapWidth: Math.max(200, cardW - 32) - 12,
    anchorX: 0.5,
    anchorY: 0.5,
  });
  keepPunctuationOffLineStart(msg.text, msg.style);
  const neededH = MODAL_BODY_TOP + Math.ceil(msg.height) + btnMargin + btnH + MODAL_BODY_BOTTOM;

  const frame = createEntertainmentModal(parent, {
    viewport: opts.viewport,
    textures: opts.textures,
    maxWidth,
    maxHeight: Math.max(204, neededH),
    title: opts.title,
    busy,
    closeOnScrim: true,
    onClose: opts.onCancel,
    markDirty: opts.markDirty,
  });

  const msgAreaH = frame.bodyH - btnH - btnMargin;
  if (msg.height > msgAreaH) {
    msg.scale.set(msgAreaH / msg.height);
  }
  msg.position.set(
    frame.bodyX + Math.round(frame.bodyW * 0.5),
    frame.bodyY + Math.round(msgAreaH * 0.5),
  );
  frame.card.addChild(msg);

  const btnGap = 12;
  const btnW = Math.min(138, Math.floor((frame.bodyW - btnGap) * 0.5));
  const btnR = Math.round(btnH * 0.48);
  const totalW = btnW * 2 + btnGap;
  const startX = frame.bodyX + Math.round((frame.bodyW - totalW) * 0.5);
  const btnY = frame.bodyY + frame.bodyH - btnH;

  const cancelBtn = createTextureButton({
    width: btnW,
    height: btnH,
    textures: makeButtonTriplet(opts.textures, 'walnut', btnW, btnH, btnR, busy),
    label: opts.cancelLabel,
    fontSize: 14,
    textColor: MODAL_IVORY,
    disabled: busy,
    onTap: opts.onCancel,
    markDirty: opts.markDirty,
  });
  cancelBtn.position.set(startX, btnY);
  frame.card.addChild(cancelBtn);

  const confirmBtn = createTextureButton({
    width: btnW,
    height: btnH,
    textures: makeButtonTriplet(opts.textures, 'crimson', btnW, btnH, btnR, busy),
    label: opts.confirmLabel,
    fontSize: 14,
    textColor: 0xfff0e6,
    disabled: busy,
    onTap: opts.onConfirm,
    markDirty: opts.markDirty,
  });
  confirmBtn.position.set(startX + btnW + btnGap, btnY);
  frame.card.addChild(confirmBtn);

  return {
    dispose() {},
  };
}

// ── Speech bubble background ─────────────────────────────────────────────────

export type BubbleTailSide = 'left' | 'right' | 'up' | 'down';

/**
 * Body and tail are ONE closed path, pre-composited with its shadow onto one 2× HD sprite, so
 * fading the bubble never exposes a tail seam or shadow bleed.
 */
export function createBubbleBackground(opts: {
  textures: Texture[];
  label: string;
  width: number;
  height: number;
  radius: number;
  tailSide: BubbleTailSide;
  tailLen: number;
  tailHalf: number;
  /** Where the tail points, relative to the bubble's top-left; kept inside the straight edge. */
  tailX: number;
  tailY: number;
  pad: { left: number; right: number; top: number; bottom: number };
  fill: string;
  stroke: string;
  strokeWidth: number;
  shadow: { color: string; blur: number; offsetY: number };
}): Sprite {
  const { width: bw, height: bh, radius: r, tailSide, tailLen, pad } = opts;
  const horizTailHalf = Math.min(opts.tailHalf, Math.max(0, (bw - 2 * r) * 0.48));
  const vertTailHalf = Math.min(opts.tailHalf, Math.max(0, (bh - 2 * r) * 0.48));
  const tx = Math.max(r + horizTailHalf, Math.min(bw - r - horizTailHalf, Math.round(opts.tailX)));
  const ty = Math.max(r + vertTailHalf, Math.min(bh - r - vertTailHalf, Math.round(opts.tailY)));

  const tex = createDynamicCanvasTex(
    opts.textures,
    bw + pad.left + pad.right,
    bh + pad.top + pad.bottom,
    opts.label,
    (ctx) => {
      const ox = pad.left;
      const oy = pad.top;

      ctx.beginPath();
      ctx.moveTo(ox + r, oy);
      // Top edge
      if (tailSide === 'up' && horizTailHalf >= 1.5) {
        ctx.lineTo(ox + tx - horizTailHalf, oy);
        ctx.lineTo(ox + tx, oy - tailLen);
        ctx.lineTo(ox + tx + horizTailHalf, oy);
      }
      ctx.lineTo(ox + bw - r, oy);
      ctx.quadraticCurveTo(ox + bw, oy, ox + bw, oy + r);

      // Right edge
      if (tailSide === 'right' && vertTailHalf >= 1.5) {
        ctx.lineTo(ox + bw, oy + ty - vertTailHalf);
        ctx.lineTo(ox + bw + tailLen, oy + ty);
        ctx.lineTo(ox + bw, oy + ty + vertTailHalf);
      }
      ctx.lineTo(ox + bw, oy + bh - r);
      ctx.quadraticCurveTo(ox + bw, oy + bh, ox + bw - r, oy + bh);

      // Bottom edge
      if (tailSide === 'down' && horizTailHalf >= 1.5) {
        ctx.lineTo(ox + tx + horizTailHalf, oy + bh);
        ctx.lineTo(ox + tx, oy + bh + tailLen);
        ctx.lineTo(ox + tx - horizTailHalf, oy + bh);
      }
      ctx.lineTo(ox + r, oy + bh);
      ctx.quadraticCurveTo(ox, oy + bh, ox, oy + bh - r);

      // Left edge
      if (tailSide === 'left' && vertTailHalf >= 1.5) {
        ctx.lineTo(ox, oy + ty + vertTailHalf);
        ctx.lineTo(ox - tailLen, oy + ty);
        ctx.lineTo(ox, oy + ty - vertTailHalf);
      }
      ctx.lineTo(ox, oy + r);
      ctx.quadraticCurveTo(ox, oy, ox + r, oy);
      ctx.closePath();

      ctx.save();
      ctx.shadowColor = opts.shadow.color;
      ctx.shadowBlur = opts.shadow.blur;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = opts.shadow.offsetY;
      ctx.fillStyle = opts.fill;
      ctx.fill();
      ctx.restore();

      ctx.lineWidth = opts.strokeWidth;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = opts.stroke;
      ctx.stroke();
    },
  );

  const spr = new Sprite({ texture: tex, roundPixels: true });
  spr.position.set(-pad.left, -pad.top);
  spr.eventMode = 'none';
  return spr;
}
