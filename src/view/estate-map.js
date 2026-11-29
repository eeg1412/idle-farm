import { Color, Container, Graphics, Polygon, Rectangle, Sprite, Text } from 'pixi.js';
import groundCasters from '../content/estate-ground-casters.json' with { type: 'json' };
import liveMotion from '../content/estate-live-motion.json' with { type: 'json' };
import {
  canPlace, estateElements, estateFootprint, estateGhosts, orientedFootprint,
} from '../game/estate-grid.js';
import { mountEstateAtmosphere } from './estate-atmosphere.js';
import { estateDayAt, estateDaySeconds } from './estate-day-cycle.js';
import { mountEstateGroundLight } from './estate-ground-light.js';
import { estatePitch, estatePitchCos, estatePitchSin } from './estate-light-space.js';
import { mountEstateNightGround } from './estate-night-ground.js';
import { estateMineCycleSeconds } from './estate-mine-cycle.js';
import { mountEstateWeather } from './estate-weather.js';
import { estateManagerAssetPaths, mountEstateManagerRoaming } from './estate-manager-roaming.js';
import {
  estateFigureRegistration, estateLiveArtUnit, estateLiveBuildingAssetPaths, mountEstateLiveScene,
} from './estate-live-scene.js';
import { mountEstateLiveMotion } from './estate-live-motion.js';
import { assetUrl, reportAssetLoadFailure } from './asset-url.js';
import {
  clampEstateCamera, createPlaceholderPool, drawEstateGround, drawFootprintMark, estateCellToMap, estateCellUnits,
  estateFootprintShape, estateHalfWidth, estateMapBox, estateMapToCell, estatePixelsPerUnit,
  estateTypeName, estateYaw, estateZoomLimits,
} from './estate-grid-view.js';

const estateAssetPath = (name) => `art/estate/${name}.webp`;
export const estateAssetUrl = (name) => assetUrl(estateAssetPath(name));
const artCenterX = 268;
const artCenterY = 160;
const dragThreshold = 8;
const longPressMs = 450;
// Screen distance from an edge where a dragged item or road stroke pans the camera, and its top speed.
const edgePanZone = 44;
const edgePanMapPerSecond = 9 * 2 * estateHalfWidth;
// Cells around a footprint that a building's view keeps for its manager's walk.
const walkMarginCells = 1.6;
// Cloud shadow width in map pixels at zoom 1 (before each cloud's own 0.60–0.86 factor).
const cloudShadowSize = 390;

// The six management buildings are being remodeled (asset list §1.4). Until the new models arrive they
// show 3×3 placeholder diamonds in their production type's color; their old GLBs, motion parts, doors,
// night lights and ground shadows are not loaded. Town buildings keep their 3D models.
const managementPlaceholderTypes = { field: 'C', livestock: 'L', fish: 'F', mine: 'M', processing: 'I', refining: 'P' };
const townSiteIds = ['operations', 'tasks', 'merchant', 'orders', 'research', 'warehouse'];

function cycle(time, period) {
  return (time % period) / period;
}

// The twelve management and town buildings; positions come from the grid.
const sites = [
  { id: 'operations', label: '经营', motionPeriod: 2.7 },
  { id: 'tasks', label: '任务', motionPeriod: 3.4 },
  { id: 'livestock', label: '畜牧', motionPeriod: 2.8 },
  { id: 'field', label: '田地', motionPeriod: 3.5 },
  { id: 'fish', label: '鱼塘', motionPeriod: 1.4 },
  { id: 'mine', label: '矿洞', motionPeriod: estateMineCycleSeconds },
  { id: 'processing', label: '料坊', motionPeriod: 8 },
  { id: 'refining', label: '工房', smokePhase: 1.1 },
  { id: 'research', label: '研发' },
  { id: 'warehouse', label: '仓库', motionPeriod: 6.7 },
  { id: 'merchant', label: '行脚商' },
  { id: 'orders', label: '订单中心', motionPeriod: 3.8 },
];

// Every asset the map can request (build-time manifest check): town building models and their motion
// parts only; the six management buildings' old models and motion parts are not requested.
export function estateMapAssetPaths() {
  const managementFiles = new Set(Object.keys(managementPlaceholderTypes).map((id) => `art/estate-live/${id}.glb`));
  const townMotion = townSiteIds.flatMap((id) => (liveMotion.placements[id] ?? [])
    .map((placement) => liveMotion.assets[placement.id].path));
  return [...new Set([estateAssetPath('sign'), ...estateManagerAssetPaths(),
    ...estateLiveBuildingAssetPaths().filter((path) => !managementFiles.has(path)), ...townMotion])];
}

const refKey = (ref) => `${ref.group}:${ref.id ?? ref.kind ?? ''}:${ref.index ?? ''}`;

function emptySprite(label, anchor = [0.5, 0.5]) {
  const sprite = new Sprite({ label, roundPixels: true });
  sprite.anchor.set(...anchor);
  sprite.eventMode = 'none';
  sprite.visible = false;
  return sprite;
}

function fitSprite(sprite, texture, width, height) {
  const scale = Math.min(width / texture.width, height / texture.height);
  sprite.texture = texture;
  sprite.scale.set(scale);
  sprite.visible = true;
}

function hashText(text) {
  let value = 0;
  for (let i = 0; i < text.length; i += 1) value = (Math.imul(value, 31) + text.charCodeAt(i)) >>> 0;
  return value;
}

// A small deterministic generator for one day's walk.
function walkRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), state | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

// Ground casters are authored as triangles in the registered 536×320 art (x, screen y, elevation)
// under the registered camera (yaw ±0.5, pitch 0.46). Each vertex is re-projected for the grid
// camera: art → building world axes under the registered yaw and pitch → art under the current yaw
// and the grid pitch (30°). Elevations are unchanged.
function turnCasterMeta(meta, scene, yaw) {
  if (!meta?.occluders) return meta;
  const ppu = scene.pixelsPerUnit;
  const pitchSin0 = Math.sin(scene.registeredPitch);
  const pitchCos0 = Math.cos(scene.registeredPitch);
  const lift0 = scene.targetY * pitchCos0;
  const lift = scene.targetY * estatePitchCos;
  const sin0 = Math.sin(scene.registeredYaw);
  const cos0 = Math.cos(scene.registeredYaw);
  const sin1 = Math.sin(yaw);
  const cos1 = Math.cos(yaw);
  const halfWidth = meta.width / 2;
  const halfHeight = meta.height / 2;
  const occluders = meta.occluders.map((triangle) => {
    if (triangle.length !== 9) return triangle;
    const turned = [];
    for (let i = 0; i < 9; i += 3) {
      const [x, y, elevation] = [triangle[i], triangle[i + 1], triangle[i + 2]];
      const right = (x - halfWidth) / ppu;
      const back = ((y + elevation * pitchCos0 - halfHeight) / ppu - lift0) / pitchSin0;
      const dx = right * cos0 + back * sin0;
      const dz = -right * sin0 + back * cos0;
      const nextRight = dx * cos1 - dz * sin1;
      const nextBack = dx * sin1 + dz * cos1;
      turned.push(halfWidth + nextRight * ppu,
        halfHeight + (nextBack * estatePitchSin + lift) * ppu - elevation * estatePitchCos, elevation);
    }
    return turned;
  });
  return { ...meta, occluders };
}

