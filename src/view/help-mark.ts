import { Container, type Graphics } from '../gl-ui/index.ts';
import { inkGraphics } from './drawn-icons.ts';

export interface HelpMarkOptions {
  palette: { pale: number; border: number; green: number };
  // Draws one line of text at the holder's origin and returns the node to center.
  drawLabel: (
    parent: Container,
    text: string,
    width: number,
    style: { size: number; weight: '800' },
  ) => { width: number; height: number; position: { set(x: number, y: number): void } };
  focused?: boolean;
  minimumHit?: number;
}

// The small round 「？」 shared by every page's help button and the house move-in notice. It is drawn
// around its own origin (the circle's center); the caller positions it and binds its tap. `hit` is
// the side of the square tap area centered on that origin.
export function mountHelpMark(
  parent: Container,
  size: number,
  { palette, drawLabel, focused = false, minimumHit = 30 }: HelpMarkOptions,
): { holder: Container; face: Graphics; hit: number } {
  const holder = new Container();
  holder.label = 'row-help';
  parent.addChild(holder);
  const face = holder.addChild(inkGraphics());
  face.circle(0, 0, size / 2).fill(palette.pale)
    .stroke({ color: focused ? palette.green : palette.border, width: focused ? 2 : 1.2 });
  const mark = drawLabel(holder, '？', size, { size: Math.max(8, size * 0.72), weight: '800' });
  mark.position.set(-mark.width / 2, -mark.height / 2);
  return { holder, face, hit: Math.max(minimumHit, size + 12) };
}
