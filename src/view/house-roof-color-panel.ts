import { Container, Graphics, Rectangle } from '../gl-ui/index.ts';
import {
  defaultHouseRoofColor,
  houseRoofColorCatalog,
  type HouseKind,
  type HouseRoofColorId,
} from '../game/house-catalog.ts';

export const HOUSE_ROOF_COLOR_PANEL_HEIGHT = 188;

export interface MapBottomPanelPalette {
  card: number;
  border: number;
  ink: number;
  green: number;
  gray: number;
}

export interface MountMapBottomPanelOptions {
  root: Container;
  panel: (
    parent: Container,
    x: number,
    y: number,
    width: number,
    height: number,
    fill: number,
    outline: number | null,
    radius?: number,
  ) => Graphics;
  palette: Pick<MapBottomPanelPalette, 'card' | 'border'>;
  left: number;
  width: number;
  bottom: number;
  height: number;
}

export interface MountedMapBottomPanel {
  surface: Graphics;
  px: number;
  py: number;
  pw: number;
  height: number;
}

// Shared bottom floating panel frame on the estate map (placement bar & house roof color picker).
export function mountMapBottomPanel({
  root,
  panel,
  palette,
  left,
  width,
  bottom,
  height,
}: MountMapBottomPanelOptions): MountedMapBottomPanel {
  const pw = Math.min(512, width);
  const px = Math.round(left + (width - pw) / 2);
  const py = bottom - height;
  const surface = panel(root, px, py, pw, height, palette.card, palette.border);
  surface.eventMode = 'static';
  surface.hitArea = new Rectangle(px, py, pw, height);
  return { surface, px, py, pw, height };
}

export interface DrawHouseRoofColorSwatchesOptions {
  root: Container;
  px: number;
  py: number;
  pw: number;
  kind: HouseKind;
  selectedColor: HouseRoofColorId;
  submitting: boolean;
  palette: Pick<MapBottomPanelPalette, 'ink' | 'green' | 'gray'>;
  bind: (
    target: Container,
    x: number,
    y: number,
    width: number,
    height: number,
    fn: () => void,
  ) => unknown;
  onSelect: (colorId: HouseRoofColorId) => void;
  colorLabel: (colorId: HouseRoofColorId) => string;
  isFocused?: () => boolean;
}

export function drawHouseRoofColorSwatches({
  root,
  px,
  py,
  pw,
  kind,
  selectedColor,
  submitting,
  palette,
  bind,
  onSelect,
  colorLabel,
  isFocused,
}: DrawHouseRoofColorSwatchesOptions): void {
  const cols = 6;
  const padX = 8;
  const gap = 5;
  const swatchH = 44;
  const startY = py + 30;
  const swatchW = (pw - padX * 2 - gap * (cols - 1)) / cols;
  const defaultColor = defaultHouseRoofColor[kind];

  houseRoofColorCatalog.forEach((swatch, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    const sx = Math.round(px + padX + col * (swatchW + gap));
    const right = Math.round(px + padX + col * (swatchW + gap) + swatchW);
    const sw = Math.max(16, right - sx);
    const sy = startY + row * (swatchH + gap);
    const sh = swatchH;

    const selected = swatch.id === selectedColor;
    const focused = !submitting && Boolean(isFocused?.());

    const hit = new Graphics();
    hit.label = colorLabel(swatch.id);
    hit.eventMode = 'none';

    // Three-step brick-style tile swatch: rounded main base, soft top highlight band, dark bottom bevel & rim.
    hit.roundRect(sx, sy, sw, sh, 8).fill(swatch.main);
    const highlightH = Math.max(8, Math.round(sh * 0.36));
    hit.roundRect(sx + 2, sy + 2, sw - 4, highlightH, 6).fill({ color: swatch.light, alpha: 0.78 });
    hit.roundRect(sx + 2, sy + sh - 8, sw - 4, 6, 3).fill({ color: swatch.dark, alpha: 0.85 });
    hit.roundRect(sx, sy, sw, sh, 8).stroke({ color: swatch.dark, width: 1.2 });

    if (selected) {
      // High-contrast outer dark frame, inner white frame, and outlined centered checkmark.
      hit.roundRect(sx - 1.5, sy - 1.5, sw + 3, sh + 3, 9.5).stroke({
        color: focused ? palette.green : palette.ink,
        width: 2.6,
      });
      hit.roundRect(sx + 1.5, sy + 1.5, sw - 3, sh - 3, 6.5).stroke({
        color: 0xffffff,
        width: 1.8,
      });
      const cx = sx + sw / 2;
      const cy = sy + sh / 2;
      hit.moveTo(cx - 7.5, cy + 0.5)
        .lineTo(cx - 2, cy + 6)
        .lineTo(cx + 8, cy - 5.5)
        .stroke({ color: palette.ink, width: 5.4, cap: 'round', join: 'round' });
      hit.moveTo(cx - 7.5, cy + 0.5)
        .lineTo(cx - 2, cy + 6)
        .lineTo(cx + 8, cy - 5.5)
        .stroke({ color: 0xffffff, width: 2.8, cap: 'round', join: 'round' });
    } else {
      if (focused) {
        hit.roundRect(sx - 1.5, sy - 1.5, sw + 3, sh + 3, 9.5).stroke({
          color: palette.green,
          width: 2.4,
        });
      }
      if (swatch.id === defaultColor) {
        // Cream dot with dark brown rim marks the house kind's default roof color.
        const dotX = sx + sw - 8;
        const dotY = sy + 8;
        hit.circle(dotX, dotY, 3.8).fill(0xfff9ee).stroke({ color: 0x4a2f1b, width: 1.3 });
      }
    }

    if (submitting) {
      hit.roundRect(sx, sy, sw, sh, 8).fill({ color: palette.gray, alpha: 0.42 });
      hit.alpha = 0.65;
    }

    root.addChild(hit);
    if (!submitting) {
      bind(hit, sx, sy, sw, sh, () => onSelect(swatch.id));
    }
  });
}
