import { Color, Container, Graphics, Sprite, Text } from 'pixi.js';
import inkVisuals from '../content/estate-ink-visuals.json' with { type: 'json' };
import groundCasters from '../content/estate-ground-casters.json' with { type: 'json' };
import { mountEstateAtmosphere } from './estate-atmosphere.js';
import { mountEstateGroundLight } from './estate-ground-light.js';
import { estateDayAt } from './estate-day-cycle.js';
import { mountEstateNightGround } from './estate-night-ground.js';
import { mountEstateStreetLamps } from './estate-street-lamps.js';
import { estateMineCycleSeconds } from './estate-mine-cycle.js';
import { mountEstateWeather } from './estate-weather.js';
import { estateManagerAssetPaths, mountEstateManagerRoaming } from './estate-manager-roaming.js';
import {
  estateLiveArtBounds, estateLiveArtUnit, estateLiveBuildingAssetPaths, estateLiveViewportPadding, estateModelKey,
  mountEstateLiveScene, unloadEstateLiveSource,
} from './estate-live-scene.js';
import { estateLiveMotionAssetPaths, mountEstateLiveMotion } from './estate-live-motion.js';
import { assetUrl, reportAssetLoadFailure } from './asset-url.js';

const estateAssetPath = (name) => `art/estate/${name}.webp`;
export const estateAssetUrl = (name) => assetUrl(estateAssetPath(name));
export const estateMapAspect = 2.36;
const buildingArtWidth = 536;
const buildingArtHeight = 320;
const signWidthRatio = 0.224;
const taskGuideArrowHeight = 3;
const smokeLeadSeconds = 2;
const smokeHoldSeconds = 2;
const smokeFadeSeconds = 1.35;
const streetLampsKey = Symbol('estate-street-lamps');

function cycle(time, period) {
  return (time % period) / period;
}

function workshopSmokeLevel(clock, shift) {
  if (!shift) return 0;
  const rate = clock.rate ?? 1;
  const fadeInAt = shift.start - smokeLeadSeconds * rate;
  const fadeOutAt = Math.max(shift.end, shift.homeAt) + smokeHoldSeconds * rate;
  const fade = smokeFadeSeconds * rate;
  const level = Math.max(0, Math.min(1, (clock.second - fadeInAt) / fade, (fadeOutAt + fade - clock.second) / fade));
  return level * level * (3 - 2 * level);
}

// Centers use map-width units on both axes. Registrations use the 536 × 320 art coordinate system.
const sites = [
  { id: 'operations', label: '经营', center: [0.7621, 0.3134], widthRatio: 0.38, motionPeriod: 2.7 },
  { id: 'tasks', label: '任务', center: [0.2131, 0.3063], widthRatio: 0.2, motionPeriod: 3.4 },

  { id: 'livestock', label: '畜牧', center: [0.1947, 0.6626], widthRatio: 0.37, motionPeriod: 2.8 },
  { id: 'field', label: '田地', center: [0.7484, 0.7758], widthRatio: 0.408, motionPeriod: 3.5 },

  { id: 'fish', label: '鱼塘', center: [0.6584, 1.2769],
    widthRatio: 0.504, motionPeriod: 1.4, signLift: 28, hitInsetLeft: 20 / 517 },
  { id: 'mine', label: '矿洞', center: [0.2262, 1.385], widthRatio: 0.38, motionPeriod: estateMineCycleSeconds },

  { id: 'processing', label: '料坊', center: [0.6515, 1.6266], widthRatio: 0.37, motionPeriod: 8 },
  { id: 'refining', label: '工房', center: [0.2226, 1.7611], widthRatio: 0.34, smokePhase: 1.1 },

  { id: 'research', label: '研发', center: [0.2596, 2.1034], widthRatio: 0.344 },
  { id: 'warehouse', label: '仓库', center: [0.7205, 1.94], widthRatio: 0.37, motionPeriod: 6.7 },
  { id: 'merchant', label: '行脚商', center: [0.4923, 0.504], widthRatio: 0.198 },
  { id: 'orders', label: '订单中心', center: [0.5017, 0.9955], widthRatio: 0.258, motionPeriod: 3.8 },
];

