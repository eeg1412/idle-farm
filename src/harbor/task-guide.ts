// The task bubble over a building's indicator.
import { Container, Graphics, Text } from '../gl-ui/index.ts';
import { localeTypography } from '../i18n/index.ts';

const taskGuideArrowHeight = 3;

export function taskGuide(parent: any, name: string, width: number, height: number, buildingTop: number, signBottom: number,
  hudBottom: number, focused: boolean, fixedAbove = false) {
  const span = Math.min(160, Math.round(width * 0.4));
  const margin = 4;
  const center = fixedAbove ? parent.x : Math.max(margin + span / 2, Math.min(width - margin - span / 2, parent.x));
  const aboveTop = buildingTop - taskGuideArrowHeight - height;
  const below = !fixedAbove && aboveTop < hudBottom;
  const top = below ? signBottom + taskGuideArrowHeight : aboveTop;
  const guide = parent.addChild(new Container({ label: 'estate-guide-task' }));
  guide.position.set(center - parent.x, top - parent.y);
  const fill = 0xfff1c6;
  const border = focused ? 0x297b34 : 0x76502a;
  const frame = new Graphics().roundRect(-span / 2, 0, span, height, 6)
    .fill(fill).stroke({ color: border, width: focused ? 2 : 1 });
  const arrowX = parent.x - center;
  const arrowBase = below ? 0 : height;
  const arrowTip = arrowBase + (below ? -taskGuideArrowHeight : taskGuideArrowHeight);
  const lineWidth = focused ? 2 : 1;
  // The pointer's fill reaches past the bubble border so no seam line shows at its base;
  // only its two slanted sides are outlined.
  const arrowFill = arrowBase + (below ? 1 : -1) * (lineWidth + 0.5);
  frame.poly([arrowX - 5, arrowFill, arrowX, arrowTip, arrowX + 5, arrowFill]).fill(fill);
  frame.moveTo(arrowX - 5, arrowBase).lineTo(arrowX, arrowTip).lineTo(arrowX + 5, arrowBase)
    .stroke({ color: border, width: lineWidth });
  guide.addChild(frame);
  const caption = guide.addChild(new Text({
    text: name,
    style: {
      fontFamily: localeTypography().fontFamily,
      fontSize: Math.max(12, Math.min(15, Math.round(width * 0.036))), fontWeight: '800', fill: 0x412918,
    },
  }));
  caption.anchor.set(0.5);
  caption.y = height / 2;
  // One line; shrinks to the bubble, no smaller than a quarter of its size.
  const fit = Math.min(1, Math.max(0.25, (span - 12) / caption.width));
  caption.scale.set(fit);
  // The fixed bubble travels with its parent, including when only one edge remains in view.
  if (fixedAbove) return {
    layer: guide,
    get left() { return parent.x - span / 2; },
    get right() { return parent.x + span / 2; },
    get top() { return parent.y + guide.y; },
    get bottom() { return parent.y + guide.y + height; },
    get tip() { return parent.y + guide.y + height + taskGuideArrowHeight; },
  };
  return { layer: guide, left: center - span / 2, right: center + span / 2, top, bottom: top + height };
}
