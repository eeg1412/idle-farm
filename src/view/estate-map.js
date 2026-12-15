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
import { estateSurpriseAssetPaths, mountEstateSurprise } from './estate-surprise.js';
import { estateManagerAssetPaths, mountEstateManagerRoaming, sampleShift } from './estate-manager-roaming.js';
import { mountEstateManagerWish } from './estate-manager-wish.js';
import {
  estateLiveArtBounds, estateLiveArtUnit, estateLiveBuildingAssetPaths, estateLiveViewportPadding, estateModelKey,
  mountEstateLiveScene, unloadEstateLiveSource,
} from './estate-live-scene.js';
import { estateLiveMotionAssetPaths, mountEstateLiveMotion } from './estate-live-motion.js';
import { assetUrl, reportAssetLoadFailure } from './asset-url.js';
import { localeTypography, t } from '../i18n/index.js';

const estateAssetPath = (name) => `art/estate/${name}.webp`;
export const estateAssetUrl = (name) => assetUrl(estateAssetPath(name));
// The established terrain and layout coordinates start 224 art pixels into the full map.
export const estateMapAspect = 2.36;
const landscapeArtWidth = 816;
const landscapeContentStart = 224;
const landscapeArtHeight = 2326;
const landscapeStrips = [
  { name: 'background', label: 'estate-landscape', start: landscapeContentStart, end: 2150 },
  // The first 48 rows blend the center strip into the extended southern terrain.
  { name: 'background-bottom', label: 'estate-landscape-bottom', start: 2102, end: landscapeArtHeight },
  // The last 32 rows blend the extended forest path into the center strip.
  { name: 'background-top', label: 'estate-landscape-top', start: 0, end: landscapeContentStart + 32 },
];
export const estateLandscapeAspect = landscapeArtHeight / landscapeArtWidth;
const buildingArtWidth = 536;
const buildingArtHeight = 320;
const signWidthRatio = 0.224;
const taskGuideArrowHeight = 3;
const smokeLeadSeconds = 2;
const smokeHoldSeconds = 2;
const smokeFadeSeconds = 1.35;
const civilDaySeconds = 24 * 60 * 60;
const fireflyTwilightSeconds = 20 * 60;
const streetLampsKey = Symbol('estate-street-lamps');

function cycle(time, period) {
  return (time % period) / period;
}

export function workshopSmokeLevel(clock, shift) {
  if (!shift) return 0;
  const rate = clock.rate ?? 1;
  const fadeInAt = shift.start - smokeLeadSeconds * rate;
  const fadeOutAt = Math.max(shift.end, shift.homeAt) + smokeHoldSeconds * rate;
  const fade = smokeFadeSeconds * rate;
  const level = Math.max(0, Math.min(1, (clock.second - fadeInAt) / fade, (fadeOutAt + fade - clock.second) / fade));
  return level * level * (3 - 2 * level);
}

function fireflyNightLevel({ second, sunrise, sunset, night }) {
  const nightEdgeSeconds = second >= sunset ? second - sunset : sunrise - second;
  const edge = Math.max(0, Math.min(1, nightEdgeSeconds / fireflyTwilightSeconds));
  return night * edge * edge * (3 - 2 * edge);
}

// Sign names come from estate.sites.<id> at mount time (siteLabel).
// Centers use map-width units on both axes. Registrations use the 536 × 320 art coordinate system.
const sites = [
  { id: 'operations', center: [0.7621, 0.3134], widthRatio: 0.38, motionPeriod: 2.7 },
  { id: 'tasks', center: [0.2131, 0.3063], widthRatio: 0.2, motionPeriod: 3.4 },

  { id: 'livestock', center: [0.1947, 0.6626], widthRatio: 0.37, motionPeriod: 2.8 },
  { id: 'field', center: [0.7484, 0.7758], widthRatio: 0.408, motionPeriod: 3.5 },

  { id: 'fish', center: [0.6584, 1.2769],
    widthRatio: 0.504, motionPeriod: 1.4, signLift: 83, hitInsetLeft: 20 / 517 },
  { id: 'mine', center: [0.2262, 1.385], widthRatio: 0.38, motionPeriod: estateMineCycleSeconds },

  { id: 'processing', center: [0.6515, 1.6266], widthRatio: 0.37, motionPeriod: 8 },
  { id: 'refining', center: [0.2226, 1.7611], widthRatio: 0.34, smokePhase: 1.1 },

  { id: 'research', center: [0.2596, 2.1034], widthRatio: 0.344 },
  { id: 'warehouse', center: [0.7205, 1.94], widthRatio: 0.37, motionPeriod: 6.7 },
  { id: 'merchant', center: [0.4923, 0.504], widthRatio: 0.198 },
  { id: 'orders', center: [0.5017, 0.9955], widthRatio: 0.258, motionPeriod: 3.8 },
];

