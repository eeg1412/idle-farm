// Shared language list (single choice) for the settings section and the menu's language dialog.
// Each language is one row: a round selection mark on the left, then the language's own name
// (`nativeName`, not part of any language pack). The current language is selected; a tap on a
// row calls `select(code)`. Rows are at least 44 logical pixels tall and hit-test on the single
// canvas through `bind`, which the caller connects to its own hit and keyboard controls.

const rowHeight = 48;
const rowGap = 6;

// Draws the list at (x, y) and returns its height.
// options: { x, y, width, entries: [{ code, nativeName }], current, palette, size,
//   textNode, inkGraphics, focused(): boolean before each row binds, bind(target, x, y, w, h, run),
//   select(code) }
export function drawLanguagePicker(parent, {
  x, y, width, entries, current, palette, size = 16, textNode, inkGraphics, focused, bind, select,
}) {
  let top = y;
  for (const { code, nativeName } of entries) {
    const selected = code === current;
    const isFocused = focused?.() ?? false;
    const surface = inkGraphics();
    surface.roundRect(x, top, width, rowHeight, 9)
      .fill(selected ? palette.selection : palette.card)
      .stroke({ color: isFocused || selected ? palette.green : palette.line, width: isFocused ? 2 : 1.1 });
    parent.addChild(surface);
    const radius = 9;
    const cx = x + 14 + radius;
    const cy = top + rowHeight / 2;
    const mark = inkGraphics().circle(cx, cy, radius).fill(palette.cream)
      .stroke({ color: selected ? palette.green : palette.border, width: 1.8 });
    if (selected) mark.circle(cx, cy, radius * 0.5).fill(palette.green);
    parent.addChild(mark);
    const textLeft = cx + radius + 12;
    const label = textNode(parent, nativeName, textLeft, top, Math.max(1, x + width - textLeft - 10),
      { size, weight: selected ? '800' : '750', wrap: false });
    label.y = top + (rowHeight - label.height) / 2;
    bind(surface, x, top, width, rowHeight, () => select(code));
    top += rowHeight + rowGap;
  }
  return Math.max(0, top - y - rowGap);
}
