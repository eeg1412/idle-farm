import { Container, Graphics, GraphicsContext, Sprite, Text } from 'pixi.js';
import { productionLabels } from '../game/estate-grid.js';
import { estateGridYaw } from './estate-light-space.js';

// Projection convention (isometric, Age-of-Empires style): one orthographic camera with yaw 45° and
// pitch 30° for the ground and every model. Cells are square on the ground and show as 2:1 diamonds.
// Grid +x runs to the lower right and grid +y to the lower left; a cell's top corner is its (x, y).
// Every cell ↔ map-layer conversion goes through the functions below; the camera scales the map layer.
export const estateHalfWidth = 32;
export const estateHalfHeight = 16;
// Every model uses one scale: a cell is 3.2 ink units on a side (managers are 1.76 units tall).
export const estateCellUnits = 3.2;
export const estateCellSide = estateHalfWidth * Math.SQRT2;
export const estatePixelsPerUnit = estateCellSide / estateCellUnits;
// Facing: 0–3, clockwise quarter turns; the camera yaw that shows a model at that facing.
export const estateYaw = (dir = 0) => estateGridYaw + dir * Math.PI / 2;

export function estateCellToMap(x, y) {
  return { x: (x - y) * estateHalfWidth, y: (x + y) * estateHalfHeight };
}

export function estateMapToCell(mapX, mapY) {
  return { x: (mapX / estateHalfWidth + mapY / estateHalfHeight) / 2, y: (mapY / estateHalfHeight - mapX / estateHalfWidth) / 2 };
}

// A footprint's diamond: corners top (x, y), right (x + w, y), bottom (x + w, y + h), left (x, y + h),
// its screen box, center, and depth (front corner x + y; larger draws in front).
export function estateFootprintShape(x, y, w, h) {
  const top = estateCellToMap(x, y);
  const right = estateCellToMap(x + w, y);
  const bottom = estateCellToMap(x + w, y + h);
  const left = estateCellToMap(x, y + h);
  return {
    top, right, bottom, left,
    center: estateCellToMap(x + w / 2, y + h / 2),
    box: { left: left.x, right: right.x, top: top.y, bottom: bottom.y },
    depth: x + w + y + h,
  };
}

// The map's screen box (the whole diamond).
export function estateMapBox(side) {
  return { left: -side * estateHalfWidth, right: side * estateHalfWidth, top: 0, bottom: 2 * side * estateHalfHeight };
}

export const deliveredEstateGridIcons = new Set([]);
export const estateGridIcon = (key) => deliveredEstateGridIcons.has(key) ? key : undefined;

// Production building types share a 2×2 footprint and the 「人口 1」 cost.
export const productionTypes = ['C', 'L', 'F', 'M', 'I', 'P'];
// Production building names come from the game's own labels (田地、畜棚、鱼塘、矿洞、料坊、工房).
export const productionNames = productionLabels;
export const decorKinds = ['road', 'tree', 'flower', 'bench', 'lamp', 'fence', 'well'];
// Same names as the game's labels for decor (estateElements labels).
export const decorNames = { road: '道路', tree: '树', flower: '花丛', bench: '长椅', lamp: '路灯', fence: '栅栏', well: '水井' };
export const buildIconKeys = {
  C: 'build-field', L: 'build-livestock', F: 'build-fish', M: 'build-mine', I: 'build-processing', P: 'build-refining',
  house: 'build-house', road: 'build-road', tree: 'build-decor-tree', flower: 'build-decor-flower',
  bench: 'build-decor-bench', lamp: 'build-decor-lamp', fence: 'build-decor-fence', well: 'build-decor-well',
};

export function estateTypeName(type, level) {
  if (type === 'house') return level ? `住房${level}级` : '住房';
  return productionNames[type] ?? decorNames[type] ?? type;
}

