// The canvas fills the viewport in every orientation. `width`, `height` and `inset` are CSS
// pixels; `scale` is the UI zoom: the logical frame is `width ÷ scale` × `height ÷ scale`.
// Phones (width ≤ 480 or height ≤ 900) keep scale 1; larger screens grow up to 2.
export function viewportLayout(width, height, inset) {
  const safeWidth = Math.max(1, width - inset.left - inset.right);
  const safeHeight = Math.max(1, height - inset.top - inset.bottom);
  const scale = Math.min(2, Math.max(1, Math.min(safeWidth / 480, safeHeight / 900)));
  return { x: 0, y: 0, width, height, scale, inset };
}
