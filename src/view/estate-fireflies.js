import { Container, Graphics, GraphicsContext } from 'pixi.js';

// Anchors in the full map, from the northern woodland to the southern path.
const anchors = [
  [0.28, 0.105], [0.70, 0.137], [0.34, 0.204], [0.57, 0.239],
  [0.34, 0.298], [0.89, 0.312], [0.33, 0.423], [0.66, 0.466],
  [0.22, 0.499], [0.48, 0.546], [0.31, 0.628], [0.46, 0.664],
  [0.36, 0.725], [0.88, 0.780], [0.46, 0.833], [0.72, 0.904], [0.29, 0.951],
];
const haloRadius = 7;
const paintIntervalMs = 1000 / 30;

// The anchor set repeats once per map width across the frame span ({ left, width }, map-local;
// the column is tile 0), keeping the column's density beside a landscape column. A firefly's size
// and reach follow the map `width`.
function fireflyAnchors(width, span) {
  const list = anchors.map(([x, y]) => [x * width, y]);
  if (!span) return list;
  const right = span.left + span.width;
  for (let tile = Math.floor(span.left / width); tile * width < right; tile += 1) {
    if (tile === 0) continue;
    for (const [x, y] of anchors) {
      const at = (tile + x) * width;
      if (at >= span.left && at <= right) list.push([at, y]);
    }
  }
  return list;
}

export function mountEstateFireflies(parent, width, height, span) {
  const layer = parent.addChild(new Container({ label: 'estate-fireflies', eventMode: 'none', visible: false }));
  layer.interactiveChildren = false;

  const glow = new GraphicsContext()
    .circle(0, 0, haloRadius).fill({ color: 0xadce45, alpha: 0.07 })
    .circle(0, 0, 4.8).fill({ color: 0xc0e255, alpha: 0.13 })
    .circle(0, 0, 2.8).fill({ color: 0xd5f37b, alpha: 0.24 })
    .circle(0, 0, 1.25).fill(0xf4ffc7);
  layer.once('destroyed', () => glow.destroy());

  const scale = Math.max(0.8, Math.min(1.25, width / 390));
  const particles = fireflyAnchors(width, span).map(([x, y], index) => {
    const node = layer.addChild(new Graphics(glow));
    node.scale.set(scale * (0.78 + 0.08 * (index % 5)));
    node.visible = false;
    return {
      node,
      x,
      y: y * height,
      reachX: (10 + 3 * (index % 4)) * scale,
      reachY: (6 + 2 * (index % 3)) * scale,
      radius: haloRadius * node.scale.x,
      phase: index * 2.4,
      drift: 0.56 + 0.09 * (index % 5),
      pulse: 1.15 + 0.16 * (index % 7),
    };
  });

  let top = 0;
  let bottom = 0;
  let elapsed = 0;
  let lastNow;
  let lastPaint = -Infinity;

  function pause() {
    lastNow = undefined;
    lastPaint = -Infinity;
  }

  function paint() {
    const time = elapsed / 1000;
    let changed = false;
    for (const { node, x, y, reachX, reachY, radius, phase, drift, pulse } of particles) {
      if (y + reachY + radius <= top || y - reachY - radius >= bottom) {
        if (node.visible) changed = true;
        node.visible = false;
        continue;
      }
      const nextY = y + reachY * Math.sin(time * drift * 1.39 + phase);
      const visible = nextY + radius > top && nextY - radius < bottom;
      if (node.visible !== visible) changed = true;
      node.visible = visible;
      if (!visible) continue;
      node.position.set(x + reachX * Math.sin(time * drift + phase * 1.6), nextY);
      const brightness = 0.5 + 0.5 * Math.sin(time * pulse + phase);
      node.alpha = 0.04 + 0.8 * brightness * brightness;
      changed = true;
    }
    return changed;
  }

  return {
    pause,
    setNightLevel(level) {
      const changed = layer.visible && layer.alpha !== level;
      layer.alpha = level;
      if (level === 0) {
        layer.visible = false;
        pause();
      }
      return changed;
    },
    setViewport(scroll, visibleHeight) {
      if (top === scroll && bottom === scroll + visibleHeight) return;
      top = scroll;
      bottom = scroll + visibleHeight;
      // Scroll already marks the canvas dirty. Refresh culling before that frame,
      // including when the map is visible with its animations paused by a dialog.
      if (layer.visible) paint();
    },
    update(now, active) {
      if (!active || layer.alpha === 0 || bottom <= top) {
        pause();
        return false;
      }
      if (lastNow !== undefined) elapsed += Math.max(0, Math.min(80, now - lastNow));
      lastNow = now;
      if (elapsed - lastPaint < paintIntervalMs) return false;
      lastPaint = elapsed;
      layer.visible = true;
      return paint();
    },
  };
}
