// Shared language list (single choice) for the settings section and the menu's language dialog.
// Languages fill a two-column grid in `entries` order, row by row (left to right, top to bottom);
// with an odd count the last cell sits in the left column. Each cell shows a round selection mark,
// then the language's own name (`nativeName`, not part of any language pack). The current
// language is selected; a tap on a cell calls `select(code)`. Cells are at least 44 logical pixels
// tall and hit-test on the single canvas through `bind`, which the caller connects to its own hit
// and keyboard controls (bound in layout order).

const columns = 2;
const cellHeight = 48;
const rowGap = 6;
// Same gap as a row of ordinary buttons (ui.buttons).
const columnGap = 6;

// Rows the grid needs for `count` languages.
export function languagePickerRows(count) {
  return Math.ceil(count / columns);
}

// Draws the grid at (x, y) and returns its height.
// options: { x, y, width, entries: [{ code, nativeName }], current, palette, size,
//   textNode, inkGraphics, focused(): boolean before each cell binds, bind(target, x, y, w, h, run),
//   select(code) }
export function drawLanguagePicker(parent, {
  x, y, width, entries, current, palette, size = 16, textNode, inkGraphics, focused, bind, select,
}) {
  const cellWidth = Math.max(1, (width - columnGap * (columns - 1)) / columns);
  entries.forEach(({ code, nativeName }, index) => {
    const left = x + (index % columns) * (cellWidth + columnGap);
    const top = y + Math.floor(index / columns) * (cellHeight + rowGap);
    const selected = code === current;
    const isFocused = focused?.() ?? false;
    const surface = inkGraphics();
    surface.roundRect(left, top, cellWidth, cellHeight, 9)
      .fill(selected ? palette.selection : palette.card)
      .stroke({ color: isFocused || selected ? palette.green : palette.line, width: isFocused ? 2 : 1.1 });
    parent.addChild(surface);
    const radius = 9;
    const cx = left + 12 + radius;
    const cy = top + cellHeight / 2;
    const mark = inkGraphics().circle(cx, cy, radius).fill(palette.cream)
      .stroke({ color: selected ? palette.green : palette.border, width: 1.8 });
    if (selected) mark.circle(cx, cy, radius * 0.5).fill(palette.green);
    parent.addChild(mark);
    const textLeft = cx + radius + 10;
    // One line; a name wider than the cell shrinks (textNode single-line rule, no ellipsis).
    const label = textNode(parent, nativeName, textLeft, top, Math.max(1, left + cellWidth - textLeft - 8),
      { size, weight: selected ? '800' : '750', wrap: false });
    label.y = top + (cellHeight - label.height) / 2;
    bind(surface, left, top, cellWidth, cellHeight, () => select(code));
  });
  const rows = languagePickerRows(entries.length);
  return rows ? rows * cellHeight + (rows - 1) * rowGap : 0;
}
