// Raised button face shared by the page buttons (`buttonAt` in canvas-ui.ts) and the close button of
// the centered dialogs. Labels, icons and input stay with the caller.

export const RAISED_BUTTON_SHADOW = 0xe2c9a6;
export const RAISED_BUTTON_HIGHLIGHT = 0xfff5db;

/** Draws the shadow, the face and the inner highlight, and returns the face. */
export function drawRaisedButtonFace({
  panel, parent, x, y, width, height, fill, stroke,
  shadow = RAISED_BUTTON_SHADOW, highlight = RAISED_BUTTON_HIGHLIGHT, palette, radius = 13,
}: {
  panel: (parent: any, x: number, y: number, w: number, h: number, fill: any, outline?: any, radius?: number) => any;
  parent: any;
  x: number;
  y: number;
  width: number;
  height: number;
  fill: number;
  stroke: number;
  shadow?: number;
  /** null leaves the inner outline out. */
  highlight?: number | null;
  palette: Record<string, any>;
  radius?: number;
}) {
  panel(parent, x, y + 2, width, height - 2, shadow, null, radius);
  const face = panel(parent, x, y, width, height - 3, fill, stroke, radius);
  panel(parent, x + 1.5, y + 1, width - 3, height - 5, { color: palette.cream, alpha: 0 }, highlight, radius - 1);
  return face;
}