// The task guide bubble, a map-layer element like a sign: its origin is the pointer tip, which sits
// a fixed offset above the task building's footprint center and moves and zooms with the map.
const guideSpan = 128;
const guideHeight = 18;
const guidePointer = 4;
function createTaskGuide(parent, name, focused) {
  const guide = parent.addChild(new Container({ label: 'estate-guide-task' }));
  const fill = 0xfff1c6;
  const border = focused ? 0x297b34 : 0x76502a;
  const lineWidth = focused ? 2 : 1;
  const top = -guidePointer - guideHeight;
  const frame = new Graphics().roundRect(-guideSpan / 2, top, guideSpan, guideHeight, 5)
    .fill(fill).stroke({ color: border, width: lineWidth });
  // The pointer's fill reaches past the bubble border so no seam shows; only its slanted sides are outlined.
  frame.poly([-5, -guidePointer - lineWidth - 0.5, 0, 0, 5, -guidePointer - lineWidth - 0.5]).fill(fill);
  frame.moveTo(-5, -guidePointer).lineTo(0, 0).lineTo(5, -guidePointer).stroke({ color: border, width: lineWidth });
  guide.addChild(frame);
  const caption = guide.addChild(new Text({
    text: `任务 · ${name}`, resolution: 2,
    style: { fontFamily: 'system-ui, "PingFang SC", "Microsoft YaHei", sans-serif', fontSize: 12, fontWeight: '800', fill: 0x412918 },
  }));
  caption.anchor.set(0.5);
  caption.y = top + guideHeight / 2;
  caption.scale.set(Math.min(1, (guideSpan - 10) / caption.width));
  return { guide, top };
}

// The site whose sign is hovered by the mouse; kept across map rebuilds.
let hoveredSite = null;

