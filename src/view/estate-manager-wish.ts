import { Container, Graphics, GraphicsContext, Sprite, Texture } from '../gl-ui/index.ts';

// Both the estate and house use local screen coordinates, anchored at the top of the head.
const fillColor = 0xfff6df;
const borderColor = 0x5a3a22;
const maximumItems = 3;
// A manager's bubble appears this many schedule seconds after it first steps outdoors on an outing.
const outdoorDelaySeconds = 2;
// Tap targets are at least this size in map pixels.
const minimumTarget = 44;
const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));

function wishLayouts(width) {
  // Sizes follow the map width; a 390px map is the reference.
  const scale = width / 390;
  const iconSize = clamp(14 * scale, 12, 18);
  const gap = 2 * scale;
  const padX = 2 * scale;
  const padY = 1.5 * scale;
  const strokeWidth = clamp(1.25 * scale, 1.25, 1.5);
  const border = strokeWidth / 2;
  // The box is centered over the head, its bottom just above it.
  const boxBottom = -2 * scale;
  const boxCenterX = 0;
  const boxHeight = iconSize + padY * 2;
  // Per item count: the box, icon centers, tap extent and a shared outline drawn once.
  const layouts = [];
  for (let count = 1; count <= maximumItems; count += 1) {
    const boxWidth = count * iconSize + (count - 1) * gap + padX * 2;
    const left = Math.round(boxCenterX - boxWidth / 2);
    const top = boxBottom - boxHeight;
    const icons = Array.from({ length: count }, (_, index) => left + padX + index * (iconSize + gap) + iconSize / 2);
    const extentTop = top - border;
    const extentLeft = left - border;
    const extentRight = left + boxWidth + border;
    const context = new GraphicsContext();
    context.roundRect(left, top, boxWidth, boxHeight, boxHeight * 0.3).fill(fillColor)
      .stroke({ color: borderColor, width: strokeWidth });
    layouts.push({ count, left, top, width: boxWidth, icons, extentTop, extentLeft, extentRight, context });
  }
  return { layouts, iconSize, boxHeight, border };
}

