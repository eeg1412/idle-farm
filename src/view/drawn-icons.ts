import { Graphics } from '../gl-ui/index.ts';

// Same value as palette.ink in canvas-ui.ts, which imports this module.
const inkColor = 0x172f1b;

export type DrawnIcon = {
  kind: 'grid' | 'list' | 'close' | 'chevron' | 'arrow' | 'home';
  direction?: 'left' | 'right' | 'up' | 'down';
  color?: number;
  outline?: number;
};

// Cloud save: a round white cloud with a green upload arrow, one cell per pixel (26×19).
const cloudIcon = {
  rows: [
    '...........oooooo.........',
    '.........oowwwwwwoo.......',
    '........owwwwwwwwwwo......',
    '........owwwwwwwwwwo......',
    '.......owwwwwwwwwwwwo.....',
    '......owwwwwwwwwwwwwo.....',
    '...ooowwwwwwwggwwwwwwo....',
    '..owwwwwwwwwggggwwwwwwoo..',
    '.owwwwwwwwwggggggwwwwwwwo.',
    '.owwwwwwwwggggggggwwwwwwo.',
    '.owwwwwwwggggggggggwwwwwwo',
    'owwwwwwwwwwwggggwwwwwwwwwo',
    'owwwwwwwwwwwggggwwwwwwwwwo',
    '.owwwwwwwwwwggggwwwwwwwwso',
    '.oswwwwwwwwwggggwwwwwwwwso',
    '.osssswwwwwwggggwwwwwssso.',
    '..ossssssssssssssssssssso.',
    '...ooosssssssssssssssooo..',
    '......ooooooooooooooo.....',
  ],
  colors: { o: 0x23502c, w: 0xfffdf7, s: 0xd9e6d8, g: 0x4fa83a },
};

// Icons drawn in code: they have no image file, so never load them through assetUrl().
export const drawnIcons = {
  'view-grid': { kind: 'grid' },
  'view-list': { kind: 'list' },
  close: { kind: 'close' },
  // Title bar entry of a production page to 「全部产线」.
  'line-home': { kind: 'home' },
  cloud: cloudIcon,
  ...Object.fromEntries(['left', 'right', 'up', 'down'].flatMap((direction) => [
    ['chevron-' + direction, { kind: 'chevron', direction }],
    ['arrow-' + direction, { kind: 'arrow', direction }],
  ])),
};

export const inkGraphics = () => {
  const graphics = new Graphics();
  graphics.eventMode = 'none';
  return graphics;
};

export function drawPixelIcon(parent, icon, x, y, width, height) {
  if (icon.kind) {
    const art = inkGraphics();
    const size = Math.min(width, height);
    const cx = x + width / 2;
    const cy = y + height / 2;
    const unit = size / 24;
    if (icon.kind === 'close') {
      const outline = [-6, -10, 0, -4, 6, -10, 10, -6, 4, 0, 10, 6,
        6, 10, 0, 4, -6, 10, -10, 6, -4, 0, -10, -6];
      const stroke: any = icon.outline
        ? { color: icon.outline, width: 2.2 * unit, join: 'round', alignment: 0 }
        : { color: 0x102315, width: 0.7 * unit, join: 'round' };
      art.poly(outline.map((value, index) => (index % 2 ? cy : cx) + value * unit))
        .fill(icon.color ?? inkColor).stroke(stroke);
    } else if (icon.kind === 'grid') {
      for (const dx of [-8, 2]) for (const dy of [-8, 2]) {
        art.roundRect(cx + dx * unit, cy + dy * unit, 6 * unit, 6 * unit, unit).fill(inkColor);
      }
    } else if (icon.kind === 'list') {
      for (const dy of [-8, -1, 6]) {
        art.roundRect(cx - 9 * unit, cy + dy * unit, 4 * unit, 4 * unit, unit).fill(inkColor);
        art.roundRect(cx - 2 * unit, cy + dy * unit, 11 * unit, 4 * unit, unit).fill(inkColor);
      }
    } else if (icon.kind === 'home') {
      const outline = [0, -10, 11, 0, 8, 0, 8, 10, 3, 10, 3, 3, -3, 3, -3, 10, -8, 10, -8, 0, -11, 0];
      art.poly(outline.map((value, index) => (index % 2 ? cy : cx) + value * unit)).fill(icon.color ?? inkColor);
    } else if (icon.kind === 'chevron' || icon.kind === 'arrow') {
      const angle = { right: 0, down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2 }[icon.direction];
      const outline = icon.kind === 'chevron'
        ? [-7, -8, -3, -11, 8, 0, -3, 11, -7, 8, 1, 0]
        : [-10, -3, 1, -3, 1, -8, 10, 0, 1, 8, 1, 3, -10, 3];
      const points = [];
      for (let index = 0; index < outline.length; index += 2) {
        const dx = outline[index] * unit;
        const dy = outline[index + 1] * unit;
        points.push(cx + dx * Math.cos(angle) - dy * Math.sin(angle),
          cy + dx * Math.sin(angle) + dy * Math.cos(angle));
      }
      art.poly(points).fill(icon.color ?? inkColor);
    }
    return parent.addChild(art);
  }
  const columns = icon.rows[0].length;
  const unit = Math.max(1, Math.floor(Math.min(width / columns, height / icon.rows.length)));
  const left = Math.round(x + (width - columns * unit) / 2);
  const top = Math.round(y + (height - icon.rows.length * unit) / 2);
  const art = inkGraphics();
  for (const [key, color] of Object.entries(icon.colors)) {
    icon.rows.forEach((row, dy) => Array.from(row).forEach((pixel, dx) => {
      if (pixel === key) art.rect(left + dx * unit, top + dy * unit, unit, unit);
    }));
    art.fill(color);
  }
  return parent.addChild(art);
}