export function mountEstateMap(parent, {
  width, height, view, world, hudBottom = 0, bottomInset = 76, onOpen, bind, markDirty, getImage, loadImage,
  loadAtmosphereImage = loadImage,
  researchReady, ordersReady, returnGiftSites, guideTaskName, focusedIndex, retainedAtmosphere,
  weatherSession, getWeatherCloud, retainedWeather,
  merchantUnlocked = true, lightingEnabled = false, managerGenders, live3dEnabled = false, retainedLiveScenes,
  dayTimeOffset = 0,
  onOpenProduction, onOpenHouse, onOpenGhost, onPlacementStart, isBlocked = () => false, markGesture = () => {},
}) {
  const side = world.estate?.side ?? 16;
  const mapBox = estateMapBox(side);
  const liveScenes = new Map();
  let day;
  let dayTick = -1;
  let groundLightPending = false;
  const terrainColor = new Color();
  const signWidth = estateHalfWidth * 2;
  const signHeight = signWidth * 110 / 516;
  const labelSize = Math.round(signHeight * 0.72);
  function applyTexture(url, mount) {
    const cached = getImage?.(url);
    // A rebuild can render before a resolved promise's continuation runs.
    if (cached) mount(cached);
    else loadImage(url).then(mount);
  }

  parent.eventMode = 'static';
  parent.hitArea = new Rectangle(0, 0, width, height);
  // The map layer holds everything placed on cells; the camera moves and scales it.
  const mapLayer = parent.addChild(new Container({ label: 'estate-grid-map' }));
  const groundLayer = mapLayer.addChild(new Container({ label: 'estate-ground-layer' }));
  const ghostLayer = mapLayer.addChild(new Container({ label: 'estate-ghost-layer' }));
  const placeholderLayer = mapLayer.addChild(new Container({ label: 'estate-placeholder-layer' }));
  const groundLightLayer = mapLayer.addChild(new Container({ label: 'estate-ground-light-layer' }));
  const nightLayer = mapLayer.addChild(new Container({ label: 'estate-night-ground-layer' }));
  // Models overhang the cells behind them; deeper footprints draw in front.
  const buildingLayer = mapLayer.addChild(new Container({ label: 'estate-building-layer', sortableChildren: true }));
  const signLayer = mapLayer.addChild(new Container({ label: 'estate-sign-layer' }));
  const placementLayer = mapLayer.addChild(new Container({ label: 'estate-placement-layer' }));
  // Hotspots sort by the same isometric depth, so the nearer building takes an overlapping tap.
  const controlLayer = mapLayer.addChild(new Container({ label: 'estate-control-layer', sortableChildren: true }));
  // The task guide stays above every building and keeps its own tap.
  const guideLayer = mapLayer.addChild(new Container({ label: 'estate-guide-layer' }));
  // Cloud shadows and birds belong to the map: they move and zoom with it. The cloud layer uses the
  // map box's top-left corner as its origin. Rain stays a screen effect (added to the parent below).
  const weatherShadowLayer = mapLayer.addChild(new Container({ label: 'estate-weather-shadow-layer' }));
  weatherShadowLayer.position.set(mapBox.left, mapBox.top);
  const birdLayer = mapLayer.addChild(new Container({ label: 'estate-bird-layer' }));
  birdLayer.eventMode = 'none';
  birdLayer.interactiveChildren = false;
  for (const layer of [groundLayer, ghostLayer, placeholderLayer, groundLightLayer, nightLayer, buildingLayer,
    signLayer, placementLayer, weatherShadowLayer]) {
    layer.eventMode = 'none';
    layer.interactiveChildren = false;
  }
  const { grass } = drawEstateGround(groundLayer, side);
  const pool = createPlaceholderPool(placeholderLayer);
  const ghostPool = createPlaceholderPool(ghostLayer);
  const placementPool = createPlaceholderPool(placementLayer);
  const placementMarks = placementLayer.addChild(new Graphics({ label: 'estate-placement-marks' }));
  parent.once('destroyed', () => {
    pool.destroy();
    ghostPool.destroy();
    placementPool.destroy();
  });

  // Birds fly over the map above buildings, nameplates and the task guide; global HUD/navigation/modals
  // are siblings mounted later. Each flight crosses the whole map box and survives camera moves and rebuilds.
  let atmosphere;
  if (retainedAtmosphere?.matches(width, height)) atmosphere = retainedAtmosphere.attach(birdLayer);
  else {
    retainedAtmosphere?.destroy();
    atmosphere = mountEstateAtmosphere(birdLayer, { width, height, loadImage: loadAtmosphereImage, markDirty });
  }
  // Cloud shadows cover the whole map box (it grows with expansions); rain covers the screen.
  const cloudWidth = mapBox.right - mapBox.left;
  const cloudHeight = mapBox.bottom - mapBox.top;
  const rainSize = `${width}x${height}`;
  let weather;
  if (weatherSession) {
    if (retainedWeather?.matches(cloudWidth, cloudHeight, weatherSession) && retainedWeather.rainSize === rainSize) {
      weather = retainedWeather.attach(weatherShadowLayer, parent);
    } else {
      retainedWeather?.destroy();
      weather = mountEstateWeather(weatherShadowLayer, parent, {
        width: cloudWidth, height: cloudHeight, rainWidth: width, rainHeight: height, shadowSize: cloudShadowSize,
        session: weatherSession, getCloudTexture: getWeatherCloud, loadAnimalImage: loadAtmosphereImage, markDirty,
      });
      weather.rainSize = rainSize;
    }
  } else retainedWeather?.destroy();
  weather?.setViewport(0, cloudHeight);

  // Building shadows on the whole grass diamond (no water areas on the grid map). The shadow raster
  // works in non-negative coordinates, so its layer is shifted by the map box's top-left corner.
  const lightWidth = mapBox.right - mapBox.left;
  const lightHeight = mapBox.bottom - mapBox.top;
  groundLightLayer.position.set(mapBox.left, mapBox.top);
  const lightPolygon = [estateCellToMap(0, 0), estateCellToMap(side, 0), estateCellToMap(side, side), estateCellToMap(0, side)]
    .map(({ x, y }) => [x - mapBox.left, y - mapBox.top]);
  const groundLight = lightingEnabled &&
    mountEstateGroundLight(groundLightLayer, lightWidth, lightHeight, [{ polygon: lightPolygon }]);
  if (groundLight) parent.once('destroyed', () => groundLight.destroy());
  const nightGround = live3dEnabled && mountEstateNightGround(nightLayer);
  if (nightGround) parent.once('destroyed', () => nightGround.destroy());

  // Cell occupancy for taps, long presses and manager walks.
  const elements = estateElements(world);
  const ghosts = estateGhosts(world);
  const occupancy = new Map();
  const ghostCells = new Map();
  const cellKey = (x, y) => y * side + x;
  const insideMap = (x, y) => x >= 0 && y >= 0 && x < side && y < side;
  for (const element of elements) {
    for (let dy = 0; dy < element.h; dy += 1) {
      for (let dx = 0; dx < element.w; dx += 1) occupancy.set(cellKey(element.x + dx, element.y + dy), element);
    }
  }
  for (const ghost of ghosts) {
    for (let dy = 0; dy < ghost.h; dy += 1) {
      for (let dx = 0; dx < ghost.w; dx += 1) ghostCells.set(cellKey(ghost.x + dx, ghost.y + dy), ghost);
    }
  }
  const buildingElements = new Map(elements.filter((element) => element.ref.group === 'building')
    .map((element) => [element.ref.id, element]));
  const placedElements = elements.filter((element) => element.ref.group !== 'building');

  let refreshGroundLight = () => {};

  // Control order follows this list, so `index` matches the keyboard focus offset.
  const placedSites = sites.map((site, siteIndex) => ({ site, siteIndex }))
    .filter(({ site }) => buildingElements.has(site.id));
  const entries = placedSites.map(({ site, siteIndex }, index) => {
    const element = buildingElements.get(site.id);
    const { id, label } = site;
    const variant = id === 'merchant' && !merchantUnlocked ? 'merchant-closed' : id;
    const [baseWidth, baseDepth] = estateFootprint(id);
    const placeholderType = managementPlaceholderTypes[id];
    // Map pixels per art pixel at the shared scale (times the temporary fit for old management models).
    // A placeholder building gets a figure-only view (grid camera, shared scale) for its manager.
    const registration = placeholderType ? estateFigureRegistration : undefined;
    const sceneKey = placeholderType ? `figures:${id}` : variant;
    const unit = estateLiveArtUnit(variant, estatePixelsPerUnit / 0.04, registration);
    // The view covers the footprint in every facing plus the walk ring and the model's height.
    const reach = (Math.max(baseWidth, baseDepth) / 2 + walkMarginCells) * estateCellUnits * Math.SQRT2;
    const frameUnits = [reach, reach * estatePitchSin + 7];
    const art = new Container({ label: `estate-scene-${id}` });
    art.visible = false;
    buildingLayer.addChild(art);
    const plaque = new Container({ label: `estate-nameplate-${id}` });
    plaque.visible = false;
    signLayer.addChild(plaque);

    const modelStatus = new Text({ text: '', resolution: 2, style: {
      fontFamily: 'system-ui, "PingFang SC", "Microsoft YaHei", sans-serif', fontSize: labelSize,
      fill: 0x412918, stroke: { color: 0xffedc1, width: 2 },
    } });
    modelStatus.anchor.set(0.5);
    modelStatus.visible = false;
    function showModelStatus(message) {
      modelStatus.text = message;
      modelStatus.visible = true;
      markDirty();
    }
    function showPartError(part, error) {
      showModelStatus(`${label}${part}加载失败`);
      console.error(`庄园 ${id} ${part}加载失败`, error);
      reportAssetLoadFailure();
    }
    let liveScene;
    let liveMotion;
    let entry;
    function mountMotion() {
      if (placeholderType || !liveScene?.ready || liveMotion) return;
      liveMotion = mountEstateLiveMotion({ id, variant, root: liveScene.root,
        loadModel: (path) => liveScene.loadModel(path), markDirty,
        onError: (error) => showPartError('动件', error),
      });
    }
    if (live3dEnabled) {
      const options = { id: variant, registration, unit, yaw: estateYaw(element.dir), pitch: estatePitch, frameUnits, markDirty, assetUrl, onReady() {
        if (day) liveScene?.setDaylight(day);
        modelStatus.visible = false;
        // Model bounds are known now: center the model on its footprint (figure views have none).
        entry?.replace();
        groundLightPending = true;
        mountMotion();
        markDirty();
      }, onError(error) {
        showModelStatus(`${label}模型加载失败`);
        console.error(`庄园 ${id} 模型加载失败`, error);
      } };
      const retained = retainedLiveScenes?.get(sceneKey);
      retainedLiveScenes?.delete(sceneKey);
      if (retained && !retained.matches(frameUnits)) retained.destroy();
      liveScene = (retained?.matches(frameUnits) ? retained.attach(art, options) : undefined) ??
        mountEstateLiveScene(art, options);
      liveScenes.set(sceneKey, liveScene);
      mountMotion();
      parent.once('destroyed', () => liveMotion?.destroy());
    }
    art.addChild(modelStatus);

    const sign = plaque.addChild(emptySprite(`estate-sign-${id}`));
    sign.y = signHeight / 2;
    const text = new Text({
      text: label, resolution: 2,
      style: {
        fontFamily: 'system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',
        fontSize: labelSize, fontWeight: '800', fill: 0x412918,
        stroke: { color: 0xffedc1, width: 1.5 },
      },
    });
    text.anchor.set(0.5);
    text.y = sign.y;
    text.scale.set(Math.min(1, (signWidth - 8) / Math.max(1, text.width)));
    plaque.addChild(text);
    if (returnGiftSites?.has(id) || (id === 'research' && researchReady) || (id === 'orders' && ordersReady)) {
      plaque.addChild(new Graphics().circle(signWidth / 2 - 5, 5, 4)
        .fill(0xd85b37).stroke({ color: 0xfff1cf, width: 1.2 }));
    }
    const focus = new Graphics().roundRect(-signWidth / 2 - 2, -2, signWidth + 4, signHeight + 4, 5)
      .stroke({ color: 0xfff0a9, width: 2 });
    focus.visible = index === focusedIndex;
    plaque.addChild(focus);

    // One canvas control covers the building and its nameplate, including keyboard focus.
    const hotspot = new Container({ label: `estate-entry-${id}` });
    controlLayer.addChild(hotspot);
    const control = bind(hotspot, 0, 0, 1, 1, () => onOpen(id));
    const hover = (on) => {
      if (on) hoveredSite = id;
      else if (hoveredSite === id) hoveredSite = null;
      const tint = on ? 0xffe2b8 : 0xffffff;
      if (sign.destroyed || sign.tint === tint) return;
      sign.tint = tint;
      markDirty();
    };
    if (hoveredSite === id) sign.tint = 0xffe2b8;
    hotspot.on('pointerover', () => hover(true));
    hotspot.on('pointerout', () => hover(false));
    hotspot.on('globalpointermove', (event) => {
      if (hoveredSite !== id || !hotspot.hitArea) return;
      const local = hotspot.toLocal(event.global);
      if (!hotspot.hitArea.contains(local.x, local.y)) hover(false);
    });
    applyTexture(estateAssetUrl('sign'), (texture) => {
      if (!texture || art.destroyed) return;
      fitSprite(sign, texture, signWidth, signHeight);
      text.style.stroke = undefined;
      markDirty();
    });

    const shadowMeta = lightingEnabled && !placeholderType && (liveScene?.shadow ?? groundCasters[variant]);
    const turnedShadows = new Map();
    const lightInstance = shadowMeta && liveScene ? { cx: 0, cy: 0, unit, meta: shadowMeta } : undefined;
    // Free or road cells in the ring around the committed footprint; managers walk only there.
    const ring = [];
    {
      const { x, y, w, h } = element;
      for (let cy = y - 1; cy <= y + h; cy += 1) {
        for (let cx = x - 1; cx <= x + w; cx += 1) {
          if (cx >= x && cx < x + w && cy >= y && cy < y + h) continue;
          if (!insideMap(cx, cy)) continue;
          const occupant = occupancy.get(cellKey(cx, cy));
          if (!occupant || occupant.type === 'road') ring.push([cx, cy]);
        }
      }
    }
    const siteHash = hashText(id);

    // A management building's placeholder diamond, owned by its entry (not pooled by culling).
    let block;
    let blockKey;
    function placeBlock(x, y, dir, w, h) {
      if (!placeholderType) return;
      const key = `${w}x${h}:${dir}`;
      if (block && blockKey !== key) {
        pool.release(block);
        block = undefined;
      }
      block ??= pool.acquire(placeholderType, w, h, `${label}管理`, { dir });
      blockKey = key;
      const top = estateCellToMap(x, y);
      block.position.set(top.x, top.y);
    }

    entry = {
      id, index, element, art, plaque, focus,
      get block() { return block; },
      position: { x: element.x, y: element.y, dir: element.dir ?? 0 },
      bounds: { left: 0, top: 0, right: 0, bottom: 0 },
      cull: { left: 0, top: 0, right: 0, bottom: 0 },
      home: { x: 0, y: 0 },
      managerSite: {
        x: 0, y: 0, unit, art, liveScene,
        // No door on a placeholder: the manager enters and leaves at its front edge midpoint.
        route: placeholderType ? { kind: 'placeholder' } : undefined,
        entryPoints: placeholderType ? () => {
          const { x, y, w, h } = element;
          const front = [[x + w / 2, y + h], [x, y + h / 2], [x + w / 2, y], [x + w, y + h / 2]][(element.dir ?? 0) % 4];
          const point = estateCellToMap(front[0], front[1]);
          return [[point.x - entry.home.x, point.y - entry.home.y]];
        } : undefined,
        onManagerError: (error) => showPartError('管理员', error),
        // One day's walk through the ring cells, as offsets from the committed art origin.
        walkPoints(dayIndex, from) {
          if (!ring.length) return [];
          const random = walkRandom(siteHash ^ Math.imul(dayIndex, 0x9e3779b9));
          const { x, y, w, h } = element;
          const dir = element.dir ?? 0;
          const start = from && estateMapToCell(entry.home.x + from[0], entry.home.y + from[1]);
          const front = start ? [start.x, start.y]
            : [[x + w / 2, y + h + 0.5], [x - 0.5, y + h / 2], [x + w / 2, y - 0.5], [x + w + 0.5, y + h / 2]][dir % 4];
          const distanceTo = ([cx, cy]) => Math.hypot(cx + 0.5 - front[0], cy + 0.5 - front[1]);
          let current = ring.reduce((best, cell) => distanceTo(cell) < distanceTo(best) ? cell : best);
          const neighbors = (cell) => ring.filter(([cx, cy]) => Math.abs(cx - cell[0]) + Math.abs(cy - cell[1]) === 1);
          const cells = [current];
          let previous;
          const steps = 4 + Math.floor(random() * 4);
          for (let step = 0; step < steps; step += 1) {
            const around = neighbors(current);
            const options = around.filter((cell) => cell !== previous);
            const choices = options.length ? options : around;
            if (!choices.length) {
              cells.push(current);
              continue;
            }
            previous = current;
            current = choices[Math.floor(random() * choices.length)];
            cells.push(current);
          }
          return cells.map(([cx, cy]) => {
            const point = estateCellToMap(cx + 0.5 + (random() - 0.5) * 0.44, cy + 0.5 + (random() - 0.5) * 0.44);
            return [point.x - entry.home.x, point.y - entry.home.y];
          });
        },
      },
      // Places the model (centered on its footprint, turned to `dir`), nameplate and hit area.
      place(x, y, dir) {
        entry.position = { x, y, dir };
        const [w, h] = orientedFootprint(id, dir);
        const shape = estateFootprintShape(x, y, w, h);
        placeBlock(x, y, dir, w, h);
        const footprint = shape.box;
        const centerX = shape.center.x;
        const centerY = shape.center.y;
        const yaw = estateYaw(dir);
        liveScene?.setYaw(yaw);
        const bounds = liveScene?.modelBounds;
        let artX = centerX;
        let artY = centerY;
        let model;
        if (liveScene) {
          if (bounds) {
            // Ground and model share the grid camera: the bounding box's ground center sits on the
            // footprint center, so the base fits its cells. The box below is the model's screen box.
            const anchor = liveScene.artFromWorld((bounds.min.x + bounds.max.x) / 2, 0, (bounds.min.z + bounds.max.z) / 2);
            artX = centerX - (anchor.x - artCenterX) * unit;
            artY = centerY - (anchor.y - artCenterY) * unit;
            const box = { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity };
            for (const cx of [bounds.min.x, bounds.max.x]) {
              for (const cz of [bounds.min.z, bounds.max.z]) {
                for (const cy of [0, bounds.max.y]) {
                  const point = liveScene.artFromWorld(cx, cy, cz);
                  const offsetX = (point.x - artCenterX) * unit;
                  const offsetY = (point.y - artCenterY) * unit;
                  box.left = Math.min(box.left, offsetX);
                  box.right = Math.max(box.right, offsetX);
                  box.top = Math.min(box.top, offsetY);
                  box.bottom = Math.max(box.bottom, offsetY);
                }
              }
            }
            model = { left: artX + box.left, right: artX + box.right, top: artY + box.top, bottom: artY + box.bottom };
          } else artY = centerY - liveScene.offsetY * unit;
          const viewHalfWidth = frameUnits[0] * estatePixelsPerUnit;
          const viewHalfHeight = frameUnits[1] * estatePixelsPerUnit;
          const viewY = artY + liveScene.offsetY * unit;
          entry.cull = { left: artX - viewHalfWidth, right: artX + viewHalfWidth,
            top: viewY - viewHalfHeight, bottom: viewY + viewHalfHeight };
        } else entry.cull = { ...footprint };
        art.position.set(artX, artY);
        // Isometric depth: the footprint's front corner (x + w + y + h); farther draws first.
        art.zIndex = shape.depth;
        hotspot.zIndex = shape.depth;
        const plaqueTop = shape.bottom.y - signHeight - 2;
        plaque.position.set(shape.bottom.x, plaqueTop);
        const hit = {
          left: Math.min(footprint.left, model?.left ?? Infinity), right: Math.max(footprint.right, model?.right ?? -Infinity),
          top: Math.min(footprint.top, model?.top ?? Infinity), bottom: footprint.bottom,
        };
        entry.bounds = hit;
        // The hit shape follows the silhouette: the footprint diamond plus the model rising above it.
        // A placeholder (no model) uses the footprint diamond alone.
        const rise = Math.min(shape.top.y, model?.top ?? shape.top.y);
        entry.hitShape = model
          ? new Polygon([shape.left.x, shape.left.y, shape.left.x, Math.min(shape.left.y, rise),
            shape.right.x, Math.min(shape.right.y, rise), shape.right.x, shape.right.y, shape.bottom.x, shape.bottom.y])
          : new Polygon([shape.top.x, shape.top.y, shape.right.x, shape.right.y, shape.bottom.x, shape.bottom.y,
            shape.left.x, shape.left.y]);
        hotspot.hitArea = entry.hitShape;
        if (control) Object.assign(control, { x: hit.left, y: hit.top, width: hit.right - hit.left, height: hit.bottom - hit.top });
        entry.onPlaced?.();
        entry.managerSite.x = artX;
        entry.managerSite.y = artY;
        if (x === element.x && y === element.y && dir === (element.dir ?? 0)) entry.home = { x: artX, y: artY };
        if (lightInstance) {
          let meta = turnedShadows.get(dir);
          if (!meta) turnedShadows.set(dir, meta = turnCasterMeta(shadowMeta, liveScene, yaw));
          lightInstance.meta = meta;
          // Shadow raster coordinates are shifted by the map box (see the ground light layer).
          lightInstance.cx = artX - mapBox.left;
          lightInstance.cy = artY + liveScene.offsetY * unit - mapBox.top;
          groundLightPending = true;
        }
      },
      replace() { entry.place(entry.position.x, entry.position.y, entry.position.dir); },
      get lightInstance() { return liveScene?.ready ? lightInstance : undefined; },
      update(time, now, getMinePhase, getLivestockHerd) {
        const motionTime = time + siteIndex * 0.73;
        const basePhase = site.motionPeriod ? cycle(motionTime, site.motionPeriod) : 0;
        const phase = id === 'mine' && getMinePhase ? getMinePhase(time, basePhase) : basePhase;
        const animated = id === 'processing' && liveScene?.update(phase);
        const herd = id === 'livestock' ? getLivestockHerd?.(time) : undefined;
        return liveMotion?.update(time + (site.smokePhase ?? 0), phase, now, herd) || animated;
      },
      pause() { liveMotion?.pause(); },
      loadArt() {
        if (entry.artRequested) return;
        entry.artRequested = true;
        if (liveScene?.ready || liveScene?.failed) return;
        if (!placeholderType) showModelStatus(liveScene ? `${label}模型加载中` : '当前设备不支持庄园 3D');
        liveScene?.load();
      },
    };
    entry.place(element.x, element.y, element.dir ?? 0);
    return entry;
  });
  for (const scene of retainedLiveScenes?.values() ?? []) scene.destroy();
  retainedLiveScenes?.clear();
  parent.once('destroyed', () => {
    for (const scene of liveScenes.values()) scene.destroy();
  });
  if (groundLight) {
    refreshGroundLight = () => {
      const instances = entries.flatMap((entry) => entry.lightInstance ? [entry.lightInstance] : []);
      if (groundLight.update(undefined, instances, { top: 0, height: lightHeight }, instances)) markDirty();
    };
  }

  // Managers walk the free cells around their buildings; only buildings near the view run them.
  const visibleManagerSites = new Set();
  const roaming = live3dEnabled && managerGenders && mountEstateManagerRoaming({
    genders: managerGenders, dayTimeOffset, markDirty,
    // Every building with a 3D view (town models and the placeholders' figure views) runs its manager.
    sites: Object.fromEntries(entries.filter(({ managerSite }) => managerSite.liveScene)
      .map(({ id, managerSite }) => [id, managerSite])),
  });
  if (roaming) parent.once('destroyed', () => roaming.destroy());

  // Task guide right above the task building (above its model top, over the footprint center in every
  // facing); it is not re-placed for the camera. Tapping it opens the task page as before.
  let guideBounds;
  const tasksEntry = entries.find((entry) => entry.id === 'tasks');
  if (guideTaskName && tasksEntry) {
    const made = createTaskGuide(guideLayer, guideTaskName, tasksEntry.focus.visible);
    const guideHit = new Container({ label: 'estate-guide-entry' });
    guideHit.estateGuide = true;
    made.guide.addChild(guideHit);
    bind(guideHit, -guideSpan / 2, made.top, guideSpan, guideHeight + guidePointer, () => onOpen('tasks'));
    tasksEntry.onPlaced = () => {
      const { position, bounds } = tasksEntry;
      const [w, h] = orientedFootprint('tasks', position.dir);
      const center = estateCellToMap(position.x + w / 2, position.y + h / 2);
      const tipY = bounds.top - 2;
      made.guide.position.set(center.x, tipY);
      guideBounds = { left: center.x - guideSpan / 2, right: center.x + guideSpan / 2, top: tipY + made.top, bottom: tipY };
    };
    tasksEntry.onPlaced();
  }

  // Camera: the map-layer point shown at the screen center and the map layer's scale.
  const camera = view.camera ?? (view.camera = {});
  const limits = estateZoomLimits(width, height);
  function centerOn(entry) {
    camera.x = (entry.bounds.left + entry.bounds.right) / 2;
    camera.y = (entry.bounds.top + entry.bounds.bottom) / 2;
  }
  if (camera.x === undefined || camera.zoom === undefined) {
    const center = entries.length
      ? estateCellToMap(
        entries.reduce((sum, entry) => sum + entry.element.x + entry.element.w / 2, 0) / entries.length,
        entries.reduce((sum, entry) => sum + entry.element.y + entry.element.h / 2, 0) / entries.length)
      : estateCellToMap(side / 2, side / 2);
    camera.x = center.x;
    camera.y = center.y;
    camera.zoom = limits.min;
  }
  // A requested site (the introduction) or a newly keyboard-focused building comes into view once.
  const keyboardEntry = entries[focusedIndex];
  const focusEntry = view.estateFocus ? entries.find((entry) => entry.id === view.estateFocus)
    : keyboardEntry?.id !== view.keyboardSite ? keyboardEntry : undefined;
  delete view.estateFocus;
  view.keyboardSite = keyboardEntry?.id;
  if (focusEntry) centerOn(focusEntry);

  const toScreenX = (x) => mapLayer.x + x * mapLayer.scale.x;
  const toScreenY = (y) => mapLayer.y + y * mapLayer.scale.y;
  const screenToMap = (point) => ({ x: camera.x + (point.x - width / 2) / camera.zoom, y: camera.y + (point.y - height / 2) / camera.zoom });
  function screenToCell(point) {
    const at = screenToMap(point);
    const cell = estateMapToCell(at.x, at.y);
    return { x: Math.floor(cell.x), y: Math.floor(cell.y) };
  }

  // Off-screen culling: only elements intersecting the view get a render node.
  const shownPlaceholders = new Map();
  const shownGhosts = new Map();
  let visibleEntries = [];
  let movingKey;
  function viewRect(margin = 0) {
    const halfWidth = width / 2 / camera.zoom;
    const halfHeight = height / 2 / camera.zoom;
    const { x, y } = camera;
    return { left: x - halfWidth - margin, right: x + halfWidth + margin, top: y - halfHeight - margin, bottom: y + halfHeight + margin };
  }
  const intersects = (rect, box) => box.right > rect.left && box.left < rect.right && box.bottom > rect.top && box.top < rect.bottom;
  function cull() {
    const rect = viewRect();
    for (const element of placedElements) {
      const key = refKey(element.ref);
      const shape = estateFootprintShape(element.x, element.y, element.w, element.h);
      const visible = key !== movingKey && intersects(rect, shape.box);
      const node = shownPlaceholders.get(key);
      if (visible && !node) {
        const label = element.label ?? estateTypeName(element.type, element.level);
        const next = pool.acquire(element.type, element.w, element.h, label, { dir: element.dir ?? 0 });
        next.position.set(shape.top.x, shape.top.y);
        shownPlaceholders.set(key, next);
      } else if (!visible && node) {
        pool.release(node);
        shownPlaceholders.delete(key);
      }
    }
    for (const ghost of ghosts) {
      const shape = estateFootprintShape(ghost.x, ghost.y, ghost.w, ghost.h);
      const visible = intersects(rect, shape.box);
      const node = shownGhosts.get(ghost.index);
      if (visible && !node) {
        const next = ghostPool.acquire(ghost.type, ghost.w, ghost.h, estateTypeName(ghost.type),
          { ghost: true, dir: ghost.dir ?? 0 });
        next.position.set(shape.top.x, shape.top.y);
        shownGhosts.set(ghost.index, next);
      } else if (!visible && node) {
        ghostPool.release(node);
        shownGhosts.delete(ghost.index);
      }
    }
    const preload = viewRect(estateHalfWidth * 6);
    visibleEntries = [];
    visibleManagerSites.clear();
    for (const entry of entries) {
      const visible = intersects(rect, entry.cull);
      entry.art.visible = visible;
      entry.plaque.visible = intersects(rect, entry.bounds);
      if (entry.block) entry.block.visible = intersects(rect, entry.bounds);
      if (visible) visibleEntries.push(entry);
      else entry.pause();
      if (intersects(preload, entry.cull)) {
        visibleManagerSites.add(entry.id);
        entry.loadArt();
      }
    }
    if (day) for (const entry of visibleEntries) entry.managerSite.liveScene?.setDaylight(day);
  }
  function applyCamera() {
    clampEstateCamera(camera, side, width, height);
    mapLayer.scale.set(camera.zoom);
    mapLayer.position.set(width / 2 - camera.x * camera.zoom, height / 2 - camera.y * camera.zoom);
    cull();
    const visible = viewRect();
    // Flights cross the whole map box; only birds meeting the visible rectangle are drawn.
    atmosphere.setMap(mapBox, visible);
    weather?.setShadowView({ left: visible.left - mapBox.left, right: visible.right - mapBox.left,
      top: visible.top - mapBox.top, bottom: visible.bottom - mapBox.top });
    markDirty();
  }
  function zoomAt(zoom, from, to = from) {
    const at = screenToMap(from);
    camera.zoom = Math.max(limits.min, Math.min(limits.max, zoom));
    camera.x = at.x - (to.x - width / 2) / camera.zoom;
    camera.y = at.y - (to.y - height / 2) / camera.zoom;
    applyCamera();
  }

  // Placement overlay: the selected footprint snaps to cells, green where it fits and red where not.
  let placementNodes = [];
  const placementDir = (placement) => placement.dir ?? 0;
  const placementSize = (placement) => orientedFootprint(placement.type, placementDir(placement)) ?? [1, 1];
  function placementCells(placement) {
    if (placement.cells) return placement.cells;
    return [[placement.x, placement.y]];
  }
  function refreshPlacement() {
    const placement = view.placement;
    for (const node of placementNodes) placementPool.release(node);
    placementNodes = [];
    placementMarks.clear();
    movingKey = placement?.mode === 'move' ? refKey(placement.ref) : undefined;
    for (const entry of entries) {
      const moving = placement?.mode === 'move' && placement.ref.group === 'building' && placement.ref.id === entry.id;
      const { x, y, dir = 0 } = moving ? placement : { ...entry.element, dir: entry.element.dir ?? 0 };
      const { position } = entry;
      if (position.x !== x || position.y !== y || position.dir !== dir) entry.place(x, y, dir);
    }
    if (placement) {
      const dir = placementDir(placement);
      const [w, h] = placementSize(placement);
      const seen = new Set();
      for (const [x, y] of placementCells(placement)) {
        const key = cellKey(x, y);
        const valid = !seen.has(key) && canPlace(world, placement.type, x, y, placement.ref ?? null, dir);
        seen.add(key);
        drawFootprintMark(placementMarks, x, y, w, h, valid);
        if (placement.ref?.group === 'building') continue;
        const node = placementPool.acquire(placement.type, w, h,
          placement.label ?? estateTypeName(placement.type, placement.level), { dir });
        const top = estateCellToMap(x, y);
        node.position.set(top.x, top.y);
        node.alpha = 0.85;
        placementNodes.push(node);
      }
    }
    // cull() hides the picked-up element's own node and restores it once the move ends.
    cull();
    markDirty();
  }

  function elementAt(point) {
    const cell = screenToCell(point);
    if (insideMap(cell.x, cell.y)) {
      const element = occupancy.get(cellKey(cell.x, cell.y));
      if (element) return element;
    }
    // A building model overhangs the cells behind its footprint; its hit area covers the model.
    const at = screenToMap(point);
    let nearest;
    for (const entry of entries) {
      if (entry.hitShape?.contains(at.x, at.y) && (!nearest || entry.art.zIndex > nearest.art.zIndex)) nearest = entry;
    }
    if (nearest) return nearest.element;
    return undefined;
  }
  function insidePlacement(placement, cell) {
    const [w, h] = placementSize(placement);
    return placementCells(placement).some(([x, y]) => cell.x >= x && cell.x < x + w && cell.y >= y && cell.y < y + h);
  }
  function movePlacementTo(placement, x, y) {
    const [w, h] = placementSize(placement);
    const nextX = Math.max(0, Math.min(side - w, x));
    const nextY = Math.max(0, Math.min(side - h, y));
    if (nextX === placement.x && nextY === placement.y) return;
    placement.x = nextX;
    placement.y = nextY;
    // A drag or tap drop sets the base that later turns start from.
    placement.base = { x: nextX, y: nextY, dir: placement.dir ?? 0 };
    refreshPlacement();
  }
  function paintCell(placement, cell) {
    if (!insideMap(cell.x, cell.y)) return;
    if (placement.cells.some(([x, y]) => x === cell.x && y === cell.y)) return;
    placement.cells.push([cell.x, cell.y]);
    refreshPlacement();
  }
  function tapPlacement(placement, cell) {
    if (placement.cells) {
      const index = placement.cells.findIndex(([x, y]) => x === cell.x && y === cell.y);
      if (index >= 0) placement.cells.splice(index, 1);
      else if (insideMap(cell.x, cell.y)) placement.cells.push([cell.x, cell.y]);
      refreshPlacement();
      return;
    }
    const [w, h] = placementSize(placement);
    movePlacementTo(placement, cell.x - Math.floor((w - 1) / 2), cell.y - Math.floor((h - 1) / 2));
  }

  function tapAt(point) {
    const element = elementAt(point);
    if (element) {
      const { ref } = element;
      if (ref.group === 'building') onOpen(ref.id);
      else if (ref.group === 'facility' || ref.group === 'station') onOpenProduction?.(ref.kind, ref.index);
      else if (ref.group === 'house') onOpenHouse?.(ref.index);
      return;
    }
    const cell = screenToCell(point);
    const ghost = insideMap(cell.x, cell.y) && ghostCells.get(cellKey(cell.x, cell.y));
    if (ghost) onOpenGhost?.(ghost.index);
  }

  // Gestures: one finger pans (or drags the selected item), two fingers pinch, a long press picks up
  // the element under the finger. Building hotspots keep their own taps outside placement mode.
  const pointers = new Map();
  const suppressTaps = new Set();
  let gesture;
  let wheelEvent;
  let lastUpdate;
  const localPoint = (event) => parent.toLocal(event.global);
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const midpoint = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

  function longPress() {
    if (!gesture || gesture.moved || gesture.pinch || gesture.onGuide || parent.destroyed || isBlocked() ||
      view.placement) return;
    const element = elementAt(gesture.start);
    if (!element) return;
    const cell = screenToCell(gesture.start);
    const placement = { mode: 'move', type: element.type, ref: element.ref, x: element.x, y: element.y,
      dir: element.dir ?? 0, label: element.label, level: element.level };
    placement.base = { x: element.x, y: element.y, dir: placement.dir };
    view.placement = placement;
    gesture.longPressed = true;
    gesture.mode = 'item';
    gesture.grab = [cell.x - element.x, cell.y - element.y];
    refreshPlacement();
    onPlacementStart?.(placement);
  }
  // Drags the held item or extends the road stroke to the cell under the finger.
  function followFinger(position) {
    const placement = view.placement;
    if (gesture.mode === 'item' && placement) {
      const cell = screenToCell(position);
      movePlacementTo(placement, cell.x - gesture.grab[0], cell.y - gesture.grab[1]);
    } else if (gesture.mode === 'paint' && placement?.cells) paintCell(placement, screenToCell(position));
  }

  parent.on('pointerdown', (event) => {
    if (isBlocked() || event.button !== 0 || pointers.has(event.pointerId)) return;
    const position = localPoint(event);
    if (pointers.size) {
      const first = [...pointers.values()][0];
      if (pointers.size > 1 || event.pointerType !== 'touch' || first.type !== 'touch' || !gesture) return;
      pointers.set(event.pointerId, { type: event.pointerType, position });
      gesture.pinch = true;
      clearTimeout(gesture.timer);
      return;
    }
    if (!event.isPrimary) return;
    pointers.set(event.pointerId, { type: event.pointerType, position });
    markGesture(true);
    const placement = view.placement;
    const cell = screenToCell(position);
    gesture = { id: event.pointerId, start: position, last: position, moved: false, longPressed: false,
      pinch: false, mode: 'pan', onGuide: Boolean(event.target?.estateGuide) };
    if (placement) {
      if (placement.cells && placement.cells.some(([x, y]) => x === cell.x && y === cell.y)) gesture.mode = 'paint';
      else if (!placement.cells && insidePlacement(placement, cell)) {
        gesture.mode = 'item';
        gesture.grab = [cell.x - placement.x, cell.y - placement.y];
      }
    } else gesture.timer = setTimeout(longPress, longPressMs);
  });

  parent.on('globalpointermove', (event) => {
    const pointer = pointers.get(event.pointerId);
    if (!pointer || !gesture) return;
    const position = localPoint(event);
    const previous = pointer.position;
    pointer.position = position;
    if (pointers.size > 1) {
      const [first, second] = pointers.values();
      const other = pointer === first ? second : first;
      const before = Math.max(1, distance(previous, other.position));
      const after = Math.max(1, distance(position, other.position));
      zoomAt(camera.zoom * after / before, midpoint(previous, other.position), midpoint(position, other.position));
      return;
    }
    if (event.pointerId !== gesture.id) return;
    if (!gesture.moved && !gesture.longPressed && distance(position, gesture.start) <= dragThreshold) return;
    if (!gesture.moved) clearTimeout(gesture.timer);
    gesture.moved = true;
    if (gesture.mode === 'item' || gesture.mode === 'paint') followFinger(position);
    else {
      camera.x -= (position.x - gesture.last.x) / camera.zoom;
      camera.y -= (position.y - gesture.last.y) / camera.zoom;
      applyCamera();
    }
    gesture.last = position;
  });

  function end(event, cancelled = false) {
    if (!pointers.has(event.pointerId)) return;
    pointers.delete(event.pointerId);
    suppressTaps.add(event.pointerId);
    queueMicrotask(() => suppressTaps.delete(event.pointerId));
    if (pointers.size) return;
    markGesture(false);
    const current = gesture;
    gesture = undefined;
    if (!current) return;
    clearTimeout(current.timer);
    const placement = view.placement;
    const tapped = !cancelled && !current.moved && !current.longPressed && !current.pinch && event.pointerId === current.id;
    // Building hotspots and the task guide handle their own taps outside placement mode.
    const ownTap = tapped && (placement || event.target === parent);
    if (!ownTap) {
      if (tapped) suppressTaps.delete(event.pointerId);
      markDirty();
      return;
    }
    const point = localPoint(event);
    queueMicrotask(() => {
      if (parent.destroyed || isBlocked()) return;
      if (placement) tapPlacement(placement, screenToCell(point));
      else tapAt(point);
    });
    markDirty();
  }
  parent.on('pointerup', (event) => end(event));
  parent.on('pointerupoutside', (event) => end(event, true));
  parent.on('pointercancel', (event) => end(event, true));
  parent.on('pointertapcapture', (event) => {
    if (pointers.size || suppressTaps.has(event.pointerId)) event.stopPropagation();
  });
  parent.on('wheel', (event) => {
    event.stopPropagation();
    wheelEvent = event.nativeEvent;
    if (isBlocked() || pointers.size || !event.deltaY) return;
    const unitStep = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? height : 1;
    const factor = Math.exp(-Math.max(-180, Math.min(180, event.deltaY * unitStep)) * 0.0025);
    zoomAt(camera.zoom * factor, localPoint(event));
  });
  // Pixi's listener is passive for wheel and does not forward native pointer cancellation.
  function preventWheel(event) {
    if (event !== wheelEvent) return;
    event.preventDefault();
    wheelEvent = undefined;
  }
  function cancelAll() {
    if (!pointers.size) return;
    pointers.clear();
    clearTimeout(gesture?.timer);
    gesture = undefined;
    markGesture(false);
    markDirty();
  }
  function cancelPointer(event) {
    if (pointers.has(event.pointerId)) end(event, true);
  }
  window.addEventListener('wheel', preventWheel, { passive: false });
  window.addEventListener('pointercancel', cancelPointer);
  window.addEventListener('blur', cancelAll);
  parent.once('destroyed', () => {
    window.removeEventListener('wheel', preventWheel);
    window.removeEventListener('pointercancel', cancelPointer);
    window.removeEventListener('blur', cancelAll);
    clearTimeout(gesture?.timer);
    if (pointers.size) markGesture(false);
  });

  // While an item or road stroke is dragged near a screen edge, the camera pans toward that edge.
  function edgePan(now) {
    const dt = lastUpdate === undefined ? 0 : Math.min(0.05, (now - lastUpdate) / 1000);
    lastUpdate = now;
    if (!gesture || pointers.size !== 1 || !view.placement || (gesture.mode !== 'item' && gesture.mode !== 'paint') || !dt) {
      return false;
    }
    const { x, y } = gesture.last;
    const top = hudBottom;
    const bottom = height - bottomInset;
    const push = (distanceToEdge) => Math.max(0, Math.min(1, 1 - distanceToEdge / edgePanZone));
    const vx = push(x) * -1 + push(width - x);
    const vy = push(y - top) * -1 + push(bottom - y);
    if (!vx && !vy) return false;
    camera.x += vx * edgePanMapPerSecond * dt / camera.zoom;
    camera.y += vy * edgePanMapPerSecond * dt / camera.zoom;
    applyCamera();
    followFinger(gesture.last);
    return true;
  }

  applyCamera();
  if (view.placement) refreshPlacement();
  refreshGroundLight();

  return {
    height,
    parkAtmosphere() { return atmosphere.park(); },
    parkWeather() { return weather?.park(); },
    parkLiveScenes() {
      const retained = new Map();
      for (const [id, scene] of liveScenes) retained.set(id, scene.park());
      liveScenes.clear();
      return retained;
    },
    pauseAnimations() {
      atmosphere.pause();
      weather?.pause();
      for (const entry of visibleEntries) entry.pause();
    },
    // Screen-space bounds of a building with its nameplate (and the task guide for 'tasks').
    siteBounds(id) {
      const entry = entries.find((candidate) => candidate.id === id);
      if (!entry) return undefined;
      const box = { ...entry.bounds };
      if (id === 'tasks' && guideBounds) {
        box.left = Math.min(box.left, guideBounds.left);
        box.right = Math.max(box.right, guideBounds.right);
        box.top = Math.min(box.top, guideBounds.top);
      }
      const result = { left: toScreenX(box.left), top: toScreenY(box.top), right: toScreenX(box.right), bottom: toScreenY(box.bottom) };
      // Keep the part under the read-only HUD from counting as the entry.
      result.top = Math.max(result.top, Math.min(hudBottom, result.bottom));
      return result;
    },
    // Re-applies the current placement state (after the page changes it, e.g. a turn).
    refreshPlacement,
    update(now, atmosphereActive = false, buildingsActive = true) {
      const time = now / 1000;
      let animated = edgePan(now);
      const tick = Math.floor(time * 10);
      if (buildingsActive && dayTick !== tick) {
        const worldTime = time + dayTimeOffset;
        day = estateDayAt(worldTime);
        day.cycleIndex = Math.floor(worldTime / estateDaySeconds);
        day.strength *= 1 - 0.72 * (weatherSession?.rain ?? 0);
        dayTick = tick;
        const tint = terrainColor.setValue(day.terrainTint).toNumber();
        if (grass.tint !== tint) {
          grass.tint = tint;
          animated = true;
        }
        if (atmosphere.setDaylight(Math.min(1, day.strength * 1.8))) animated = true;
        if (groundLight?.setDaylight(day)) groundLightPending = true;
        for (const entry of visibleEntries) {
          if (entry.managerSite.liveScene?.setDaylight(day)) animated = true;
        }
        if (nightGround?.update(entries, day)) animated = true;
      }
      if (groundLightPending) {
        groundLightPending = false;
        refreshGroundLight();
      }
      if (atmosphere.update(now, atmosphereActive)) animated = true;
      if (weather?.update(now, atmosphereActive, day)) animated = true;
      if (buildingsActive) {
        if (atmosphereActive && roaming?.update(time, visibleManagerSites)) animated = true;
        for (const entry of visibleEntries) {
          if (entry.update(time, now, roaming?.getMinePhase, roaming?.getLivestockHerd)) animated = true;
        }
      } else for (const entry of visibleEntries) entry.pause();
      return animated;
    },
  };
}