// Every asset the map can request (build-time manifest check).
export function estateMapAssetPaths() {
  return ['background', 'sign'].map(estateAssetPath).concat(
    estateManagerAssetPaths(), estateLiveBuildingAssetPaths(), estateLiveMotionAssetPaths(),
  );
}

// Evicts the GLBs of failed opening tasks (`model:<path>` keys) so a retry requests them again.
export function releaseEstateModels(keys) {
  const prefix = estateModelKey('');
  return Promise.all([...keys].filter((key) => key.startsWith(prefix))
    .map((key) => unloadEstateLiveSource(assetUrl(key.slice(prefix.length)))));
}

export function getEstateLayout() {
  return sites.map(({ id, label, center, widthRatio }) => ({ id, label, center: [...center], widthRatio }));
}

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

function taskGuide(parent, name, width, height, buildingTop, signBottom, hudBottom, focused) {
  const span = Math.min(160, Math.round(width * 0.4));
  const margin = 4;
  const center = Math.max(margin + span / 2, Math.min(width - margin - span / 2, parent.x));
  const aboveTop = buildingTop - taskGuideArrowHeight - height;
  const below = aboveTop < hudBottom;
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
    text: `任务 · ${name}`,
    style: {
      fontFamily: 'system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',
      fontSize: Math.max(12, Math.min(15, Math.round(width * 0.036))), fontWeight: '800', fill: 0x412918,
    },
  }));
  caption.anchor.set(0.5);
  caption.y = height / 2;
  const fit = Math.min(1, (span - 12) / caption.width);
  caption.scale.set(fit);
  return { left: center - span / 2, right: center + span / 2, top, bottom: top + height };
}

// The site whose sign is hovered by the mouse; kept across map rebuilds.
let hoveredSite = null;