// Placeholder colors: fill and border per element type (runtime-drawn, spec §4 of the asset list).
const placeholderColors = {
  C: [0xb98a4e, 0x6f4a22], L: [0xe3c58a, 0x8a6a33], F: [0x7fc3d6, 0x2f6f86], M: [0xa8a29a, 0x5a554e],
  I: [0xe7b071, 0x8d5a24], P: [0xd08a6a, 0x7a3f28], house: [0xf1c9a5, 0x9a5634],
  road: [0xe9dcc0, 0x9c8a66], tree: [0x6fb552, 0x2f6a24], flower: [0xf3b6c6, 0x9a4a63],
  bench: [0xc89a66, 0x6b4a2a], lamp: [0x5b5b66, 0x26262e], fence: [0xf4efe4, 0x8a8170], well: [0x9fa7ad, 0x4f575c],
};
const ghostColors = [0xa9d3ee, 0x4a86b4];
// [fill, border] of a type's placeholder, also used for build card swatches.
export const estatePlaceholderColor = (type) => placeholderColors[type] ?? [0xd9d0c0, 0x6b6150];
const labelStyle = {
  fontFamily: 'system-ui, "PingFang SC", "Microsoft YaHei", sans-serif', fontWeight: '800', fill: 0x2b1d10,
};

// Zoom range as the map layer's scale. The farthest zoom shows a fixed map width on every screen:
// visibleMapWidth map pixels across the screen (about 5.7 diamond widths, the user's reference shot
// of a 472px-wide screen with a 3 × 3 diamond about 247px wide). The nearest stays 3 × the former
// limit, where (W/2a + 1)·(H/2b + 1) ≤ 96 for diamond half sizes a × b. Performance relies on the
// shared View3D and on showing only on-screen elements.
export const estateVisibleMapWidth = 366;
export function estateZoomLimits(width, height) {
  const across = width / (2 * estateHalfWidth);
  const down = height / (2 * estateHalfHeight);
  const area = across * down;
  const span = across + down;
  const inverse = (-span + Math.sqrt(span * span + 4 * area * 95)) / (2 * area);
  const max = 3 / inverse;
  return { min: Math.min(max, width / estateVisibleMapWidth), max };
}

// The camera is the map-layer point at the screen center plus the zoom; it stays inside the map's box.
export function clampEstateCamera(camera, side, width, height) {
  const limits = estateZoomLimits(width, height);
  const box = estateMapBox(side);
  camera.zoom = Math.max(limits.min, Math.min(limits.max, camera.zoom ?? limits.min));
  camera.x = Math.max(box.left, Math.min(box.right, camera.x ?? 0));
  camera.y = Math.max(box.top, Math.min(box.bottom, camera.y ?? (box.top + box.bottom) / 2));
  return camera;
}

// The ground: an outside shade, the grass diamond and its cell lines, built once per mount.
export function drawEstateGround(parent, side) {
  const box = estateMapBox(side);
  const corners = [estateCellToMap(0, 0), estateCellToMap(side, 0), estateCellToMap(side, side), estateCellToMap(0, side)];
  const outline = corners.flatMap(({ x, y }) => [x, y]);
  const spanX = box.right - box.left;
  const spanY = box.bottom - box.top;
  const outside = new Graphics({ label: 'estate-outside' })
    .rect(box.left - spanX * 4, box.top - spanY * 4, spanX * 9, spanY * 9).fill(0x3b4a30);
  const grass = new Graphics({ label: 'estate-grass' }).poly(outline).fill(0x7fbf4d);
  const lines = new Graphics({ label: 'estate-grid-lines' });
  for (let i = 0; i <= side; i += 1) {
    const a = estateCellToMap(i, 0);
    const b = estateCellToMap(i, side);
    const c = estateCellToMap(0, i);
    const d = estateCellToMap(side, i);
    lines.moveTo(a.x, a.y).lineTo(b.x, b.y);
    lines.moveTo(c.x, c.y).lineTo(d.x, d.y);
  }
  lines.stroke({ color: 0x5f9a38, width: 1, alpha: 0.55 });
  lines.poly(outline).stroke({ color: 0x4a6e2c, width: 3 });
  for (const node of [outside, grass, lines]) {
    node.eventMode = 'none';
    parent.addChild(node);
  }
  return { grass, outside };
}

