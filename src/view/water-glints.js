import { Container, Graphics, GraphicsContext } from 'pixi.js';

// Both production scenes use a 320 px frame. One tapered reflection with
// a short, broken edge is shared across every visible water surface.
const reflection = new GraphicsContext()
  .poly([-11, 0, -2, -1.5, 11, 0, 1, 1.5]).fill(0xf5ffff)
  .poly([1, 3, 7, 2, 13, 3, 7, 4]).fill({ color: 0xb9f8ff, alpha: 0.8 });

export function mountWaterGlints(parent, points) {
  const layer = new Container();
  layer.label = 'water-glints';
  layer.eventMode = 'none';
  parent.addChild(layer);
  const glints = points.map(([x, y], index) => {
    const mark = new Graphics(reflection);
    mark.eventMode = 'none';
    layer.addChild(mark);
    return { mark, x, y, phase: index * 2.4, period: 3100 + (index * 571) % 1900 };
  });
  let lastFrame;
  return {
    layer,
    update(now) {
      const frame = Math.floor(now * 30 / 1000);
      if (frame === lastFrame) return;
      lastFrame = frame;
      for (const { mark, x, y, phase, period } of glints) {
        const drift = now / 2400 + phase;
        const light = 0.5 + 0.5 * Math.sin(now * 2 * Math.PI / period + phase);
        mark.position.set(x + 6 * Math.sin(drift), y + 1.6 * Math.cos(drift));
        mark.alpha = 0.86 * light * light;
        mark.scale.x = 0.45 + light * 0.65;
      }
    },
  };
}