export function mountEstateMap(parent, {
  width, insetTop, onOpen, bind, markDirty, getImage, loadImage, loadAtmosphereImage = loadImage,
  researchReady, ordersReady, returnGiftSites, guideTaskName, focusedIndex, layoutOverrides, retainedAtmosphere,
  weatherSession, getWeatherCloud, retainedWeather,
  merchantUnlocked = true, lightingEnabled = false,
  managerGenders, live3dEnabled = false, retainedLiveScenes, retainedRoaming,
  renderer, renderScale, retainedLighting, freezeLighting,
  estateClock, sessionSeed, openingLoads,
}) {
  const height = Math.round(width * estateMapAspect);
  const preload = width * 0.22;
  const signWidth = Math.round(width * signWidthRatio);
  const signHeight = signWidth * 110 / 516;
  const signGap = Math.max(2, Math.round(width * 0.009));
  const useGameLayout = Boolean(managerGenders) && !layoutOverrides;
  const liveScenes = new Map();
  let groundLightPending = true;
  let nightGroundPending = true;
  let day = freezeLighting ? retainedLighting?.day : undefined;
  let dayTick = -1;
  let rainwear = retainedLighting?.rainwear ?? false;
  let castGroundShadows = freezeLighting ? retainedLighting?.castGroundShadows ?? true : true;
  const terrainColor = new Color();
  const labelSize = Math.max(13, Math.min(23, Math.round(signHeight * 0.76)));
  const guideHeight = Math.max(18, Math.min(20, Math.round(width * 0.05)));
  // The coin display ends 48px below the top safe inset.
  const hudBottom = insetTop === undefined ? 0 : insetTop + 50;
  function applyTexture(url, mount) {
    const cached = getImage?.(url);
    // A rebuild can render before a resolved promise's continuation runs.
    if (cached) mount(cached);
    else loadImage(url).then(mount);
  }
  function applyImage(name, mount) {
    applyTexture(estateAssetUrl(name), mount);
  }
  const backgroundLayer = parent.addChild(new Container({ label: 'estate-background-layer' }));
  const groundLightLayer = parent.addChild(new Container({ label: 'estate-ground-light-layer', eventMode: 'none' }));
  const buildingLayer = parent.addChild(new Container({ label: 'estate-building-layer' }));
  const streetLampLayer = useGameLayout && live3dEnabled && renderer &&
    parent.addChild(new Container({ label: 'estate-road-furniture', eventMode: 'none' }));
  const signLayer = parent.addChild(new Container({ label: 'estate-sign-layer' }));
  const controlLayer = parent.addChild(new Container({ label: 'estate-control-layer' }));
  const weatherShadowLayer = parent.addChild(new Container({ label: 'estate-weather-shadow-layer' }));
  weatherShadowLayer.eventMode = 'none';
  weatherShadowLayer.interactiveChildren = false;
  // Read-only birds cover the map's buildings, nameplates, and task guides.
  // The map viewport still clips them; global HUD/navigation/modals are siblings
  // mounted later by canvas-ui and remain above this entire map.
  let atmosphere;
  if (retainedAtmosphere?.matches(width, height)) atmosphere = retainedAtmosphere.attach(parent);
  else {
    retainedAtmosphere?.destroy();
    atmosphere = mountEstateAtmosphere(parent, { width, height, loadImage: loadAtmosphereImage, markDirty });
  }
  for (const layer of [backgroundLayer, buildingLayer, signLayer]) layer.eventMode = 'none';
  const background = backgroundLayer.addChild(emptySprite('estate-landscape', [0, 0]));
  applyImage('background', (texture) => {
    if (!texture || parent.destroyed) return;
    background.texture = texture;
    background.width = width;
    background.height = height;
    background.visible = true;
    markDirty();
  });

  // Cloud shadows cover buildings/plaques and remain below birds. Rain covers the map's
  // existing atmosphere but stays inside its scrolling mask, below global UI.
  let weather;
  if (weatherSession) {
    if (retainedWeather?.matches(width, height, weatherSession)) {
      weather = retainedWeather.attach(weatherShadowLayer, parent);
    } else {
      retainedWeather?.destroy();
      weather = mountEstateWeather(weatherShadowLayer, parent, {
        width, height, session: weatherSession, getCloudTexture: getWeatherCloud,
        loadAnimalImage: loadAtmosphereImage, markDirty,
      });
    }
  } else retainedWeather?.destroy();

  const groundLight = lightingEnabled && mountEstateGroundLight(groundLightLayer, width, height);
  const nightGround = useGameLayout && live3dEnabled && mountEstateNightGround(groundLightLayer);
  if (nightGround) parent.once('destroyed', () => nightGround.destroy());
  let streetLamps;
  if (streetLampLayer) {
    const options = { width, renderer, renderScale };
    streetLamps = retainedLiveScenes?.get(streetLampsKey)?.attach(groundLightLayer, streetLampLayer, options) ??
      mountEstateStreetLamps(groundLightLayer, streetLampLayer, options);
    retainedLiveScenes?.delete(streetLampsKey);
    parent.once('destroyed', () => streetLamps?.destroy());
  }

  const entries = sites.map((site, index) => {
    const { id, label, hitInsetLeft = 0, signLift = 0 } = site;
    const override = layoutOverrides?.[id];
    const [centerX, centerY] = override?.center ?? site.center;
    const widthRatio = override?.widthRatio ?? site.widthRatio;
    const { footprint, signAnchorX = (footprint[0] + footprint[2]) / 2 } = inkVisuals[id];
    const [artLeft, , artRight, artBottom] = footprint;
    const variant = id === 'merchant' && !merchantUnlocked ? 'merchant-closed' : id;
    const [modelLeft, modelTop, modelRight, modelBottom] = estateLiveArtBounds(variant) ?? footprint;
    const unit = useGameLayout ? estateLiveArtUnit(variant, width) : width * widthRatio / (artRight - artLeft);
    const siteWidth = (artRight - artLeft) * unit;
    const mapCenterX = Math.round(width * centerX);
    const edgeMargin = Math.round(width * 0.01);
    // At the shared scale, keep the outside buildings inside the map without shrinking them.
    const minX = Math.ceil(edgeMargin + (buildingArtWidth / 2 - modelLeft) * unit);
    const maxX = Math.floor(width - edgeMargin - (modelRight - buildingArtWidth / 2) * unit);
    const x = useGameLayout ? Math.max(minX, Math.min(maxX, mapCenterX)) : mapCenterX;
    const y = Math.round(width * centerY);
    const buildingSize = buildingArtWidth * unit;
    const signTop = (artBottom - buildingArtHeight / 2 - signLift) * unit + signGap;
    const buildingTop = y + (modelTop - buildingArtHeight / 2) * unit;
    const buildingLeft = x - buildingSize / 2 + modelLeft * unit + hitInsetLeft * siteWidth;
    const buildingRight = x - buildingSize / 2 + modelRight * unit;
    const buildingBottom = y + (modelBottom - buildingArtHeight / 2) * unit;
    const signBottom = y + signTop + signHeight;
    const art = new Container({ label: `estate-scene-${id}` });
    art.position.set(x, y);
    art.visible = false;
    buildingLayer.addChild(art);
    const plaque = new Container({ label: `estate-nameplate-${id}` });
    const plaqueX = Math.round(x - buildingSize / 2 + signAnchorX * unit);
    plaque.position.set(plaqueX, y);
    plaque.visible = false;
    signLayer.addChild(plaque);

    const modelStatus = new Text({ text: '', style: {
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
    let managerFailed = false;
    // A retried part that loads hides its failure text once no other part of the site has failed.
    function clearRecoveredStatus() {
      if (!modelStatus.visible || !liveScene?.ready || liveMotion?.failed || managerFailed) return;
      modelStatus.visible = false;
      markDirty();
    }
    let smokeLevel = useGameLayout ? retainedLighting?.workshopSmoke?.[id] ?? 0 : 1;
    function mountMotion() {
      if (!liveScene?.ready || liveMotion) return;
      // The opening waits for visible mine and livestock parts; their loads are opening tasks.
      const opening = (id === 'mine' || id === 'livestock') && art.visible && openingLoads?.active
        ? openingLoads : undefined;
      const scene = liveScene;
      liveMotion = liveScene.motion ?? mountEstateLiveMotion({ id, variant, root: liveScene.root,
        loadModel: (path) => scene.loadModel(path), markDirty: scene.invalidate,
        trackModel: opening && ((path, install) => scene.loadTrackedModel(path, undefined, opening, install)),
        onError: scene.onMotionError, onReady: scene.onMotionReady,
      });
      if (renderer) liveScene.motion = liveMotion;
      liveMotion.setSmokeLevel(smokeLevel);
      if (liveMotion.failed) showModelStatus(`${label}动件加载失败`);
    }
    if (live3dEnabled) {
      const options = {
        id: variant, unit, markDirty, assetUrl, renderer, renderScale, openingLoads,
        onMotionError: (error) => showPartError('动件', error),
        onMotionReady: clearRecoveredStatus,
        onReady() {
          if (day) liveScene?.setDaylight(day);
          modelStatus.visible = false;
          groundLightPending = true;
          nightGroundPending = true;
          mountMotion();
        },
        onError(error) {
          showModelStatus(`${label}模型加载失败`);
          console.error(`庄园 ${id} 模型加载失败`, error);
        },
      };
      liveScene = retainedLiveScenes?.get(variant)?.attach(art, options) ?? mountEstateLiveScene(art, options);
      retainedLiveScenes?.delete(variant);
      liveScenes.set(variant, liveScene);
      mountMotion();
      if (!renderer) parent.once('destroyed', () => liveMotion?.destroy());
    }
    art.addChild(modelStatus);
    const sign = plaque.addChild(emptySprite(`estate-sign-${id}`));
    sign.y = signTop + signHeight / 2;
    const text = new Text({
      text: label,
      style: {
        fontFamily: 'system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',
        fontSize: labelSize, fontWeight: '800', fill: 0x412918,
        stroke: { color: 0xffedc1, width: 1.5 },
      },
    });
    text.anchor.set(0.5);
    text.y = sign.y;
    plaque.addChild(text);

    if (id === 'orders') text.scale.set(Math.min(1, Math.max(1, signWidth - 10) / Math.max(1, text.width)));

    if (returnGiftSites?.has(id) || (id === 'research' && researchReady) || (id === 'orders' && ordersReady)) {
      const marker = new Graphics().circle(signWidth / 2 - 7, signTop + 7, 5)
        .fill(0xd85b37).stroke({ color: 0xfff1cf, width: 1.5 });
      plaque.addChild(marker);
    }

    const focus = new Graphics().roundRect(-signWidth / 2 - 2, signTop - 2, signWidth + 4, signHeight + 4, 5)
      .stroke({ color: 0xfff0a9, width: 2 });
    focus.visible = index === focusedIndex;
    plaque.addChild(focus);

    const guide = id === 'tasks' && guideTaskName
      ? taskGuide(plaque, guideTaskName, width, guideHeight, buildingTop, signBottom, hudBottom, focus.visible) : undefined;
    const top = Math.min(buildingTop, guide?.top ?? buildingTop);
    const bottom = Math.max(signBottom, buildingBottom, guide?.bottom ?? signBottom);
    const left = Math.min(buildingLeft, plaqueX - signWidth / 2, guide?.left ?? buildingLeft);
    const right = Math.max(buildingRight, plaqueX + signWidth / 2, guide?.right ?? buildingRight);
    // Keep the part of the task board under the read-only coin display from opening a page.
    const hitTop = id === 'tasks' ? Math.min(y + signTop, Math.max(top, hudBottom)) : top;

    // The same canvas control covers the objective, building and nameplate, including
    // keyboard focus and the shared suppression of taps after a drag.
    const hotspot = new Container({ label: `estate-entry-${id}` });
    controlLayer.addChild(hotspot);
    bind(hotspot, left, hitTop, right - left, bottom - hitTop, () => onOpen(id));
    // The map is rebuilt when the world changes; a still pointer gets no new pointerover, so the
    // hovered site survives the rebuild and leaves on the next move outside its hit area.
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

    applyImage('sign', (texture) => {
      if (!texture || art.destroyed) return;
      fitSprite(sign, texture, signWidth, signHeight);
      text.style.stroke = undefined;
      markDirty();
    });

    function update(time, now, clockSample, roaming) {
      const motionTime = time + index * 0.73;
      const basePhase = site.motionPeriod ? cycle(motionTime, site.motionPeriod) : 0;
      const phase = id === 'mine' && roaming ? roaming.getMinePhase(clockSample, basePhase) : basePhase;
      const animated = id === 'processing' && liveScene?.update(phase);
      const herd = id === 'livestock' ? roaming?.getLivestockHerd(clockSample) : undefined;
      return liveMotion?.update(time + (site.smokePhase ?? 0), phase, now, herd) || animated;
    }

    let artRequested = false;
    function loadArt() {
      // A visible building's model is an opening task while the opening screen shows.
      const track = art.visible && Boolean(openingLoads?.active);
      if (artRequested) {
        if (track) liveScene?.load(true);
        return;
      }
      artRequested = true;
      if (liveScene?.ready || liveScene?.failed) return;
      showModelStatus(liveScene ? `${label}模型加载中` : '当前设备不支持庄园 3D');
      liveScene?.load(track);
    }

    // Reloads this site's parts whose failed GLB tasks are being retried.
    function retryModels(keys) {
      if (liveScene?.failed && keys.has(estateModelKey(liveScene.modelPath))) {
        showModelStatus(`${label}模型加载中`);
        liveScene.retry(art.visible);
        return;
      }
      if (liveMotion?.failed && liveMotion.paths.some((path) => keys.has(estateModelKey(path)))) {
        liveMotion.destroy();
        if (liveScene.motion === liveMotion) liveScene.motion = undefined;
        liveMotion = undefined;
        mountMotion();
      }
    }

    const liveHalfHeight = (buildingArtHeight / 2 + estateLiveViewportPadding) * unit;
    const liveCenterY = y + (renderer ? (liveScene?.offsetY ?? 0) * unit : 0);
    const shadow = lightingEnabled && (liveScene?.shadow ?? groundCasters[variant]);
    const groundLightInstance = shadow && liveScene && {
      cx: x, cy: y + liveScene.offsetY * unit, unit, meta: shadow,
    };
    return {
      id, art, plaque, top: Math.min(top, liveCenterY - liveHalfHeight), bottom: Math.max(bottom, liveCenterY + liveHalfHeight),
      loadArt, update, retryModels,
      get smokeLevel() { return smokeLevel; },
      setSmokeLevel(level) {
        if (smokeLevel === level) return;
        smokeLevel = level;
        liveMotion?.setSmokeLevel(level);
      },
      pause() { liveMotion?.pause(); },
      // A failed visible model also fails its opening task, which keeps the opening screen up
      // with its retry button; here a failure only stops waiting for a model that cannot arrive.
      get openingReady() {
        if (!liveScene || liveScene.failed) return true;
        if (!liveScene.ready) return false;
        return (id !== 'mine' && id !== 'livestock') || liveMotion?.ready || liveMotion?.failed;
      },
      get lightInstance() {
        return liveScene?.ready ? groundLightInstance : undefined;
      },
      managerSite: { x, y, unit, art, mapShiftX: x - mapCenterX, liveScene, openingLoads,
        onManagerError: (error) => {
          managerFailed = true;
          showPartError('管理员', error);
        },
        showManagerError: () => {
          managerFailed = true;
          showModelStatus(`${label}管理员加载失败`);
        },
        onManagerReady: () => {
          if (!managerFailed) return;
          managerFailed = false;
          clearRecoveredStatus();
        },
      },
      // The entry's own hit area in map coordinates.
      bounds: { left, top: hitTop, right, bottom },
    };
  });
  for (const scene of retainedLiveScenes?.values() ?? []) scene.destroy();
  retainedLiveScenes?.clear();

  const visibleEntries = [];
  // Within the preload distance but off-screen.
  const preloadEntries = [];
  const visibleManagerSites = new Set();
  const workshops = entries.filter(({ id }) => id === 'processing' || id === 'refining');
  let roaming;
  if (useGameLayout && live3dEnabled) {
    const managerSites = Object.fromEntries(entries.map(({ id, managerSite }) => [id, managerSite]));
    const options = { width, genders: managerGenders, sites: managerSites };
    roaming = retainedRoaming ?? mountEstateManagerRoaming({ sessionSeed });
    roaming.attach(options);
  } else retainedRoaming?.destroy();
  parent.once('destroyed', () => roaming?.destroy());
  parent.once('destroyed', () => {
    for (const scene of liveScenes.values()) scene.destroy();
  });
  if (groundLight) parent.once('destroyed', () => groundLight.destroy());

  function applyDaylight() {
    const tint = terrainColor.setValue(day.terrainTint).toNumber();
    let changed = background.tint !== tint;
    if (changed) background.tint = tint;
    if (atmosphere.setDaylight(Math.min(1, day.strength * 1.8))) changed = true;
    if (groundLight?.setDaylight(day, castGroundShadows)) groundLightPending = true;
    if (streetLamps?.setDaylight(day)) changed = true;
    for (const entry of visibleEntries) {
      if (entry.managerSite.liveScene?.setDaylight(day)) changed = true;
    }
    nightGroundPending = true;
    return changed;
  }

  function prepareBuildings(now, active) {
    const time = now / 1000;
    const clockSample = useGameLayout && (active || !day) ? estateClock.sample() : undefined;
    const lightTick = Math.floor(time * 10);
    const rain = weatherSession?.rain ?? 0;
    let changed = false;
    if (clockSample) {
      // Follow the rain layer's visibility boundary on the same frame.
      const nextCastGroundShadows = rain === 0;
      if (dayTick !== lightTick || castGroundShadows !== nextCastGroundShadows) {
        dayTick = lightTick;
        castGroundShadows = nextCastGroundShadows;
        day = estateDayAt(clockSample);
        day.strength *= 1 - 0.72 * rain;
        changed = applyDaylight();
      }
      // The schedule applies to offscreen workshops and models still loading.
      for (const entry of workshops) {
        const shift = roaming?.getShift(entry.id, clockSample);
        entry.setSmokeLevel(workshopSmokeLevel(clockSample, shift));
      }
    }
    if (active) {
      // Separate thresholds keep outfits stable as rain eases in and out.
      rainwear = rain >= (rainwear ? 0.09 : 0.17);
      if (roaming?.update(clockSample, visibleManagerSites, rainwear)) changed = true;
      for (const entry of visibleEntries) {
        if (entry.update(time, now, clockSample, roaming)) changed = true;
      }
    } else {
      for (const entry of visibleEntries) entry.pause();
      if (openingLoads?.active) roaming?.requestOpeningArt(visibleManagerSites);
    }
    return changed;
  }

  function refreshGroundLighting() {
    let changed = false;
    if (groundLightPending) {
      groundLightPending = false;
      if (groundLight) {
        const instances = entries.flatMap((entry) => entry.lightInstance ? [entry.lightInstance] : []);
        changed = groundLight.update(undefined, instances);
      }
    }
    if (nightGroundPending) {
      nightGroundPending = false;
      if (day && nightGround?.update(entries, day)) changed = true;
    }
    return changed;
  }

  // Rebuilt terrain and retained buildings share the same light sample while a dialog pauses it.
  if (day) applyDaylight();
  return {
    height,
    get openingReady() {
      return visibleEntries.every((entry) => entry.openingReady &&
        (!entry.managerSite.liveScene?.ready || roaming?.isReady(entry.id) !== false));
    },
    prepareBuildings,
    lightingSnapshot() {
      const workshopSmoke = Object.fromEntries(workshops.map(({ id, smokeLevel }) => [id, smokeLevel]));
      return { day, rainwear, castGroundShadows, workshopSmoke };
    },
    parkAtmosphere() { return atmosphere.park(); },
    parkWeather() { return weather?.park(); },
    parkRoaming() {
      const retained = roaming;
      roaming = undefined;
      return retained;
    },
    parkLiveScenes() {
      const retained = new Map();
      for (const [id, scene] of liveScenes) retained.set(id, scene.park());
      liveScenes.clear();
      if (streetLamps) {
        retained.set(streetLampsKey, streetLamps.park());
        streetLamps = undefined;
      }
      return retained;
    },
    pauseAnimations() {
      dayTick = -1;
      atmosphere.pause();
      weather?.pause();
      for (const entry of visibleEntries) entry.pause();
    },
    // Opening retry: the failed GLBs have left the Assets cache; their consumers load again.
    retryFailedModels(keys) {
      for (const entry of entries) entry.retryModels(keys);
      roaming?.retryFailed(keys);
    },
    siteBounds(id) {
      const bounds = entries.find((entry) => entry.id === id)?.bounds;
      return bounds && { ...bounds };
    },
    setViewport(scroll, viewportHeight) {
      atmosphere.setViewport(scroll, viewportHeight);
      weather?.setViewport(scroll, viewportHeight);
      streetLamps?.setViewport(scroll, viewportHeight);
      const viewportEnd = scroll + viewportHeight;
      visibleEntries.length = 0;
      preloadEntries.length = 0;
      visibleManagerSites.clear();
      for (const entry of entries) {
        const visible = entry.bottom > scroll && entry.top < viewportEnd;
        if (!visible && entry.art.visible) entry.pause();
        entry.art.visible = visible;
        entry.plaque.visible = visible;
        if (visible) visibleEntries.push(entry);
        if (entry.bottom > scroll - preload && entry.top < viewportEnd + preload) {
          visibleManagerSites.add(entry.id);
          if (!visible) preloadEntries.push(entry);
          entry.loadArt();
        } else entry.managerSite.liveScene?.releaseOutput();
      }
      if (day) for (const entry of visibleEntries) entry.managerSite.liveScene?.setDaylight(day);
    },
    renderLiveScenes() {
      refreshGroundLighting();
      for (const entry of visibleEntries) entry.managerSite.liveScene?.renderOutput();
      // Spread target allocation and first renders of approaching buildings over frames.
      const pending = preloadEntries.find((entry) => entry.managerSite.liveScene?.needsOutput);
      if (pending) {
        const { liveScene } = pending.managerSite;
        if (day) liveScene.setDaylight(day);
        liveScene.renderOutput();
      }
      streetLamps?.renderOutput();
    },
    invalidateLiveScenes() {
      for (const scene of liveScenes.values()) scene.invalidate();
      streetLamps?.invalidate();
    },
    update(now, atmosphereActive = false, buildingsActive = true) {
      let animated = prepareBuildings(now, buildingsActive);
      if (refreshGroundLighting()) animated = true;
      if (atmosphere.update(now, atmosphereActive)) animated = true;
      if (weather?.update(now, atmosphereActive, day)) animated = true;
      return animated;
    },
  };
}