// getWishes(role): today's wished item IDs while the bubble may show, otherwise undefined/empty.
// getIcon(itemId): the loaded icon texture or undefined; loadIcon(itemId): a promise of it.
export function mountEstateManagerWish(parent, { width, getWishes, getIcon, loadIcon, markDirty = () => {} }) {
  const layer = parent.addChild(new Container({ label: 'estate-manager-wish' }));
  layer.eventMode = 'none';
  layer.interactiveChildren = false;
  let metrics = wishLayouts(width);
  function releaseLayouts() {
    for (const { context } of metrics.layouts) context.destroy();
  }
  layer.once('destroyed', releaseLayouts);

  const bubbles = new Map();
  const loading = new Set();
  const failed = new Set();
  let frame = 0;
  let changed = false;

  function bubbleFor(id) {
    let bubble = bubbles.get(id);
    if (bubble) return bubble;
    const node = layer.addChild(new Container({ label: 'estate-manager-wish-' + id }));
    node.visible = false;
    const shape = node.addChild(new Graphics());
    const icons = [];
    for (let index = 0; index < maximumItems; index += 1) {
      const icon = node.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: true }));
      icon.anchor.set(0.5);
      icon.visible = false;
      icons.push(icon);
    }
    bubble = { node, shape, icons, id, role: undefined, gender: undefined, items: [], layout: undefined, seen: -1 };
    bubbles.set(id, bubble);
    return bubble;
  }

  function iconFor(itemId) {
    const texture = getIcon?.(itemId);
    if (texture && !texture.destroyed) {
      failed.delete(itemId);
      return texture;
    }
    if (loadIcon && !failed.has(itemId) && !loading.has(itemId)) {
      loading.add(itemId);
      Promise.resolve(loadIcon(itemId)).then((loaded) => {
        if (!loaded) failed.add(itemId);
        else if (!layer.destroyed) markDirty();
      }, () => failed.add(itemId)).finally(() => loading.delete(itemId));
    }
    return undefined;
  }

  const hasWishes = (role) => Boolean(getWishes(role)?.length);

  // One shown manager: every wish whose icon has loaded, in wish order.
  function visit(id, role, gender, x, headY, zoom = 1, wants = getWishes(role)) {
    if (!wants?.length) return;
    let count = 0;
    for (const itemId of wants) if (count < maximumItems && iconFor(itemId)) count += 1;
    if (!count) return;
    const bubble = bubbleFor(id);
    bubble.seen = frame;
    bubble.role = role;
    bubble.gender = gender;
    const { layouts, iconSize, boxHeight } = metrics;
    const layout = layouts[count - 1];
    if (bubble.layout !== layout) {
      bubble.layout = layout;
      bubble.shape.context = layout.context;
      changed = true;
    }
    let slot = 0;
    for (const itemId of wants) {
      if (slot >= count) break;
      const texture = iconFor(itemId);
      if (!texture) continue;
      const icon = bubble.icons[slot];
      if (icon.texture !== texture) {
        icon.texture = texture;
        icon.scale.set(iconSize / Math.max(texture.width, texture.height));
        changed = true;
      }
      if (!icon.visible || icon.x !== layout.icons[slot]) {
        icon.position.set(layout.icons[slot], layout.top + boxHeight / 2);
        icon.visible = true;
        changed = true;
      }
      bubble.items[slot] = itemId;
      slot += 1;
    }
    bubble.items.length = count;
    for (let index = count; index < maximumItems; index += 1) {
      if (bubble.icons[index].visible) {
        bubble.icons[index].visible = false;
        changed = true;
      }
    }
    const left = Math.round(x);
    const top = Math.round(headY);
    if (bubble.node.x !== left || bubble.node.y !== top) {
      bubble.node.position.set(left, top);
      changed = true;
    }
    const size = Math.max(1, zoom);
    if (bubble.node.scale.x !== size) {
      bubble.node.scale.set(size);
      changed = true;
    }
    if (!bubble.node.visible) {
      bubble.node.visible = true;
      changed = true;
    }
  }

  // The tap box in the same local coordinates as the projected head, grown to the minimum target.
  function contains(bubble, x, y) {
    const { node, layout } = bubble;
    const size = node.scale.x;
    let left = node.x + layout.extentLeft * size;
    let right = node.x + layout.extentRight * size;
    let top = node.y + layout.extentTop * size;
    const bottom = node.y + metrics.border * size;
    if (right - left < minimumTarget) {
      const middle = (left + right) / 2;
      left = middle - minimumTarget / 2;
      right = middle + minimumTarget / 2;
    }
    if (bottom - top < minimumTarget) top = bottom - minimumTarget;
    return x >= left && x <= right && y >= top && y <= bottom;
  }

  function hit(x, y) {
    let best;
    // Later bubbles draw on top.
    for (const bubble of bubbles.values()) {
      if (bubble.node.visible && contains(bubble, x, y)) best = bubble;
    }
    return best;
  }

  function finishFrame() {
    for (const bubble of bubbles.values()) {
      if (bubble.seen !== frame && bubble.node.visible) {
        bubble.node.visible = false;
        changed = true;
      }
    }
    return changed;
  }

  return {
    resize(nextWidth) {
      if (layer.destroyed || width === nextWidth) return;
      for (const bubble of bubbles.values()) bubble.node.destroy({ children: true });
      bubbles.clear();
      releaseLayouts();
      width = nextWidth;
      metrics = wishLayouts(width);
    },
    // Returns whether any bubble appeared, moved, changed its icons or disappeared.
    update(time, roaming) {
      if (layer.destroyed) return false;
      frame += 1;
      changed = false;
      roaming?.forEachIdleOutdoors(visit, hasWishes, outdoorDelaySeconds);
      return finishFrame();
    },
    // A single indoor manager is keyed by role. Its scene controls visibility and chat context.
    updateSingle(role, projectHead) {
      if (layer.destroyed) return false;
      frame += 1;
      changed = false;
      const wants = projectHead && getWishes(role);
      const head = wants?.length && projectHead();
      if (head) visit(role, role, undefined, head.x, head.y, head.zoom, wants);
      return finishFrame();
    },
    hasBubbleAt(x, y) {
      return Boolean(hit(x, y));
    },
    // The manager whose bubble is at this local point: { id, role, gender, wish }, where `wish`
    // is the first shown item (anywhere on the bubble), or undefined.
    bubbleAt(x, y) {
      const bubble = hit(x, y);
      return bubble && { id: bubble.id, role: bubble.role, gender: bubble.gender, wish: bubble.items[0] };
    },
    // The first item a manager's bubble is showing, or undefined while it shows none.
    shownItem(id) {
      const bubble = bubbles.get(id);
      return bubble?.node.visible ? bubble.items[0] : undefined;
    },
  };
}