// A footprint diamond relative to its top corner. Its corners are the grid-line crossings of the
// footprint (estateCellToMap); `inset` moves every edge inward by that many pixels (exact polygon
// offset), so fills and outlines never pass the footprint's grid lines.
function diamondPoints(w, h, inset = 0) {
  const corners = [[0, 0], [w, 0], [w, h], [0, h]].map(([x, y]) => estateCellToMap(x, y));
  return insetPolygon(corners, inset);
}

function insetPolygon(points, inset) {
  if (!inset) return points;
  const count = points.length;
  const center = points.reduce((sum, point) => ({ x: sum.x + point.x / count, y: sum.y + point.y / count }), { x: 0, y: 0 });
  // Each edge shifted inward along its normal, as a point and a direction.
  const lines = points.map((start, index) => {
    const end = points[(index + 1) % count];
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const length = Math.hypot(dx, dy) || 1;
    let nx = -dy / length;
    let ny = dx / length;
    if ((center.x - start.x) * nx + (center.y - start.y) * ny < 0) {
      nx = -nx;
      ny = -ny;
    }
    return { x: start.x + nx * inset, y: start.y + ny * inset, dx, dy };
  });
  // Vertex i is where the shifted edges i − 1 and i meet.
  return lines.map((line, index) => {
    const previous = lines[(index - 1 + count) % count];
    const cross = previous.dx * line.dy - previous.dy * line.dx;
    if (Math.abs(cross) < 1e-9) return { x: line.x, y: line.y };
    const t = ((line.x - previous.x) * line.dy - (line.y - previous.y) * line.dx) / cross;
    return { x: previous.x + previous.dx * t, y: previous.y + previous.dy * t };
  });
}

