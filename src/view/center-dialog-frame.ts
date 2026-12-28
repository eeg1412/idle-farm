import { Container, Rectangle } from '../gl-ui/index.ts';
import { drawnIcons, drawPixelIcon } from './drawn-icons.ts';
import { drawRaisedButtonFace } from './raised-button.ts';

// Shell shared by the centered dialogs with a green title bar: scrim, card, title and close button.
// Content, focus, keys and animation stay with each dialog.

export const CENTER_DIALOG_HEADER_H = 48;
export const CENTER_DIALOG_COMPACT_HEADER_H = 36;

type DialogArea = { left: number; top: number; width: number; height: number };
type DialogEvent = { stopPropagation: () => void };

/** Fits a dialog layer to the screen layout and returns the screen size in logical pixels. */
export function placeCenterDialogLayer(layer: Container, layout: any): { width: number; height: number; inset: any } {
  const { x, y, scale, inset } = layout;
  const width = layout.width / scale;
  const height = layout.height / scale;
  layer.position.set(x, y);
  layer.scale.set(scale);
  layer.hitArea = new Rectangle(0, 0, width, height);
  return { width, height, inset };
}

/**
 * Draws the scrim and an empty card. A dialog whose height depends on its content adds that content
 * to `card` first; `mount` then places the card and draws its surface and title bar.
 */
export function createCenterDialogFrame({
  parent, width, height, panel, textNode, palette, cardLabel, onBackdropTap,
}: {
  parent: Container;
  width: number;
  height: number;
  panel: (parent: any, x: number, y: number, w: number, h: number, fill: any, outline?: any, radius?: number) => any;
  textNode: (parent: any, value: string, x: number, y: number, w: number, options?: any) => any;
  palette: Record<string, any>;
  cardLabel?: string;
  onBackdropTap?: (event: DialogEvent) => void;
}) {
  const backdrop = panel(parent, 0, 0, width, height, { color: 0x000000, alpha: 0.48 }, null, 0);
  if (onBackdropTap) {
    backdrop.eventMode = 'static';
    backdrop.hitArea = new Rectangle(0, 0, width, height);
    backdrop.on('pointertap', onBackdropTap);
  }
  const card = parent.addChild(new Container(cardLabel ? { label: cardLabel } : {}));

  // Same look as the drawer title bar's close button, scaled from its 48 px to this title bar.
  function drawCloseButton(w: number, headerH: number, label: string | undefined, onClose: (event: DialogEvent) => void) {
    const size = headerH - 8;
    const top = 4;
    const left = w - size - 5;
    const iconSize = size / 2;
    const iconPad = (size - iconSize) / 2;
    const button = drawRaisedButtonFace({
      panel, parent: card, x: left, y: top, width: size, height: size,
      fill: palette.pale, stroke: palette.border, palette, radius: 13 * size / 48,
    });
    if (label) button.label = label;
    button.hitArea = new Rectangle(w - headerH, 0, headerH, headerH);
    button.eventMode = 'static';
    button.cursor = 'pointer';
    button.on('pointertap', onClose);
    drawPixelIcon(card, drawnIcons.close, left + iconPad, top + iconPad, iconSize, iconSize);
    return button;
  }

  /** Title bar height for a title that may take two lines; pass it to `mount` as `headerH`. */
  function measureHeader(w: number, title: string) {
    const probe = textNode(card, title, 0, 0, Math.max(40, w - 32), { size: 20, weight: '850', maxLines: 2 });
    const headerH = Math.max(CENTER_DIALOG_HEADER_H, Math.ceil(probe.height) + 20);
    probe.destroy();
    return headerH;
  }

  function mount({ w, h, area, title, compact = false, headerH: measuredHeaderH, snap = false, onCardTap, onClose, closeLabel }: {
    w: number;
    h: number;
    /** Part of the screen the card is centered in; a larger card shrinks to fit. */
    area: DialogArea;
    title: string;
    compact?: boolean;
    /** From `measureHeader`: the title wraps to two lines instead of shrinking to one. */
    headerH?: number;
    /** Centers on whole logical pixels. */
    snap?: boolean;
    onCardTap?: (event: DialogEvent) => void;
    onClose?: (event: DialogEvent) => void;
    closeLabel?: string;
  }) {
    const headerH = measuredHeaderH ?? (compact ? CENTER_DIALOG_COMPACT_HEADER_H : CENTER_DIALOG_HEADER_H);
    const ratio = Math.min(1, area.width / w, area.height / h);
    const offsetX = (area.width - w * ratio) / 2;
    const offsetY = (area.height - h * ratio) / 2;
    card.scale.set(ratio);
    card.position.set(
      area.left + (snap ? Math.round(offsetX) : offsetX),
      area.top + (snap ? Math.round(offsetY) : offsetY),
    );

    const base = panel(card, 0, 0, w, h, palette.card, palette.border, 14);
    card.setChildIndex(base, 0);
    if (onCardTap) {
      base.eventMode = 'static';
      base.hitArea = new Rectangle(0, 0, w, h);
      base.on('pointertap', onCardTap);
    }

    panel(card, 0, 0, w, headerH, palette.green, null, 14);
    panel(card, 0, headerH - 16, w, 16, palette.green, null, 0);
    const titlePad = onClose ? headerH : 16;
    const titleNode = textNode(card, title, titlePad, 0, Math.max(40, w - titlePad * 2), {
      size: compact ? 18 : 20, weight: '850', color: 0xffffff, align: 'center',
      ...(measuredHeaderH ? { maxLines: 2 } : { wrap: false }),
    });
    titleNode.y = (headerH - titleNode.height) / 2;

    const closeButton = onClose ? drawCloseButton(w, headerH, closeLabel, onClose) : undefined;
    return { base, closeButton, ratio, headerH };
  }

  return { backdrop, card, measureHeader, mount };
}