const siteLabel = (id) => t(`estate.sites.${id}`);

// Every asset the map can request (build-time manifest check).
export function estateMapAssetPaths() {
  return [...landscapeStrips.map(({ name }) => name), 'sign'].map(estateAssetPath).concat(
    estateManagerAssetPaths(), estateLiveBuildingAssetPaths(), estateLiveMotionAssetPaths(), estateSurpriseAssetPaths(),
  );
}

// Evicts the GLBs of failed opening tasks (`model:<path>` keys) so a retry requests them again.
export function releaseEstateModels(keys) {
  const prefix = estateModelKey('');
  return Promise.all([...keys].filter((key) => key.startsWith(prefix))
    .map((key) => unloadEstateLiveSource(assetUrl(key.slice(prefix.length)))));
}

export function getEstateLayout() {
  return sites.map(({ id, center, widthRatio }) => ({ id, label: siteLabel(id), center: [...center], widthRatio }));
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

export function taskGuide(parent, name, width, height, buildingTop, signBottom, hudBottom, focused, fixedAbove = false) {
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

// The site whose sign is hovered by the mouse; kept across map rebuilds.
let hoveredSite = null;

export function mountEstateMap(parent, {
  width, insetTop, onOpen, bind, markDirty, getImage, loadImage, loadAtmosphereImage = loadImage,
  researchReady, ordersReady, merchantReady, returnGiftSites, guideTaskName, merchantGuide, focusedIndex, layoutOverrides, retainedAtmosphere,
  weatherSession, getWeatherCloud, retainedWeather,
  merchantUnlocked = true, lightingEnabled = false,
  managerGenders, live3dEnabled = false, retainedLiveScenes, retainedRoaming,
  renderer, renderScale, retainedLighting, freezeLighting,
  estateClock, sessionSeed, openingLoads, onManagerTap, managerWish, estateSurprise,
}) {
  const landscapeScale = width / landscapeArtWidth;
  const terrainTop = landscapeContentStart * landscapeScale;
  const terrainHeight = Math.round(width * estateMapAspect);
  const height = landscapeArtHeight * landscapeScale;
  const preload = width * 0.22;
  const signWidth = Math.round(width * signWidthRatio);
  const signHeight = signWidth * 110 / 516;
  const signGap = Math.max(2, Math.round(width * 0.009));
  const useGameLayout = Boolean(managerGenders) && !layoutOverrides;
  const liveScenes = new Map();
  let roaming;
  // Wish bubbles over idle managers outdoors; managerWish = { getWishes, getIcon, loadIcon }.
  let wish;
  parent.once('destroyed', () => {
    roaming?.destroy();
    for (const scene of liveScenes.values()) scene.destroy();
  });
  let groundLightPending = true;
  let nightGroundPending = true;
  let day = freezeLighting ? retainedLighting?.day : undefined;
  let birdDaylight = freezeLighting ? retainedLighting?.birdDaylight ?? 1 : 1;
  let dayTick = -1;
  let rainwear = retainedLighting?.rainwear ?? false;
  let castGroundShadows = freezeLighting ? retainedLighting?.castGroundShadows ?? true : true;
  const terrainColor = new Color();
  const labelSize = Math.max(13, Math.min(23, Math.round(signHeight * 0.76)));
  const guideHeight = Math.max(18, Math.min(20, Math.round(width * 0.05)));
  // The coin display ends 48px below the top safe inset. Guide placement uses terrain coordinates.
  const hudBottom = (insetTop === undefined ? 0 : insetTop + 50) - terrainTop;
  function applyTexture(url, mount) {
    const cached = getImage?.(url);
    // A rebuild can render before a resolved promise's continuation runs.
    if (cached) mount(cached);
    else loadImage(url).then(mount);
  }
  const imageRequests = new Map();
  function applyImage(name, mount) {
    const url = estateAssetUrl(name);
    const request = () => applyTexture(url, mount);
    imageRequests.set('image:' + url, request);
    request();
  }
  const backgroundLayer = parent.addChild(new Container({ label: 'estate-background-layer' }));
  const terrainLayer = parent.addChild(new Container({
    label: 'estate-terrain-layer', eventMode: 'none',
  }));
  terrainLayer.y = terrainTop;
  const groundLightLayer = terrainLayer.addChild(new Container({ label: 'estate-ground-light-layer', eventMode: 'none' }));
  const buildingLayer = terrainLayer.addChild(new Container({ label: 'estate-building-layer' }));
  const streetLampLayer = useGameLayout && live3dEnabled && renderer &&
    terrainLayer.addChild(new Container({ label: 'estate-road-furniture', eventMode: 'none' }));
  const signLayer = terrainLayer.addChild(new Container({ label: 'estate-sign-layer' }));
  const weatherShadowLayer = new Container({ label: 'estate-weather-shadow-layer' });
  if (!estateSurprise) terrainLayer.addChild(weatherShadowLayer);
  const controlLayer = parent.addChild(new Container({ label: 'estate-control-layer' }));
  weatherShadowLayer.eventMode = 'none';
  weatherShadowLayer.interactiveChildren = false;
  for (const layer of [backgroundLayer, buildingLayer, signLayer]) layer.eventMode = 'none';
  const backgrounds = landscapeStrips.map(({ name, label, start, end }) => {
    const sprite = backgroundLayer.addChild(emptySprite(label, [0, 0]));
    sprite.y = start * landscapeScale;
    applyImage(name, (texture) => {
      if (!texture || parent.destroyed) return;
      sprite.texture = texture;
      sprite.width = width;
      sprite.height = end * landscapeScale - sprite.y;
      sprite.visible = true;
      markDirty();
    });
    return sprite;
  });

  // The playable map places the surprise above the terrain and its controls, below weather and HUD.
  const surprise = estateSurprise && mountEstateSurprise(parent, {
    ...estateSurprise, width, height, hudBottom: hudBottom + terrainTop, getImage, markDirty,
  });
  if (surprise) {
    weatherShadowLayer.y = terrainTop;
    parent.addChild(weatherShadowLayer);
  }
  // Birds remain above the clouds, while the global HUD and dialogs are above the entire map.
  let atmosphere;
  if (retainedAtmosphere?.matches(width, height, useGameLayout)) atmosphere = retainedAtmosphere.attach(parent);
  else {
    retainedAtmosphere?.destroy();
    atmosphere = mountEstateAtmosphere(parent, {
      width, height, loadImage: loadAtmosphereImage, markDirty, firefliesEnabled: useGameLayout,
    });
  }
  // Clouds and rain stay inside the scrolling mask, below global UI.
  let weather;
  if (weatherSession) {
    if (retainedWeather?.matches(width, height, terrainHeight, weatherSession)) {
      weather = retainedWeather.attach(weatherShadowLayer, parent);
    } else {
      retainedWeather?.destroy();
      weather = mountEstateWeather(weatherShadowLayer, parent, {
        width, height, shadowHeight: terrainHeight, session: weatherSession, getCloudTexture: getWeatherCloud,
        loadAnimalImage: loadAtmosphereImage, markDirty,
      });
    }
  } else retainedWeather?.destroy();

  const groundLight = lightingEnabled ? mountEstateGroundLight(groundLightLayer, width, terrainHeight) : undefined;
  if (groundLight) parent.once('destroyed', () => groundLight.destroy());
  const nightGround = useGameLayout && live3dEnabled ? mountEstateNightGround(groundLightLayer) : undefined;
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
    const { id, hitInsetLeft = 0, signLift = 0 } = site;
    const label = siteLabel(id);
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
      fontFamily: localeTypography().fontFamily, fontSize: labelSize,
      fill: 0x412918, stroke: { color: 0xffedc1, width: 2 },
    } });
    modelStatus.anchor.set(0.5);
    modelStatus.visible = false;

    function showModelStatus(message) {
      modelStatus.text = message;
      modelStatus.visible = true;
      markDirty();
    }
    // statusKey: estate.status.motionFailed / managerFailed; `part` names it in the console.
    function showPartError(statusKey, part, error) {
      showModelStatus(t(`estate.status.${statusKey}`, { name: label }));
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
      if (liveMotion.failed) showModelStatus(t('estate.status.motionFailed', { name: label }));
    }
    if (live3dEnabled) {
      const options = {
        id: variant, unit, markDirty, assetUrl, renderer, renderScale, openingLoads,
        onMotionError: (error) => showPartError('motionFailed', '动件', error),
        onMotionReady: clearRecoveredStatus,
        onReady() {
          if (day) liveScene?.setDaylight(day);
          modelStatus.visible = false;
          groundLightPending = true;
          nightGroundPending = true;
          mountMotion();
        },
        onError(error) {
          showModelStatus(t('estate.status.modelFailed', { name: label }));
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
        fontFamily: localeTypography().fontFamily,
        fontSize: labelSize, fontWeight: '800', fill: 0x412918,
        stroke: { color: 0xffedc1, width: 1.5 },
      },
    });
    text.anchor.set(0.5);
    text.y = sign.y;
    plaque.addChild(text);

    // Every sign name stays on one line inside the plaque, no smaller than a quarter of its size.
    text.scale.set(Math.min(1, Math.max(0.25, Math.max(1, signWidth - 10) / Math.max(1, text.width))));

    const marker = plaque.addChild(new Graphics().circle(signWidth / 2 - 7, signTop + 7, 5)
      .fill(0xd85b37).stroke({ color: 0xfff1cf, width: 1.5 }));

    const focus = new Graphics().roundRect(-signWidth / 2 - 2, signTop - 2, signWidth + 4, signHeight + 4, 5)
      .stroke({ color: 0xfff0a9, width: 2 });
    plaque.addChild(focus);

    // The same canvas control covers the objective, building and nameplate, including
    // keyboard focus and the shared suppression of taps after a drag.
    const hotspot = new Container({ label: `estate-entry-${id}` });
    controlLayer.addChild(hotspot);
    const bounds = {};
    let presentationTop;
    let guide;
    let guideName;
    function setGuide(name, focused) {
      guide?.layer.destroy({ children: true });
      guideName = name;
      guide = name ? taskGuide(plaque, id === 'tasks' ? t('estate.guideTask', { name }) : name, width, guideHeight, buildingTop, signBottom, hudBottom, focused) : undefined;
      const top = Math.min(buildingTop, guide?.top ?? buildingTop);
      presentationTop = top;
      const bottom = Math.max(signBottom, buildingBottom, guide?.bottom ?? signBottom);
      const left = Math.min(buildingLeft, plaqueX - signWidth / 2, guide?.left ?? buildingLeft);
      const right = Math.max(buildingRight, plaqueX + signWidth / 2, guide?.right ?? buildingRight);
      // Keep the part of the task board under the read-only coin display from opening a page.
      const hitTop = id === 'tasks' ? Math.min(y + signTop, Math.max(top, hudBottom)) : top;
      Object.assign(bounds, { left, top: hitTop + terrainTop, right, bottom: bottom + terrainTop });
    }
    focus.visible = index === focusedIndex;
    // Bubbles above a site: the starter task on the task board; on the merchant stall, a loaded but undeparted cart.
    const siteGuide = (presentation) => id === 'tasks' ? presentation.guideTaskName
      : id === 'merchant' ? presentation.merchantGuide : undefined;
    setGuide(siteGuide({ guideTaskName, merchantGuide }), focus.visible);
    const updateHitArea = bind(hotspot, bounds.left, bounds.top, bounds.right - bounds.left, bounds.bottom - bounds.top,
      () => onOpen(id));
    function setPresentation({ researchReady, ordersReady, merchantReady, returnGiftSites, guideTaskName, merchantGuide, focusedIndex }) {
      const focused = index === focusedIndex;
      const name = siteGuide({ guideTaskName, merchantGuide });
      marker.visible = Boolean(returnGiftSites?.has(id) || (id === 'research' && researchReady) ||
        (id === 'orders' && ordersReady) || (id === 'merchant' && merchantReady));
      if (name !== guideName || (guide && focus.visible !== focused)) {
        setGuide(name, focused);
        updateHitArea?.(bounds);
      }
      focus.visible = focused;
    }
    setPresentation({ researchReady, ordersReady, merchantReady, returnGiftSites, guideTaskName, merchantGuide, focusedIndex });
    // A still pointer gets no new pointerover when a layout replacement changes the plaque.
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

    let warehouseHold;
    function warehousePhase(motionTime, clock, roaming, basePhase) {
      const shift = roaming.getShift(id, clock);
      if (clock.second >= shift.start && clock.second < shift.end) return basePhase;

      const daysAgo = clock.second < shift.start ? 1 : 0;
      const closingDay = clock.cycleIndex - daysAgo;
      if (warehouseHold?.day === closingDay) return warehouseHold.phase;

      const closingKey = daysAgo ? new Date(closingDay * civilDaySeconds * 1000).toISOString().slice(0, 10) : clock.dayKey;
      const end = daysAgo ? sampleShift(sessionSeed, id, closingKey).end : shift.end;
      let sinceClosing = (daysAgo * civilDaySeconds + clock.second - end) / (clock.rate ?? 1);
      if (clock.epochMs !== undefined) {
        const closingDate = new Date(clock.epochMs);
        closingDate.setDate(closingDate.getDate() - daysAgo);
        closingDate.setHours(0, 0, end, 0);
        sinceClosing = (clock.epochMs - closingDate.getTime()) / 1000;
      }
      const closingPhase = cycle(motionTime - sinceClosing, site.motionPeriod);
      const phase = closingPhase < 0 ? closingPhase + 1 : closingPhase;
      warehouseHold = { day: closingDay, phase };
      return phase;
    }

    function update(time, now, clockSample, roaming) {
      const motionTime = time + index * 0.73;
      const basePhase = site.motionPeriod ? cycle(motionTime, site.motionPeriod) : 0;
      let phase = basePhase;
      if (id === 'mine' && roaming) phase = roaming.getMinePhase(clockSample, basePhase);
      if (id === 'warehouse' && liveMotion && roaming) phase = warehousePhase(motionTime, clockSample, roaming, basePhase);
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
      showModelStatus(liveScene ? t('estate.status.modelLoading', { name: label }) : t('estate.status.unsupported'));
      liveScene?.load(track);
    }

    // Reloads this site's parts whose failed GLB tasks are being retried.
    function retryModels(keys) {
      if (liveScene?.failed && keys.has(estateModelKey(liveScene.modelPath))) {
        showModelStatus(t('estate.status.modelLoading', { name: label }));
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
      id, art, plaque,
      get top() { return terrainTop + Math.min(presentationTop, liveCenterY - liveHalfHeight); },
      get bottom() { return Math.max(bounds.bottom, terrainTop + liveCenterY + liveHalfHeight); },
      loadArt, update, retryModels, setPresentation,
      setSignTexture(texture) {
        fitSprite(sign, texture, signWidth, signHeight);
        text.style.stroke = undefined;
      },
      clearHover() { if (hoveredSite === id) hover(false); },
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
          showPartError('managerFailed', '管理员', error);
        },
        showManagerError: () => {
          managerFailed = true;
          showModelStatus(t('estate.status.managerFailed', { name: label }));
        },
        onManagerReady: () => {
          if (!managerFailed) return;
          managerFailed = false;
          clearRecoveredStatus();
        },
      },
      // The entry's own hit area in map coordinates.
      bounds,
      // Whether the nameplate or task guide is drawn over terrain point (px, py). The plaque, the
      // guide and its pointer open this entry, so they count where the entry's hit area holds the
      // point; the focus frame's outer ring is decoration and counts by its drawn box.
      coversAt(px, py) {
        if (!plaque.visible) return false;
        const plateLeft = plaqueX - signWidth / 2;
        const plateTop = y + signTop;
        if (focus.visible && px >= plateLeft - 3 && px <= plateLeft + signWidth + 3 &&
            py >= plateTop - 3 && py <= plateTop + signHeight + 3) return true;
        const mapY = py + terrainTop;
        if (px < bounds.left || px > bounds.right || mapY < bounds.top || mapY > bounds.bottom) return false;
        if (px >= plateLeft && px <= plateLeft + signWidth && py >= plateTop && py <= plateTop + signHeight) return true;
        if (!guide) return false;
        if (px >= guide.left && px <= guide.right && py >= guide.top && py <= guide.bottom) return true;
        // The pointer sits under a guide above the building, or above one placed below the sign.
        const arrowTop = guide.top >= signBottom ? guide.top - taskGuideArrowHeight : guide.bottom;
        return px >= plaqueX - 5 && px <= plaqueX + 5 && py >= arrowTop && py <= arrowTop + taskGuideArrowHeight;
      },
    };
  });
  applyImage('sign', (texture) => {
    if (!texture || parent.destroyed) return;
    for (const entry of entries) entry.setSignTexture(texture);
    markDirty();
  });
  for (const scene of retainedLiveScenes?.values() ?? []) scene.destroy();
  retainedLiveScenes?.clear();

  const visibleEntries = [];
  // Within the preload distance but off-screen.
  const preloadEntries = [];
  const visibleManagerSites = new Set();
  const workshops = entries.filter(({ id }) => id === 'processing' || id === 'refining');
  if (useGameLayout && live3dEnabled) {
    const managerSites = Object.fromEntries(entries.map(({ id, managerSite }) => [id, managerSite]));
    const options = { width, genders: managerGenders, sites: managerSites };
    roaming = retainedRoaming ?? mountEstateManagerRoaming({ sessionSeed });
    roaming.attach(options);
    if (managerWish) wish = mountEstateManagerWish(terrainLayer, { width, ...managerWish });
    // Tapping a shown manager: added after the site entries, so it is hit-tested before the
    // building under the manager. Only the manager's visible pixels count; every other point,
    // including a manager hidden behind a building, falls through to the entries.
    if (onManagerTap) {
      const managerHit = controlLayer.addChild(new Container({ label: 'estate-manager-hit' }));
      managerHit.eventMode = 'static';
      managerHit.cursor = 'pointer';
      // Map layers drawn over a manager's building scene at terrain point (x, y). Nameplates and task
      // guides cover every scene; a tap there opens their entry. Building scenes later in the layer
      // and the street lamps cover with their opaque pixels. An unknown answer counts as covered.
      const covered = (site, x, y, wait) => {
        for (const entry of entries) if (entry.coversAt(x, y)) return true;
        let above = false;
        for (const entry of entries) {
          const { managerSite } = entry;
          if (!above) {
            above = managerSite === site;
            continue;
          }
          if (!entry.art.visible || !managerSite.liveScene) continue;
          if (managerSite.liveScene.probe(x - managerSite.x, y - managerSite.y, undefined, wait) !== false) return true;
        }
        return Boolean(streetLamps) && streetLamps.probe(x, y, wait) !== false;
      };
      const tapProbe = { wait: true, covered };
      const hoverProbe = { wait: false, covered };
      // Presses and releases need the answer within the event; hover reads it back asynchronously.
      const probeFor = () => {
        const type = renderer?.events?.pointer?.type;
        return type === 'pointerdown' || type?.startsWith('pointerup') ? tapProbe : hoverProbe;
      };
      // A wish bubble and its manager form one target; the bubble is checked first.
      managerHit.hitArea = { contains: (x, y) => Boolean(wish?.hasBubbleAt(x, y - terrainTop) ||
        roaming?.hasManagerAt(x, y - terrainTop, probeFor())) };
      managerHit.on('pointertap', (event) => {
        const local = managerHit.toLocal(event.global);
        const y = local.y - terrainTop;
        const bubble = wish?.bubbleAt(local.x, y);
        if (bubble) {
          onManagerTap(bubble, event);
          return;
        }
        const manager = roaming?.managerAt(local.x, y, tapProbe);
        if (!manager) return;
        // `wish`: the item the manager's bubble shows at the tap, when one is shown.
        const shown = wish?.shownItem(manager.id);
        if (shown) manager.wish = shown;
        onManagerTap(manager, event);
      });
    }
  } else retainedRoaming?.destroy();

  function applyDaylight() {
    const tint = terrainColor.setValue(day.terrainTint).toNumber();
    let changed = false;
    for (const sprite of backgrounds) {
      if (sprite.tint === tint) continue;
      sprite.tint = tint;
      changed = true;
    }
    // Birds share the terrain tint; frozen/retained lighting carries both via `day` and `birdDaylight`.
    if (atmosphere.setDaylight(birdDaylight, tint)) changed = true;
    // Fireflies fade out with the rain transition and return when it clears.
    const fireflyLevel = fireflyNightLevel(day) * (1 - (weatherSession?.rain ?? 0));
    if (atmosphere.setFireflyNightLevel(fireflyLevel)) changed = true;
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
        birdDaylight = Math.min(1, day.strength * 1.8);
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
      if (wish?.update(now, roaming)) changed = true;
      for (const entry of visibleEntries) {
        if (entry.update(time, now, clockSample, roaming)) changed = true;
      }
    } else {
      for (const entry of visibleEntries) entry.pause();
      if (openingLoads?.active) roaming?.requestOpeningArt(visibleManagerSites, clockSample ?? estateClock?.sample());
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
  let currentGuideTaskName = guideTaskName;
  let currentMerchantGuide = merchantGuide;
  let viewportScroll;
  let preparedViewportHeight;
  let viewportDirty = true;
  function pauseAnimations() {
    dayTick = -1;
    atmosphere.pause();
    weather?.pause();
    surprise?.pause();
    for (const entry of visibleEntries) entry.pause();
  }

  const map = {
    height,
    terrainTop,
    get openingReady() {
      return visibleEntries.every((entry) => entry.openingReady &&
        (!entry.managerSite.liveScene?.ready || roaming?.isReady(entry.id) !== false));
    },
    prepareBuildings,
    lightingSnapshot() {
      const workshopSmoke = Object.fromEntries(workshops.map(({ id, smokeLevel }) => [id, smokeLevel]));
      return { day, birdDaylight, rainwear, castGroundShadows, workshopSmoke };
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
    pauseAnimations,
    suspend() {
      if (typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__) roaming?.cancelDevelopmentManagerActions();
      pauseAnimations();
      for (const entry of entries) {
        entry.art.visible = false;
        entry.clearHover();
      }
      for (const scene of liveScenes.values()) scene.releaseOutput();
      viewportDirty = true;
    },
    setPresentation(presentation) {
      for (const entry of entries) entry.setPresentation(presentation);
      viewportDirty ||= currentGuideTaskName !== presentation.guideTaskName;
      currentGuideTaskName = presentation.guideTaskName;
      viewportDirty ||= currentMerchantGuide !== presentation.merchantGuide;
      currentMerchantGuide = presentation.merchantGuide;
    },
    // Opening retry: the failed assets have left the shared cache; their consumers load again.
    retryFailedAssets(keys) {
      for (const [key, request] of imageRequests) if (keys.has(key)) request();
      for (const entry of entries) entry.retryModels(keys);
      roaming?.retryFailed(keys);
      surprise?.retryFailedAssets(keys);
    },
    siteBounds(id) {
      const bounds = entries.find((entry) => entry.id === id)?.bounds;
      return bounds && { ...bounds };
    },
    setViewport(scroll, viewportHeight) {
      if (!viewportDirty && scroll === viewportScroll && viewportHeight === preparedViewportHeight) return;
      viewportDirty = false;
      viewportScroll = scroll;
      preparedViewportHeight = viewportHeight;
      atmosphere.setViewport(scroll, viewportHeight);
      weather?.setViewport(scroll, viewportHeight);
      surprise?.setViewport(scroll, viewportHeight);
      streetLamps?.setViewport(scroll - terrainTop, viewportHeight);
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
      if (atmosphere.update(now, atmosphereActive, (weatherSession?.rain ?? 0) === 0)) animated = true;
      if (atmosphere.updateFireflies(now, atmosphereActive)) animated = true;
      if (surprise?.update(now, atmosphereActive)) animated = true;
      if (weather?.update(now, atmosphereActive, day)) animated = true;
      return animated;
    },
  };
  if (typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__) {
    map.developmentManagerActionScroll = (id) => {
      const site = entries.find((entry) => entry.id === id)?.managerSite;
      return site && terrainTop + site.y + (site.liveScene?.offsetY ?? 0) * site.unit;
    };
    map.playDevelopmentManagerAction = (id, kind) => {
      const entry = entries.find((candidate) => candidate.id === id);
      if (!roaming || !entry?.managerSite.liveScene) return false;
      const requested = roaming.playDevelopmentManagerAction(id, kind);
      if (requested === false) return false;
      entry.loadArt();
      markDirty();
      return requested;
    };
  }
  return map;
}