// Placeholder diamonds by type. Each type, size and facing shares one GraphicsContext; nodes that
// leave the view return to their pool and are reused for the next element of that kind.
export function createPlaceholderPool(parent) {
  const contexts = new Map();
  const pools = new Map();
  function context(key, type, w, h, ghost, dir) {
    let shared = contexts.get(key);
    if (!shared) {
      const [fill, border] = ghost ? ghostColors : estatePlaceholderColor(type);
      // The fill stops 1px inside the footprint's grid lines; the 2px outline is centered 2px inside,
      // covering 1–3px inside, so nothing passes the footprint.
      const points = diamondPoints(w, h, 1);
      const outline = diamondPoints(w, h, 2);
      shared = new GraphicsContext()
        .poly(points.flatMap(({ x, y }) => [x, y]))
        .fill({ color: fill, alpha: ghost ? 0.38 : 0.95 })
        .poly(outline.flatMap(({ x, y }) => [x, y]))
        .stroke({ color: border, width: 2, alpha: ghost ? 0.8 : 1 });
      // The front edge carries a small notch: grid +y for facing 0, then −x, −y and +x.
      if (type !== 'road') {
        const [a, b] = [[3, 2], [0, 3], [0, 1], [1, 2]][dir % 4].map((index) => outline[index]);
        const center = estateCellToMap(w / 2, h / 2);
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        const towardX = center.x - mid.x;
        const towardY = center.y - mid.y;
        const length = Math.hypot(towardX, towardY) || 1;
        const size = Math.min(6, length * 0.4);
        const alongX = (b.x - a.x) / (Math.hypot(b.x - a.x, b.y - a.y) || 1);
        const alongY = (b.y - a.y) / (Math.hypot(b.x - a.x, b.y - a.y) || 1);
        shared.poly([
          mid.x - alongX * size, mid.y - alongY * size,
          mid.x + towardX / length * size, mid.y + towardY / length * size,
          mid.x + alongX * size, mid.y + alongY * size,
        ]).fill({ color: border, alpha: ghost ? 0.7 : 0.9 });
      }
      contexts.set(key, shared);
    }
    return shared;
  }
  function acquire(type, w, h, label, { ghost = false, dir = 0 } = {}) {
    const key = `${ghost ? 'ghost:' : ''}${type}:${w}x${h}:${dir}`;
    let node = pools.get(key)?.pop();
    if (!node) {
      node = new Container({ label: `estate-placeholder-${key}` });
      node.eventMode = 'none';
      node.poolKey = key;
      node.addChild(new Graphics(context(key, type, w, h, ghost, dir)));
      const caption = new Text({ text: '', resolution: 2, style: {
        ...labelStyle, fontSize: Math.min(w, h) === 1 ? 11 : 13, fill: ghost ? 0x1d4d70 : labelStyle.fill,
      } });
      caption.anchor.set(0.5);
      const center = estateCellToMap(w / 2, h / 2);
      caption.position.set(center.x, center.y);
      node.center = center;
      // The upright text fits a box inside the diamond: for the narrower side n, the centered box
      // n·halfWidth × n·halfHeight touches the edges, so 80% of it stays inside.
      const narrow = Math.min(w, h);
      node.room = [narrow * estateHalfWidth * 0.8, narrow * estateHalfHeight * 0.8];
      node.addChild(caption);
      node.caption = caption;
      nodes.add(node);
      parent.addChild(node);
    }
    if (node.caption.text !== label) {
      node.caption.text = label;
      const [roomWidth, roomHeight] = node.room;
      const scale = node.caption.scale.x;
      node.caption.scale.set(Math.min(1, roomWidth / Math.max(1, node.caption.width / scale),
        roomHeight / Math.max(1, node.caption.height / scale)));
    }
    node.visible = true;
    node.alpha = 1;
    node.caption.visible = captionsVisible;
    setProductIcon(node, undefined);
    node.statusKey = undefined;
    return node;
  }
  // A production placeholder shows its product's icon in the middle while a crop or recipe is chosen
  // (waiting or running alike) and nothing while vacant. The states themselves are left to the new
  // models' vacant / wait / work animations (asset list 1.3.1); no symbols are drawn over them.
  const iconSize = 28;
  function setProductIcon(node, texture) {
    if (!texture) {
      if (node.productIcon) node.productIcon.visible = false;
      return;
    }
    if (!node.productIcon) {
      const icon = new Sprite({ roundPixels: true });
      icon.anchor.set(0.5);
      icon.eventMode = 'none';
      node.addChildAt(icon, 1);
      node.productIcon = icon;
    }
    const icon = node.productIcon;
    icon.texture = texture;
    icon.scale.set(Math.min(iconSize / texture.width, iconSize / texture.height));
    icon.position.set(node.center.x, node.center.y);
    icon.visible = true;
  }

  // Far out, captions below a readable size are hidden; taps are unaffected.
  let captionsVisible = true;
  const nodes = new Set();
  function setCaptionsVisible(visible) {
    if (captionsVisible === visible) return;
    captionsVisible = visible;
    for (const node of nodes) node.caption.visible = visible;
  }
  function release(node) {
    node.visible = false;
    let pool = pools.get(node.poolKey);
    if (!pool) pools.set(node.poolKey, pool = []);
    pool.push(node);
  }
  return {
    acquire, release, setCaptionsVisible, setProductIcon,
    destroy() {
      // Nodes die with their parent; the shared contexts are released here once.
      for (const shared of contexts.values()) shared.destroy();
      contexts.clear();
      pools.clear();
    },
  };
}

// Footprint diamond outlines for the placement overlay (green where it fits, red where not).
// The highlight fills exactly the footprint's cells; its 3px outline is centered 1.5px inside.
export function drawFootprintMark(graphics, x, y, w, h, valid) {
  const origin = estateCellToMap(x, y);
  const flat = (points) => points.flatMap((point) => [origin.x + point.x, origin.y + point.y]);
  graphics.poly(flat(diamondPoints(w, h)))
    .fill({ color: valid ? 0x3fbf4a : 0xd8432f, alpha: 0.38 })
    .poly(flat(diamondPoints(w, h, 1.5)))
    .stroke({ color: valid ? 0x1f7a2a : 0x9a2414, width: 3 });
}
