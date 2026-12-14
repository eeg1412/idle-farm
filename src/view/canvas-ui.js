import { CanvasSource, Container, FillGradient, Graphics, ImageSource, Rectangle, RendererType, Sprite, Text, TextStyle, CanvasTextMetrics, Texture, Assets, UPDATE_PRIORITY } from 'pixi.js';
import data from '../content/game-data.json' with { type: 'json' };
import { activeGuideTask } from '../game/objectives.js';
import { managerDailyAffinityCap, managerIds, managerStatus } from '../game/managers.js';
import { expeditionStatus, stagedCargo } from '../game/expedition.js';
import { hasDeliverableOrder } from '../game/orders.js';
import { capsulesPerMinute, capsuleStepDurationMs } from '../game/capsules.js';
import { canSpawnEstateSurprise } from '../game/estate-surprise.js';
import cropVisuals from '../content/crop-visuals.runtime.json' with { type: 'json' };
import workshopVisuals from '../content/workshop-visuals.json' with { type: 'json' };
import tinyLivestock from '../content/tiny-livestock.json' with { type: 'json' };
import managerPortraits from '../content/manager-portraits.json' with { type: 'json' };
import { compact } from './numbers.js';
import { getLocale, localeTypography, locales, onLocaleChange, setLocale, t } from '../i18n/index.js';
import { itemName, objectiveTitle } from '../i18n/game-text.js';
import { homeLabel, pageLabel } from '../i18n/nav-text.js';
import { drawLanguagePicker, languagePickerRows } from './language-picker.js';
import { gameHistory, pageForRoute, routeForPage } from './navigation.js';
import { estateMapAssetPaths, mountEstateMap, releaseEstateModels } from './estate-map.js';
import { createEstateClock } from './estate-day-cycle.js';
import { createEstateWeatherSession } from './estate-weather.js';
import { inNightShift, mountSceneRain, sceneActorTints, sceneVariantAt, sceneVariantPath, sceneVariants } from './scene-weather.js';
import { estateAnimalCloudAssetPath, estateCloudAssetPath, estateCloudAssetUrl } from './estate-clouds.js';
import { estateBirdAssetPath } from './estate-atmosphere.js';
import { createLoadingTasks, loadWithDeadline } from './loading-tasks.js';
import { createLoadingScreen, openingAssetPaths } from './loading-screen.js';
import { assetUrl, normalizeAssetPath, reportAssetLoadFailure } from './asset-url.js';
import { renderProduction, renderWorkshop } from './production-pages.js';
import { mountPlotAnimation, plotFrameSize, plotSharedTextureKeys } from './plot-animation.js';
import {
  livestockFrameSize, livestockIdleFrames, livestockSpecies, mountLivestockAnimation,
} from './livestock-animation.js';
import { mountTinyLivestockAnimation } from './tiny-livestock-animation.js';
import {
  fishFrameSize, fishIdleFrames, fishSpecies, fishHabitats, mountFishAnimation,
} from './fish-animation.js';
import { mountWorkshopAnimation, syncWorkshopMotion, workshopIconIds, workshopTextureSources } from './workshop-animation.js';
import miningVisuals from '../content/mining-visuals.json' with { type: 'json' };
import { mountMiningAnimation } from './mining-animation.js';
import { renderResearch, researchReadyTabs } from './research-page.js';
import { mountResearchTree, productionTreeHeight } from './research-tree.js';
import { taskGuideChain } from './task-guide.js';
import { merchantEntryIndicator, renderMerchant } from './merchant-page.js';
import { expeditionRewardReady, expeditionRushAffordability } from './merchant-expedition.js';
import { orderRushAffordability, renderOrders } from './order-page.js';
import { managerPages, openManagerGift, renderManager, renderManagerDirectory } from './manager-page.js';
import { renderStatistics, renderFarmSaleHistory } from './management-records.js';
import { createManagerSpeechQueue, fitManagerSpeech, managerSpeechReadMs, managerSpeechTypingMs } from './manager-speech.js';
import { createOnboardingSpeech, mountOnboardingOverlay } from './onboarding-overlay.js';
import { estateManagerChatLine, estateManagerWishLine } from './estate-manager-chat.js';
import { robotIntroLines, introLines, pageExplanation, taskExplanation, taskPageLines } from './onboarding-text.js';
import { managerTaskGuide } from './manager-help.js';
import { roboticLine, robotTaskPageLines } from './manager-dialogue.js';
import {
  renderWarehouse, renderCatalog, renderTasks, renderSettings, renderSaveActions, renderFarmSale, renderManagement,
} from './management-pages.js';

const palette = {
  paper: 0xfcf2e2, card: 0xfff9ee, ink: 0x172f1b, muted: 0x625d4c, border: 0xc8aa7e,
  green: 0x297b34, leaf: 0x56a940, selection: 0xdcebd2, gold: 0xffce45, pale: 0xf6e9d0,
  cream: 0xfffdf7, red: 0xa03221, dark: 0x223524, gray: 0xede5d7, line: 0xe3d0b3,
};
const homePage = '庄园';
const pages = {
  [homePage]: null,
  田地: (ui) => renderProduction(ui, 'C'), 畜牧: (ui) => renderProduction(ui, 'L'),
  鱼塘: (ui) => renderProduction(ui, 'F'), 矿洞: (ui) => renderProduction(ui, 'M'),
  料坊: (ui) => renderWorkshop(ui, 'I'), 工房: (ui) => renderWorkshop(ui, 'P'),
  仓库: renderWarehouse, 订单中心: renderOrders, 行脚商: renderMerchant, 研究: renderResearch, 经营: renderManagement,
  角色管理: renderManagerDirectory, 统计: renderStatistics, 出售庄园历史: renderFarmSaleHistory,
  图鉴: renderCatalog, 任务: renderTasks, 出售庄园: renderFarmSale, 设置: renderSettings,
};
const menuPages = Object.keys(pages);
const menuIcons = {
  [homePage]: 'menu-map', 田地: 'menu-field', 畜牧: 'menu-livestock', 鱼塘: 'menu-fish', 矿洞: 'menu-mine',
  料坊: 'menu-processing', 工房: 'menu-refining', 仓库: 'menu-warehouse', 订单中心: 'menu-orders', 行脚商: 'menu-merchant',
  研究: 'menu-research', 经营: 'menu-operations', 图鉴: 'menu-catalog', 任务: 'menu-tasks',
  角色管理: 'manager-directory', 统计: 'statistics', 出售庄园历史: 'sale-history',
  出售庄园: 'menu-farm-sale', 设置: 'menu-settings',
};
const estateDestinations = {
  field: '田地', livestock: '畜牧', fish: '鱼塘', mine: '矿洞', processing: '料坊', refining: '工房',
  warehouse: '仓库', orders: '订单中心', research: '研究', operations: '经营', tasks: '任务', merchant: '行脚商',
};
const noResearchReadyTabs = new Set();
const defaultDialogSampleEveryMs = 3000;
const drawnIcons = {
  'view-grid': { kind: 'grid' },
  'view-list': { kind: 'list' },
  close: { kind: 'close' },
  ...Object.fromEntries(['left', 'right', 'up', 'down'].flatMap((direction) => [
    ['chevron-' + direction, { kind: 'chevron', direction }],
    ['arrow-' + direction, { kind: 'arrow', direction }],
  ])),
};
const heroKeys = new Set(['fields', 'livestock', 'fish', 'mining', 'workshop', 'warehouse', 'research',
  'tasks-banner', 'catalog-banner', 'sale-banner', 'settings-banner', 'merchant-banner', 'merchant-waiting']);
const sceneKeys = new Set(['scene-wheat', 'scene-empty-field', 'scene-hen', 'scene-empty-barn',
  'scene-fish', 'scene-empty-pond', 'scene-empty-mine']);
for (const [id, item] of Object.entries(data.items)) {
  if (['C', 'L', 'F', 'M'].includes(item.kind)) {
    sceneKeys.add('scene-' + id);
  }
}
const uiIconKeys = new Set([...Object.keys(drawnIcons), 'nav-menu', 'nav-workshop', 'nav-warehouse', 'nav-research',
  ...Object.values(menuIcons), 'menu-language', 'menu-save',
  'nav-catalog', 'facility-field', 'facility-empty-field',
  'mining-tab', 'facility-empty-mine', 'mining-buy', 'mining-upgrade', 'mining-yield',
  'mining-processing', 'mining-cycle', 'mining-refining',
  'facility-hen', 'facility-empty-barn', 'facility-fish', 'facility-empty-pond', 'facility-mill',
  'facility-kitchen', 'coin', 'research-point', 'research-point-basic', 'market-up', 'market-down', 'clock', 'task-barn', 'task-fish', 'task-process', 'task-product',
  'sale-retain', 'sale-reset', 'tech-water', 'tech-farm', 'tech-livestock',
  'tech-market-forecast', 'tech-market-manipulation', 'tech-market-promotion', 'tech-premium-sales', 'tech-basic-research-rate',
  'tech-merchant-restock', 'tech-merchant-bargaining',
  'expedition-suburb', 'expedition-harbor', 'expedition-capital',
  'tech-order-expansion', 'tech-order-negotiation', 'tech-order-premium',
  'tech-crop-lines', 'tech-livestock-lines', 'tech-fish-lines', 'tech-mining-lines',
  'tech-processor-speed', 'tech-refinery-speed', 'tech-processor-lines', 'tech-refinery-lines',
  'facility-buffalo', 'facility-mallard', 'facility-goat', 'facility-goose', 'facility-pig',
  'facility-rabbit', 'facility-sheep', 'facility-muscovy', 'facility-cattle',
  'facility-carp', 'facility-sea-bass', 'facility-trout', 'facility-mandarin-fish', 'facility-salmon',
  'facility-eel', 'facility-sea-bream', 'facility-turbot', 'facility-sturgeon',
  'settings-sound', 'settings-music', 'settings-display', 'settings-guide',
  'operation-switch', 'operation-upgrade', 'operation-sell', 'portrait-warehouse', 'warehouse-empty-v1',
  ...Object.entries(data.items).filter(([, item]) => item.kind === 'L').map(([id]) => 'livestock-' + id),
  ...Object.entries(data.items).filter(([, item]) => item.kind === 'F').map(([id]) => 'fish-' + id),
]);
// Catalog item name, or empty text for an id outside the catalog.
const itemTitle = (id) => Object.hasOwn(data.items, id) ? itemName(id) : '';
// Goods are on the caravan's cart and it has not departed: the map's merchant stall shows a bubble.
const merchantCartWaiting = (world) => stagedCargo(world).length > 0 && !world.expedition?.active;
// Display title of the starter task shown on the estate's task board, if any.
function guideTaskTitle(world) {
  const task = activeGuideTask(world);
  return task ? objectiveTitle(task) : undefined;
}
const number = (value) => typeof value === 'bigint' ? compact(value) : String(value ?? '—');
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const managerAsset = (id) => typeof id === 'string' && id.startsWith('manager-art:') ? id.slice(12) : undefined;
// Account resources drawn from wiki/icons/ that are not catalog items (time capsules, spec 10.1).
const resourceIconKeys = new Set(['time-capsule']);
const hasIcon = (id) => uiIconKeys.has(id) || Object.hasOwn(data.items, id) || resourceIconKeys.has(id) ||
  Boolean(managerAsset(id));

// public/ paths of runtime images; assetUrl() turns them into (hashed) URLs.
const plotSharedPath = (key) => `art/plot/${key}.webp`;
const cropAtlasPath = (id, layer = '') => `art/plot/crops/${id}${layer}.webp`;
const livestockBarnPath = 'art/livestock/barn.webp';
const livestockAtlasPath = (id) => `art/livestock/animals/${id}.webp`;
function livestockTextureSources(id) {
  const species = livestockSpecies[id];
  const tiny = tinyLivestock[id];
  const flight = tiny?.mode === 'flight';
  return {
    background: tiny ? tiny.background : livestockBarnPath,
    atlas: flight ? tiny.atlas : { path: livestockAtlasPath(id), frameSize: livestockFrameSize, frames: livestockIdleFrames },
    rows: flight ? 1 : species.stages,
    feed: flight ? undefined : species.feedTexture,
    product: species.product?.icon,
  };
}
const fishAtlasPath = (id) => `art/fish/animals/${id}.webp`;
const itemIconPath = (id) => `wiki/icons/${id}.webp`;
const managerPortraitPath = (role, gender, expression) => `art/managers/portraits/${role}/${gender}-${expression}.webp`;
const miningSources = (item) => ({ background: miningVisuals.background.path, foreground: miningVisuals.foreground.path,
  cart: miningVisuals.cart.path, icon: item.icon });

// The public path drawImage loads for an id; undefined when drawImage draws nothing.
function imageAssetPath(id) {
  const manager = managerAsset(id);
  const hero = heroKeys.has(id);
  const scene = sceneKeys.has(id);
  if (!hero && !scene && !hasIcon(id)) return undefined;
  if (manager) return 'art/managers/' + manager + '.webp';
  const tinyPreview = scene && tinyLivestock[id.slice(6)]?.preview;
  if (tinyPreview) return tinyPreview;
  const source = id === 'mining' ? miningVisuals.background?.path : undefined;
  if (source) return source;
  const directory = hero || scene ? 'art/' : uiIconKeys.has(id) ? 'ui-icons/' : 'wiki/icons/';
  return directory + (id === 'merchant-banner' ? 'merchant' : id) + '.webp';
}

// Manager art reachable through 'manager-art:' ids and speech portraits: expressions used by
// manager lines (manager-help.js, manager-page.js) plus the delivered angry set, and the
// manager-page.js actionIcon() names.
const managerGenders = ['female', 'male'];
const managerExpressions = ['smile', 'happy', 'sad', 'angry'];
const managerActionIcons = ['gift', 'info', 'receive', 'switch'];
const outdoorManagerScenes = new Set(['estate', 'field', 'fish', 'livestock', 'merchant', 'mine', 'tasks']);
const emptyFacilityWeather = {
  'scene-empty-field': { name: 'field', outdoor: true },
  'scene-empty-barn': { name: 'barn' },
  'scene-empty-pond': { name: 'pond', outdoor: true },
  'scene-empty-mine': {
    name: 'mine', outdoor: true,
    rainShelter: { left: 0.08, right: 0.37, top: 0.39, bottom: 0.74 },
  },
};
const emptyWeatherPath = (name, variant) => 'art/scene-variants/empty/' + name + '-' + variant + '.webp';
const managerScenePath = (role) => imageAssetPath('manager-art:backgrounds/' + role);
const fieldScenePaths = { sky: plotSharedPath('sky'), ground: plotSharedPath('ground') };
const mineScenePaths = { background: miningVisuals.background.path, foreground: miningVisuals.foreground.path };
const humanManagerIds = managerIds.filter((role) => role !== 'robot');
function addSceneVariants(add, path) {
  for (const variant of sceneVariants) add(sceneVariantPath(normalizeAssetPath(path), variant));
}

// Every public/ path the runtime can derive from catalog and visual data. The build fails when
// one of them is missing from the hashed asset manifest (scripts/build-asset-manifest.mjs).
export function runtimeAssetPaths() {
  const paths = new Set();
  const add = (path) => { if (path) paths.add(normalizeAssetPath(path)); };
  for (const id of new Set([...heroKeys, ...sceneKeys, ...uiIconKeys, ...Object.keys(data.items)])) {
    if (!Object.hasOwn(drawnIcons, id)) add(imageAssetPath(id));
  }
  // Animation loaders request item icons directly (workshop inputs/outputs, livestock products).
  for (const id of Object.keys(data.items)) add(itemIconPath(id));
  for (const id of resourceIconKeys) add(imageAssetPath(id));
  for (const role of managerIds) {
    if (role !== 'robot') {
      const path = managerScenePath(role);
      add(path);
      addSceneVariants(add, path);
    }
    for (const gender of managerGenders) {
      for (const expression of managerExpressions) add(managerPortraitPath(role, gender, expression));
    }
  }
  for (const name of managerActionIcons) add(imageAssetPath('manager-art:icons/' + name));
  for (const { name } of Object.values(emptyFacilityWeather)) {
    for (const variant of sceneVariants) add(emptyWeatherPath(name, variant));
  }
  for (const key of plotSharedTextureKeys) add(plotSharedPath(key));
  for (const path of Object.values(fieldScenePaths)) addSceneVariants(add, path);
  for (const path of Object.values(mineScenePaths)) addSceneVariants(add, path);
  for (const path of new Set([livestockBarnPath, ...Object.values(tinyLivestock).map(({ background }) => background),
    ...Object.values(fishHabitats).map(({ pond }) => pond)])) addSceneVariants(add, path);
  for (const [id, visual] of Object.entries(cropVisuals)) {
    if (visual?.mode === 'individual') {
      for (const stage of visual.stages ?? []) add(stage.path);
      add(visual.repeatBare?.path);
    } else if (id === 'C01') {
      add(cropAtlasPath(id));
      add(cropAtlasPath(id, '-front'));
    }
  }
  for (const id of Object.keys(livestockSpecies)) {
    const { background, atlas, product, feed } = livestockTextureSources(id);
    add(background);
    add(atlas?.path);
    if (product) add(itemIconPath(product));
    add(feed?.path);
  }
  for (const [id, species] of Object.entries(fishSpecies)) {
    add(fishHabitats[species?.habitat]?.pond);
    add(fishAtlasPath(id));
  }
  for (const kind of ['I', 'P']) for (const source of workshopTextureSources(kind) ?? []) add(source.path);
  if (miningVisuals.background?.path && miningVisuals.foreground?.path && miningVisuals.cart?.path) {
    for (const item of Object.values(miningVisuals.items ?? {})) {
      for (const source of Object.values(miningSources(item))) add(source);
    }
  }
  for (const path of estateMapAssetPaths()) add(path);
  add(estateBirdAssetPath);
  add(estateCloudAssetPath);
  add(estateAnimalCloudAssetPath);
  for (const path of openingAssetPaths()) add(path);
  return paths;
}
const marketLabelGap = 4;
const marketRateText = (rate) => '×' + ((100 + rate) / 100);
const marketMarkSize = (size) => Math.min(15, size);
function marketMarkLayout(span, size, amount) {
  const iconSize = Math.min(19, size + 2);
  const naturalWidth = iconSize + 2 + amount.width;
  const fit = clampTextScale(span / naturalWidth);
  return { iconSize, fit, width: naturalWidth * fit, height: Math.max(iconSize, amount.height) * fit };
}

function marketLabelFits(span, title, titleWidth, markWidth) {
  return titleWidth + marketLabelGap + markWidth <= span && !title.includes('\n');
}

// Grid cards (choiceGrid, productionTiles) show the market rate in the card's top-left corner as
// white-stroked text, drawn last so it stays readable over the icon.
function choiceRateBadge(layer, rate, cardLeft, cardTop, cardSpan) {
  const badge = textNode(layer, marketRateText(rate), cardLeft + 5, cardTop + 4, cardSpan - 10,
    { size: 12, color: rate > 0 ? palette.green : palette.red, weight: '900', wrap: false });
  badge.style.stroke = { color: 0xffffff, width: 3, join: 'round' };
  return badge;
}

function copyViewState(value, seen = new Map()) {
  if (typeof value === 'function') return undefined;
  if (!value || typeof value !== 'object') return value;
  if (seen.has(value)) return seen.get(value);
  const copy = Array.isArray(value) ? [] : {};
  seen.set(value, copy);
  for (const [key, child] of Object.entries(value)) {
    if (typeof child !== 'function') copy[key] = copyViewState(child, seen);
  }
  return copy;
}
function restoreViewState(target, saved) {
  for (const key of Object.keys(target)) if (!Object.hasOwn(saved, key)) delete target[key];
  for (const [key, value] of Object.entries(saved)) {
    if (value && typeof value === 'object' && target[key] && typeof target[key] === 'object' &&
        Array.isArray(value) === Array.isArray(target[key])) restoreViewState(target[key], value);
    else target[key] = copyViewState(value);
  }
  if (Array.isArray(target)) target.length = saved.length;
}
// Fields no page draws statically: the projected clock moves them every frame, and the save
// revision changes on every commit (including the 5-second autosave) without any visible effect.
const clockOnlyFields = new Set(['clockMs', 'wallAnchorMs', 'revision', 'estateSurprise']);
// The order page shows a cooldown card only while the challenge cooldown runs; its end at a clock time
// (no data change) flips this once and rebuilds then.
const challengeCooldownActive = (world) => {
  const until = world?.orders?.challengeHoldUntilMs ?? null;
  return until !== null && world.clockMs < until;
};
// Texture LRU limits for page icons and facility scenes. Animation textures are never evicted.
const iconCacheLimit = 200;
const sceneCacheLimit = 40;
// Locked-item silhouettes: one flat color at a fixed opacity over the icon's own alpha outline.
const silhouetteColor = '#3b2f25';
const silhouetteAlpha = 0.55;
// Upper bound on how long an unchanged frame may stay on screen without a render.
const idleRenderMs = 1000;
// Space kept around the middle float's text area; a press inside it moves the float above the press.
const floatMargin = 40;
// Production yield floats: lifetime, rise and the icon size beside 「+数量」.
const yieldFloatMs = 900;
const yieldFloatRise = 28;
const yieldIconSize = 22;
// Plain-data equality for projected worlds; shared references short-circuit.
function sameState(a, b, skip) {
  if (a === b) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a);
  if (keys.length !== Object.keys(b).length) return false;
  for (const key of keys) {
    if (skip?.has(key)) continue;
    if (!Object.hasOwn(b, key) || !sameState(a[key], b[key])) return false;
  }
  return true;
}
const inkGraphics = () => {
  const graphics = new Graphics();
  graphics.eventMode = 'none';
  return graphics;
};

function paintPanel(g, x, y, width, height, fill, outline, radius) {
  if (radius) g.roundRect(x, y, width, height, Math.min(radius, width / 2, height / 2));
  else g.rect(x, y, width, height);
  g.fill(fill);
  if (outline) g.stroke({ color: outline, width: 1.1 });
}

function panel(parent, x, y, width, height, fill, outline, radius = 9) {
  const g = inkGraphics();
  paintPanel(g, x, y, width, height, fill, outline, radius);
  parent.addChild(g);
  return g;
}

function drawIndicator(parent, right, top) {
  const radius = 6;
  const inset = radius + 3;
  parent.addChild(inkGraphics().circle(right - inset, top + inset, radius)
    .fill(palette.red).stroke({ color: palette.cream, width: 1.1 }));
}

function drawPixelIcon(parent, icon, x, y, width, height) {
  if (icon.kind) {
    const art = inkGraphics();
    const size = Math.min(width, height);
    const cx = x + width / 2;
    const cy = y + height / 2;
    const unit = size / 24;
    if (icon.kind === 'close') {
      const outline = [-6, -10, 0, -4, 6, -10, 10, -6, 4, 0, 10, 6,
        6, 10, 0, 4, -6, 10, -10, 6, -4, 0, -10, -6];
      const stroke = icon.outline
        ? { color: icon.outline, width: 2.2 * unit, join: 'round', alignment: 0 }
        : { color: 0x102315, width: 0.7 * unit, join: 'round' };
      art.poly(outline.map((value, index) => (index % 2 ? cy : cx) + value * unit))
        .fill(palette.ink).stroke(stroke);
    } else if (icon.kind === 'grid') {
      for (const dx of [-8, 2]) for (const dy of [-8, 2]) {
        art.roundRect(cx + dx * unit, cy + dy * unit, 6 * unit, 6 * unit, unit).fill(palette.ink);
      }
    } else if (icon.kind === 'list') {
      for (const dy of [-8, -1, 6]) {
        art.roundRect(cx - 9 * unit, cy + dy * unit, 4 * unit, 4 * unit, unit).fill(palette.ink);
        art.roundRect(cx - 2 * unit, cy + dy * unit, 11 * unit, 4 * unit, unit).fill(palette.ink);
      }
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
      art.poly(points).fill(icon.color ?? palette.ink);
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

// Font stack and line breaking come from the current language pack (docs/i18n.md#排版).
function textStyle(width, { size = 16, color = palette.ink, align = 'left', weight = '600', wrap = true }) {
  const { fontFamily, lineBreak } = localeTypography();
  return {
    fontFamily, fontSize: size, fontWeight: weight, fill: color, align, wordWrap: wrap,
    wordWrapWidth: Math.max(8, width),
    // Pixi wraps between space-separated tokens and splits only a token wider than the line
    // between glyphs: 'cjk' text (no spaces) breaks at any glyph, 'word' text between words with
    // an overlong word split as the fallback.
    breakWords: wrap && (lineBreak === 'cjk' || lineBreak === 'word'),
    lineHeight: Math.ceil(size * 1.36),
  };
}

// Text that does not fit its container shrinks down to this share of its base size; it is never
// cut off with an ellipsis. At the minimum it stays complete even when it still overflows.
const minimumTextScale = 0.25;
const clampTextScale = (fit) => Math.min(1, Math.max(minimumTextScale, fit));
const unfitTexts = new Set();

function developmentBuild() {
  try { return Boolean(import.meta.env?.DEV); } catch { return false; }
}

function warnUnfitText(text, width) {
  if (!developmentBuild() || unfitTexts.has(text)) return;
  unfitTexts.add(text);
  console.warn('[i18n] text overflows its container at 25% size', { text, width });
}

function setFontSize(label, size) {
  label.style.fontSize = size;
  label.style.lineHeight = Math.ceil(size * 1.36);
}

// Single line: shrinks the font in proportion to the overflow, no smaller than 25% of `base`.
function fitTextWidth(label, width, base = label.style.fontSize) {
  if (!(width > 0) || label.width <= width) return label;
  const minimum = base * minimumTextScale;
  for (let step = 0; step < 4 && label.width > width && label.style.fontSize > minimum; step += 1) {
    setFontSize(label, Math.max(minimum, label.style.fontSize * width / label.width));
  }
  if (label.width > width) warnUnfitText(label.text, width);
  return label;
}

// Wrapped text limited to `maxLines` lines or `maxHeight` pixels: the whole block shrinks, no
// smaller than 25% of its base size.
function fitTextBlock(label, { maxLines, maxHeight }) {
  const minimum = label.style.fontSize * minimumTextScale;
  const overflows = () => (maxHeight != null && label.height > maxHeight) ||
    (maxLines != null && CanvasTextMetrics.measureText(label.text, label.style).lines.length > maxLines);
  while (overflows() && label.style.fontSize > minimum) {
    setFontSize(label, Math.max(minimum, label.style.fontSize * 0.9));
  }
  if (overflows()) warnUnfitText(label.text, label.style.wordWrapWidth);
  return label;
}

// `wrap: false` text is one line and shrinks to `width` (see fitTextWidth); `maxLines` or
// `maxHeight` limits wrapped text (see fitTextBlock). `fit: false` keeps the natural size for
// measuring probes and callers that fit several nodes together.
function textNode(parent, value, x, y, width, options = {}) {
  const { align = 'left', wrap = true, fit = true, maxLines, maxHeight } = options;
  const label = new Text({ text: number(value), style: textStyle(width, options) });
  label.eventMode = 'none';
  if (fit && !wrap) fitTextWidth(label, width);
  else if (fit && (maxLines != null || maxHeight != null)) fitTextBlock(label, { maxLines, maxHeight });
  const shift = align === 'right' ? Math.max(0, width - label.width) :
    align === 'center' ? Math.max(0, (width - label.width) / 2) : 0;
  label.position.set(x + shift, y);
  parent.addChild(label);
  return label;
}

// Natural one-line width of `value` in the current language's font.
function measureTextWidth(value, size, weight = '600') {
  return CanvasTextMetrics.measureText(number(value),
    new TextStyle(textStyle(Infinity, { size, weight, wrap: false }))).width;
}

// A pure close / back button: an explicit `role` ('close' | 'back'), otherwise a label equal to
// the common close / back text in the current language.
function closeOrBackRole(label, role) {
  if (role === 'close' || role === 'back') return role;
  return label === t('common.close') ? 'close' : label === t('common.back') ? 'back' : undefined;
}

function managerBubblePath(g, x, y, width, height) {
  const right = x + width;
  const bottom = y + height;
  const radius = Math.min(10, height / 4);
  const tail = y + height / 2;
  const halfBase = Math.min(6, height / 5);
  return g.moveTo(x + radius, y).lineTo(right - radius, y).quadraticCurveTo(right, y, right, y + radius)
    .lineTo(right, bottom - radius).quadraticCurveTo(right, bottom, right - radius, bottom)
    .lineTo(x + radius, bottom).quadraticCurveTo(x, bottom, x, bottom - radius)
    .lineTo(x, tail + halfBase).lineTo(x - 11, tail + 2).lineTo(x, tail - halfBase)
    .lineTo(x, y + radius).quadraticCurveTo(x, y, x + radius, y).closePath();
}

// `drawIcon(layer, id, x, y, size)` (optional) draws glyphs that carry an inline `icon` ID: the
// icon takes the glyph's measured place, and returns a node shown once the glyph is typed.
function managerCaption(layer, speech, x, y, width, height, preferredSize, maxLines = 3, drawIcon) {
  for (const child of layer.removeChildren()) child.destroy();
  if (!speech) return () => false;
  const styles = new Map();
  const measure = (text, size) => {
    if (!styles.has(size)) styles.set(size, new TextStyle(textStyle(width, { size, weight: '700', wrap: false })));
    return CanvasTextMetrics.measureText(text, styles.get(size));
  };
  const { size, lines, lineText } = fitManagerSpeech(speech.glyphs, width, height, preferredSize, measure, maxLines);
  const top = y + (height - measure(lineText.join('\n'), size).height) / 2;
  const lineHeight = styles.get(size).lineHeight;
  const runs = [];
  lines.forEach((glyphs, row) => {
    const left = x + (width - measure(lineText[row], size).width) / 2;
    const rowRuns = [];
    for (const glyph of glyphs) {
      const icon = drawIcon && glyph.icon;
      if (icon || rowRuns.at(-1)?.icon || rowRuns.at(-1)?.red !== glyph.red) {
        rowRuns.push({ red: glyph.red, icon, glyphs: [] });
      }
      rowRuns.at(-1).glyphs.push(glyph);
    }
    let prefix = '';
    for (const run of rowRuns) {
      const runLeft = left + (prefix ? measure(prefix, size).width : 0);
      const rowTop = top + lineHeight * row;
      if (run.icon) {
        // About one character tall, centered in the place its glyph measures.
        const place = measure(run.glyphs[0].text, size).width;
        const iconSize = Math.max(1, Math.round(Math.min(size * 1.05, place, lineHeight)));
        const node = drawIcon(layer, run.icon, runLeft + (place - iconSize) / 2, rowTop + (lineHeight - iconSize) / 2, iconSize);
        node.visible = false;
        runs.push({ node, glyphs: run.glyphs });
      } else {
        const label = textNode(layer, '', runLeft, rowTop,
          width, { size, weight: '700', wrap: false, fit: false, color: run.red ? palette.red : palette.ink });
        runs.push({ label, glyphs: run.glyphs });
      }
      prefix += run.glyphs.map((glyph) => glyph.text).join('');
    }
  });
  return (shown) => {
    let changed = false;
    for (const { label, node, glyphs } of runs) {
      if (node) {
        const visible = glyphs[0].order < shown;
        if (node.visible !== visible) { node.visible = visible; changed = true; }
        continue;
      }
      const next = glyphs.filter((glyph) => glyph.order < shown).map((glyph) => glyph.text).join('');
      if (next !== label.text) { label.text = next; changed = true; }
    }
    return changed;
  };
}

function compactLabel(parent, value, x, y, width, options) {
  const label = textNode(parent, compact(value), x, y, width, { ...options, wrap: false, fit: false });
  for (let places = 1; label.width > width && places >= 0; places -= 1) {
    label.text = compact(value, places);
  }
  // Fewer decimal places first, then a smaller font (single-line rule).
  fitTextWidth(label, width);
  if (options.align === 'right') label.x = x + Math.max(0, width - label.width);
  return label;
}

export function createGameView(app, dispatch, restore, replace, onNavigate, browser = window, saveManagement = {}, audio = {}) {
  const developmentToolsEnabled = typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__;
  let settingsTitleClicks = 0;
  let developmentTitleTarget;
  let estateDevelopmentPanel;
  let developmentPanelRequest;
  const root = new Container();
  const clip = inkGraphics();
  app.stage.addChild(root, clip);
  root.mask = clip;
  let current = homePage;
  let pageParent;
  let linkedEntryParent;
  let navigationEpoch = 0;
  let navigation = gameHistory(browser);
  // Direct links add their parent entries on the first user activation, so browsers keep them.
  let directLinkParentsPending;
  let merchantDialogEpoch = 0;
  const managerConversations = new Map();
  const managerDailyLines = new WeakMap();
  const managerCandidates = new Map();
  const managerTapTimes = new Map();
  const managerSelections = new WeakMap();
  let managerConversationSequence = 0;
  let managerSpeech;
  let managerSpeechMount;
  let managerCardSpeech;
  let managerCardSpeechMount;
  // Further directory cards replying at the same time as the card above (gift to all).
  const managerExtraCardReplies = [];
  let managerBannerMount;
  const visibleWeatherImages = new Set();
  let managerPortraitMounts = new Map();
  let managerSpeechWasVisible = false;
  let routeDialogSequence = 0;
  let applyingRoute = false;
  let layout;
  let world;
  let status;
  let waiting = false;
  // True while the running action is a quiet one (see quietAction).
  let quietWaiting = false;
  let pendingRender = false;
  let navigationMenu;
  let modal;
  let pendingModal;
  // The opaque sheet of the drawn dialog in frame coordinates; page plots wholly under it unload.
  let modalCover;
  let nextDialogSampleAt = 0;
  let updateDialogSampleProgress;
  let notices;
  let floating;
  // Whether the latest press came from a finger or pen; floats rise clear of it (see drawFeedback).
  let lastPressTouch = false;
  let point;
  let scrollTarget;
  let focusIndex = -1;
  let controls = [];
  let building = false;
  let drag = null;
  let sliderDrag = null;
  let treeGesture = false;
  let coast = null;
  let scrollActivity = -Infinity;
  let pressedPointer = null;
  let needsRender = false;
  let blockTap = false;
  let feedbackLayer;
  let noticeNode;
  let floatNode;
  let drawn;
  let estateMap;
  let retainedEstate;
  // New-estate introduction ({ stage: 'speech' | 'spotlight', session }) and task explanation
  // ({ taskId, session }); both draw through one onboarding overlay mount.
  let intro;
  let introChecked = false;
  let taskTalk;
  let onboardingMount;
  // The overlay was drawn below the open dialog (a map wish talk under its gift dialog).
  let onboardingUnderModal = false;
  // The 「送礼」 control drawn inside a map wish talk's bubble, kept when the overlay takes the controls.
  let extraControls = [];
  // Stands for an inline item icon in a wish line; measured as text so line fitting counts its width.
  const wishIconMark = '〓';
  const wishIconUrls = new Map();
  // The estate map's wish bubbles read today's wishes and their item icons through these.
  const managerWish = {
    getWishes: (role) => managerWishes(role),
    getIcon: (id) => textures.get(wishIconUrl(id)),
    loadIcon(id) {
      const url = wishIconUrl(id);
      touchImage(url, 'icon');
      return loadImage(url, false);
    },
  };
  const estateSurpriseState = { balloon: null, feedback: null };
  function clearEstateSurprise() {
    estateSurpriseState.balloon = null;
    estateSurpriseState.feedback = null;
  }
  let spotlightRect;
  // 0 = task banner shown, 1 = faded out for an explanation.
  let bannerFade = 0;
  let bannerFadeTarget = 0;
  // The page whose top banner `bannerFade` applies to; banners elsewhere draw as usual.
  let bannerPage;
  // A 「前往」 from a starter task: { taskId, page, focus } until that page is built.
  let pendingPageGuide;
  // Deep-button guide after that page's telling: { taskId, page, chain } (task-guide.js). Not saved.
  let taskGuide;
  // The lit control of the shown task guide: { rect, run, final } in root coordinates.
  let taskGuideSpot;
  // Research trees mounted in the current build; each offers guideTarget(key).
  let guideTrees = [];
  let lastBannerFadeAt;
  let lastResearchReady;
  // Any change to the stage sets this; the stage is rendered only on dirty frames (plus a slow
  // safety refresh), never skipped when something may have changed.
  let frameDirty = true;
  let lastRenderAt = -Infinity;
  const markDirty = () => { frameDirty = true; };
  const openingTasks = createLoadingTasks(markDirty);
  const weatherCloudUrl = estateCloudAssetUrl();
  const estateWeatherSession = createEstateWeatherSession();
  let estateDayPreview = new URLSearchParams(browser?.location?.search).get('estateDay') === '60';
  let estateClock = createEstateClock(undefined, { preview: estateDayPreview });
  const initialSceneTime = estateClock.sample();
  let nightShift = inNightShift(initialSceneTime.second);
  let sceneTime = initialSceneTime;
  let sceneVariant = sceneVariantAt(sceneTime, false);
  let nextSceneSample = 0;

  const estateSessionSeed = Math.floor(Math.random() * 0x100000000);
  // The estate models the opening waits for are opening tasks with the same deadline as images.
  const estateOpeningLoads = {
    get active() { return openingTasks.active; },
    track: (key, work) => openingTasks.run(key, () => loadWithDeadline(work)),
  };
  let openingScreen;
  let offlineOpening;
  const openingBlocked = () => openingScreen?.blocking || Boolean(offlineOpening);
  let progressTiming;
  let progressEpoch;
  let lastProgressClock;
  let syncPlotVisibility;
  let plotSharedLoad;
  let scrollImages;
  let listRow;
  // While set, touchImage also records each [url, category] here (a virtual list row's shape).
  let imageTouchLog;
  // Virtual scrollList row shapes by content key, oldest first: { height, controls, touches }.
  const virtualRowShapes = new Map();
  const virtualRowShapeLimit = 4096;
  const progressBars = new Set();
  const countdowns = new Set();
  // Production yield floats. `yieldWatch` holds the slots whose countdown the last build drew
  // (key -> { type, kind, index }); `yieldFloats` the running floats by slot key ({ id, amount,
  // started }), which outlive rebuilds; `yieldNodes` the per-frame updates of drawn floats.
  const yieldWatch = new Map();
  const yieldFloats = new Map();
  const yieldNodes = new Set();
  // The drawn world counts as a comparison base only when it was shown live (visible, not busy).
  let yieldBase = false;
  let yieldEpoch;
  let yieldCheckedAt = -Infinity;
  const activePlots = new Set();
  const visiblePlotIds = new Set();
  const facilitySceneTextures = new Map();
  const cropPlots = new Map();
  const livestockTextures = new Map();
  const livestockBatches = new Map();
  const tinyHarvests = new Map();
  const fishTextures = new Map();
  const fishBatches = new Map();
  const miningTextures = new Map();
  const workshopTextures = new Map();
  const workshopMotionStates = new Map();
  const locals = Object.fromEntries(Object.keys(pages).map((page) => [page, { scroll: 0 }]));
  const textures = new Map();
  // Only the selected CG and logo opening URLs use smooth sampling. Keep the policy by URL
  // so a later caller/retry cannot switch a shared opening source back to nearest.
  const smoothImages = new Set();
  // Linear, mipmapped views of nearest-sampled images for strong downscaling (shared pixels, own GPU texture).
  const smoothTextures = new Map();
  // Silhouette copies of loaded images (url -> texture), generated once per source image.
  const silhouetteTextures = new Map();
  const failedImages = new Set();
  const loadingImages = new Map();
  // LRU order (oldest first) of page icons and scenes drawn by drawImage, url -> category.
  const imageUse = new Map();
  // Urls used by any animation loader: never evicted, even if a page also draws them as icons.
  const pinnedImages = new Set();
  // Urls drawn since the current page build started; these may be on screen and are never evicted.
  let imagesInUse = new Set();
  const unloadingImages = new Map();
  // Animations parked during a rebuild, keyed by type/slot/batch, waiting to be re-attached.
  const retainedAnimations = new Map();
  const frame = { width: 0, height: 0 };

  const scale = () => 1;
  function pauseManagerSpeech() {
    managerSpeech?.pause();
    managerCardSpeech?.pause();
    for (const { speech } of managerExtraCardReplies) speech.pause();
    audio.stopDialogue?.();
    managerSpeechWasVisible = false;
  }

  function resetManagerSpeech() {
    if (managerSpeech || managerCardSpeech || managerExtraCardReplies.length) pauseManagerSpeech();
    managerSpeech = undefined;
    managerSpeechMount = undefined;
    managerCardSpeech = undefined;
    managerCardSpeechMount = undefined;
    managerExtraCardReplies.length = 0;
    managerBannerMount = undefined;
    visibleWeatherImages.clear();
  }

  function progressClock(now) {
    const elapsed = progressTiming ? Math.max(0, now - progressTiming.anchor) : 0;
    const projected = world.clockMs + elapsed;
    lastProgressClock = Math.max(lastProgressClock ?? projected, projected);
    return lastProgressClock;
  }

  function currentBatch(source, fallback) {
    if (!source) return fallback;
    const collection = source.type === 'station' ? world?.stations : world?.facilities;
    return collection?.[source.kind]?.[source.index]?.batch;
  }

  function bindCountdownText(label, readValue, align, readTone) {
    if (!readValue) return;
    const epoch = navigationEpoch;
    const row = listRow?.layer;
    let lastColor;
    const update = (clock) => {
      if (label.destroyed || epoch !== navigationEpoch) return false;
      if (row && !row.visible) return true;
      const next = number(readValue(clock));
      if (label.text !== next) {
        label.text = next;
        align();
        markDirty();
      }
      const color = readTone?.() === 'danger' ? palette.red : palette.ink;
      if (color !== lastColor) { label.style.fill = color; lastColor = color; markDirty(); }
      return true;
    };
    update(progressClock(performance.now()));
    countdowns.add(update);
  }

  const yieldKey = (source) => source.type + ':' + source.kind + ':' + source.index;
  const slotBatch = (state, source) =>
    (source.type === 'station' ? state?.stations : state?.facilities)?.[source.kind]?.[source.index]?.batch;

  // Compares the watched slots of two consecutive live worlds and starts or extends a float per
  // slot that finished batches. Runs once per world update over the slots the last build drew.
  // A changed batch counts as finished when its end lies within the advanced time; a capsule use
  // (capsules spent between the worlds) also advances its own category by the skipped minutes.
  // Batches that finished between the two worlds and the batch now running repeat the same
  // recipe back to back; the credit per item never exceeds the item's real produced increase.
  function detectYields(previous, next) {
    const now = performance.now();
    for (const [key, entry] of yieldFloats) if (now - entry.started >= yieldFloatMs) yieldFloats.delete(key);
    if (!yieldWatch.size) return;
    const spent = (previous.capsules ?? 0n) - (next.capsules ?? 0n);
    const skipped = spent > 0n ? Number(spent / capsulesPerMinute) * capsuleStepDurationMs(next) : 0;
    const changed = [];
    const advancedKinds = new Set();
    for (const [key, source] of yieldWatch) {
      const before = slotBatch(previous, source);
      if (!before) continue;
      const after = slotBatch(next, source);
      if (after && after.id === before.id && after.start === before.start && after.end === before.end) continue;
      changed.push({ key, source, before, after });
      // Only a capsule moves a running batch while its end is still ahead of the clock.
      if (skipped && before.end > next.clockMs) advancedKinds.add(source.type + ':' + source.kind);
    }
    const groups = new Map();
    for (const { key, source, before, after } of changed) {
      const skip = advancedKinds.has(source.type + ':' + source.kind) ? skipped : 0;
      if (before.end > next.clockMs + skip) continue;
      let amount = BigInt(before.amount);
      const length = after ? after.end - after.start : 0;
      if (after?.id === before.id && length > 0) {
        const repeats = Math.max(0, Math.floor((after.start + skip - before.end) / length));
        amount += BigInt(repeats) * BigInt(after.amount);
      }
      if (!groups.has(before.id)) groups.set(before.id, []);
      groups.get(before.id).push({ key, amount });
    }
    for (const [id, entries] of groups) {
      let left = BigInt(next.stats?.produced?.[id] ?? 0n) - BigInt(previous.stats?.produced?.[id] ?? 0n);
      for (const { key, amount } of entries) {
        if (left <= 0n) break;
        const credit = amount < left ? amount : left;
        left -= credit;
        const entry = yieldFloats.get(key);
        // Batches finishing while the slot's float still runs join its total.
        if (entry?.id === id) entry.amount += credit;
        else yieldFloats.set(key, { id, amount: credit, started: now });
      }
    }
  }

  // Draws the running float of `source` with its bottom right corner at (right, bottom). Page
  // anchors are skipped while a dialog covers the page; the dialog draws its own anchor.
  function yieldAnchor(parent, local, source, right, bottom) {
    if (modal && local !== modal) return;
    const entry = yieldFloats.get(yieldKey(source));
    if (!entry || performance.now() - entry.started >= yieldFloatMs) return;
    const layer = new Container();
    layer.eventMode = 'none';
    layer.label = 'production-yield-float';
    parent.addChild(layer);
    const caption = textNode(layer, '+' + compact(entry.amount), yieldIconSize + 4, 0, 160,
      { size: 17, weight: '800', wrap: false, color: palette.green });
    caption.style.stroke = { color: palette.cream, width: 4, join: 'round' };
    const height = Math.max(yieldIconSize, caption.height);
    caption.y = (height - caption.height) / 2;
    drawImage(layer, entry.id, 0, (height - yieldIconSize) / 2, yieldIconSize, yieldIconSize, false, false);
    let shown = entry.amount;
    const row = listRow?.layer;
    const update = (now) => {
      if (layer.destroyed) return false;
      const elapsed = (now - entry.started) / yieldFloatMs;
      if (elapsed >= 1) {
        layer.visible = false;
        markDirty();
        return false;
      }
      if (entry.amount !== shown) {
        shown = entry.amount;
        caption.text = '+' + compact(shown);
      }
      layer.position.set(right - (yieldIconSize + 4 + caption.width), bottom - height - 2 - elapsed * yieldFloatRise);
      layer.alpha = 1 - elapsed;
      if (!row || row.visible) markDirty();
      return true;
    };
    if (update(performance.now())) yieldNodes.add(update);
  }

  function updateBatchDisplays(now) {
    const clock = progressClock(now);
    for (const updates of [countdowns, progressBars]) {
      for (const update of updates) if (!update(clock)) updates.delete(update);
    }
    return clock;
  }

  const requestRender = () => {
    needsRender = true;
    markDirty();
    if (pendingRender) return;
    pendingRender = true;
    requestAnimationFrame(() => {
      pendingRender = false;
      if (needsRender && !treeGesture && (pressedPointer === null || sliderDrag)) redraw();
    });
  };

  function loadImage(url, requiredForOpening = true) {
    const texture = textures.get(url);
    if (texture && !texture.destroyed) return Promise.resolve(texture);
    if (texture) textures.delete(url);
    if (failedImages.has(url)) return Promise.resolve(undefined);
    if (loadingImages.has(url)) return loadingImages.get(url);
    // Assets owns the cache. Wait for any prior eviction before requesting it again.
    const unloading = unloadingImages.get(url);
    const requestTexture = async () => {
      if (unloading) await unloading;
      return Assets.load(url);
    };
    const fetchTexture = async () => {
      // Only the winning await may publish. A timed-out Assets request can finish
      // internally later, but its continuation cannot populate our live texture map.
      const asset = openingTasks.active && requiredForOpening ? await loadWithDeadline(requestTexture) : await requestTexture();
      if (!asset || asset.destroyed || !asset.width || !asset.height) throw new Error('图片无效');
      asset.source.scaleMode = smoothImages.has(url) ? 'linear' : 'nearest';
      textures.set(url, asset);
      markDirty();
      return asset;
    };
    const request = requiredForOpening ? openingTasks.run('image:' + url, fetchTexture) : fetchTexture();
    const pending = request.catch(() => {
      failedImages.add(url);
      // A hashed image missing from the server usually means a newer build replaced this one.
      reportAssetLoadFailure();
    }).finally(() => loadingImages.delete(url));
    loadingImages.set(url, pending);
    return pending;
  }

  function prepareTextures(key, work) {
    // This separate task includes atlas validation/slicing, beyond the image requests.
    return openingTasks.run('textures:' + key, work).catch(() => {});
  }

  function loadOpeningImage(url, scaleMode = 'linear') {
    // Opening URLs belong only to this overlay. Its two selected textures have
    // no icon/scene LRU category and retain the existing cache ownership.
    if (scaleMode === 'linear') smoothImages.add(url);
    return loadImage(url);
  }

  function unavailableTextures(key) {
    prepareTextures(key, () => { throw new Error('动画资源资料缺失或无效'); });
  }

  async function retryOpeningResources() {
    // Failed Assets promises are explicitly removed before a fresh request. Successful
    // page/animation textures retain their normal bounded/pinned cache ownership.
    // Let current preparations settle before discarding their destination entries.
    // A slow unrelated atlas can otherwise complete into an entry we already removed.
    await openingTasks.settlePending();
    const failedKeys = new Set(openingTasks.snapshot().failed.map((task) => task.key));
    const failed = [...failedImages].filter((url) => failedKeys.has('image:' + url));
    // Failed estate GLBs leave the Assets cache the same way; a new request waits for the eviction.
    const modelsReleased = loadWithDeadline(() => releaseEstateModels(failedKeys), 5000);
    await Promise.allSettled([modelsReleased, ...failed.map((url) => {
      let unloading = unloadingImages.get(url);
      if (!unloading) {
        unloading = Assets.unload(url).catch(() => {}).finally(() => {
          if (unloadingImages.get(url) === unloading) unloadingImages.delete(url);
        });
        unloadingImages.set(url, unloading);
      }
      // Keep the actual unload in the shared map even when this short wait times out;
      // a new request must never race an outstanding texture destruction.
      return loadWithDeadline(() => unloading, 5000);
    })]);
    for (const url of failed) failedImages.delete(url);
    for (const cache of [cropPlots, livestockTextures, fishTextures, miningTextures, workshopTextures]) {
      for (const [key, entry] of cache) {
        if (!entry.textures && failedKeys.has(entry.loadingKey) &&
            openingTasks.state(entry.loadingKey) === 'failed') cache.delete(key);
      }
    }
    plotSharedLoad = undefined;
    openingTasks.clearFailures(failedKeys);
    // The retained map issues new opening tasks for its failed images and models.
    retainedEstate?.map?.retryFailedAssets(failedKeys);
    openingScreen.retryArt();
    requestRender();
  }

  openingScreen = createLoadingScreen(app, {
    tasks: openingTasks, load: loadOpeningImage, markDirty, retry: retryOpeningResources,
    retryStartup: () => saveManagement.retryInitialization?.(),
    onComplete: () => {
      const now = performance.now();
      estateClock.start?.(now);
      estateWeatherSession.start(now);
      syncSceneTime(now);
      syncPlotVisibility?.();
      requestRender();
    },
  });

  function beginOfflineOpening() {
    const preparedArt = openingScreen.completedArt;
    if (!preparedArt || offlineOpening) return;
    if (developmentToolsEnabled) closeEstateDevelopmentPanel();
    endTaskGuide();
    offlineOpening = createLoadingScreen(app, {
      preparedArt, markDirty, onComplete: cancelOfflineOpening,
    });
    root.eventMode = 'none';
    pressedPointer = null;
    treeGesture = false;
    coast = null;
    const cancelSlider = sliderDrag?.cancel;
    sliderDrag = null;
    endPointer(undefined, true);
    cancelSlider?.();
    if (layout) offlineOpening.resize(layout);
    markDirty();
  }

  function cancelOfflineOpening() {
    if (!offlineOpening) return;
    offlineOpening.cancel();
    offlineOpening = undefined;
    root.eventMode = 'static';
    syncPlotVisibility?.();
    markDirty();
  }

  // Animation scenes (crop plants, livestock, fish, workshop) load through here and are pinned.
  function loadAnimationImage(url) {
    pinnedImages.add(url);
    return loadImage(url);
  }

  // Map decorations may download while the opening is visible, but
  // optional decoration cannot add opening requirements, failures, or retries.
  function loadOptionalAnimationImage(url) {
    pinnedImages.add(url);
    return loadImage(url, false);
  }

  function touchImage(url, category) {
    imageTouchLog?.push([url, category]);
    imagesInUse.add(url);
    if (!category) return;
    imageUse.delete(url);
    imageUse.set(url, category);
  }

  // Whenever a manager or merchant portrait is shown, load the plain portrait first and then
  // the gift-reaction one ('happy' for a wished item), so the rebuild after a gift finds both
  // cached and the portrait never blanks while a new expression downloads.
  function preloadGiftPortraits(role, gender) {
    const [plain, wished] = ['smile', 'happy'].map((expression) => assetUrl(managerPortraitPath(role, gender, expression)));
    for (const url of [plain, wished]) touchImage(url, 'scene');
    if (textures.has(plain) && textures.has(wished)) return;
    void loadImage(plain, false).then(() => loadImage(wished, false));
  }

  // Evicts least recently drawn icons and scenes beyond their limits. Only loaded textures that
  // no animation uses and the current page has not drawn are candidates.
  function trimImages() {
    for (const [category, limit] of [['icon', iconCacheLimit], ['scene', sceneCacheLimit]]) {
      let count = 0;
      for (const [url, kind] of imageUse) if (kind === category && textures.has(url) && !pinnedImages.has(url)) count += 1;
      if (count <= limit) continue;
      for (const [url, kind] of imageUse) {
        if (count <= limit) break;
        if (kind !== category || !textures.has(url) || pinnedImages.has(url) || imagesInUse.has(url) ||
            loadingImages.has(url)) continue;
        textures.delete(url);
        imageUse.delete(url);
        smoothTextures.get(url)?.destroy(true);
        smoothTextures.delete(url);
        silhouetteTextures.get(url)?.texture.destroy(true);
        silhouetteTextures.delete(url);
        count -= 1;
        // Assets.unload destroys the texture and drops it from the Assets caches; a later
        // drawImage reloads it (normally from the browser HTTP cache).
        const unloading = Assets.unload(url).catch(() => {}).finally(() => {
          if (unloadingImages.get(url) === unloading) unloadingImages.delete(url);
        });
        unloadingImages.set(url, unloading);
      }
    }
  }

  function mountWeatherImage(parent, pathFor, box, { crop, rounded, outdoor, rainShelter }) {
    const { x, y, width, height } = box;
    const layer = parent.addChild(new Container({ label: 'weather-scene' }));
    layer.eventMode = 'none';
    const clip = inkGraphics();
    if (rounded) clip.roundRect(x, y, width, height, 10);
    else clip.rect(x, y, width, height);
    parent.addChild(clip.fill(0xffffff));
    layer.mask = clip;

    const image = layer.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: true }));
    image.visible = false;
    const sheltered = rainShelter && ((px, py, length) =>
      px >= image.x + image.width * rainShelter.left &&
      px - length * 0.33 <= image.x + image.width * rainShelter.right &&
      py + length >= image.y + image.height * rainShelter.top &&
      py <= image.y + image.height * rainShelter.bottom);
    const rain = outdoor && mountSceneRain(layer, { ...box, sheltered });
    let visible;
    let requestedVariant;
    // A mounted layer keeps its current scene in use while scrolled out, so trimming cannot evict it.
    const keepScene = () => touchImage(assetUrl(pathFor(sceneVariant)), 'scene');
    keepScene();
    function update(now) {
      if (layer.destroyed) {
        visibleWeatherImages.delete(update);
        return;
      }
      if (requestedVariant !== sceneVariant) {
        const variant = requestedVariant = sceneVariant;
        if (image.visible) {
          image.visible = false;
          image.texture = Texture.EMPTY;
          markDirty();
        }
        const url = assetUrl(pathFor(variant));
        touchImage(url, 'scene');
        const apply = (texture) => {
          if (!texture || texture.destroyed || layer.destroyed || variant !== requestedVariant || !visible) return;
          const factor = (crop ? Math.max : Math.min)(width / texture.width, height / texture.height);
          image.texture = texture;
          image.scale.set(factor);
          image.position.set(x + (width - texture.width * factor) / 2, y + (height - texture.height * factor) / 2);
          image.visible = true;
          touchImage(url, 'scene');
          markDirty();
        };
        const cached = textures.get(url);
        if (cached && !cached.destroyed) apply(cached);
        else void loadImage(url).then(apply);
      }
      if (rain && rain(now, image.visible ? estateWeatherSession.rain : 0)) markDirty();
    }
    return (shown) => {
      if (visible === shown) return;
      visible = shown;
      layer.visible = shown;
      // Pixi rewrites a visible mask left behind by a hidden layer (pixijs#12295), so hide it together.
      clip.visible = shown;
      if (shown) {
        visibleWeatherImages.add(update);
        update(performance.now());
      } else {
        visibleWeatherImages.delete(update);
        requestedVariant = undefined;
        keepScene();
      }
    };
  }

  function facilitySceneSource(plot) {
    const id = plot.batch.id;
    if (plot.type === 'mining') return { paths: mineScenePaths, size: miningVisuals.sceneSize };
    if (plot.type === 'livestock') {
      if (!Object.hasOwn(livestockSpecies, id)) return;
      const { background: barn } = livestockTextureSources(id);
      if (barn) return { paths: { barn }, size: livestockFrameSize };
      return;
    }
    if (plot.type === 'fish') {
      const pond = fishHabitats[fishSpecies[id]?.habitat]?.pond;
      if (pond) return { paths: { pond }, size: fishFrameSize };
      return;
    }
    return { paths: fieldScenePaths, size: plotFrameSize };
  }

  function loadFacilityScene(source, variant) {
    const layers = Object.entries(source.paths);
    const key = variant + '|' + layers.map(([, path]) => path).join('|');
    const existing = facilitySceneTextures.get(key);
    if (existing) return existing;
    const entry = {};
    facilitySceneTextures.set(key, entry);
    // Facility backgrounds follow the active weather after the opening. A missing
    // layer leaves its animation blank without adding an opening requirement.
    let urls;
    try {
      urls = layers.map(([name, path]) => [name, assetUrl(sceneVariantPath(normalizeAssetPath(path), variant))]);
    } catch {
      reportAssetLoadFailure();
      return entry;
    }
    const register = (assets) => {
      if (assets.some(([, texture]) => !texture || texture.destroyed)) return;
      if (assets.some(([, texture]) => texture.width !== source.size || texture.height !== source.size)) {
        reportAssetLoadFailure();
        return;
      }
      entry.textures = Object.fromEntries(assets);
    };
    const cached = urls.map(([name, url]) => [name, textures.get(url)]);
    if (cached.every(([, texture]) => texture && !texture.destroyed)) {
      for (const [, url] of urls) pinnedImages.add(url);
      register(cached);
    } else {
      void Promise.all(urls.map(async ([name, url]) => [name, await loadOptionalAnimationImage(url)]))
        .then((assets) => {
          register(assets);
          // The observer consults the current variant and viewport again. A load
          // completing after an intervening change never mutates an old holder.
          if (entry.textures && variant === sceneVariant) syncPlotVisibility?.();
        });
    }
    return entry;
  }

  function mountFacilityWeather(plot, source) {
    const { scene, size, layers, actors } = plot.animation.environment;
    const { holder, type, batch: { id } } = plot;
    const outdoor = type !== 'livestock' || tinyLivestock[id]?.mode === 'flight';
    let sheltered;
    if (type === 'mining') {
      const { mask } = miningVisuals.sparks;
      const xs = mask.filter((_, index) => index % 2 === 0);
      const ys = mask.filter((_, index) => index % 2 === 1);
      const left = Math.min(...xs);
      const right = Math.max(...xs);
      const top = Math.min(...ys);
      const bottom = Math.max(...ys);
      sheltered = (x, y, length) => x >= left - length && x <= right + length && y + length >= top && y <= bottom;
    } else if (type === 'livestock' && outdoor) {
      sheltered = (x, y, length) => y + length < 45 + Math.abs(x - size / 2) * 0.29;
    }
    const sprites = Object.entries(layers);
    const rain = outdoor ? mountSceneRain(scene, { width: size, height: size, sheltered }) : undefined;
    let requestedVariant;
    let requestedScene;
    let shownVariant;
    return (now) => {
      if (requestedVariant !== sceneVariant) {
        requestedVariant = sceneVariant;
        requestedScene = loadFacilityScene(source, requestedVariant);
      }
      if (shownVariant !== requestedVariant) {
        const assets = requestedScene.textures;
        if (!assets) {
          if (holder.visible) {
            holder.visible = false;
            markDirty();
          }
          return false;
        }
        for (const [key, sprite] of sprites) sprite.texture = assets[key];
        const actorTint = outdoor ? sceneActorTints[requestedVariant] : sceneActorTints.day;
        for (const actor of actors) actor.tint = actorTint;
        holder.visible = true;
        shownVariant = requestedVariant;
        markDirty();
      } else if (!holder.visible) {
        // A pending variant can switch back to the already mounted one.
        holder.visible = true;
        markDirty();
      }
      return rain?.(now, estateWeatherSession.rain);
    };
  }

  function loadPlotTextures(id) {
    const existing = cropPlots.get(id);
    if (existing) return existing.textures;
    const visual = cropVisuals[id];
    const individual = visual?.mode === 'individual';
    if (!individual && id !== 'C01') return unavailableTextures('crop:' + id);
    const crop = { loadingKey: 'textures:crop:' + id };
    cropPlots.set(id, crop);
    plotSharedLoad ??= Promise.all(plotSharedTextureKeys.filter((key) => !Object.hasOwn(fieldScenePaths, key))
      .map(async (key) => [key, await loadAnimationImage(assetUrl(plotSharedPath(key)))]))
      .then((entries) => entries.every(([, texture]) => texture) ? new Map(entries) : undefined);

    if (individual) {
      if (visual.stages?.length !== 4) return unavailableTextures('crop:' + id);
      const retained = visual.harvestMode === 'retainedPlant';
      if (retained && !visual.repeatBare) return unavailableTextures('crop:' + id);
      const plantLoad = Promise.all(visual.stages.map((stage) =>
        loadAnimationImage(assetUrl(stage.path))));
      const bareLoad = retained
        ? loadAnimationImage(assetUrl(visual.repeatBare.path)) : Promise.resolve(undefined);
      prepareTextures('crop:' + id, () => Promise.all([plotSharedLoad, plantLoad, bareLoad]).then(([shared, plants, bare]) => {
        if (!shared || plants.some((texture, index) => !texture ||
            texture.width !== visual.stages[index].width || texture.height !== visual.stages[index].height)) throw new Error('作物纹理无效');
        if (retained && (!bare || bare.width !== visual.repeatBare.width || bare.height !== visual.repeatBare.height)) throw new Error('作物成年纹理无效');
        crop.textures = { shared, plants, visual, bare };
        if (visiblePlotIds.has(id)) requestRender();
      }));
      return;
    }

    const atlasLoad = loadAnimationImage(assetUrl(cropAtlasPath(id)));
    const frontLoad = loadAnimationImage(assetUrl(cropAtlasPath(id, '-front')));
    prepareTextures('crop:' + id, () => Promise.all([plotSharedLoad, atlasLoad, frontLoad]).then(([shared, atlas, front]) => {
      const size = plotFrameSize;
      if (!shared || !atlas || !front || atlas.width !== size * 2 || atlas.height !== size * 2 ||
          front.width !== size * 2 || front.height !== size * 2) throw new Error('小麦图集无效');
      const frames = (texture) => Array.from({ length: 4 }, (_, index) => new Texture({
        source: texture.source,
        frame: new Rectangle(index % 2 * size, Math.floor(index / 2) * size, size, size),
      }));
      crop.textures = { shared, stages: frames(atlas), frontStages: frames(front) };
      if (visiblePlotIds.has(id)) requestRender();
    }));
  }

  function loadLivestockTextures(id) {
    if (!Object.hasOwn(livestockSpecies, id)) return unavailableTextures('livestock:' + id);
    const sources = livestockTextureSources(id);
    const { atlas: { frameSize, frames } = {}, rows, feed: feedTexture } = sources;
    if ((tinyLivestock[id]?.mode !== 'flight' && (!feedTexture?.path || feedTexture.size?.length !== 2)) ||
        !sources.background || !sources.atlas?.path || !frameSize || !frames || !sources.product || !rows) {
      return unavailableTextures('livestock:' + id);
    }
    const existing = livestockTextures.get(id);
    if (existing) return existing.textures;
    const entry = { loadingKey: 'textures:livestock:' + id };
    livestockTextures.set(id, entry);
    prepareTextures('livestock:' + id, () => Promise.all([
      loadAnimationImage(assetUrl(sources.atlas.path)),
      loadAnimationImage(assetUrl(itemIconPath(sources.product))),
      feedTexture && loadAnimationImage(assetUrl(feedTexture.path)),
    ]).then(([atlas, product, feed]) => {
      if (!atlas || !product || atlas.width !== frameSize * frames || atlas.height !== frameSize * rows ||
          product.width !== 96 || product.height !== 96 ||
          (feedTexture && (!feed || feed.width !== feedTexture.size[0] || feed.height !== feedTexture.size[1]))) {
        throw new Error('畜牧纹理无效');
      }
      const stages = Array.from({ length: rows }, (_, stage) => Array.from({ length: frames }, (_, frame) =>
        new Texture({ source: atlas.source, frame: new Rectangle(frame * frameSize, stage * frameSize, frameSize, frameSize) })));
      entry.textures = { stages, product, feed };
      if (visiblePlotIds.has(id)) requestRender();
    }));
  }

  function syncLivestockBatches(nextWorld, harvestNow) {
    const present = new Set();
    const spent = harvestNow === undefined ? 0n : (world.capsules ?? 0n) - (nextWorld.capsules ?? 0n);
    const skipped = spent > 0n ? Number(spent / capsulesPerMinute) * capsuleStepDurationMs(nextWorld) : 0;
    for (const [index, facility] of (nextWorld?.facilities.L ?? []).entries()) {
      const batch = facility.batch;
      if (!batch || !Object.hasOwn(livestockSpecies, batch.id)) continue;
      const key = 'L:' + index;
      present.add(key);
      const previous = livestockBatches.get(key);
      if (previous?.id === batch.id && previous.start === batch.start && previous.end === batch.end) continue;
      const sameAnimal = previous?.id === batch.id;
      if (tinyLivestock[batch.id]) {
        if (!sameAnimal) tinyHarvests.delete(key);
        else if (harvestNow !== undefined) {
          // An unchanged or merely shifted batch cannot prove that this slot produced anything.
          // A capsule shifts the real restart time back by its skipped duration, too.
          const natural = previous.end <= batch.start;
          const shiftedRestart = skipped > 0 && batch.start < previous.end && previous.end <= batch.start + skipped;
          if ((natural || shiftedRestart) && batch.start <= nextWorld.clockMs &&
              (nextWorld.stats.produced?.[batch.id] ?? 0n) > (world.stats.produced?.[batch.id] ?? 0n)) {
            const age = natural ? nextWorld.clockMs - batch.start : 0;
            tinyHarvests.set(key, { at: harvestNow - age, duration: previous.end - previous.start });
          }
        }
      } else tinyHarvests.delete(key);
      livestockBatches.set(key, {
        id: batch.id, start: batch.start, end: batch.end,
        previousHarvestAt: sameAnimal && previous.end === batch.start ? batch.start : undefined,
      });
    }
    for (const key of livestockBatches.keys()) if (!present.has(key)) {
      livestockBatches.delete(key);
      tinyHarvests.delete(key);
    }
  }

  function loadFishTextures(id) {
    if (!Object.hasOwn(fishSpecies, id)) return unavailableTextures('fish:' + id);
    const species = fishSpecies[id];
    const habitat = fishHabitats[species?.habitat];
    if (!habitat?.pond || !species.stages) return unavailableTextures('fish:' + id);
    const existing = fishTextures.get(id);
    if (existing) return existing.textures;
    const entry = { loadingKey: 'textures:fish:' + id };
    fishTextures.set(id, entry);
    prepareTextures('fish:' + id, () => loadAnimationImage(assetUrl(fishAtlasPath(id))).then((atlas) => {
      const size = fishFrameSize;
      const rows = fishSpecies[id].stages;
      if (!atlas || atlas.width !== size * fishIdleFrames || atlas.height !== size * rows) {
        throw new Error('鱼塘图集无效');
      }
      const stages = Array.from({ length: rows }, (_, stage) => Array.from({ length: fishIdleFrames }, (_, frame) =>
        new Texture({ source: atlas.source, frame: new Rectangle(frame * size, stage * size, size, size) })));
      entry.textures = { stages };
      if (visiblePlotIds.has(id)) requestRender();
    }));
  }

  function syncFishBatches(nextWorld) {
    const present = new Set();
    for (const [index, facility] of (nextWorld?.facilities.F ?? []).entries()) {
      const batch = facility.batch;
      if (!batch || !Object.hasOwn(fishSpecies, batch.id)) continue;
      present.add(index);
      const previous = fishBatches.get(index);
      if (previous?.id === batch.id && previous.start === batch.start && previous.end === batch.end) continue;
      fishBatches.set(index, { id: batch.id, start: batch.start, end: batch.end });
    }
    for (const index of fishBatches.keys()) if (!present.has(index)) fishBatches.delete(index);
  }

  function loadWorkshopTextures(id, kind) {
    if (!data.items[id]) return unavailableTextures('workshop:' + kind + ':' + id);
    const visibleKey = kind + ':' + id;
    const sources = workshopTextureSources(kind);
    if (!sources?.length || sources.some((source) => !source?.path)) return unavailableTextures('workshop:' + visibleKey);
    const key = visibleKey + '|' + sources.map((source) => source.path).join('|');
    const existing = workshopTextures.get(key);
    if (existing) return existing.textures;
    const entry = { loadingKey: 'textures:workshop:' + key };
    workshopTextures.set(key, entry);
    prepareTextures('workshop:' + key, () => Promise.all([
      ...workshopIconIds(id).map(async (iconId) => [iconId,
        await loadAnimationImage(assetUrl(itemIconPath(iconId))),
      ]),
      ...sources.map(async (source) => [source.key,
        await loadAnimationImage(assetUrl(source.path)),
      ]),
    ]).then((assets) => {
      if (assets.some(([, texture]) => !texture)) throw new Error('动画图片未载入');
      entry.textures = new Map(assets);
      // A completed load only redraws a still-visible recipe. No display node is
      // captured here, so leaving a page cannot resurrect its conveyor sprites.
      if (visiblePlotIds.has('workshop:' + visibleKey)) requestRender();
    }));
  }

  // Shared animation textures are pinned; only visible mines initiate loads.
  function loadMiningTextures(id) {
    const item = miningVisuals.items?.[id];
    const { left, right } = miningVisuals.opening ?? {};
    if (!item?.icon || !miningVisuals.background?.path || !miningVisuals.foreground?.path ||
        !miningVisuals.foreground.rect || !miningVisuals.cart?.path || !miningVisuals.cart.cargo ||
        !Number.isFinite(miningVisuals.cart.visibleLeftX) ||
        !Number.isFinite(left) || !Number.isFinite(right) || right <= left ||
        !miningVisuals.track?.inside || !miningVisuals.track?.station || !miningVisuals.sceneSize) return unavailableTextures('mining:' + id);
    const existing = miningTextures.get(id);
    if (existing) return existing.textures;
    const entry = { loadingKey: 'textures:mining:' + id };
    miningTextures.set(id, entry);
    const { cart, icon } = miningSources(item);
    prepareTextures('mining:' + id, () => Promise.all([
      loadAnimationImage(assetUrl(cart)),
      loadAnimationImage(assetUrl(icon)),
    ]).then(([cartTexture, iconTexture]) => {
      if (!cartTexture || !iconTexture || cartTexture.width !== miningVisuals.cart.width ||
          cartTexture.height !== miningVisuals.cart.height) throw new Error('矿洞纹理无效');
      entry.textures = { cart: cartTexture, icon: iconTexture };
      if (visiblePlotIds.has('mining:' + id)) requestRender();
    }));
  }

  function unmountPlot(plot) {
    if (!plot.animation) return;
    plot.animation.destroy();
    plot.updateWeather = undefined;
    if (plot.holder && !plot.holder.destroyed) plot.holder.destroy({ children: true });
    plot.animation = undefined;
    plot.holder = undefined;
    plot.retained = undefined;
    activePlots.delete(plot);
    markDirty();
  }

  // Before a rebuild destroys the old page, a mounted animation is detached (not destroyed) so
  // the new card for the same slot and batch can adopt it. Nothing renders in between.
  function parkPlot(plot) {
    const { animation, holder, retained, updateWeather } = plot;
    if (!animation || !holder || holder.destroyed || !retained) { unmountPlot(plot); return; }
    holder.parent?.removeChild(holder);
    const previous = retainedAnimations.get(retained.key);
    if (previous) destroyRetained(previous);
    retainedAnimations.set(retained.key, { animation, holder, updateWeather, ...retained });
    plot.animation = undefined;
    plot.updateWeather = undefined;
    plot.holder = undefined;
    plot.retained = undefined;
    activePlots.delete(plot);
  }

  function destroyRetained(entry) {
    entry.animation.destroy();
    if (!entry.holder.destroyed) entry.holder.destroy({ children: true });
  }

  // Parked animations that no visible card adopted unload exactly as before.
  function flushRetainedAnimations() {
    if (!retainedAnimations.size) return;
    for (const entry of retainedAnimations.values()) destroyRetained(entry);
    retainedAnimations.clear();
    markDirty();
  }

  // Re-attaches a parked animation only when every input it was mounted with is unchanged.
  function adoptAnimation(plot, retained) {
    const entry = retainedAnimations.get(retained.key);
    if (!entry) return false;
    retainedAnimations.delete(retained.key);
    if (entry.textures !== retained.textures || entry.motion !== retained.motion ||
        !sameState(entry.signature, retained.signature)) {
      destroyRetained(entry);
      return false;
    }
    plot.art.addChild(entry.holder);
    plot.animation = entry.animation;
    plot.updateWeather = entry.updateWeather;
    plot.holder = entry.holder;
    plot.retained = retained;
    activePlots.add(plot);
    markDirty();
    return true;
  }

  // Each animation mounts into its own holder so it can be moved between cards as one node.
  function animationHolder(plot) {
    const holder = new Container();
    holder.eventMode = 'none';
    plot.art.addChild(holder);
    plot.holder = holder;
    return holder;
  }

  // `smooth` draws through a linear, mipmapped copy so a large image shrunk to a small size is not jagged.
  function smoothTexture(url, texture) {
    let smooth = smoothTextures.get(url);
    if (smooth?.source.resource !== texture.source.resource) {
      smooth?.destroy(true);
      smooth = new Texture({ source: new ImageSource({
        resource: texture.source.resource, scaleMode: 'linear', autoGenerateMipmaps: true,
      }) });
      smoothTextures.set(url, smooth);
    }
    return smooth;
  }

  // `silhouette` draws through a cached copy whose opaque pixels are one flat color, keeping the
  // image's alpha outline; it is rebuilt only when the url's source image changes.
  function silhouetteTexture(url, texture) {
    const resource = texture.source.resource;
    let entry = silhouetteTextures.get(url);
    if (entry?.resource !== resource) {
      entry?.texture.destroy(true);
      const { width, height } = texture.source;
      const source = new CanvasSource({
        width, height, resolution: 1, transparent: true,
        alphaMode: 'premultiply-alpha-on-upload', scaleMode: texture.source.scaleMode,
      });
      const context = source.context2D;
      context.drawImage(resource, 0, 0, width, height);
      context.globalCompositeOperation = 'source-in';
      context.globalAlpha = silhouetteAlpha;
      context.fillStyle = silhouetteColor;
      context.fillRect(0, 0, width, height);
      source.update();
      entry = { resource, texture: new Texture({ source }) };
      silhouetteTextures.set(url, entry);
    }
    return entry.texture;
  }

  function drawEmptyFacilityImage(parent, id, box, crop, scene, trackViewport) {
    const { name, outdoor, rainShelter } = emptyFacilityWeather[id];
    const { x, y, width, height } = box;
    const layer = parent.addChild(new Container({ label: 'empty-facility-art' }));
    layer.eventMode = 'none';
    if (scene) panel(layer, x, y, width, height, 0xd8e5c7, null, 8);
    const pathFor = (variant) => variant === 'day' ? imageAssetPath(id) : emptyWeatherPath(name, variant);
    const setVisible = mountWeatherImage(layer, pathFor, box, {
      crop, rounded: scene, outdoor: outdoor && Math.min(width, height) >= 64, rainShelter,
    });
    if (trackViewport && scrollImages) scrollImages.push({
      layer, bounds: new Rectangle(x, y, width, height), setVisible,
    });
    else setVisible(true);
  }

  function drawImage(parent, id, x, y, w, h, crop = false, trackViewport = true, { smooth = false, silhouette = false } = {}) {
    if (!id || w < 1 || h < 1) return;
    if (drawnIcons[id]) { drawPixelIcon(parent, drawnIcons[id], x, y, w, h); return; }
    const manager = managerAsset(id);
    const hero = heroKeys.has(id);
    const scene = sceneKeys.has(id);
    if (!hero && !scene && !hasIcon(id)) return;
    if (Object.hasOwn(emptyFacilityWeather, id)) {
      drawEmptyFacilityImage(parent, id, { x, y, width: w, height: h }, crop, scene, trackViewport);
      return;
    }
    const url = assetUrl(imageAssetPath(id));
    touchImage(url, scene || manager && !manager.startsWith('icons/') ? 'scene' : hero ? undefined : 'icon');
    const portraitOf = manager?.match(/^portraits\/([^/]+)\/(female|male)-/);
    if (portraitOf) preloadGiftPortraits(portraitOf[1], portraitOf[2]);
    const shown = (texture) => silhouette ? silhouetteTexture(url, texture) : smooth ? smoothTexture(url, texture) : texture;
    if (trackViewport && scrollImages) {
      const layer = new Container();
      layer.eventMode = 'none';
      parent.addChild(layer);
      scrollImages.push({
        layer, bounds: new Rectangle(x, y, w, h),
        mount() {
          const texture = textures.get(url);
          if (texture) {
            mountImage(layer, shown(texture), x, y, w, h, crop, scene);
            return;
          }
          const placeholder = hero || scene ? panel(layer, x, y, w, h, 0xd8e5c7, null, 0) : undefined;
          if (failedImages.has(url)) return;
          loadImage(url).then((asset) => {
            if (!asset || layer.destroyed) return;
            placeholder?.destroy();
            mountImage(layer, shown(asset), x, y, w, h, crop, scene);
          });
        },
      });
      return;
    }
    const texture = textures.get(url);
    if (!texture) {
      if (hero || scene) panel(parent, x, y, w, h, 0xd8e5c7, null, 0);
      if (!loadingImages.has(url) && !failedImages.has(url)) {
        loadImage(url).then((asset) => { if (asset) requestRender(); });
      }
      return;
    }
    mountImage(parent, shown(texture), x, y, w, h, crop, scene);
  }

  function mountImage(parent, texture, x, y, w, h, crop, scene) {
    const sprite = new Sprite({ texture, roundPixels: true });
    sprite.eventMode = 'none';
    const factor = (crop ? Math.max : Math.min)(w / texture.width, h / texture.height);
    sprite.scale.set(factor);
    sprite.position.set(x + (w - sprite.width) / 2, y + (h - sprite.height) / 2);
    parent.addChild(sprite);
    markDirty();
    if (crop) {
      const mask = inkGraphics();
      if (scene) mask.roundRect(x, y, w, h, 10);
      else mask.rect(x, y, w, h);
      mask.fill(0xffffff);
      parent.addChild(mask);
      sprite.mask = mask;
    }
  }

  // Flows text segments ({ text }) and icon + amount items ({ icon, value }) left to right, wrapping
  // to new lines at `width`; icons are about 1.2× the font size. An item's optional marketRate draws
  // the market mark after its amount. Returns the height used. singleLine: when the items need more
  // than one line, removes what it made and returns null; minHeight raises the line height.
  function rewardFlow(parent, entries, x, y, width,
    { size, color, align = 'left', trackViewport = true, singleLine = false, minHeight = 0 }) {
    const iconSize = Math.round(size * 1.2);
    const iconGap = Math.max(2, Math.round(size * 0.2));
    const itemGap = Math.round(size * 0.8);
    const minLine = Math.max(iconSize, Math.ceil(size * 1.36));
    const cells = entries.map((entry) => {
      const icon = entry.icon && hasIcon(entry.icon) ? entry.icon : undefined;
      const label = textNode(parent, icon || entry.icon ? compact(entry.value) : entry.text, 0, 0, width,
        { size, color: entry.tone === 'danger' ? palette.red : color, weight: icon ? '700' : '600', wrap: false, fit: false });
      const offset = icon ? iconSize + iconGap : 0;
      const mark = entry.marketRate ? marketMark(parent, width, entry.marketRate, size, trackViewport) : undefined;
      // The mark sits in brackets of the mark's size and the row's text color: "(▲ ×1.2)".
      const bracket = (text) => textNode(parent, text, 0, 0, width, { size: marketMarkSize(size) * mark.layer.scale.x,
        color, weight: '800', wrap: false });
      if (mark) Object.assign(mark, { open: bracket('('), close: bracket(')') });
      const markWidth = mark ? marketLabelGap + mark.open.width + mark.width + mark.close.width : 0;
      if (offset + label.width + markWidth > width) {
        label.style.wordWrap = true;
        label.style.breakWords = true;
        label.style.wordWrapWidth = Math.max(8, width - offset - markWidth);
      }
      // tight: only the small icon gap before the next item.
      return { icon, label, offset, mark, gap: entry.tight ? iconGap : itemGap, width: offset + label.width + markWidth,
        height: Math.max(icon ? iconSize : 0, label.height, mark?.height ?? 0, mark?.open.height ?? 0) };
    });
    const lines = [];
    for (const cell of cells) {
      const line = lines.at(-1);
      const gap = line?.cells.at(-1).gap;
      if (line && line.width + gap + cell.width <= width) {
        line.width += gap + cell.width;
        line.cells.push(cell);
      } else lines.push({ width: cell.width, cells: [cell] });
    }
    if (singleLine && (lines.length > 1 || cells.some((cell) => cell.label.style.wordWrap))) {
      for (const cell of cells) {
        cell.label.destroy();
        if (cell.mark) for (const node of [cell.mark.layer, cell.mark.open, cell.mark.close]) node.destroy({ children: true });
      }
      return null;
    }
    let top = y;
    for (const line of lines) {
      const height = Math.max(minLine, minHeight, ...line.cells.map((cell) => cell.height));
      let left = x + (align === 'center' ? Math.max(0, (width - line.width) / 2) : align === 'right' ? Math.max(0, width - line.width) : 0);
      for (const cell of line.cells) {
        if (cell.icon) drawImage(parent, cell.icon, left, top + (height - iconSize) / 2, iconSize, iconSize, false, trackViewport);
        cell.label.position.set(left + cell.offset, top + (height - cell.label.height) / 2);
        if (cell.mark) {
          const { open, layer, close } = cell.mark;
          open.position.set(cell.label.x + cell.label.width + marketLabelGap, top + (height - open.height) / 2);
          layer.position.set(open.x + open.width, top + (height - cell.mark.height) / 2);
          close.position.set(layer.x + cell.mark.width, top + (height - close.height) / 2);
        }
        left += cell.width + cell.gap;
      }
      top += height + (line === lines.at(-1) ? 0 : 3);
    }
    return top - y;
  }

  function updateManagerPortraits(speech) {
    for (const show of managerPortraitMounts.get(speech) ?? []) show();
  }

  function mountManagerPortrait(parent, speech, x, y, width, height, crop, observeScroll, viewport, availableHeight) {
    const portrait = parent.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: true, label: 'manager-card-portrait' }));
    portrait.eventMode = 'none';
    let mask;
    if (crop) {
      mask = parent.addChild(inkGraphics().rect(x, y, width, height).fill(0xffffff));
      mask.eventMode = 'none';
      portrait.mask = mask;
    }
    const setShown = (shown) => {
      portrait.visible = shown;
      // Pixi rewrites a visible mask left behind by a hidden portrait (pixijs#12295), so hide it together.
      if (mask) mask.visible = shown;
    };
    setShown(false);
    let visible = !observeScroll;
    let portraitUrl;
    let pendingPortrait;
    const show = () => {
      if (!visible || portrait.destroyed) return;
      const expression = speech.line?.expression ?? 'smile';
      const url = assetUrl(managerPortraitPath(speech.role, speech.gender, expression));
      portraitUrl = url;
      touchImage(url, 'scene');
      preloadGiftPortraits(speech.role, speech.gender);
      const mount = (texture) => {
        if (!texture || texture.destroyed || portrait.destroyed || portraitUrl !== url || !visible) return;
        const factor = (crop ? Math.max : Math.min)(width / texture.width, height / texture.height);
        portrait.texture = texture;
        portrait.scale.set(factor);
        portrait.position.set(x + (width - texture.width * factor) / 2, y + (height - texture.height * factor) / 2);
        setShown(visible);
        markDirty();
      };
      const cached = textures.get(url);
      if (cached && !cached.destroyed) {
        if (portrait.texture !== cached) mount(cached);
        return;
      }
      if (pendingPortrait === url || failedImages.has(url)) return;
      pendingPortrait = url;
      loadImage(url).then(mount).finally(() => {
        if (pendingPortrait === url) pendingPortrait = undefined;
      });
    };
    if (!managerPortraitMounts.has(speech)) managerPortraitMounts.set(speech, new Set());
    managerPortraitMounts.get(speech).add(show);
    if (observeScroll) observeScroll((scroll) => {
      visible = withinScrollViewport(y, y + height, scroll, viewport ?? { height: availableHeight }, x, x + width);
      if (!visible) portrait.texture = Texture.EMPTY;
      setShown(visible && portrait.texture !== Texture.EMPTY && !portrait.texture.destroyed);
      show();
    });
    else show();
  }

  // `guide` (optional) names the control for the task guide (task-guide.js); it rides on the control.
  function hitAt(g, parent, x, y, width, height, fn, guide) {
    g.eventMode = 'static';
    g.cursor = 'pointer';
    const hitArea = new Rectangle(x, y, width, height);
    g.hitArea = hitArea;
    const run = (event) => {
      if (blockTap || waiting || openingBlocked()) return;
      if (developmentToolsEnabled) settingsTitleClicks = 0;
      if (event) point = root.toLocal(event.global);
      else point = root.toLocal(parent.toGlobal({ x: hitArea.x + hitArea.width / 2, y: hitArea.y + hitArea.height / 2 }));
      fn(event);
    };
    g.on('pointertap', run);
    const control = { run, parent, x, y, width, height };
    if (guide) control.guide = guide;
    controls.push(control);
    return control;
  }

  // A gray button that names why it is unavailable: tapping it floats the reason in red above the
  // tapped spot. It owns its surface like `blockCardTap` but never joins keyboard controls.
  function reasonHitAt(g, parent, x, y, width, height, reason) {
    g.eventMode = 'static';
    g.hitArea = new Rectangle(x, y, width, height);
    g.on('pointertap', (event) => {
      if (blockTap || waiting || openingBlocked()) return;
      if (developmentToolsEnabled) settingsTitleClicks = 0;
      if (event) point = root.toLocal(event.global);
      else point = root.toLocal(parent.toGlobal({ x: x + width / 2, y: y + height / 2 }));
      float(reason, { tone: 'danger' });
    });
  }

  // A small round 「？」 drawn around its own origin (the circle's center); the caller positions it.
  // Its tap runs `fn` only: it owns its surface, so the enclosing card's tap does not fire.
  function helpButton(parent, size, fn) {
    const holder = new Container();
    holder.label = 'row-help';
    parent.addChild(holder);
    const focused = !waiting && controls.length === focusIndex;
    const radius = size / 2;
    const g = holder.addChild(inkGraphics());
    g.circle(0, 0, radius).fill(palette.pale).stroke({ color: focused ? palette.green : palette.border, width: focused ? 2 : 1.2 });
    const mark = textNode(holder, '？', 0, 0, size, { size: Math.max(8, size * 0.72), weight: '800', wrap: false });
    mark.position.set(-mark.width / 2, -mark.height / 2);
    const hit = Math.max(30, size + 12);
    if (!waiting) hitAt(g, holder, -hit / 2, -hit / 2, hit, hit, (event) => {
      event?.stopPropagation();
      fn();
    });
    return holder;
  }

  function directionIcon(parent, direction, x, y, width, height, { arrow = false, color = palette.ink } = {}) {
    return drawPixelIcon(parent, { kind: arrow ? 'arrow' : 'chevron', direction, color }, x, y, width, height);
  }

  function transitionNode(parent, from, to, x, y, width,
    { size = 16, color = palette.ink, arrowColor = color, align = 'right' } = {}) {
    const layer = new Container();
    layer.eventMode = 'none';
    parent.addChild(layer);
    const first = textNode(layer, from, 0, 0, width, { size, color, weight: '800', wrap: false, fit: false });
    const last = textNode(layer, to, 0, 0, width, { size, color, weight: '800', wrap: false, fit: false });
    const iconSize = Math.max(12, size);
    const gap = 5;
    const naturalWidth = first.width + last.width + iconSize + gap * 2;
    const height = Math.max(first.height, last.height, iconSize);
    first.y = (height - first.height) / 2;
    last.position.set(first.width + gap * 2 + iconSize, (height - last.height) / 2);
    directionIcon(layer, 'right', first.width + gap, (height - iconSize) / 2, iconSize, iconSize,
      { arrow: true, color: arrowColor });
    const fit = clampTextScale(Math.max(1, width) / naturalWidth);
    layer.scale.set(fit);
    layer.position.set(x + (align === 'center' ? (width - naturalWidth * fit) / 2 :
      align === 'left' ? 0 : width - naturalWidth * fit), y);
    return layer;
  }

  function showButtonIndicator(options, draw) {
    if (options.indicator) {
      draw();
      return;
    }
    const show = () => { if (options.indicatorWhenVisible()) draw(); };
    let row = listRow;
    while (row && !row.observeIndicators) row = row.outerRow;
    if (row) (row.indicators ??= []).push(show);
    else show();
  }

  // Label font size buttonAt picks for a text button: shrinks with the label length to fit the width.
  function buttonLabelSize(width, height, label, options = {}) {
    const faceHeight = Math.max(1, height - (options.segment ? 4 : 3));
    const contentHeight = Math.max(1, faceHeight - (options.compactLabel ? 2 : 4));
    const iconSize = Math.min(18, contentHeight);
    const icon = options.icon && hasIcon(options.icon) && width >= 63 ? iconSize + 3 : 0;
    const trailing = options.trailingIcon && hasIcon(options.trailingIcon) ? iconSize + 4 : 0;
    const baseSize = options.emphasis ? 23 : 18;
    const midSize = Math.min(options.midIconSize ?? iconSize, contentHeight);
    const mid = options.midIcon && hasIcon(options.midIcon) ? midSize + 4 : 0;
    const check = typeof options.checked === 'boolean' ? iconSize + 5 : 0;
    const captionWidth = Math.max(1, width - 8 - check - icon - trailing - mid);
    // Half-width characters (digits, Latin letters, spaces) take about 0.6 of a full-width glyph.
    const labelUnits = Array.from(String(label) + (mid ? String(options.midText ?? '') : ''))
      .reduce((units, char) => units + (char.charCodeAt(0) < 0x2e80 ? 0.6 : 1), 0);
    return options.compactLabel ? 15 * scale() : Math.min(baseSize * scale(),
      (captionWidth - 2) / Math.max(2, labelUnits));
  }

  function buttonAt(parent, x, y, width, height, label, fn, options = {}) {
    // A quiet action blocks input through `waiting` but keeps buttons looking as they were.
    const disabled = !fn || options.disabled || (waiting && !quietWaiting);
    const hasIndicator = options.indicator || (!disabled && options.indicatorWhenVisible);
    const tone = options.tone ?? 'plain';
    const index = disabled ? -1 : controls.length;
    const focused = index >= 0 && index === focusIndex;
    const green = tone === 'green' && !disabled;
    const gold = tone === 'gold' && !disabled;
    const stroke = focused ? palette.green : green ? 0x226328 : gold ? 0xd69a24 : palette.border;
    const fill = disabled ? palette.gray : gold ? palette.gold : green ? palette.green :
      tone === 'danger' ? 0xf5ddce : palette.pale;
    let g;
    if (options.segment) {
      g = green || focused ? panel(parent, x + 2, y + 2, width - 4, height - 4, fill, stroke, height / 2) : inkGraphics();
      if (!g.parent) parent.addChild(g);
    } else {
      panel(parent, x, y + 2, width, height - 2, green ? 0x205e28 : gold ? 0xb77919 : 0xe2c9a6, null, 13);
      g = panel(parent, x, y, width, height - 3, fill, stroke, 13);
      panel(parent, x + 1.5, y + 1, width - 3, height - 5, { color: palette.cream, alpha: 0 },
        green ? null : 0xfff5db, 12);
    }
    const role = closeOrBackRole(label, options.role);
    const iconOnly = options.iconOnly ?? (role === 'close' ? 'close' : role === 'back' ? 'chevron-left' : undefined);
    if (iconOnly) {
      const size = Math.min(24, Math.max(8, Math.min(width, height) - 8));
      drawImage(parent, iconOnly, x + (width - size) / 2, y + (height - size) / 2, size, size);
    } else {
      const faceY = y + (options.segment ? 2 : 0);
      const faceHeight = Math.max(1, height - (options.segment ? 4 : 3));
      const contentHeight = Math.max(1, faceHeight - (options.compactLabel ? 2 : 4));
      const iconSize = Math.min(18, contentHeight);
      const icon = options.icon && hasIcon(options.icon) && width >= 63 ? iconSize + 3 : 0;
      const trailing = options.trailingIcon && hasIcon(options.trailingIcon) ? iconSize + 4 : 0;
      // midIcon + midText continue the label after it: label, icon, then midText on one line.
      const midSize = Math.min(options.midIconSize ?? iconSize, contentHeight);
      const mid = options.midIcon && hasIcon(options.midIcon) ? midSize + 4 : 0;
      // checked (boolean) leads the content with a checkbox; a tick inside marks the on state.
      const check = typeof options.checked === 'boolean' ? iconSize + 5 : 0;
      const captionWidth = Math.max(1, width - 8 - check - icon - trailing - mid);
      // labelSize: a row-wide size chosen by buttons({ uniformLabel }).
      const size = options.labelSize ?? buttonLabelSize(width, height, label, options);
      // A wrapped caption shrinks as a block when its lines overflow the button face; a compact
      // caption stays on one line and scales to the content box.
      const caption = textNode(parent, label, 0, 0, captionWidth,
        { size: Math.max(8, size), align: 'center', color: disabled ? palette.muted : green ? palette.cream : palette.ink,
          weight: '750', wrap: !options.compactLabel, fit: !options.compactLabel, maxHeight: faceHeight });
      if (options.compactLabel) caption.scale.set(clampTextScale(Math.min(
        captionWidth / Math.max(1, caption.width), contentHeight / Math.max(1, caption.height))));
      const midCaption = mid ? textNode(parent, String(options.midText ?? ''), 0, 0, captionWidth,
        { size: Math.max(8, size), color: disabled ? palette.muted : green ? palette.cream : palette.ink,
          weight: '750', wrap: false }) : null;
      const midWidth = mid ? mid + midCaption.width : 0;
      const contentLeft = x + (width - check - icon - caption.width - midWidth - trailing) / 2;
      caption.position.set(contentLeft + check + icon, faceY + (faceHeight - caption.height) / 2);
      const iconY = faceY + (faceHeight - iconSize) / 2;
      if (check) {
        const box = iconSize;
        const boxColor = disabled ? palette.muted : palette.ink;
        const mark = inkGraphics().roundRect(contentLeft, iconY, box, box, 3)
          .stroke({ color: boxColor, width: 1.5 });
        if (options.checked) mark.moveTo(contentLeft + box * 0.22, iconY + box * 0.52)
          .lineTo(contentLeft + box * 0.42, iconY + box * 0.72)
          .lineTo(contentLeft + box * 0.78, iconY + box * 0.3)
          .stroke({ color: disabled ? palette.muted : palette.green, width: Math.min(3.5, box * 0.2), cap: 'round', join: 'round' });
        mark.eventMode = 'none';
        parent.addChild(mark);
      }
      if (icon) drawImage(parent, options.icon, contentLeft + check, iconY, iconSize, iconSize);
      if (mid && options.midTextAtClock) {
        // midTextAtClock(clock) keeps midText live on the per-frame countdown path; midText only sizes the
        // label. The label and the icon + midText group re-centre when the text changes (no check, leading
        // or trailing icon is supported with it).
        const group = parent.addChild(new Container());
        group.eventMode = 'none';
        drawImage(group, options.midIcon, 0, faceY + (faceHeight - midSize) / 2, midSize, midSize);
        group.addChild(midCaption);
        const place = () => {
          caption.x = x + (width - caption.width - mid - midCaption.width) / 2;
          group.x = caption.x + caption.width + 2;
          midCaption.position.set(mid - 2, faceY + (faceHeight - midCaption.height) / 2);
        };
        const epoch = navigationEpoch;
        const row = listRow?.layer;
        const update = (clock) => {
          if (midCaption.destroyed || epoch !== navigationEpoch) return false;
          if (row && !row.visible) return true;
          const next = String(options.midTextAtClock(clock));
          if (midCaption.text !== next) {
            midCaption.text = next;
            place();
            markDirty();
          }
          return true;
        };
        midCaption.text = String(options.midTextAtClock(progressClock(performance.now())));
        place();
        countdowns.add(update);
      } else if (mid) {
        const midLeft = caption.x + caption.width + 2;
        drawImage(parent, options.midIcon, midLeft, faceY + (faceHeight - midSize) / 2, midSize, midSize);
        midCaption.position.set(midLeft + mid - 2, faceY + (faceHeight - midCaption.height) / 2);
      }
      if (trailing) drawImage(parent, options.trailingIcon, caption.x + caption.width + midWidth + 4, iconY, iconSize, iconSize);
    }
    if (hasIndicator) {
      const segmentInset = options.segment ? 2 : 0;
      showButtonIndicator(options, () => drawIndicator(parent, x + width - segmentInset, y + segmentInset));
    }
    // Only a state-disabled button explains itself; the save-in-progress gray stays silent.
    const reason = disabled && (!fn || options.disabled) && typeof options.reason === 'string' &&
      options.reason ? options.reason : '';
    if (iconOnly) {
      g.label = label;
      const hitWidth = Math.max(options.touchSize ?? 48, width);
      const hitHeight = Math.max(options.touchSize ?? 48, height);
      if (!disabled) hitAt(g, parent, x - (hitWidth - width) / 2, y - (hitHeight - height) / 2,
        hitWidth, hitHeight, fn, options.guide);
      else if (reason) reasonHitAt(g, parent, x - (hitWidth - width) / 2, y - (hitHeight - height) / 2,
        hitWidth, hitHeight, reason);
      return;
    }
    if (!disabled) hitAt(g, parent, x, y, width, height, fn, options.guide);
    else if (reason) reasonHitAt(g, parent, x, y, width, height, reason);
    else if (options.blockCardTap) {
      // A disabled action on a clickable card still owns its part of the card surface.
      g.eventMode = 'static';
      g.hitArea = new Rectangle(x, y, width, height);
    }
  }

  function sampleDialog(now) {
    if (!modal?.sample || pendingModal || modal.closing || !world || status?.busy || document.hidden ||
        now < nextDialogSampleAt) return false;
    modal.sampledValue = modal.sample(world);
    nextDialogSampleAt = now + (modal.sampleEveryMs ?? defaultDialogSampleEveryMs);
    return true;
  }

  function activateDialog(dialog) {
    if (dialog) {
      if (developmentToolsEnabled) closeEstateDevelopmentPanel();
      navigationMenu = undefined;
    }
    if (modal === dialog) return;
    if (modal?.sample) delete modal.sampledValue;
    if (modal?.flow === 'merchant-refresh') {
      modal.dismissed = true;
      if (modal.afterClose) queueMicrotask(modal.afterClose);
    }
    if (modal?.flow === 'game-update' && !modal.updateDismissed) {
      modal.updateDismissed = true;
      if (modal.onUpdateDismiss) queueMicrotask(modal.onUpdateDismiss);
    }
    modal = dialog;
    nextDialogSampleAt = 0;
    updateDialogSampleProgress = undefined;
    if (modal?.sample) sampleDialog(performance.now());
  }

  function setDialog(title, draw, options = false) {
    if (navigation?.returning) return;
    coast = null;
    const info = typeof options === 'object'
      ? { title, draw, scroll: 0, ...options } : { title, draw, scroll: 0, center: options };
    info.routeKey = String(++routeDialogSequence);
    info.parentDialog = modal;
    info.ownerPage = current;
    info.navigationEpoch = navigationEpoch;
    if (current === '行脚商') info.merchantDialogEpoch = merchantDialogEpoch;
    info.pageContext = { ...captureContext(modal), linkedEntryParent: undefined };
    if (info.onImportText || info.onImportFile) app.canvas.focus?.({ preventScroll: true });
    if (!modal && current === '研究' && linkedEntryParent) {
      info.parentPage = linkedEntryParent;
      linkedEntryParent = undefined;
    }
    if (building) { pendingModal = info; requestRender(); }
    else {
      activateDialog(info);
      focusIndex = -1;
      recordRoute();
      redraw();
    }
  }

  function dismissDialog() {
    coast = null;
    pendingModal = undefined;
    activateDialog(undefined);
    focusIndex = -1;
    returnToRecordedParent();
  }

  function showGameUpdate({ accept, isAvailable, onDismiss }) {
    if (!openingScreen.complete || offlineOpening || !world || status?.busy || document.hidden || waiting || modal || pendingModal ||
        navigationMenu || navigation?.returning || building || pendingRender || drag || sliderDrag || treeGesture ||
        pressedPointer !== null || !isAvailable()) return false;
    endTaskGuide();
    let message = '';
    let invalidated = false;
    let shown;
    const confirm = async () => {
      if (waiting || modal !== shown || shown.updateAccepting || invalidated) return;
      shown.updateAccepting = true;
      waiting = true;
      message = 'saving';
      redraw();
      try {
        const result = await accept();
        // A message from the update check is shown as given; the others are hud.update keys.
        message = result?.ok ? 'opening' : result?.message ? { text: result.message } : 'failed';
      } catch { message = 'failed'; }
      finally {
        shown.updateAccepting = false;
        waiting = false;
        redraw();
      }
    };
    setDialog(() => t('hud.update.title'), (ui) => {
      ui.text(t('hud.update.ready'));
      if (message) ui.text(typeof message === 'object' ? message.text : t('hud.update.' + message), { muted: true });
      ui.footer((footer) => footer.buttons([
        { label: t('hud.update.later'), onClick: closeDialog },
        { label: t('hud.update.confirm'), onClick: confirm, tone: 'gold', disabled: invalidated || !isAvailable(),
          reason: invalidated ? t('hud.update.staleReason') : t('hud.update.unavailableReason') },
      ]));
    }, { center: true, flow: 'game-update', minHeight: 240, maxHeight: 310,
      available: () => !shown?.updateDismissed,
      onClose: () => !shown.updateAccepting, onUpdateDismiss: onDismiss });
    shown = modal;
    return { invalidate() {
      invalidated = true;
      if (modal !== shown || shown.updateAccepting) return;
      message = 'changed';
      requestRender();
    } };
  }

  function closeManagerGift(afterReturn) {
    if (modal?.flow !== 'manager-quantity') return false;
    coast = null;
    pendingModal = undefined;
    modal.dismissed = true;
    const picker = modal.parentDialog;
    if (picker?.flow === 'manager-gifts') picker.dismissed = true;
    const parent = picker?.parentDialog;
    const returned = availableDialog(parent);
    activateDialog(returned ? parent : undefined);
    focusIndex = -1;
    afterReturn?.();
    returnToRecordedParent();
    return returned;
  }

  // A directory card and the banner can show the same role without sharing replies or expressions.
  const managerSpeechKey = (role, inCard = false) => inCard ? role + ':card' : role;

  function conversationFor(owner, role, gender, greeting, { inCard = false } = {}) {
    owner.managerSpeechKeys ??= {};
    const source = managerSpeechKey(role, inCard);
    const previous = managerConversations.get(owner.managerSpeechKeys[source]);
    if (previous?.gender === gender) {
      if (greeting && !managerDailyLines.has(previous)) managerDailyLines.set(previous, { text: greeting(), expression: 'smile', priority: 0 });
      return previous;
    }
    const speech = createManagerSpeechQueue(role, gender);
    if (greeting) {
      const daily = { text: greeting(), expression: 'smile', priority: 0 };
      managerDailyLines.set(speech, daily);
      speech.offer(daily);
    }
    owner.managerSpeechKeys[source] = ++managerConversationSequence;
    managerConversations.set(managerConversationSequence, speech);
    // Retain queues for live pages and the open dialog chain; discarded profiles and
    // earlier page visits must not accumulate for the lifetime of an idle session.
    const owners = [...Object.values(locals), owner];
    for (let dialog = modal; dialog; dialog = dialog.parentDialog) owners.push(dialog);
    const live = new Set(owners.flatMap((entry) => Object.values(entry.managerSpeechKeys ?? {})));
    for (const key of managerConversations.keys()) if (!live.has(key)) managerConversations.delete(key);
    return speech;
  }

  // Roles whose directory cards show a reply bubble; a plain array so view-state copies keep it.
  const managerReplying = (owner, role) => Boolean(owner.managerReplyRoles?.includes(role));
  // Whether each role's directory card currently intersects the list viewport; kept out of
  // view state so history snapshots never copy it. Each page build's scroll observers overwrite it.
  const managerCardOnScreen = new Map();

  function dropManagerReplyRole(owner, role) {
    const roles = owner.managerReplyRoles?.filter((entry) => entry !== role);
    if (roles?.length) owner.managerReplyRoles = roles;
    else delete owner.managerReplyRoles;
  }

  // Ends card replies of every role not in `keep` and restores their daily line.
  function releaseManagerCardReply(owner, keep = []) {
    for (const previousRole of owner.managerReplyRoles ?? []) {
      if (keep.includes(previousRole)) continue;
      const previous = managerConversations.get(owner.managerSpeechKeys?.[managerSpeechKey(previousRole, true)]);
      if (previous) {
        previous.select(managerDailyLines.get(previous));
        updateManagerPortraits(previous);
      }
      dropManagerReplyRole(owner, previousRole);
    }
  }

  function queueManagerSpeech(role, gender, line, { inCard = false } = {}) {
    const owner = modal?.managerRole === role && modal.managerFocus !== '管理员资料' ? modal : locals[current];
    releaseManagerCardReply(owner, inCard ? [role] : []);
    const speech = conversationFor(owner, role, gender, undefined, { inCard });
    if (inCard) owner.managerReplyRoles = [role];
    else delete owner.managerReplyRoles;
    speech.enqueue(line);
    if (managerSpeech === speech && managerSpeechMount?.inCard === inCard) markDirty();
    else requestRender();
  }

  // Several directory cards reply at once on one real-time clock. Cards on screen when called type
  // their line; off-screen cards get the whole line at once, so they never type or sound. Every
  // reply ends together when the longest line would have typed out and been read, visible or not.
  // Earlier card replies of other roles end as with a single reply.
  function queueManagerReplies(entries) {
    if (!entries.length) return;
    const owner = locals[current];
    const roles = entries.map(({ role }) => role);
    releaseManagerCardReply(owner, roles);
    const startsAt = performance.now();
    const endsAt = startsAt + Math.max(...entries.map(({ line }) => managerSpeechTypingMs(line))) + managerSpeechReadMs;
    for (const { role, gender, line } of entries) {
      conversationFor(owner, role, gender, undefined, { inCard: true })
        .enqueue(line, { complete: !managerCardOnScreen.get(role), startsAt, endsAt });
    }
    owner.managerReplyRoles = roles;
    requestRender();
  }

  function advanceManagerSpeech(role, gender, { messages, nextGreeting, inCard = false } = {}) {
    const now = performance.now();
    if (now - (managerTapTimes.get(role) ?? -Infinity) < 300) return;
    managerTapTimes.set(role, now);
    const owner = modal?.managerRole === role && modal.managerFocus !== '管理员资料' ? modal : locals[current];
    const speech = conversationFor(owner, role, gender, undefined, { inCard });
    const candidates = messages ?? (inCard ? [] : managerCandidates.get(role + ':' + gender)?.messages) ?? [];
    const nextDaily = nextGreeting ?? managerCandidates.get(role + ':' + gender)?.nextGreeting;
    const currentText = speech.line?.text;
    const help = candidates.filter((line, index) => line?.text &&
      candidates.findIndex((other) => other?.text === line.text) === index);
    const currentIndex = help.findIndex((line) => line.text === currentText);
    const another = help.find((line, index) => index > currentIndex && line.text !== currentText)
      ?? help.find((line) => line.text !== currentText);
    const daily = !another && nextDaily?.(currentText);
    const selected = another ?? (daily ? { text: daily, expression: 'smile', priority: 0 } : undefined);
    if (!selected) return;
    const returnReminder = !inCard && selected.priority === 4;
    if (!returnReminder) releaseManagerCardReply(owner, inCard ? [role] : []);
    if (inCard) speech.enqueue(selected);
    else {
      speech.select(selected);
      managerSelections.set(speech, { line: selected, candidates: JSON.stringify(help) });
    }
    if (daily) managerDailyLines.set(speech, selected);
    if (inCard) owner.managerReplyRoles = [role];
    else if (!returnReminder) delete owner.managerReplyRoles;
    pauseManagerSpeech();
    if (managerSpeech === speech && managerSpeechMount?.inCard === inCard) markDirty();
    else requestRender();
  }

  async function closeDialog() {
    if (waiting || navigation?.returning) return;
    const shown = modal;
    if (shown?.closing) return;
    if (shown?.onClose) {
      shown.closing = true;
      try {
        if (await shown.onClose() === false || modal !== shown) return;
      } finally {
        shown.closing = false;
      }
    }
    restoreDialogParent(shown);
    returnToRecordedParent();
  }

  function availableDialog(dialog) {
    return Boolean(dialog && dialog.navigationEpoch === navigationEpoch &&
      !dialog.dismissed && (dialog.ownerPage !== '行脚商' || dialog.merchantDialogEpoch === merchantDialogEpoch) &&
      (!world || !dialog.available || dialog.available(world)));
  }

  function restoreDialogParent(shown) {
    pendingModal = undefined;
    focusIndex = -1;
    if (availableDialog(shown?.parentDialog)) activateDialog(shown.parentDialog);
    else if (!restoreContext(shown?.parentPage)) {
      activateDialog(undefined);
    }
  }

  function reserveMerchantSale(hold) {
    return dispatch('reserveMerchantSale', hold);
  }

  function clearMerchantPage(release) {
    if (release && locals.行脚商.editor?.holdCount > 0n) void reserveMerchantSale(null);
    locals.行脚商 = { scroll: 0 };
    merchantDialogEpoch += 1;
    sliderDrag = null;
    coast = null;
  }

  function sameMerchantTab(first, second) {
    return (first ?? '远征') === (second ?? '远征');
  }

  function prepareMerchantNavigation(page, tab) {
    if (current !== '行脚商') return;
    if (page !== current) clearMerchantPage(false);
    else if (!sameMerchantTab(locals.行脚商.tab, tab)) clearMerchantPage(true);
  }

  function switchMerchantTab(tab) {
    if (current !== '行脚商' || sameMerchantTab(locals.行脚商.tab, tab)) return;
    clearMerchantPage(true);
    locals.行脚商.tab = tab;
    pendingModal = undefined;
    activateDialog(undefined);
    focusIndex = -1;
    refresh();
  }

  function hasMerchantRefreshNotice() {
    return modal?.flow === 'merchant-refresh' || pendingModal?.flow === 'merchant-refresh';
  }

  function merchantBatchChanged(afterClose) {
    if (current !== '行脚商') return false;
    // Shelf changes do not invalidate expedition cargo or its independent quote.
    if ((locals.行脚商.tab ?? '远征') === '远征') return false;
    const preemptedOffline = modal?.flow === 'offline-report' || pendingModal?.flow === 'offline-report';
    clearMerchantPage(false);
    pendingModal = undefined;
    activateDialog(undefined);
    recordRoute(true);
    setDialog(() => t('hud.merchantRestocked'), (panel) => {
      panel.button(t('common.gotIt'), panel.close, { tone: 'gold' });
    }, { center: true, maxHeight: 172, flow: 'merchant-refresh', afterClose });
    return preemptedOffline;
  }

  function captureContext(sourceDialog = modal) {
    const local = locals[current];
    return {
      page: current, local: current === '行脚商'
        ? { tab: local.tab, scroll: local.scroll, merchantDialogEpoch }
        : copyViewState(local),
      modal: sourceDialog,
      parent: pageParent, linkedEntryParent, epoch: navigationEpoch,
    };
  }

  function rememberContext() {
    const active = navigation?.active;
    if (!active || applyingRoute || navigation.returning) return;
    active.context = captureContext();
    active.scroll = locals[current].scroll;
  }

  function restoreContext(context) {
    if (!context || context.epoch !== navigationEpoch || !Object.hasOwn(pages, context.page)) return false;
    navigationMenu = undefined;
    const changedPage = current !== context.page;
    if (changedPage) resetManagerSpeech();
    prepareMerchantNavigation(context.page, context.local.tab);
    current = context.page;
    const local = locals[current];
    if (current === '行脚商') {
      local.tab = context.local.tab;
      local.scroll = context.local.merchantDialogEpoch === merchantDialogEpoch ? context.local.scroll : 0;
    } else restoreViewState(local, context.local);
    if (changedPage) { delete local.managerSpeechKeys; delete local.managerReplyRoles; }
    pageParent = current === '行脚商' ? merchantMapParent(context.parent) : context.parent;
    linkedEntryParent = context.linkedEntryParent;
    pendingModal = undefined;
    activateDialog(availableDialog(context.modal) ? context.modal : undefined);
    focusIndex = -1;
    if (changedPage) onNavigate?.(current);
    return true;
  }

  function defaultParent(page) {
    const parent = ['图鉴', '出售庄园', '角色管理', '统计', '出售庄园历史'].includes(page) ? '经营' : homePage;
    return {
      page: parent, local: copyViewState(locals[parent]), modal: undefined,
      parent: parent === homePage ? undefined : defaultParent(parent), epoch: navigationEpoch,
    };
  }

  function merchantMapParent(source) {
    for (let context = source; context; context = context.parent) {
      if (context.page === homePage && context.epoch === navigationEpoch) {
        return { ...context, modal: undefined, parent: undefined, linkedEntryParent: undefined };
      }
    }
    return defaultParent('行脚商');
  }

  function go(destination, options = {}, sourceDialog) {
    const page = pageForRoute(destination, options.tab);
    const tab = page === destination ? options.tab : undefined;
    if (!Object.hasOwn(pages, page) || navigation?.returning) return;
    // Only this navigation carries its starter task; history, reloads and other routes never do.
    pendingPageGuide = options.fromTask !== undefined && !intro ? { taskId: options.fromTask, page,
      focus: { tab: options.tab, id: options.id, slot: options.slot, source: options.source } } : undefined;
    navigationMenu = undefined;
    if (developmentToolsEnabled) {
      settingsTitleClicks = 0;
      closeEstateDevelopmentPanel();
    }
    coast = null;
    rememberContext();
    const changedPage = page !== current;
    const directedEntry = options.id !== undefined || tab !== undefined ||
      options.slot !== undefined || options.source !== undefined;
    if (!changedPage && !directedEntry && modal) {
      dismissDialog();
      return;
    }
    const source = availableDialog(sourceDialog) && sourceDialog.ownerPage !== current
      ? { ...sourceDialog.pageContext, modal: sourceDialog }
      : captureContext(availableDialog(sourceDialog) ? sourceDialog : modal);
    if (page === homePage) pageParent = undefined;
    else if (page === '行脚商') pageParent = merchantMapParent(source);
    else if (options.menu) pageParent = defaultParent(page);
    else if (changedPage || directedEntry && !(page === '研究' && !modal && options.id === undefined)) pageParent = source;
    // A starter task's 「前往研究」 detail closes onto the research page itself (the page's own
    // return still leads to the tasks); other outside entries close back to their source.
    linkedEntryParent = page === '研究' && options.id !== undefined && options.fromTask === undefined
      ? pageParent : undefined;
    if (changedPage || tab !== undefined) prepareMerchantNavigation(page, tab);
    if (changedPage) {
      resetManagerSpeech();
      current = page;
      delete locals[page].managerSpeechKeys;
      delete locals[page].managerReplyRoles;
      onNavigate?.(current);
    }
    if (page === '图鉴') {
      delete locals[page].catalogId;
      delete locals[page].catalogListParent;
      locals[page].catalogTrail = [];
      locals[page].showUses = false;
    }
    if (tab !== undefined) { locals[page].tab = tab; locals[page].scroll = 0; }
    if (options.id !== undefined) {
      locals[page].id = options.id;
      delete locals[page].positionedSourceId;
      locals[page].scroll = 0;
      if (page === '研究') locals[page].openResearchItem = true;
    }
    else if (page === '研究' && tab !== undefined) delete locals[page].linkedResearchItem;
    // One-shot slot focus and workshop source filter (production pages consume and delete them).
    if (options.slot !== undefined) { locals[page].focusSlot = options.slot; locals[page].scroll = 0; }
    else delete locals[page].focusSlot;
    if (options.source !== undefined) locals[page].focusSource = options.source;
    else delete locals[page].focusSource;
    pendingModal = undefined;
    activateDialog(undefined);
    focusIndex = -1;
    recordRoute();
    redraw();
  }

  function back() {
    if (waiting || navigation?.returning) return;
    if (developmentToolsEnabled) settingsTitleClicks = 0;
    coast = null;
    if (modal) { closeDialog(); return; }
    if (navigationMenu) { closeNavigationMenu(); return; }
    applyingRoute = true;
    let moved;
    try { moved = restorePageParent(); }
    finally { applyingRoute = false; }
    if (moved) returnToRecordedParent();
  }

  function restorePageParent() {
    if (locals[current].onBack?.()) return true;
    if (current === homePage) return false;
    if (!restoreContext(pageParent)) restoreContext(defaultParent(current));
    return true;
  }

  function routeSnapshot() {
    const local = locals[current];
    const tab = current === '图鉴' ? (local.showUses || local.tab === '用途' ? '用途' : undefined) : local.tab;
    return {
      ...routeForPage(current, tab),
      id: (current === '图鉴' ? local.id ?? local.catalogId : local.id ?? local.linkedResearchItem) || undefined,
      dialog: modal?.routeKey,
    };
  }

  function recordRoute(replace = false) {
    if (!navigation || applyingRoute || navigation.returning) return;
    const route = routeSnapshot();
    const prior = navigation.active;
    if (prior && Object.keys(route).every((key) => route[key] === prior.route[key])) {
      rememberContext();
      return;
    }
    navigation.write(route, modal, replace, locals[current].scroll, captureContext());
  }

  function returnToRecordedParent() {
    if (!navigation?.backTo(routeSnapshot(), modal, captureContext())) recordRoute(true);
    redraw();
  }

  function addDirectLinkParents() {
    const parents = [];
    for (let parent = pageParent; parent; parent = parent.parent) parents.unshift(parent);
    for (const [index, parent] of parents.entries()) {
      const route = routeForPage(parent.page, parent.local.tab);
      navigation.write(route, undefined, index === 0, parent.local.scroll, parent);
    }
    navigation.write(routeSnapshot(), modal, false, locals[current].scroll, captureContext());
  }

  function restoreRoute(initial = false) {
    if (!navigation) return;
    directLinkParentsPending = undefined;
    if (!initial && modal?.flow === 'game-update' && modal.updateAccepting) {
      navigation.write(routeSnapshot(), modal, true, locals[current].scroll, captureContext());
      return;
    }
    navigationMenu = undefined;
    if (developmentToolsEnabled) {
      settingsTitleClicks = 0;
      closeEstateDevelopmentPanel();
    }
    const entry = navigation.read();
    const { page: destination, tab: routeTab, id } = entry.route;
    const page = pageForRoute(destination, routeTab);
    const tab = page === destination ? routeTab : undefined;
    applyingRoute = true;
    coast = null;
    const restoringTab = !modal && !entry.modal && page === current &&
      page === '研究' && routeSnapshot().tab !== routeTab;
    if (entry.backward && !restoringTab && (modal || current !== homePage)) {
      try {
        if (modal) restoreDialogParent(modal);
        else restorePageParent();
      } finally { applyingRoute = false; }
      recordRoute(true);
      redraw();
      return;
    }
    if (!restoreContext(entry.context)) {
      const changedPage = page !== current;
      if (changedPage) {
        resetManagerSpeech();
        delete locals[page].managerSpeechKeys;
        delete locals[page].managerReplyRoles;
      }
      prepareMerchantNavigation(page, tab);
      if (changedPage) onNavigate?.(page);
      current = page;
      pageParent = page === homePage ? undefined : defaultParent(page);
      linkedEntryParent = undefined;
      const local = locals[page];
      local.tab = tab;
      delete local.positionedSourceId;
      if (page === '图鉴') {
        local.catalogId = id;
        local.showUses = tab === '用途';
        local.catalogTrail = [];
        delete local.catalogListParent;
        delete local.id;
      } else if (id && (id !== local.linkedResearchItem || local.activeResearchTab !== tab)) local.id = id;
      else delete local.id;
      if (page === '研究') local.openResearchItem = Boolean(id && (initial || !entry.key));
      if (page === '研究' && !id && local.linkedResearchItem) {
        const panel = local.researchPanels?.[tab];
        if (panel) delete panel.selected;
        delete local.linkedResearchItem;
      }
      if (entry.scroll !== undefined && page !== '行脚商') local.scroll = entry.scroll;
      pendingModal = undefined;
      activateDialog(availableDialog(entry.modal) ? entry.modal : undefined);
    }
    focusIndex = -1;
    if (!initial) redraw();
    applyingRoute = false;
    if (initial && !entry.key && entry.position === undefined && pageParent) {
      recordRoute(true);
      directLinkParentsPending = navigation.active;
    } else if (!entry.key || (entry.modal && !modal)) recordRoute(true);
    else rememberContext();
  }

  function refresh() {
    recordRoute();
    redraw();
  }

  function toast(message, { placement = 'top' } = {}) {
    notices = { message, placement, expires: performance.now() + 2500 };
    drawFeedback();
  }

  // A float shows in the middle of the canvas. When the press that caused it lies within the
  // middle text area (plus a margin above and below), it moves above the press instead, where the
  // finger or cursor does not cover it. The choice is made once, when the label is first measured.
  function float(message, { tone } = {}) {
    floating = { message, tone, at: point ? { x: point.x, y: point.y } : undefined, started: performance.now(),
      touch: lastPressTouch };
    drawFeedback();
  }

  async function action(name, ...args) {
    return runAction(true, name, args);
  }

  // For instant commits such as a settings switch: still blocks other actions while it runs, but
  // skips the "waiting" redraw so the open dialog's buttons do not flash disabled and back.
  async function quietAction(name, ...args) {
    return runAction(false, name, args);
  }

  async function runAction(showWaiting, name, args) {
    if (waiting) return false;
    waiting = true;
    quietWaiting = !showWaiting;
    const savedPoint = point;
    if (showWaiting) redraw();
    try {
      const result = await dispatch(name, ...args);
      point = savedPoint;
      if (!result?.ok) {
        if (name === 'giftManager' && result?.staleManagerGift) {
          if (result.toast) toast(result.toast);
        } else if (result?.message || result?.toast) toast(result.message || result.toast);
        return false;
      }
      if (result.float) float(result.float);
      if (result.toast) toast(result.toast);
      return result.qualityDraw ?? result.managerGift ?? result.giftAll ?? true;
    } finally {
      waiting = false;
      quietWaiting = false;
      redraw();
    }
  }

  async function saveAction(name, ...args) {
    if (waiting) return { ok: false, message: t('hud.save.busy') };
    if (typeof saveManagement[name] !== 'function') return { ok: false, message: t('hud.save.unavailable') };
    waiting = true;
    try {
      // Start native picker/clipboard work in the original input event before rebuilding the view.
      const pending = saveManagement[name](...args);
      redraw();
      return await pending;
    } finally {
      waiting = false;
      if (['captureImport', 'readClipboard', 'readImportFile', 'download', 'copyText'].includes(name)) {
        app.canvas.focus?.({ preventScroll: true });
      }
      redraw();
    }
  }

  function withinScrollViewport(top, bottom, scroll, viewport, left, right) {
    const upper = Math.max(top, scroll);
    const lower = Math.min(bottom, scroll + viewport.height);
    if (upper >= lower) return false;
    for (const band of pinnedBands(viewport.pins, scroll)) {
      if (upper >= band.top && lower <= band.bottom && left >= band.left && right <= band.right) return false;
    }
    return true;
  }

  // Sticky rows of one scroll area stack in creation order. Row i stays at its content top until
  // that top reaches the bottom of the rows stuck above it (`offset`), then stays there.
  function pinnedRowY(pin, scroll) {
    return Math.max(pin.offset, pin.top - scroll);
  }

  // The areas the sticky rows cover at `scroll`, in content coordinates; touching rows merge into
  // one band. A row that has not stuck yet covers only its own place in the content.
  const pinnedBandCache = new WeakMap();
  const noPinnedBands = [];
  function pinnedBands(pins, scroll) {
    if (!pins?.length) return noPinnedBands;
    const cached = pinnedBandCache.get(pins);
    if (cached && cached.scroll === scroll && cached.count === pins.length) return cached.bands;
    const bands = [];
    for (const pin of pins) {
      const top = Math.max(scroll + pin.offset, pin.top);
      const last = bands.at(-1);
      if (last && top <= last.bottom + 0.5) last.bottom = top + pin.height;
      else bands.push({ top, bottom: top + pin.height, left: pin.left, right: pin.right });
    }
    pinnedBandCache.set(pins, { scroll, count: pins.length, bands });
    return bands;
  }

  // Height of the sticky rows stuck at the viewport top once content at `top` is scrolled to sit
  // directly below them: every sticky row placed above that content.
  function pinnedHeightAbove(viewport, top) {
    let height = 0;
    for (const pin of viewport?.pins ?? noPinnedBands) if (pin.top < top) height += pin.height;
    return height;
  }

  function placePinnedRows(pins, y, scroll) {
    if (pins) for (const pin of pins) pin.layer.y = y + pinnedRowY(pin, scroll);
  }

  function marketMark(parent, width, rate, size, trackViewport) {
    const layer = new Container();
    layer.eventMode = 'none';
    parent.addChild(layer);
    const color = rate > 0 ? palette.green : palette.red;
    const icon = rate > 0 ? 'market-up' : 'market-down';
    const markSize = marketMarkSize(size);
    const amount = textNode(layer, marketRateText(rate), 0, 0, width,
      { size: markSize, color, weight: '800', wrap: false, fit: false });
    // Reserve space for the icon while its texture loads.
    const bounds = marketMarkLayout(width, markSize, amount);
    const { iconSize, fit } = bounds;
    amount.x = iconSize + 2;
    drawImage(layer, icon, 0, Math.max(0, (amount.height - iconSize) / 2), iconSize, iconSize, false, trackViewport);
    layer.scale.set(fit);
    return { layer, width: bounds.width, height: bounds.height };
  }

  function marketLabel(parent, value, x, y, width, rate, options = {}) {
    if (!rate) return textNode(parent, value, x, y, width, options);
    const { size = 16, align = 'left', trackViewport = true } = options;
    const span = Math.max(1, width);
    const layer = new Container();
    layer.eventMode = 'none';
    layer.position.set(x, y);
    parent.addChild(layer);
    const color = rate > 0 ? palette.green : palette.red;
    // Measured on one line first; when the mark does not fit beside it the title wraps instead.
    const title = textNode(layer, value, 0, 0, span, { ...options, align: 'left', color, wrap: false, fit: false });
    const mark = marketMark(layer, span, rate, size, trackViewport);
    const inset = (blockWidth) => align === 'center' ? (span - blockWidth) / 2 : align === 'right' ? span - blockWidth : 0;
    if (marketLabelFits(span, title.text, title.width, mark.width)) {
      const inlineWidth = title.width + marketLabelGap + mark.width;
      const height = Math.max(title.height, mark.height);
      title.position.set(inset(inlineWidth), (height - title.height) / 2);
      mark.layer.position.set(title.x + title.width + marketLabelGap, (height - mark.height) / 2);
    } else {
      title.style.wordWrap = options.wrap !== false;
      title.style.breakWords = options.wrap !== false;
      title.style.align = align;
      if (title.width > span) title.scale.set(clampTextScale(span / title.width));
      title.x = inset(title.width);
      mark.layer.position.set(inset(mark.width), title.height + 1);
    }
    return layer;
  }

  function layoutUI(parent, x, y, width, local, availableHeight, fullBleed = 0, pinTabs, options = {}) {
    let cursor = y;
    const dialogContent = Boolean(options.captureFooter);
    let methodDepth = 0;
    let trailingButtons = [];
    // A production tree in a scroll area is mounted after the fixed footer is measured.
    const fillers = options.fillTree ? [] : undefined;
    const rowGap = 7;
    const resetScroll = () => { local.scroll = 0; redraw(); };
    const choiceGap = (columns) => columns > 1 ? 7 : 4;
    const choiceCellWidth = (columns) => (width + choiceGap(columns)) / columns - choiceGap(columns);
    // Column count of choiceGrid; productionTiles uses the detailed (not icon-only) count.
    const choiceColumns = (iconsOnly) => {
      const largeType = scale() > 1.55;
      const minimum = iconsOnly ? 48 : largeType ? 131 : 99;
      const limit = iconsOnly ? 8 : largeType ? 2 : 4;
      return clamp(Math.floor((width + 7) / (minimum + 7)), 1, limit);
    };
    // `focusAt` (item index) scrolls the page so that item's row starts at the top of the viewport.
    function scrollChoices(items, onSelect, columns, heights, draw, { toggle = false, focusAt = -1 } = {}) {
      if (!items.length) return;
      const top = cursor;
      const gap = choiceGap(columns);
      const cellWidth = choiceCellWidth(columns);
      const rows = [];
      let nextTop = top;
      for (let index = 0; index < items.length; index += columns) {
        const height = typeof heights === 'number' ? heights : heights[rows.length];
        rows.push({ top: nextTop, bottom: nextTop + height, height });
        nextTop += height + gap;
      }
      const listHeight = rows.at(-1).bottom - top;
      const focusRow = focusAt >= 0 ? rows[Math.floor(focusAt / columns)] : undefined;
      if (focusRow) local.scroll = Math.max(0, focusRow.top - pinnedHeightAbove(options.viewport, focusRow.top));
      const list = new Container();
      list.eventMode = 'none';
      parent.addChild(list);
      const hit = inkGraphics();
      parent.addChild(hit);
      const rendered = new Map();
      const focus = controls.length;
      let selected = clamp(local.indexKeyboard ?? 0, 0, items.length - 1);
      let visibleScroll = 0;
      function firstRowAfter(y) {
        let first = 0;
        let end = rows.length;
        while (first < end) {
          const middle = (first + end) >>> 1;
          if (rows[middle].bottom <= y) first = middle + 1;
          else end = middle;
        }
        return first;
      }
      function paint(scroll) {
        visibleScroll = scroll;
        const viewport = options.viewport ?? { height: availableHeight };
        const firstRow = firstRowAfter(scroll);
        let endRow = firstRow;
        while (endRow < rows.length && rows[endRow].top < scroll + viewport.height) endRow += 1;
        const first = columns * firstRow;
        const end = Math.min(items.length, columns * endRow);
        for (const [index, tile] of rendered) {
          if (index >= first && index < end) continue;
          tile.layer.destroy({ children: true });
          rendered.delete(index);
        }
        for (let index = first; index < end; index += 1) {
          const left = x + (index % columns) * (cellWidth + gap);
          const { top: at, height } = rows[Math.floor(index / columns)];
          let tile = rendered.get(index);
          if (!tile) {
            const layer = new Container();
            list.addChild(layer);
            draw(layer, items[index], left, at, cellWidth, height);
            const outline = inkGraphics();
            layer.addChild(outline);
            tile = { layer, outline };
            rendered.set(index, tile);
          }
          tile.outline.clear();
          if (onSelect && focusIndex === focus && selected === index) {
            tile.outline.roundRect(left, at, cellWidth, height, 9).stroke({ color: palette.green, width: 2 });
          }
        }
      }
      if (onSelect && !waiting) {
        const control = hitAt(hit, parent, x, top, width, listHeight, (event) => {
          let index = selected;
          if (event) {
            const position = parent.toLocal(event.global);
            const row = firstRowAfter(position.y);
            const column = Math.floor((position.x - x) / (cellWidth + gap));
            if (!rows[row] || position.y < rows[row].top || column < 0 || column >= columns ||
                position.x - x - column * (cellWidth + gap) >= cellWidth) return;
            index = row * columns + column;
          }
          const item = items[index];
          if (item && (toggle || !item.selected)) onSelect(item);
        });
        control.height = rows[0].height;
        // Items with a `guide` mark each give the task guide their own cell; one keyboard stop stays.
        const guideCells = [];
        items.forEach((item, index) => {
          if (!item.guide) return;
          const row = rows[Math.floor(index / columns)];
          guideCells.push({ guide: item.guide, parent, x: x + (index % columns) * (cellWidth + gap), y: row.top,
            width: cellWidth, height: row.height, run: () => {
              selected = index;
              control.run();
            } });
        });
        if (guideCells.length) control.guideCells = guideCells;
        control.key = (key) => {
          const stepByKey = { ArrowDown: columns, ArrowUp: -columns, ArrowLeft: -1, ArrowRight: 1 };
          if (!Object.hasOwn(stepByKey, key)) return false;
          selected = clamp(selected + stepByKey[key], 0, items.length - 1);
          local.indexKeyboard = selected;
          const rowIndex = Math.floor(selected / columns);
          const row = rows[rowIndex];
          const viewportHeight = options.viewport?.height ?? availableHeight;
          if (row.top < visibleScroll || row.bottom > visibleScroll + viewportHeight) {
            const previousTop = rows[rowIndex - 1]?.top ?? top - row.height - gap;
            changeScroll(Math.max(previousTop, Math.min(row.top, row.bottom - viewportHeight)));
          } else paint(visibleScroll);
          return true;
        };
      }
      if (options.observeScroll) options.observeScroll(paint);
      else paint(local.scroll ?? 0);
      cursor += listHeight + rowGap;
    }
    // scrollList with the same rows, positions and controls, but only rows within one viewport
    // height of the visible area exist as display objects. A row's height, keyboard controls and
    // drawn images come from drawing that row once off-stage, cached by the caller's content key
    // together with the list geometry and waiting state. Rows that are not built keep placeholder
    // controls at their indices, so control order, Tab scrolling and focus match the full list.
    function virtualScrollList(items, draw, { count, gap, cellWidth, equalHeight, focusAt, keyOf }) {
      const owner = parent;
      const outerRow = listRow;
      const { viewport } = options;
      const pageControls = controls;
      const list = new Container();
      owner.addChild(list);
      const drawCells = (layer, entries, index, top, observeScroll) => {
        const rowSurfaces = equalHeight ? [] : undefined;
        let next = top;
        entries.forEach((entry, column) => {
          const cell = layoutUI(layer, x + column * (cellWidth + gap), top, cellWidth, local, availableHeight,
            0, undefined, { rowSurfaces, observeScroll, viewport });
          draw(cell, entry, index + column);
          next = Math.max(next, cell.bottom);
        });
        if (rowSurfaces?.length) {
          const height = Math.max(...rowSurfaces.map((entry) => entry.height));
          for (const entry of rowSurfaces) entry.surface(height);
        }
        return next;
      };
      // Draws a row at top 0 into a detached container and keeps only its measurements.
      const measure = (entries, index) => {
        const scratch = new Container();
        const saved = { controls, scrollImages, listRow, imageTouchLog };
        const registered = [];
        const touches = [];
        controls = registered;
        scrollImages = [];
        listRow = { layer: scratch, top: 0, observeIndicators: true };
        imageTouchLog = touches;
        try {
          const height = drawCells(scratch, entries, index, 0, () => {});
          return {
            height, touches,
            controls: registered.map((control) => {
              const at = scratch.toLocal({ x: control.x, y: control.y }, control.parent);
              return { x: at.x, dy: at.y, width: control.width, height: control.height, guide: control.guide };
            }),
          };
        } finally {
          controls = saved.controls;
          scrollImages = saved.scrollImages;
          listRow = saved.listRow;
          imageTouchLog = saved.imageTouchLog;
          scratch.destroy({ children: true });
        }
      };
      const rendered = new Map();
      let shownScroll = local.scroll ?? 0;
      const setSlots = (row, next) => {
        const shift = next.length - row.count;
        pageControls.splice(row.slot, row.count, ...next);
        row.count = next.length;
        if (!shift) return;
        // The content key missed something that changes the controls: measure again next build.
        virtualRowShapes.delete(row.key);
        for (let later = row.position + 1; later < rows.length; later += 1) rows[later].slot += shift;
      };
      const createRow = (row) => {
        const layer = new Container();
        let at = 0;
        for (const position of rendered.keys()) if (position < row.position) at += 1;
        list.addChildAt(layer, at);
        const record = { layer, top: row.top, bottom: row.bottom, outerRow, observeIndicators: true, observers: [], images: [] };
        const saved = { controls, scrollImages, listRow };
        // Pre-sized so each control drawn gets its full-list index (focus outlines compare it).
        const registered = new Array(row.slot);
        controls = registered;
        scrollImages = record.images;
        listRow = record;
        try {
          drawCells(layer, row.entries, row.index, row.top, (observe) => record.observers.push(observe));
        } finally {
          controls = saved.controls;
          scrollImages = saved.scrollImages;
          listRow = saved.listRow;
        }
        setSlots(row, registered.slice(row.slot));
        record.images = record.images.filter((image) => !image.layer.destroyed);
        for (const image of record.images) {
          const { left, top, right, bottom } = image.bounds;
          image.start = owner.toLocal({ x: left, y: top }, image.layer);
          image.end = owner.toLocal({ x: right, y: bottom }, image.layer);
        }
        rendered.set(row.position, record);
        return record;
      };
      const destroyRow = (row, record) => {
        setSlots(row, row.placeholders);
        record.layer.destroy({ children: true });
        rendered.delete(row.position);
      };
      const updateRow = (record, scroll) => {
        for (const observe of record.observers) observe(scroll);
        const { layer, top, bottom, indicators } = record;
        layer.visible = withinScrollViewport(top, bottom, scroll, viewport, x, x + width);
        if (layer.visible && indicators) {
          record.indicators = undefined;
          for (const show of indicators) show();
        }
        for (const image of record.images) {
          const { layer: holder, start, end, mount } = image;
          holder.visible = withinScrollViewport(start.y, end.y, scroll, viewport, start.x, end.x);
          image.setVisible?.(holder.visible);
          if (holder.visible && mount) {
            image.mount = undefined;
            mount();
          }
        }
      };
      // A placeholder control builds its row (even off screen) before passing the input on.
      const materialize = (row, at) => {
        if (!rendered.has(row.position)) {
          updateRow(createRow(row), shownScroll);
          markDirty();
        }
        return pageControls[row.slot + at];
      };
      const scope = [x, cellWidth, count, availableHeight, waiting ? 1 : 0, quietWaiting ? 1 : 0].join('\u0002');
      const rows = [];
      for (let index = 0; index < items.length; index += count) {
        const entries = items.slice(index, index + count);
        const key = scope + '\u0002' + entries.map((entry, column) => keyOf(entry, index + column)).join('\u0001');
        let shape = virtualRowShapes.get(key);
        if (shape) virtualRowShapes.delete(key);
        else shape = measure(entries, index);
        virtualRowShapes.set(key, shape);
        if (virtualRowShapes.size > virtualRowShapeLimit) virtualRowShapes.delete(virtualRowShapes.keys().next().value);
        // A full list draws every row's images during the build; keep them in use the same way.
        for (const [url, category] of shape.touches) touchImage(url, category);
        const top = cursor;
        const row = { position: rows.length, index, entries, key, top, bottom: top + shape.height,
          slot: pageControls.length, count: shape.controls.length, placeholders: [] };
        shape.controls.forEach((control, at) => {
          const placeholder = {
            parent: owner, x: control.x, y: top + control.dy, width: control.width, height: control.height,
            // Rows outside the viewport keep their guide marks, so the task guide can scroll to them.
            ...(control.guide && { guide: control.guide }),
            run(event) {
              const real = materialize(row, at);
              if (real && real !== placeholder) real.run(event);
            },
            key(name) {
              const real = materialize(row, at);
              return real && real !== placeholder && real.key ? real.key(name) : false;
            },
          };
          row.placeholders.push(placeholder);
          pageControls.push(placeholder);
        });
        rows.push(row);
        if (focusAt >= index && focusAt < index + count) {
          local.scroll = Math.max(0, top - pinnedHeightAbove(viewport, top));
        }
        cursor = row.bottom;
      }
      const firstRowEndingAfter = (y) => {
        let first = 0;
        let end = rows.length;
        while (first < end) {
          const middle = (first + end) >>> 1;
          if (rows[middle].bottom <= y) first = middle + 1;
          else end = middle;
        }
        return first;
      };
      options.observeScroll((scroll) => {
        shownScroll = scroll;
        const reach = viewport.height;
        const first = firstRowEndingAfter(scroll - reach);
        let end = first;
        while (end < rows.length && rows[end].top < scroll + viewport.height + reach) end += 1;
        let changed = false;
        for (const [position, record] of rendered) {
          if (position >= first && position < end) continue;
          destroyRow(rows[position], record);
          changed = true;
        }
        for (let position = first; position < end; position += 1) {
          if (rendered.has(position)) continue;
          createRow(rows[position]);
          changed = true;
        }
        for (const record of rendered.values()) updateRow(record, scroll);
        if (changed) markDirty();
      });
    }
    function choiceTitle(layer, item, left, top, span, height, size, align = 'left') {
      const title = marketLabel(layer, item.label, left, top, span, item.marketRate,
        { size, align, weight: '800', trackViewport: false });
      const fit = clampTextScale(height / title.height);
      if (fit < 1) {
        if (align === 'center') title.x = left + (title.x - left) * fit + span * (1 - fit) / 2;
        title.scale.set(fit);
      }
      return title;
    }
    function badgeColors(tone) {
      return {
        text: tone === 'blocked' || tone === 'priority' ? 0xffffff : tone === 'danger' ? palette.red :
          tone === 'green' ? palette.cream : palette.ink,
        fill: tone === 'blocked' ? palette.red : tone === 'priority' ? 0xd9531e : tone === 'gold' ? palette.gold :
          tone === 'green' ? palette.green : tone === 'blue' ? 0xbad9eb : tone === 'purple' ? 0xd9c8ec :
          tone === 'teal' ? 0xb5e0d6 : tone === 'orange' ? 0xf8cfa6 : palette.pale,
      };
    }
    const ui = {
      w: world, local, width, height: availableHeight, nightShift, refresh, back, action, quietAction, float, toast,
      currentWorld: () => world, reserveMerchantSale, switchMerchantTab,
      go: (page, settings) => go(page, settings, local.routeKey ? local : undefined),
      isActive: () => local.routeKey ? modal === local && local.navigationEpoch === navigationEpoch : locals[current] === local,
      saveManagement, saveAction,
      dialog: setDialog, close: closeDialog, closeManagerGift, queueManagerSpeech, queueManagerReplies, advanceManagerSpeech,
      // The task page's explanation trigger, or undefined when the task has no explanation.
      taskHelp: (taskId) => (!local.routeKey && current === '任务' && taskExplanationText(taskId)
        ? () => startTaskExplanation(taskId) : undefined),
      // A manager page's 「？」 trigger (also inside dialogs opened there): `role` (the page's own
      // manager unless given) explains `topic`. Undefined off such a page or without a line.
      pageHelp: (topic, role = managerPages[current]) => (role && managerPages[current] &&
        (!local.routeKey || local.ownerPage === current) && pageExplanationText(topic, role)
        ? () => startPageExplanation(topic, role) : undefined),
      tree(options) {
        const owner = parent;
        const top = cursor;
        // Each mounted tree offers its guide-marked nodes to the task guide (guideTrees).
        const mount = (treeHeight) => guideTrees.push(mountResearchTree({
          ...options, parent: owner, x, y: top, width, height: treeHeight,
          // The tree manages its own viewport as its content moves and zooms.
          drawImage: (layer, id, left, top, w, h, imageOptions) => drawImage(layer, id, left, top, w, h, false, false, imageOptions),
          textNode, transitionNode, buttonAt, inkGraphics, requestRender, textScale: scale(),
          isWaiting: () => waiting || (local.routeKey ? modal !== local : Boolean(modal)),
          markGesture(active) {
            treeGesture = active;
            if (active) coast = null;
            else if (needsRender) requestRender();
          },
        }));
        // A production tree shows two card rows at least, but leaves 56px of the scroll viewport
        // outside it to drag the body; a viewport too short for both keeps one full card row.
        const minimum = (viewportHeight) => Math.max(
          Math.min(productionTreeHeight(2), viewportHeight - 56),
          Math.min(productionTreeHeight(1), viewportHeight));
        if (options.production && fillers) {
          const reserved = minimum(options.viewport?.height ?? availableHeight);
          fillers.push({ top, minimum, mount, reserved });
          cursor += reserved;
          return;
        }
        const treeHeight = options.production ? Math.max(minimum(availableHeight), Math.floor(availableHeight * 0.66))
          : Math.max(120, availableHeight - cursor - 5);
        mount(treeHeight);
        cursor += treeHeight;
      },
      heading(value, { aside, asideNoWrap = false, style, size = style === 'production' ? 27 : 22, marketRate } = {}) {
        const clearance = options.headingClearance;
        const headingWidth = clearance && cursor < clearance.bottom
          ? Math.max(1, Math.min(width, clearance.right - x)) : width;
        if (aside == null) {
          const t = marketLabel(parent, value, x, cursor + 2, headingWidth, marketRate, { size: size * scale(), weight: '800' });
          cursor += t.height + 11;
          return;
        }
        if (asideNoWrap) {
          const preferredSize = (style === 'production' ? 18 : 16) * scale();
          const minimumSize = Math.min(preferredSize, 12 * scale());
          const info = textNode(parent, aside, x, cursor, Math.max(1, headingWidth - 13),
            { size: preferredSize, weight: '800', wrap: false, fit: false });
          const maximumAsideWidth = Math.max(1, headingWidth * 0.56 - 13);
          const beside = headingWidth > 160 && info.width * minimumSize / preferredSize <= maximumAsideWidth;
          const available = beside ? maximumAsideWidth : Math.max(1, headingWidth - 13);
          fitTextWidth(info, available);
          const title = marketLabel(parent, value, x, cursor + 2,
            beside ? Math.max(1, headingWidth - info.width - 25) : headingWidth,
            marketRate, { size: size * scale(), weight: '800' });
          info.position.set(x + headingWidth - info.width - 7,
            beside ? title.y + Math.max(0, (title.height - info.height) / 2) : title.y + title.height + 7);
          const badge = panel(parent, info.x - 6, info.y - 2, info.width + 13, info.height + 4,
            palette.pale, null, 13);
          parent.setChildIndex(badge, parent.getChildIndex(info));
          cursor = Math.max(title.y + title.height, info.y + info.height + 2) + 8;
          return;
        }
        const room = scale() <= 1.45 && headingWidth > 160 ? Math.min(105, Math.floor(headingWidth * 0.39)) : 0;
        const title = marketLabel(parent, value, x, cursor + 2, headingWidth - room,
          marketRate, { size: size * scale(), weight: '800' });
        const info = textNode(parent, aside, room ? x + headingWidth - room : x,
          room ? cursor + 5 : title.y + title.height, room ? room - 8 : headingWidth,
          { size: (style === 'production' ? 18 : 16) * scale(), align: room ? 'right' : 'left', weight: '800' });
        if (room) {
          const badge = panel(parent, info.x - 6, info.y - 2, info.width + 13, info.height + 4, palette.pale, null, 13);
          parent.setChildIndex(badge, parent.getChildIndex(info));
        }
        cursor = Math.max(title.y + title.height, info.y + info.height) + 8;
      },
      titleBar(title, label, fn, allOptions = {}) {
        // `help` adds a question-mark button just left of the action button.
        const { help, ...options } = allOptions;
        const compactTitle = options.compact === true;
        const production = options.style === 'production';
        const inset = compactTitle ? 0 : 12;
        const beside = Boolean(label) && width >= 186 * Math.min(scale(), 1.32);
        const buttonWidth = beside ? Math.min(width * 0.48, Math.max(90, label.length * 16 * scale() + 20)) : width;
        const helpWidth = help ? 44 : 0;
        const helpGap = help ? (beside ? 6 : 8) : 0;
        const headingWidth = width - inset - (beside ? buttonWidth + 8 : 0) - helpWidth - helpGap;
        const top = cursor;
        const t = textNode(parent, title, x + inset, top, headingWidth, {
          size: (compactTitle ? 19 : production ? 35 : 30) * scale(), weight: '800',
        });
        const height = Math.max(t.height, beside || help ? 48 : 28);
        t.y += (height - t.height) / 2;
        if (!compactTitle) parent.addChild(inkGraphics().roundRect(x + 1, t.y + 4, 4, Math.max(15, t.height - 8), 2).fill(palette.green));
        if (help) buttonAt(parent, x + width - (beside ? buttonWidth + helpGap : 0) - helpWidth, top, helpWidth, height, '？', help);
        if (beside) buttonAt(parent, x + width - buttonWidth, top, buttonWidth, height, label, fn,
          { tone: 'gold', emphasis: production, ...options });
        cursor += height + rowGap;
        if (label && !beside) ui.button(label, fn, { tone: 'gold', ...options });
      },
      text(value, options = {}) {
        const { fontSize = 15, muted = false, color, align, suffix, rightInset = 0, wrap } = options;
        const style = { size: fontSize * scale(), color: color ?? (muted ? palette.muted : palette.ink) };
        if (!suffix) {
          const t = textNode(parent, value, x, cursor, Math.max(1, width - rightInset),
            { ...style, align, ...(wrap !== undefined && { wrap }) });
          cursor += t.height + rowGap;
          return;
        }
        const prefix = textNode(parent, value, x, cursor, width, { ...style, wrap: false, fit: false });
        const tail = textNode(parent, suffix.value, x, cursor, width,
          { ...style, color: suffix.tone === 'danger' ? palette.red : style.color, wrap: false, fit: false });
        const naturalWidth = prefix.width + tail.width;
        const fit = clampTextScale(width / naturalWidth);
        prefix.scale.set(fit);
        tail.scale.set(fit);
        const inset = width - naturalWidth * fit;
        if (align === 'right') prefix.x += inset;
        else if (align === 'center') prefix.x += inset / 2;
        tail.x = prefix.x + prefix.width;
        cursor += Math.max(prefix.height, tail.height) + rowGap;
      },
      // Shared empty-list placeholder: a soft panel with a muted icon, message and optional hint.
      // `valueAtClock` adds a live clock line under the text; `progressAtClock` a live bar at the bottom.
      // `action` ({ label, onClick, tone, disabled, reason }) adds one button inside the box under the content.
      empty(message, { icon, hint, height = 112, valueAtClock, progressAtClock, action } = {}) {
        const top = cursor;
        const padding = 14;
        const span = Math.max(1, width - padding * 2);
        const background = parent.addChild(inkGraphics());
        const iconSize = icon && (drawnIcons[icon] || hasIcon(icon)) ? 36 : 0;
        const iconGap = iconSize ? 8 : 0;
        const title = textNode(parent, message, x + padding, top, span,
          { size: 15 * scale(), weight: '700', color: palette.muted, align: 'center' });
        const note = hint ? textNode(parent, hint, x + padding, top, span,
          { size: 13 * scale(), color: palette.muted, align: 'center' }) : null;
        const noteGap = note ? 4 : 0;
        let clockLine;
        let clockText;
        let clockHeight = 0;
        const clockGap = valueAtClock ? 6 : 0;
        if (valueAtClock) {
          const clockSize = Math.round(16 * scale());
          clockLine = parent.addChild(new Container());
          clockLine.eventMode = 'none';
          clockText = textNode(clockLine, '', clockSize + 4, 0, span,
            { size: 14 * scale(), weight: '750', wrap: false });
          clockText.text = number(valueAtClock(progressClock(performance.now())));
          clockHeight = Math.max(clockSize, clockText.height);
          clockText.y = (clockHeight - clockText.height) / 2;
          drawImage(clockLine, 'clock', 0, (clockHeight - clockSize) / 2, clockSize, clockSize);
        }
        const barHeight = 8;
        const barSpace = progressAtClock ? barHeight + 10 : 0;
        const actionHeight = action ? Math.max(36, Math.ceil(22 * scale())) : 0;
        const actionGap = action ? 10 : 0;
        const content = iconSize + iconGap + title.height + noteGap + (note?.height ?? 0) + clockGap + clockHeight +
          actionGap + actionHeight;
        const boxHeight = Math.max(height, Math.ceil(content + padding * 2 + barSpace));
        const nodes = [title];
        let at = top + (boxHeight - barSpace - content) / 2;
        if (iconSize) {
          const holder = parent.addChild(new Container());
          holder.eventMode = 'none';
          holder.alpha = 0.5;
          drawImage(holder, icon, x + (width - iconSize) / 2, at, iconSize, iconSize);
          nodes.push(holder);
          at += iconSize + iconGap;
        }
        title.y = at;
        if (note) {
          note.y = at + title.height + noteGap;
          nodes.push(note);
        }
        let barTop = top + boxHeight - padding - barHeight;
        if (action) {
          const buttonWidth = Math.min(span, 136);
          // `at` already sits below the icon; stack the button under the title, hint and countdown.
          const actionTop = at + title.height + noteGap + (note?.height ?? 0) + clockGap + clockHeight + actionGap;
          buttonAt(parent, x + (width - buttonWidth) / 2, actionTop, buttonWidth, actionHeight,
            action.label, action.onClick, { ...action });
        }
        if (clockLine) {
          const centerClock = () => {
            clockLine.x = x + (width - Math.min(span, clockText.x + clockText.width)) / 2;
          };
          clockLine.y = at + title.height + noteGap + (note?.height ?? 0) + clockGap;
          centerClock();
          nodes.push(clockLine);
          bindCountdownText(clockText, valueAtClock, () => { centerClock(); markDirty(); });
        }
        let redrawBar;
        if (progressAtClock) {
          const barWidth = span;
          const track = inkGraphics();
          parent.addChild(track);
          const barFill = inkGraphics();
          parent.addChild(barFill);
          const epoch = navigationEpoch;
          const row = listRow?.layer;
          let previous = -1;
          const drawBar = () => {
            track.clear();
            track.roundRect(x + padding, barTop, barWidth, barHeight, barHeight / 2).fill(palette.line);
            previous = -1;
          };
          drawBar();
          const update = (clock) => {
            if (barFill.destroyed || epoch !== navigationEpoch) return false;
            if (row && !row.visible) return true;
            const raw = barWidth * clamp(Number(progressAtClock(clock)) || 0, 0, 1);
            // Redraw only when the fill moves by a whole device pixel.
            const pixel = 1 / ((layout?.scale || 1) * (app.renderer.resolution || 1));
            const filled = raw >= barWidth ? barWidth : Math.min(barWidth, Math.round(raw / pixel) * pixel);
            if (filled !== previous) {
              markDirty();
              barFill.clear();
              if (filled > 0) barFill.roundRect(x + padding, barTop, filled, barHeight,
                Math.min(filled / 2, barHeight / 2)).fill(palette.gold);
              previous = filled;
            }
            return true;
          };
          redrawBar = () => {
            drawBar();
            update(progressClock(performance.now()));
          };
          if (update(progressClock(performance.now()))) progressBars.add(update);
        }
        const surface = (rowHeight) => {
          // An equal-height grid row stretches the panel; content stays centred and the bar stays at the bottom.
          // A box with a button keeps its content in place so the button's hit area stays aligned.
          const shift = action ? 0 : (rowHeight - boxHeight) / 2;
          if (shift > 0) {
            for (const node of nodes) node.y += shift;
            if (redrawBar) {
              barTop = top + rowHeight - padding - barHeight;
              redrawBar();
            }
          }
          paintPanel(background, x, top, width, rowHeight, palette.pale, palette.line, 12);
        };
        if (options.rowSurfaces) options.rowSurfaces.push({ height: boxHeight, surface });
        else surface(boxHeight);
        cursor += boxHeight + rowGap;
      },
      // One flowing row of icon + amount items, optionally followed by short { text } tags.
      // label: a compact-row label on the left with the items right-aligned beside it when they fit
      // on that line, otherwise the label row above the items.
      rewards(entries, { fontSize = 15, muted = false, align, label } = {}) {
        if (!entries.length) return;
        const size = fontSize * scale();
        const color = muted ? palette.muted : palette.ink;
        if (label != null) {
          const labelSize = 16 * scale();
          const name = textNode(parent, label, x, cursor, width, { size: labelSize, weight: '750', wrap: false });
          const rowHeight = Math.max(32, name.height + 4);
          const gap = 12;
          const room = width - name.width - gap;
          const height = room > 0 ? rewardFlow(parent, entries, x + name.width + gap, cursor, room,
            { size, color, align: 'right', singleLine: true, minHeight: rowHeight }) : null;
          if (height != null) {
            name.y = cursor + (height - name.height) / 2;
            cursor += height + rowGap;
            return;
          }
          // Same placement as a compact label-only row.
          name.y = cursor + 2;
          cursor += rowHeight + 3;
        }
        cursor += rewardFlow(parent, entries, x, cursor, width, { size, color, align }) + rowGap;
      },
      sampleProgress(label) {
        if (modal !== local || !local.sample) return;
        const top = cursor;
        const radius = 6;
        const indent = radius * 2 + 6;
        const caption = textNode(parent, label, x + indent, top, width - indent,
          { size: 12 * scale(), color: palette.muted, wrap: false });
        const height = Math.max(caption.height, radius * 2);
        const cx = x + radius;
        const cy = top + height / 2;
        caption.y = cy - caption.height / 2;
        const track = inkGraphics().circle(cx, cy, radius).fill(palette.line)
          .stroke({ color: palette.border, width: 1 });
        const fill = inkGraphics();
        parent.addChild(track, fill);
        cursor += height + 4;

        const cycleMs = local.sampleEveryMs ?? defaultDialogSampleEveryMs;
        const startAngle = -Math.PI / 2;
        const { observeScroll, viewport } = options;
        let visible = !observeScroll || !viewport;
        let previous = -1;
        const update = (now) => {
          if (!visible || modal !== local || pendingModal || local.closing || fill.destroyed) return;
          const fraction = nextDialogSampleAt && cycleMs > 0
            ? clamp(1 - (nextDialogSampleAt - now) / cycleMs, 0, 1) : 0;
          const percent = Math.round(fraction * 100);
          if (percent === previous) return;
          previous = percent;
          markDirty();
          fill.clear();
          if (percent === 100) fill.circle(cx, cy, radius).fill(palette.green);
          else if (percent > 0) fill.moveTo(cx, cy).lineTo(cx, cy - radius)
            .arc(cx, cy, radius, startAngle, startAngle + Math.PI * 2 * percent / 100)
            .lineTo(cx, cy).fill(palette.green);
        };
        updateDialogSampleProgress = update;
        if (observeScroll && viewport) observeScroll((scroll) => {
          visible = withinScrollViewport(top, top + height, scroll, viewport, x, x + width);
          if (visible && !document.hidden) update(performance.now());
        });
        else update(performance.now());
      },
      row(label, value, options = {}) {
        const metric = options.style === 'metric';
        const comparison = options.style === 'comparison';
        const compactRow = options.compact || metric || comparison;
        const start = cursor;
        const background = options.pill ? parent.addChild(inkGraphics()) : null;
        if (background) background.label = 'detail-row-background';
        const minimumHeight = background ? 33 : compactRow ? 32 : 0;
        const icon = options.icon && (hasIcon(options.icon) || sceneKeys.has(options.icon)) ? (compactRow ? 29 : 28) : 0;
        if (icon && !options.valueIcon) drawImage(parent, options.icon, x, cursor + 1, icon - 3, icon - 3, false, true,
          { silhouette: options.silhouette });
        const size = (compactRow ? 16 : 15) * scale();
        const valueColor = options.tone === 'danger' ? palette.red : options.tone === 'green' ? palette.green :
          options.tone === 'muted' ? palette.muted : palette.ink;
        if (options.valueAtClock) value = options.valueAtClock(progressClock(performance.now()));
        const transition = value && typeof value === 'object' && value.from != null && value.to != null ? value :
          options.from != null && options.to != null ? { from: options.from, to: options.to } : undefined;
        const valueStr = transition ? number(transition.from) + ' ' + number(transition.to) : number(value);
        // `help` puts a small round 「？」 right after the label text.
        const helpSize = options.help ? Math.round(18 * Math.min(scale(), 1.3)) : 0;
        const helpRoom = helpSize ? helpSize + 6 : 0;
        if (options.noWrap && value != null && !options.marketRate && !options.valueMarketRate) {
          const nameX = x + icon + (options.pill ? 6 : 0);
          const room = Math.max(1, x + width - nameX - 2);
          // Name and value share one line and shrink together (single-line rule).
          const name = textNode(parent, label, nameX, start, room,
            { size, weight: '750', wrap: false, fit: false });
          const help = helpSize ? helpButton(parent, helpSize, options.help) : undefined;
          const amount = textNode(parent, valueStr, nameX, start, room,
            { size, weight: '800', wrap: false, fit: false, color: valueColor });
          const nameWidth = name.width;
          let baselineWidth = 0;
          if (options.valueAtClock) {
            // Reserve the longest ordinary minute display so ticking seconds never reflows the row.
            const measure = textNode(parent, t('hud.countdown.widthSample'), 0, 0, room, { size, wrap: false, fit: false });
            baselineWidth = measure.width;
            measure.destroy();
          }
          const height = Math.max(32, minimumHeight, Math.ceil(size * 1.36) + 4, icon);
          const align = () => {
            amount.scale.set(1);
            const fit = clampTextScale(room / (nameWidth + helpRoom + Math.max(amount.width, baselineWidth) + 6));
            name.scale.set(fit);
            amount.scale.set(fit);
            name.y = start + (height - name.height) / 2;
            help?.position.set(name.x + name.width + 4 + helpSize / 2, start + height / 2);
            amount.position.set(x + width - amount.width, start + (height - amount.height) / 2);
          };
          align();
          bindCountdownText(amount, options.valueAtClock, align, options.toneAtClock);
          if (background) paintPanel(background, x, start, width, height, palette.pale, null, 9);
          if (options.divider) parent.addChild(
            inkGraphics().rect(x, start + height, width, 1).fill({ color: palette.line, alpha: 0.7 }));
          cursor += height + (compactRow ? 3 : rowGap);
          return;
        }
        let aWidth = options.stack || scale() > 1.45 || value == null ? width :
          Math.floor(width * (options.compact ? 0.68 : metric ? 0.65 : 0.53));
        const nameX = x + (options.valueIcon ? 0 : icon) + (options.pill ? 6 : 0);
        // A value with a market mark keeps it on one line: the label takes only the width it needs.
        if (options.valueMarketRate && aWidth < width) {
          const measure = textNode(parent, label, 0, 0, width, { size, weight: '750', wrap: false, fit: false });
          aWidth = Math.min(aWidth, Math.ceil(nameX - x + measure.width + 12 + helpRoom));
          measure.destroy();
        }
        const a = marketLabel(parent, label, nameX, cursor + 2,
          x + aWidth - nameX - (value == null && options.onClick ? 20 : 0) - helpRoom, options.marketRate,
          { size, weight: '750' });
        const amountSize = (metric || comparison ? 20 : compactRow ? 17 : 15) * scale();
        const sameLine = !options.stack && value != null && scale() <= 1.45 && valueStr.length * amountSize * 0.55 <= width - aWidth;
        let b;
        // `iconBeforeValue` draws the value icon left of the value text; the pair stays right-aligned.
        const iconFirst = Boolean(icon && options.valueIcon && options.iconBeforeValue);
        const valueLeft = (sameLine ? x + aWidth : x) + (iconFirst ? icon : 0);
        const valueTop = sameLine ? cursor : cursor + a.height + 2;
        const valueWidth = Math.max(1, (sameLine ? width - aWidth : width) -
          (options.valueIcon ? icon : 0) - (options.onClick ? 20 : 0));
        if (value != null) b = transition
          ? transitionNode(parent, transition.from, transition.to, valueLeft, valueTop, valueWidth,
            { size: amountSize, color: valueColor,
              arrowColor: comparison ? 0xce8918 : options.tone === 'danger' ? palette.red : palette.ink })
          : marketLabel(parent, valueStr, valueLeft, valueTop, valueWidth, options.valueMarketRate,
            { size: amountSize, align: 'right', weight: '800', color: valueColor });
        if (icon && options.valueIcon) drawImage(parent, options.icon,
          iconFirst && b ? b.x - icon : x + width - icon - (options.onClick ? 20 : 0),
          b?.y ?? cursor, icon - 3, icon - 3, false, true, { silhouette: options.silhouette });
        if (options.onClick) {
          const markerY = b ? b.y + (b.height - 16) / 2 : cursor + 3;
          directionIcon(parent, 'right', x + width - 17, markerY, 16, 16);
        }
        const height = Math.max(minimumHeight, options.onClick ? 48 : 0,
          (b ? b.y + b.height : start) - start + 2, a.height + 4, icon);
        if (background) paintPanel(background, x, start, width, height, palette.pale, null, 9);
        if (options.divider ?? (metric || comparison)) parent.addChild(
          inkGraphics().rect(x, start + height, width, 1).fill({ color: palette.line, alpha: 0.7 }));
        if (options.onClick && !waiting) {
          const hit = inkGraphics();
          parent.addChild(hit);
          hitAt(hit, parent, x, start, width, height, options.onClick, options.guide);
        }
        // Drawn after any row hit so the 「？」 owns its spot; centered on the label's first line.
        if (helpSize) helpButton(parent, helpSize, options.help).position.set(a.x + a.width + 4 + helpSize / 2,
          a.y + Math.min(a.height, Math.ceil(size * 1.36)) / 2);
        cursor += height + (compactRow ? 3 : rowGap);
      },
      detailRows(entries, { variant = 'label' } = {}) {
        const draw = (group) => entries.forEach(({ label, value, icon, silhouette, tone, marketRate, onClick, noWrap, iconBeforeValue }, index) => {
          group.row(label, value, {
            icon, silhouette, tone, marketRate, compact: true, divider: variant === 'label' && index < entries.length - 1, onClick, noWrap,
            iconBeforeValue,
            valueIcon: variant === 'label' && value != null, pill: variant === 'pill' && scale() <= 1.2,
          });
        });
        if (variant === 'recipe') {
          for (const entry of entries) ui.card((group) => group.row(entry.label, entry.value,
            { icon: entry.icon, silhouette: entry.silhouette, compact: true, onClick: entry.onClick }), { padding: 6, gap: 4 });
        } else if (variant === 'label') ui.card(draw, { padding: 7, gap: 6, style: 'subtle' });
        else draw(ui);
      },
      button(label, fn, options = {}) {
        if (dialogContent && closeOrBackRole(label, options.role)) return;
        const h = Math.max(48, Math.ceil(27 * scale()));
        const large = options.style === 'primary' || options.style === 'production';
        const buttonWidth = Math.min(width, options.maxWidth ?? (options.style === 'primary' ? width * 0.86 : width));
        buttonAt(parent, x + (width - buttonWidth) / 2, cursor, buttonWidth, h, label, fn,
          { emphasis: large, ...options });
        cursor += h + rowGap;
      },
      iconButton(icon, label, fn, { align = 'right', ...options } = {}) {
        const height = Math.max(44, Math.ceil(26 * scale()));
        const left = align === 'left' ? x : align === 'center' ? x + (width - height) / 2 : x + width - height;
        buttonAt(parent, left, cursor, height, height, label, fn, { ...options, iconOnly: icon });
        cursor += height + rowGap;
      },
      // uniformLabel: the whole list stays on one line and every label uses the smallest fitted size.
      // trailing: optional { icon, label, onClick } square icon button at the right end of the first row;
      // the buttons share the remaining width.
      buttons(list, { style, size, compact = false, uniformLabel = false, trailing } = {}) {
        if (dialogContent) list = list.filter((item) => closeOrBackRole(item.label, item.role) !== 'close' &&
          !(list.length === 1 && closeOrBackRole(item.label, item.role) === 'back'));
        if (!list.length) return;
        const segmented = style === 'segmented' || style === 'framed';
        const filter = style === 'filter';
        const gap = segmented || compact ? 2 : 6;
        const trailingSize = trailing ? Math.max(44, Math.ceil(26 * scale())) : 0;
        const trailingGap = trailing ? 6 : 0;
        const rowWidth = width - trailingSize - trailingGap;
        const count = compact ? Math.max(1, Math.floor((rowWidth + gap) / (36 + gap))) :
          rowWidth >= 240 && scale() <= 1.6 ? 4 :
          ((rowWidth >= 180 && segmented) || (rowWidth >= 225 && style === 'production')) && scale() <= 1.6 ? 3 : 2;
        const rowCount = Math.ceil(list.length / count);
        const perLine = uniformLabel ? list.length
          : compact ? Math.ceil(list.length / rowCount) : Math.min(count, list.length);
        const height = Math.max(size === 'large' ? 53 : filter ? (compact ? 44 : 43) : 48, Math.ceil(26 * scale()));
        if (trailing) {
          buttonAt(parent, x + width - trailingSize, cursor + (height - trailingSize) / 2, trailingSize, trailingSize,
            trailing.label, trailing.onClick, { iconOnly: trailing.icon });
        }
        for (let i = 0; i < list.length; i += perLine) {
          const part = list.slice(i, i + perLine);
          const buttonWidth = (rowWidth - (part.length - 1) * gap) / part.length;
          if (segmented) {
            panel(parent, x, cursor + 1, rowWidth, height, 0xe9d7b9, null, height / 2);
            panel(parent, x, cursor, rowWidth, height, palette.pale, palette.border, height / 2);
          }
          const optionsOf = (item) => ({
            emphasis: segmented || style === 'production', segment: segmented, compactLabel: compact, ...item,
          });
          const labelSize = uniformLabel && !compact
            ? Math.min(...part.map((item) => buttonLabelSize(buttonWidth, height, item.label, optionsOf(item))))
            : undefined;
          part.forEach((item, pos) => buttonAt(parent, x + pos * (buttonWidth + gap), cursor,
            buttonWidth, height, item.label, item.onClick, labelSize === undefined ? optionsOf(item)
              : { ...optionsOf(item), labelSize }));
          cursor += height + rowGap;
        }
      },
      footer(draw) {
        const layer = parent.addChild(new Container());
        const child = layoutUI(layer, x, cursor, width, local, availableHeight);
        draw(child);
        trailingButtons.push({ layer, top: cursor, bottom: child.bottom });
        cursor = child.bottom;
      },
      // A tab is a string (shown, selected and reported as itself) or { key, label }: the label is
      // shown, while `selected`, `onSelect` and `indicatorTabs` use the key.
      // trailing: optional { icon, label, onClick } icon button kept on the same row, right of the tabs.
      tabs(values, selected, onSelect, { keepScroll = false, sticky = false, style, size, compact, indicatorTabs, trailing } = {}) {
        const choices = values.map((value) => {
          const key = typeof value === 'object' && value !== null ? value.key : value;
          const label = typeof value === 'object' && value !== null ? value.label : value;
          return {
            label, onClick: () => { onSelect(key); if (!keepScroll && local.scroll) resetScroll(); },
            tone: key === selected ? 'green' : 'plain',
            indicator: indicatorTabs?.has(key),
          };
        });
        const buttonOptions = { style, size, compact, ...(trailing && { trailing }) };
        if (sticky && pinTabs) cursor += pinTabs(cursor, choices, buttonOptions);
        else ui.buttons(choices, buttonOptions);
      },
      badges(entries, { style, center = false } = {}) {
        const gap = 6;
        let left = x;
        let height = 0;
        for (const { label, from, to, tone, minCharacters = 0 } of entries) {
          const size = (style === 'production' ? 15 : 13) * scale();
          const transition = from != null && to != null;
          // Natural width of transitionNode: both values, the arrow icon and its two gaps.
          const textWidth = transition
            ? measureTextWidth(number(from), size, '800') + Math.max(12, size) + measureTextWidth(number(to), size, '800') + 10
            : measureTextWidth(label, size);
          const w = Math.min(width, Math.ceil(Math.max(minCharacters * size, textWidth)) + 16);
          if (center && entries.length === 1) left = x + (width - w) / 2;
          if (left + w > x + width) { cursor += height + gap; left = x; height = 0; }
          const { text: color, fill } = badgeColors(tone);
          const caption = transition
            ? transitionNode(parent, from, to, left + 5, cursor + 3, w - 10, { size, color, align: 'center' })
            : textNode(parent, label, left + 5, cursor + 3, w - 10, { size, color, align: 'center' });
          const h = caption.height + 6;
          const bg = panel(parent, left, cursor, w, h, fill, null, 9);
          parent.setChildIndex(bg, parent.getChildIndex(caption));
          height = Math.max(height, h);
          left += w + gap;
        }
        if (height) cursor += height + rowGap;
      },
      image(id, size = 56, { maxHeight = 162, center = false } = {}) {
        const hero = heroKeys.has(id);
        const bleed = hero ? fullBleed : 0;
        const h = hero ? Math.max(id === 'research' ? 54 : 66, Math.min(maxHeight, size)) : size;
        const span = hero ? width + bleed * 2 : Math.min(width, size);
        const left = center && !hero ? x + Math.round((width - span) / 2) : x - bleed;
        drawImage(parent, id, left, cursor, span, h, hero);
        cursor += h + rowGap;
      },
      managerExpression(role, gender, { inCard = false } = {}) {
        const owner = local.managerFocus === '管理员资料' ? locals[current] : local;
        const speech = managerConversations.get(owner.managerSpeechKeys?.[managerSpeechKey(role, inCard)]);
        return speech?.gender === gender ? speech.line?.expression ?? 'smile' : 'smile';
      },
      managerBanner({ role, gender, greeting, background, message, messages = [], nextGreeting, receive, receiveIcon, actions }) {
        const speech = conversationFor(local, role, gender, greeting);
        managerCandidates.set(role + ':' + gender, { messages, nextGreeting });
        const selection = managerSelections.get(speech);
        if (selection && selection.candidates !== JSON.stringify(messages)) managerSelections.delete(speech);
        speech.offer(managerSelections.get(speech)?.line ?? message ?? managerDailyLines.get(speech));
        if (!receive && current === '角色管理' && local.managerReplyRoles) {
          for (const replyRole of local.managerReplyRoles) {
            const cardSpeech = managerConversations.get(local.managerSpeechKeys?.[managerSpeechKey(replyRole, true)]);
            if (!cardSpeech?.replying || cardSpeech.gender !== managerStatus(world, replyRole).gender) dropManagerReplyRole(local, replyRole);
          }
        }
        managerSpeech = speech;
        const height = Math.max(66, Math.min(205, Math.round(width * 0.45)));
        const bleed = fullBleed;
        const span = width + bleed * 2;
        const left = x - bleed;
        const right = left + span;
        const top = cursor;
        // The background stays opaque. While the task page's manager talks from the overlay, the
        // banner's manager sinks below the banner's lower edge (clipped to the banner) and the
        // bubble, words and buttons in `banner` fade; both follow `bannerFade`.
        panel(parent, left, top, span, height, 0xd8e5c7, null, 0);
        const scenePath = imageAssetPath(background);
        const roleScene = managerAsset(background).split('/').at(-1);
        const setWeatherVisible = mountWeatherImage(parent, (variant) => sceneVariantPath(scenePath, variant),
          { x: left, y: top, width: span, height }, { crop: true, outdoor: outdoorManagerScenes.has(roleScene) });
        const portraitLayer = parent.addChild(new Container({ label: 'manager-portrait-layer' }));
        portraitLayer.eventMode = 'none';
        const banner = parent.addChild(new Container({ label: 'manager-banner' }));
        const tight = span < 275;
        const gap = tight ? 3 : width < 350 ? 6 : 8;
        const actionWidth = tight ? Math.max(20, Math.min(48, Math.floor((span * 0.64 - 10 - 2 * gap) / 3))) : 48;
        const actionSpan = actionWidth * actions.length + gap * (actions.length - 1);
        const dialogueX = Math.max(left + 5, Math.min(left + Math.round(span * 0.39), right - actionSpan - 14));
        const dialogueWidth = right - dialogueX - 10;
        const buttonsTop = top + height - actionWidth - 6;
        const cropMaleRobot = role === 'robot' && gender === 'male';
        const clipWidth = cropMaleRobot ? dialogueX - left : span;
        portraitLayer.sinkClip = { parent, left, top, width: clipWidth, height };
        if (cropMaleRobot) {
          portraitLayer.mask = parent.addChild(inkGraphics().rect(left, top, clipWidth, height).fill(0xffffff));
        }
        if (bannerPage !== undefined && current === bannerPage) applyBannerFade(banner, portraitLayer, height);
        const art = managerPortraits[role][gender];
        // Position the source's face at the center of the earlier 255px chest crop.
        const formerWidth = Math.min(dialogueX - left + 3, (height - 3) * 255 / art.height);
        const formerFace = (dialogueX + left) / 2;
        const basePortraitScale = formerWidth / 255;
        // The robots' eye centers are about 79 and 64 texture pixels apart, with
        // female and male eye lines near logical y=94 and y=78 respectively.
        const portraitScale = cropMaleRobot ? basePortraitScale * 1.23 : basePortraitScale;
        const portraitLeft = formerFace - art.faceX * portraitScale;
        const portraitTop = top + height - art.height * basePortraitScale +
          (cropMaleRobot ? 94 * basePortraitScale - 78 * portraitScale : 0);
        const displayHeight = art.height * portraitScale;
        const portrait = new Sprite({ texture: Texture.EMPTY, roundPixels: true, label: 'manager-portrait' });
        portrait.eventMode = 'none';
        portrait.visible = false;
        // Loads land at the layer's current sink offset, since the offset belongs to the layer.
        portraitLayer.addChild(portrait);
        let portraitVisible = false;
        let portraitUrl;
        let pendingPortrait;
        const showPortrait = () => {
          const expression = speech.line?.expression ?? 'smile';
          const url = assetUrl(managerPortraitPath(role, gender, expression));
          if (!portraitVisible) {
            // Scrolled out: keep the current portrait in use without starting a load.
            touchImage(url, 'scene');
            return;
          }
          portraitUrl = url;
          touchImage(url, 'scene');
          preloadGiftPortraits(role, gender);
          const mount = (texture) => {
            if (!texture || texture.destroyed || portrait.destroyed || portraitUrl !== url) return;
            portrait.texture = texture;
            // The anchor uses logical portrait coordinates even when a texture has extra native pixels.
            portrait.position.set(portraitLeft, portraitTop);
            portrait.scale.set(displayHeight / texture.height);
            portrait.visible = portraitVisible;
            markDirty();
          };
          const cached = textures.get(url);
          if (cached && !cached.destroyed) {
            if (portrait.texture !== cached) mount(cached);
            return;
          }
          if (pendingPortrait === url || failedImages.has(url)) return;
          pendingPortrait = url;
          loadImage(url).then(mount).finally(() => {
            if (pendingPortrait === url) pendingPortrait = undefined;
          });
        };
        const bubbleY = top + (tight ? 4 : 8);
        const bubbleHeight = Math.max(18, buttonsTop - bubbleY - (tight ? 3 : 6));
        banner.addChild(managerBubblePath(inkGraphics(), dialogueX, bubbleY, dialogueWidth, bubbleHeight)
          .fill(palette.card)
          .stroke({ color: palette.border, width: 1.25 }));
        const bubbleWidth = Math.max(1, dialogueWidth - 20);
        const claimHeight = receive ? Math.min(24, Math.max(12, bubbleHeight - 19)) : 0;
        const caption = banner.addChild(new Container({ label: 'manager-dialogue' }));
        caption.eventMode = 'none';
        let reveal;
        let bubbleVisible = false;
        const startLine = () => {
          reveal = managerCaption(caption, speech.line, dialogueX + 10, bubbleY + 3, bubbleWidth,
            bubbleHeight - claimHeight - 6, width < 350 ? 14 : 16, Infinity);
          reveal(speech.shown);
          showPortrait();
          updateManagerPortraits(speech);
          markDirty();
        };
        const mount = {
          inCard: false,
          visible: () => bubbleVisible,
          startLine,
          reveal: () => { if (reveal(speech.shown)) markDirty(); },
        };
        managerSpeechMount = mount;
        startLine();
        const observe = (scroll) => {
          const viewport = options.viewport ?? { height: availableHeight };
          portraitVisible = withinScrollViewport(top, top + height, scroll, viewport, left, right);
          setWeatherVisible(portraitVisible);
          portrait.visible = portraitVisible && portrait.texture !== Texture.EMPTY && !portrait.texture.destroyed;
          const covered = pinnedBands(viewport.pins, scroll).some((band) => dialogueX < band.right &&
            dialogueX + dialogueWidth > band.left && bubbleY < band.bottom && bubbleY + bubbleHeight > band.top);
          bubbleVisible = !covered && bubbleY + bubbleHeight > scroll && bubbleY < scroll + viewport.height;
          if (!bubbleVisible) speech.pause();
          showPortrait();
        };
        if (options.observeScroll) options.observeScroll(observe);
        else observe(0);
        const claimTop = bubbleY + bubbleHeight - claimHeight - 3;
        if (!waiting) {
          const bodyHit = banner.addChild(inkGraphics());
          bodyHit.label = '换管理员对白';
          const bodyHeight = claimHeight ? Math.max(1, claimTop - bubbleY) : bubbleHeight;
          hitAt(bodyHit, banner, dialogueX, bubbleY, dialogueWidth, bodyHeight,
            () => advanceManagerSpeech(role, gender, { messages, nextGreeting }));
        }
        if (claimHeight) {
          const claim = banner.addChild(new Container());
          buttonAt(claim, dialogueX + 6, claimTop, dialogueWidth - 12, claimHeight - 2, t('hud.manager.claim'),
            () => receive(), { tone: 'plain', icon: receiveIcon, compactLabel: true });
        }
        managerBannerMount = {
          urgent: Boolean(receive),
          role,
          layer: banner,
          portraitLayer,
          sinkDepth: height,
          // Inside the scrolled viewport with its texture shown (ignores the sink layer's state).
          portraitShown: () => !portrait.destroyed && portrait.visible,
          restore() {
            speech.offer(managerSelections.get(speech)?.line ?? message ?? managerDailyLines.get(speech));
            managerSpeech = speech;
            managerSpeechMount = mount;
            startLine();
          },
        };
        if (!waiting) {
          const portraitHit = banner.addChild(inkGraphics());
          portraitHit.label = '换管理员对白';
          hitAt(portraitHit, banner, left, top, Math.max(1, dialogueX - left - 4), height,
            () => advanceManagerSpeech(role, gender, { messages, nextGreeting }));
        }
        const actionLeft = dialogueX + (dialogueWidth - actionSpan) / 2;
        actions.forEach(({ label, icon, onClick }, index) => {
          buttonAt(banner, actionLeft + index * (actionWidth + gap), buttonsTop, actionWidth, actionWidth,
            label, onClick, { iconOnly: icon, touchSize: tight ? actionWidth : 48 });
        });
        cursor += height + rowGap;
      },
      // Recipe swap: old (muted) ▼ new, each row icon + name centered as a group. `reserve` keeps the
      // height of a full swap even when `from` is empty, so cards of one grid row stay equal and centered.
      // A null `to` (line removed) draws the idle label in place of the new recipe row.
      recipeChange(from, to, { reserve = true } = {}) {
        const top = cursor;
        const iconSize = 28;
        const iconGap = 8;
        const arrowHeight = 7;
        const arrowGap = 4;
        const arrowBlock = arrowHeight + arrowGap * 2;
        const full = iconSize * 2 + arrowBlock;
        const actual = from ? full : iconSize;
        let rowTop = top + ((reserve ? full : actual) - actual) / 2;
        const drawRow = (id, options) => {
          const room = Math.max(1, width - iconSize - iconGap);
          const name = textNode(parent, itemTitle(id), 0, 0, room, { ...options, wrap: false, fit: false });
          name.scale.set(clampTextScale(room / Math.max(1, name.width)));
          const left = x + (width - iconSize - iconGap - name.width) / 2;
          drawImage(parent, id, left, rowTop, iconSize, iconSize);
          name.position.set(left + iconSize + iconGap, rowTop + (iconSize - name.height) / 2);
          rowTop += iconSize;
        };
        if (from) {
          drawRow(from, { size: 12 * scale(), weight: '750', color: palette.muted });
          const cx = x + width / 2;
          const arrowTop = rowTop + arrowGap;
          parent.addChild(inkGraphics().poly([cx - 5, arrowTop, cx + 5, arrowTop, cx, arrowTop + arrowHeight])
            .fill(palette.muted));
          rowTop += arrowBlock;
        }
        if (to) drawRow(to, { size: 14 * scale(), weight: '800', color: palette.ink });
        else {
          // to === null: the slot is cleared; the second row shows the idle label in the name style, without an icon.
          const label = textNode(parent, t('orders.plan.idle'), 0, 0, width,
            { size: 14 * scale(), weight: '800', color: palette.ink, wrap: false, fit: false });
          label.scale.set(clampTextScale(width / Math.max(1, label.width)));
          label.position.set(x + (width - label.width) / 2, rowTop + (iconSize - label.height) / 2);
        }
        cursor = top + (reserve ? full : actual) + rowGap;
      },
      itemQuantity(id, label, value) {
        const top = cursor;
        const iconSize = 32;
        const gap = 8;
        const amount = textNode(parent, value, x, top, width,
          { size: 17 * scale(), weight: '800', wrap: false, fit: false });
        const amountWidth = Math.max(1, (width - iconSize - gap * 2) * 0.4);
        if (amount.width > amountWidth) amount.scale.set(clampTextScale(amountWidth / amount.width));
        const nameX = x + iconSize + gap;
        const name = textNode(parent, label, nameX, top, Math.max(1, width - iconSize - gap * 2 - amount.width),
          { size: 16 * scale(), weight: '750' });
        const height = Math.max(40, name.height + 8, amount.height + 8);
        drawImage(parent, id, x, top + (height - iconSize) / 2, iconSize, iconSize);
        name.y = top + (height - name.height) / 2;
        amount.position.set(x + width - amount.width, top + (height - amount.height) / 2);
        cursor += height + rowGap;
      },
      item(id, title, description, { marketRate, iconSize, badges, badgeSize = 13, titleSize = 18, crop = false, smooth = false, rightInset = 0,
        silhouette = false } = {}) {
        if (iconSize != null || badges) {
          // Icon on the left; title, description and badges stacked on the right and centered on the icon.
          const top = cursor;
          const size = hasIcon(id) ? iconSize ?? 52 : 0;
          const textX = x + (size ? size + 10 : 0);
          const textWidth = Math.max(1, width - (textX - x) - rightInset);
          const nodes = [];
          const label = marketLabel(parent, title ?? itemTitle(id), textX, top, textWidth,
            marketRate, { size: titleSize * scale(), weight: '800' });
          nodes.push(label);
          let textHeight = label.height;
          if (description != null) {
            const note = textNode(parent, description, textX, top + textHeight + 2, textWidth,
              { size: 13 * scale(), color: palette.muted });
            nodes.push(note);
            textHeight += note.height + 2;
          }
          if (badges?.length) {
            const gap = 6;
            const fontSize = badgeSize * scale();
            let left = textX;
            let rowTop = top + textHeight + 4;
            let rowHeight = 0;
            for (const { label: tag, tone } of badges) {
              const w = Math.min(textWidth, Math.ceil(measureTextWidth(tag, fontSize)) + 16);
              if (left > textX && left + w > textX + textWidth) { rowTop += rowHeight + gap; left = textX; rowHeight = 0; }
              const { text: color, fill } = badgeColors(tone);
              const caption = textNode(parent, tag, left + 5, rowTop + 3, w - 10, { size: fontSize, color, align: 'center' });
              const h = caption.height + 6;
              const bg = panel(parent, left, rowTop, w, h, fill, null, 9);
              parent.setChildIndex(bg, parent.getChildIndex(caption));
              nodes.push(caption, bg);
              rowHeight = Math.max(rowHeight, h);
              left += w + gap;
            }
            textHeight = rowTop + rowHeight - top;
          }
          const height = Math.max(size, textHeight);
          const shift = (height - textHeight) / 2;
          if (shift) for (const node of nodes) node.y += shift;
          if (size) drawImage(parent, id, x, top + (height - size) / 2, size, size, crop, true, { smooth, silhouette });
          cursor += height + rowGap;
          return;
        }
        const icon = hasIcon(id) ? 60 : 0;
        if (icon) drawImage(parent, id, x, cursor, 52, 52, false, true, { silhouette });
        const label = marketLabel(parent, title ?? itemTitle(id), x + icon, cursor,
          width - icon, marketRate, { size: 18 * scale(), weight: '800' });
        const extra = description == null ? 0 : textNode(parent, description, x + icon, cursor + label.height + 2,
          width - icon, { size: 13 * scale(), color: palette.muted }).height + 2;
        cursor += Math.max(icon ? 52 : 0, label.height + extra) + rowGap;
      },
      feature(id, draw, { ratio = 0.31, onClick, style, surface, align, artAspect, cover, silhouette = false,
        plotAnimation, livestockAnimation, fishAnimation, miningAnimation, workshopAnimation, animationOnly = false, managerReply,
        copyClick = false, guide } = {}) {
        const top = cursor;
        const workshop = Boolean(workshopAnimation?.id);
        const strip = workshop ? options.workshopStrip : undefined;
        const scene = workshop || Boolean(miningAnimation) || sceneKeys.has(id);
        const stacked = workshop || width < 210 || scale() > 1.6;
        const artWidth = workshop ? strip?.width ?? width
          : stacked ? Math.min(width, 135) : Math.floor(width * clamp(ratio, 0.16, 0.48));
        const artHeight = workshop ? artWidth / workshopVisuals.stage.width * workshopVisuals.stage.height
          : Math.round(artWidth * (artAspect ?? (style === 'facility' || style === 'workshop' ? 1.08 : 1)));
        const artX = strip?.x ?? (stacked ? x + (width - artWidth) / 2 : x);
        const artTop = strip?.top ?? top;
        const drawX = stacked ? x : x + artWidth + 16;
        const drawY = stacked ? artTop + artHeight + 8 : top;
        const copy = new Container();
        parent.addChild(copy);
        const child = layoutUI(copy, drawX, drawY, width - (drawX - x), local, availableHeight,
          0, undefined, { headingClearance: options.headingClearance, observeScroll: options.observeScroll, viewport: options.viewport });
        draw(child);
        const copyHeight = child.bottom - top - rowGap;
        const height = Math.max(artTop + artHeight - top, copyHeight);
        if (!stacked && (align === 'center' || style === 'upgrade')) copy.y = (height - copyHeight) / 2;
        const artY = stacked ? artTop : top + (height - artHeight) / 2;
        if (surface !== 'none' && !scene) panel(parent, artX, artY, artWidth, artHeight,
          surface === 'water' ? 0xc0ddd9 : palette.pale, null, 8);
        if (onClick && !waiting) {
          const hit = inkGraphics();
          parent.addChild(hit);
          const control = hitAt(hit, parent, artX, artY, artWidth, artHeight, onClick, guide);
          if (copyClick) {
            // copyClick: the copy's own rectangle runs the same tap. The surface sits below the copy, so
            // a control inside the copy is hit first and the tap never reaches this sibling; it shares
            // the art's control and adds no keyboard stop.
            const copyHit = inkGraphics();
            parent.addChildAt(copyHit, parent.getChildIndex(copy));
            copyHit.eventMode = 'static';
            copyHit.cursor = 'pointer';
            copyHit.hitArea = new Rectangle(drawX, drawY + copy.y, width - (drawX - x),
              Math.max(0, child.bottom - drawY - rowGap));
            copyHit.on('pointertap', control.run);
          }
        }
        const inset = scene ? 0 : 2;
        const crop = cover || scene || heroKeys.has(id);
        const imageWidth = artWidth - inset * 2;
        const imageHeight = artHeight - inset * 2;
        const animation = workshop ? workshopAnimation : miningAnimation ?? fishAnimation ?? livestockAnimation ?? plotAnimation;
        // Animation cards never request fallback images, even before mounting is possible.
        if (animation && options.registerPlot) {
          const art = new Container();
          art.eventMode = 'none';
          art.position.set(artX + inset, artY + inset);
          parent.addChild(art);
          if (strip) {
            const { radius } = strip;
            // The scene's rectangular mask clips the lower edge before the rounded corners below it.
            const mask = inkGraphics().roundRect(0, 0, imageWidth, imageHeight + radius, radius).fill(0xffffff);
            mask.position.copyFrom(art.position);
            parent.addChild(mask);
            art.mask = mask;
          }
          options.registerPlot({ art, box: new Rectangle(0, 0, imageWidth, imageHeight),
            type: workshop ? 'workshop' : miningAnimation ? 'mining' : fishAnimation ? 'fish' : livestockAnimation ? 'livestock' : 'crop', ...animation });
        } else if (!animationOnly && !animation) {
          const portrait = managerAsset(id)?.match(/^portraits\/([^/]+)\/([^-]+)-/);
          if (portrait) {
            const owner = local.managerFocus === '管理员资料' ? locals[current] : local;
            const speech = conversationFor(owner, portrait[1], portrait[2], undefined,
              { inCard: Boolean(managerReply) || Boolean(local.managerInCard) });
            mountManagerPortrait(parent, speech, artX + inset, artY + inset, imageWidth, imageHeight, crop,
              options.observeScroll, options.viewport, availableHeight);
          } else drawImage(parent, id, artX + inset, artY + inset, imageWidth, imageHeight, crop, true, { silhouette });
        }
        if (!stacked) parent.addChild(inkGraphics().rect(x + artWidth + 7, top, 1, height)
          .fill(palette.line));
        if (managerReply) {
          const { role, gender } = managerReply;
          if (local === locals[current]) {
            managerCardOnScreen.set(role, !options.observeScroll);
            options.observeScroll?.((scroll) => {
              managerCardOnScreen.set(role, withinScrollViewport(top, top + height, scroll,
                options.viewport ?? { height: availableHeight }, x, x + width));
            });
          }
          const speech = conversationFor(local, role, gender, undefined, { inCard: true });
          if (managerReplying(local, role) && !speech.replying) dropManagerReplyRole(local, role);
          if (!managerReplying(local, role) && speech.replying) {
            speech.select(managerDailyLines.get(speech));
            updateManagerPortraits(speech);
          }
          if (managerReplying(local, role) && speech.replying) {
            const replyTop = drawY + copy.y;
            const replyWidth = Math.max(1, width - (drawX - x));
            const replyHeight = Math.max(1, top + height - replyTop);
            const bubble = parent.addChild(managerBubblePath(inkGraphics(), drawX + 5, replyTop, Math.max(1, replyWidth - 5), replyHeight)
              .fill(palette.card).stroke({ color: palette.border, width: 1.1 }));
            bubble.eventMode = 'none';
            const caption = parent.addChild(new Container({ label: 'manager-card-dialogue' }));
            caption.eventMode = 'none';
            let visible = !options.observeScroll;
            let reveal = () => false;
            const startLine = () => {
              const replying = speech.replying && managerReplying(local, role);
              copy.visible = !replying;
              bubble.visible = replying;
              caption.visible = replying;
              updateManagerPortraits(speech);
              if (!replying) {
                dropManagerReplyRole(local, role);
                const extra = managerExtraCardReplies.findIndex((entry) => entry.speech === speech);
                if (extra !== -1) managerExtraCardReplies.splice(extra, 1);
                if (managerCardSpeech === speech) {
                  managerCardSpeech = undefined;
                  managerCardSpeechMount = undefined;
                }
                if (managerSpeech === speech) {
                  if (managerBannerMount) managerBannerMount.restore();
                  else resetManagerSpeech();
                }
                markDirty();
                return;
              }
              reveal = managerCaption(caption, speech.line, drawX + 13, replyTop + 5,
                Math.max(1, replyWidth - 23), Math.max(1, replyHeight - 10), 14, Infinity);
              reveal(speech.shown);
              markDirty();
            };
            const mount = {
              inCard: true,
              visible: () => visible,
              startLine,
              reveal: () => { if (reveal(speech.shown)) markDirty(); },
            };
            // A pending top return stays visible and audible; a successful card
            // reply can finish independently without taking over the banner.
            if (managerBannerMount?.urgent ? managerCardSpeechMount : managerSpeechMount?.inCard) {
              // Another card already owns playback; this one types alongside it without sound.
              managerExtraCardReplies.push({ speech, mount });
            } else if (managerBannerMount?.urgent) {
              managerCardSpeech = speech;
              managerCardSpeechMount = mount;
            } else {
              // Keep the banner's shown text while the card owns playback.
              managerSpeech?.pause();
              managerSpeech = speech;
              managerSpeechMount = mount;
            }
            startLine();
            options.observeScroll?.((scroll) => {
              visible = withinScrollViewport(replyTop, replyTop + replyHeight, scroll,
                options.viewport ?? { height: availableHeight }, drawX, drawX + replyWidth);
            });
          }
        }
        cursor = top + height + rowGap;
      },
      stats(entries, { columns = entries.length, style } = {}) {
        const count = width < (style === 'workshop' ? 143 : 185) || scale() > 1.5 ? 1 : Math.max(1, columns);
        const gap = 5;
        const cellWidth = (width - gap * (count - 1)) / count;
        for (let index = 0; index < entries.length; index += count) {
          const top = cursor;
          let height = 0;
          const cells = [];
          entries.slice(index, index + count).forEach(({ label, value, icon, tone }, column) => {
            const layer = new Container();
            const left = x + column * (cellWidth + gap);
            parent.addChild(layer);
            const iconSize = hasIcon(icon) ? 20 : 0;
            if (iconSize) drawImage(layer, icon, left + 5, top + 3, iconSize, iconSize);
            const a = textNode(layer, label, left + 4 + iconSize, top + 4, cellWidth - 8 - iconSize,
              { size: (style === 'workshop' ? 14 : 13) * scale(), align: 'center', color: palette.ink });
            const valueColor = tone === 'danger' ? palette.red : tone === 'green' ? palette.green : palette.ink;
            const b = textNode(layer, value, left + 4, a.y + a.height, cellWidth - 8,
              { size: (style === 'workshop' ? 22 : 17) * scale(), align: 'center', weight: '800', color: valueColor });
            height = Math.max(height, b.y + b.height - top + 5);
            cells.push({ layer, left });
          });
          for (const { layer, left } of cells) {
            const bg = panel(layer, left, top, cellWidth, height, style === 'workshop' ? palette.card : palette.pale,
              style === 'workshop' ? palette.line : null, 6);
            layer.setChildIndex(bg, 0);
          }
          cursor += height + rowGap;
        }
      },
      balance(label, value, { variant, accent, inline = false, icon } = {}) {
        const top = cursor;
        const research = variant === 'quality' || variant === 'efficiency';
        if (research) {
          const pad = Math.min(9, Math.max(3, (width - 288) / 2));
          const iconSize = icon && hasIcon(icon) ? 26 : 0;
          const marker = variant === 'efficiency' ? 14 : 0;
          const titleInset = iconSize ? iconSize + 4 : marker;
          const left = x + pad + titleInset;
          const title = textNode(parent, label, left, top + 6,
            width - pad * 2 - titleInset,
            { size: Math.min(34, 27 * scale()), weight: '800' });
          const titleHeight = Math.max(38, title.height + 12);
          const line = top + titleHeight;
          if (iconSize) drawImage(parent, icon, x + pad, top + (titleHeight - iconSize) / 2, iconSize, iconSize);
          else if (marker) parent.addChild(inkGraphics().roundRect(x + pad + 2, top + 10, 5, 25, 2).fill(palette.green));
          parent.addChild(inkGraphics().rect(x + pad, line, width - pad * 2, 1)
            .fill(palette.line));
          const amount = compactLabel(parent, value, x + pad, line + 2, width - pad * 2,
            { size: Math.min(63, 40 * scale()), align: 'right', weight: '800' });
          const height = amount.y + amount.height - top + 5;
          const panelBg = panel(parent, x, top, width, height, palette.card, palette.border, 9);
          parent.setChildIndex(panelBg, parent.getChildIndex(title));
          cursor += height + rowGap + 3;
          return;
        }
        if (inline) {
          const t = textNode(parent, label + '  ' + number(value), x + 6, top + 10, width - 12,
            { size: 27 * scale(), weight: '800', align: 'center' });
          const h = t.height + 20;
          const bg = panel(parent, x, top, width, h, palette.card, palette.border, 9);
          parent.setChildIndex(bg, parent.getChildIndex(t));
          cursor += h + rowGap;
          return;
        }
        const exact = typeof value === 'bigint';
        const horizontal = exact ? 2 : 9;
        const size = Math.min(31, (variant ? 22 : 15) * scale());
        const center = !exact || variant === 'centered';
        const a = textNode(parent, label, x + horizontal, top + 6, width - horizontal * 2,
          { size, align: center ? 'center' : 'left', weight: '800' });
        const labelHeight = a.height + 6;
        const options = { size: (variant === 'centered' ? 49 : variant === 'research' ? 37 : 28) * scale(),
          align: center ? 'center' : 'right', weight: '800' };
        const b = (exact ? compactLabel : textNode)(parent, value, x + horizontal, top + labelHeight + 2,
          width - horizontal * 2, options);
        const height = b.y + b.height - top + 6;
        if (center) b.x = x + (width - b.width) / 2;
        const bg = panel(parent, x, top, width, height, accent ? palette.pale : palette.card,
          variant ? palette.border : null, 9);
        parent.setChildIndex(bg, parent.getChildIndex(a));
        cursor += height + rowGap;
      },
      fullNumber(value) {
        const digits = String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ', ');
        const t = textNode(parent, digits, x, cursor, width,
          { size: 17 * scale(), weight: '750' });
        cursor += t.height + rowGap;
      },
      // `yieldFloat: false` keeps the slot's yield float off this countdown (a dialog anchors it
      // at the stock row instead through `yieldAnchor`); the slot is watched either way.
      countdown(label, source, { format, inactiveText = t('hud.countdown.paused'), inactiveTone = 'plain', yieldFloat = true, ...options } = {}) {
        const target = { ...source };
        if (target.type && target.kind && target.index !== undefined) {
          yieldWatch.set(yieldKey(target), { type: target.type, kind: target.kind, index: target.index });
          if (yieldFloat) yieldAnchor(parent, local, target, x + width, cursor);
        }
        const readValue = (clock) => {
          const batch = currentBatch(target);
          if (!batch) return inactiveText;
          const remaining = batch.end - clock;
          return format ? format(remaining) : t('common.duration.seconds', { seconds: Math.max(0, Math.ceil(remaining / 1000)) });
        };
        ui.row(label, undefined, {
          ...options, noWrap: true, valueAtClock: readValue,
          toneAtClock: () => currentBatch(target) ? options.tone ?? 'plain' : inactiveTone,
        });
      },
      // Places the yield float of a production slot just above the next row's right end.
      yieldAnchor(source) {
        yieldAnchor(parent, local, source, x + width, cursor);
      },
      // Newly unlocked recipes, one gold card each: the icon pops in over a flash and turning gold rays,
      // card after card. `startedAt` (performance.now() of the first showing, kept by the caller) lets a
      // rebuilt dialog continue the reveal instead of restarting it; afterwards the faint rays keep turning
      // slowly while the dialog is open. The per-frame update is dropped with the next build (yieldNodes).
      // An entry's optional `onClick` makes its card tappable without changing how it is drawn.
      unlockReveal(entries, { startedAt = performance.now() } = {}) {
        const height = 64;
        const iconSize = 44;
        const rayCount = 12;
        const duration = 1100;
        const stagger = 180;
        const easeOut = (p) => 1 - (1 - p) ** 3;
        const easeBack = (p) => 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2;
        const cards = entries.map(({ icon, label, value, onClick }, index) => {
          const top = cursor;
          // An entry with `onClick` taps (and keyboard-focuses) on its gold plate; focus turns the outline green.
          const focused = onClick && !waiting && controls.length === focusIndex;
          const plate = panel(parent, x, top, width, height, 0xfff4d6, focused ? palette.green : palette.gold, 12);
          if (onClick && !waiting) hitAt(plate, parent, x, top, width, height, onClick);
          const cx = x + 36;
          const cy = top + height / 2;
          const rays = inkGraphics();
          for (let ray = 0; ray < rayCount; ray += 1) {
            const angle = ray / rayCount * Math.PI * 2;
            const spread = Math.PI / rayCount * 0.45;
            rays.poly([0, 0, Math.cos(angle - spread) * 34, Math.sin(angle - spread) * 34,
              Math.cos(angle + spread) * 34, Math.sin(angle + spread) * 34]);
          }
          rays.fill({ color: palette.gold, alpha: 0.9 });
          rays.position.set(cx, cy);
          const flash = inkGraphics().circle(0, 0, 26).fill({ color: 0xfffbe6, alpha: 1 });
          flash.position.set(cx, cy);
          const holder = new Container();
          holder.eventMode = 'none';
          holder.position.set(cx, cy);
          parent.addChild(rays, flash, holder);
          drawImage(holder, icon, -iconSize / 2, -iconSize / 2, iconSize, iconSize);
          const textX = x + 72;
          const textWidth = Math.max(1, width - (textX - x) - 10);
          const name = textNode(parent, label, textX, top, textWidth, { size: 17 * scale(), weight: '800' });
          const note = value ? textNode(parent, value, textX, top, textWidth,
            { size: 13 * scale(), weight: '750', color: palette.green, wrap: false }) : null;
          const textHeight = name.height + (note ? note.height + 2 : 0);
          name.y = top + (height - textHeight) / 2;
          if (note) note.y = name.y + name.height + 2;
          cursor += height + rowGap;
          return { rays, flash, holder, delay: index * stagger, settled: false };
        });
        // The rays keep turning slowly (one turn per spinPeriod) while the dialog stays open; the angle counts
        // from startedAt, so a rebuilt dialog continues without a jump. Flash and icon pop play once and then hold.
        const spinPeriod = 9000;
        const paint = (now) => {
          for (const card of cards) {
            const { rays, flash, holder, delay } = card;
            if (rays.destroyed) return false;
            const elapsed = now - startedAt - delay;
            rays.rotation = Math.max(0, elapsed) / spinPeriod * Math.PI * 2;
            if (card.settled) continue;
            const p = clamp(elapsed / duration, 0, 1);
            rays.scale.set(0.35 + 0.65 * easeOut(p));
            rays.alpha = p < 1 ? Math.min(1, p * 4) * (1 - 0.6 * p) : 0.4;
            flash.scale.set(0.4 + 1.3 * p);
            flash.alpha = p < 1 ? (1 - p) * 0.95 : 0;
            flash.visible = p < 1;
            holder.scale.set(p >= 0.6 ? 1 : Math.max(0, easeBack(p / 0.6)));
            card.settled = p >= 1;
          }
          return true;
        };
        // One callback for every card. The next build clears yieldNodes (dialog closed or rebuilt), and a
        // destroyed ray container ends it, so nothing keeps running after the result dialog is gone.
        const update = (now) => {
          if (!paint(now)) return false;
          markDirty();
          return true;
        };
        if (cards.length && paint(performance.now())) yieldNodes.add(update);
      },
      // marker (0–1, optional) draws a thin tick across the bar, such as a minimum threshold.
      goalProgress(fraction, { complete = false, marker } = {}) {
        const height = 8;
        // An unfinished goal keeps a visible gap even when its progress rounds to 100%.
        const filled = complete ? width : clamp(Math.round(width * fraction), 0, Math.max(0, width - 5));
        panel(parent, x, cursor, width, height, palette.line, null, height / 2);
        if (filled > 0) panel(parent, x, cursor, filled, height, complete ? palette.green : palette.gold, null, height / 2);
        if (typeof marker === 'number' && Number.isFinite(marker)) {
          const tickX = x + clamp(Math.round(width * marker), 1, Math.max(1, width - 1)) - 1;
          parent.addChild(inkGraphics().rect(tickX, cursor - 2, 2, height + 4).fill(palette.ink));
        }
        cursor += height + rowGap;
      },
      space(height) {
        cursor += height;
      },
      divider() {
        parent.addChild(inkGraphics().rect(x, cursor + 2, width, 1).fill(palette.line));
        cursor += 5 + rowGap;
      },
      // A labelled on/off switch; the whole row toggles.
      toggle(label, on, onChange) {
        const height = 36;
        const trackWidth = 44;
        const trackHeight = 24;
        const top = cursor;
        const trackX = x + width - trackWidth;
        const trackY = top + (height - trackHeight) / 2;
        const surface = inkGraphics().rect(x, top, width, height).fill({ color: 0xffffff, alpha: 0.001 });
        parent.addChild(surface);
        const text = textNode(parent, label, x, top, Math.max(1, width - trackWidth - 8), { size: 15, weight: '750', wrap: false });
        text.y = top + (height - text.height) / 2;
        const knob = trackHeight - 6;
        parent.addChild(inkGraphics().roundRect(trackX, trackY, trackWidth, trackHeight, trackHeight / 2)
          .fill(on ? palette.green : palette.line)
          .circle(on ? trackX + trackWidth - 3 - knob / 2 : trackX + 3 + knob / 2, trackY + trackHeight / 2, knob / 2)
          .fill(0xffffff));
        if (!waiting) hitAt(surface, parent, x, top, width, height, () => onChange(!on));
        cursor += height + rowGap;
      },
      batchProgress(batch, source) {
        const top = cursor;
        const track = panel(parent, x, top, width, 8, palette.line, null, 4);
        track.label = 'batch-progress-track';
        cursor += 8 + rowGap;
        if (!source && (!batch || batch.end <= batch.start)) return;
        const target = source ? { ...source } : undefined;
        const epoch = navigationEpoch;
        const row = listRow?.layer;
        const fill = inkGraphics();
        fill.label = 'batch-progress-fill';
        parent.addChild(fill);
        let previous = -1;
        const update = (clock) => {
          if (fill.destroyed || epoch !== navigationEpoch) return false;
          if (row && !row.visible) return true;
          const active = currentBatch(target, batch);
          const raw = active && active.end > active.start
            ? width * clamp((clock - active.start) / (active.end - active.start), 0, 1) : 0;
          // Redraw only when the fill moves by a whole device pixel.
          const pixel = 1 / ((layout?.scale || 1) * (app.renderer.resolution || 1));
          const filled = raw >= width ? width : Math.min(width, Math.round(raw / pixel) * pixel);
          if (filled !== previous) {
            markDirty();
            fill.clear();
            if (filled > 0) fill.roundRect(x, top, filled, 8, Math.min(filled / 2, 4)).fill(palette.leaf);
            previous = filled;
          }
          return true;
        };
        if (update(progressClock(performance.now()))) progressBars.add(update);
      },
      materialTable(rows, { style, title, ownedLabel } = {}) {
        if (!rows.length) return;
        if (title) ui.heading(title, { size: 21 });
        if (width < 195 || scale() > 1.5) {
          for (const { id, label, owned, needed, marketRate, onClick } of rows) {
            ui.row(label ?? itemTitle(id), number(owned) + ' / ' + number(needed), {
              icon: id, marketRate, tone: owned < needed ? 'danger' : 'plain',
            });
            if (onClick) ui.button(t('hud.material.viewSource'), onClick);
          }
          return;
        }
        const featured = ['workshop', 'research', 'balance'].includes(style);
        const nameWidth = Math.floor(width * (featured ? 0.52 : 0.44));
        const amountWidth = (width - nameWidth) / 2;
        const top = cursor;
        const at = parent.children.length;
        const line = inkGraphics();
        const headings = [featured ? '' : t('hud.material.name'), ownedLabel ?? t('hud.material.owned'), t('hud.material.needed')];
        headings.forEach((label, index) => {
          const left = index === 0 ? x + 5 : x + nameWidth + (index - 1) * amountWidth;
          const w = index === 0 ? nameWidth - 5 : amountWidth - 6;
          textNode(parent, label, left, top + 3, w, { size: 13 * scale(), align: index === 0 ? 'left' : 'right', color: palette.muted });
        });
        const headerHeight = Math.ceil((featured ? 29 : 23) * scale());
        cursor += headerHeight;
        for (const { id, label, owned, needed, marketRate, onClick } of rows) {
          line.moveTo(x, cursor).lineTo(x + width, cursor);
          const icon = hasIcon(id) ? (featured ? 38 : 27) : 0;
          if (icon) drawImage(parent, id, x + 3, cursor + 5, icon - 4, icon - 4);
          const a = marketLabel(parent, label ?? itemTitle(id), x + icon + 4, cursor + 4,
            nameWidth - icon - 7, marketRate, { size: (featured ? 17 : 14) * scale(), weight: '750' });
          const b = textNode(parent, owned, x + nameWidth, cursor + 4, amountWidth - 6,
            { size: (featured ? 18 : 14) * scale(), align: 'right', color: owned < needed ? palette.red : palette.ink, weight: '800' });
          const c = textNode(parent, needed, x + nameWidth + amountWidth, cursor + 4, amountWidth - 6,
            { size: (featured ? 18 : 14) * scale(), align: 'right', weight: '800' });
          const height = Math.max(onClick || featured ? 45 : 34, a.height + 8, b.height + 8, c.height + 8);
          a.y = cursor + (height - a.height) / 2;
          b.y = cursor + (height - b.height) / 2;
          c.y = cursor + (height - c.height) / 2;
          if (onClick && !waiting) {
            const hit = inkGraphics();
            parent.addChild(hit);
            hitAt(hit, parent, x, cursor, width, height, onClick);
          }
          cursor += height;
        }
        const border = panel(parent, x, top, width, cursor - top, palette.card, palette.line, 6);
        parent.setChildIndex(border, at);
        const header = panel(parent, x + 1, top + 1, width - 2, headerHeight - 1, palette.pale, null, 5);
        parent.setChildIndex(header, at + 1);
        parent.addChild(line.stroke({ color: palette.line, width: 1 }));
        cursor += rowGap;
      },
      // Read-only level list: owned rows muted, the next level highlighted; rows carry no hit areas.
      levelTable(rows, { headings = [], icon } = {}) {
        if (!rows.length) return;
        const top = cursor;
        const at = parent.children.length;
        const line = inkGraphics();
        const size = 14 * scale();
        const iconSize = icon && hasIcon(icon) ? Math.round(18 * Math.min(scale(), 1.5)) : 0;
        const iconRoom = iconSize ? iconSize + 4 : 0;
        const narrow = width < 195 || scale() > 1.5;
        const colorOf = (state) => state === 'owned' ? palette.muted : palette.ink;
        let headerHeight = 0;
        const columns = [];
        let costTexts = [];
        let blockLeft = 0;
        if (!narrow) {
          const levelWidth = Math.floor(width * 0.26);
          const costWidth = Math.floor(width * 0.34);
          columns.push([x + 6, levelWidth - 8, 'left'], [x + levelWidth, costWidth - 6, 'left'],
            [x + levelWidth + costWidth, width - levelWidth - costWidth - 8, 'right']);
          // The cost column is one centered block (icon + number), left aligned inside: measure every
          // cost first (after auto-shrink) so all rows share the block's left edge.
          const [costX, costW] = columns[1];
          const measure = new Container();
          costTexts = rows.map(({ cost, state }) => textNode(measure, cost, 0, 0, costW - iconRoom,
            { size, weight: '800', color: colorOf(state), wrap: false }));
          const blockWidth = Math.min(costW, iconRoom + Math.max(...costTexts.map((text) => text.width)));
          blockLeft = costX + (costW - blockWidth) / 2;
          headings.forEach((label, index) => {
            const [left, w, align] = columns[index];
            const from = index === 1 ? blockLeft : left;
            textNode(parent, label, from, top + 3, w - (from - left), { size: 13 * scale(), align, color: palette.muted });
          });
          headerHeight = Math.ceil(23 * scale());
          cursor += headerHeight;
        }
        const rowHeight = Math.ceil(30 * scale());
        // Each row lives in its own layer so rows outside the scroll viewport are skipped when drawing.
        const rowLayers = [];
        rows.forEach(({ level, cost, effect, state }, index) => {
          const rowTop = cursor;
          const row = parent.addChild(new Container());
          row.eventMode = 'none';
          if (rowTop > top) line.moveTo(x, rowTop).lineTo(x + width, rowTop);
          // Painted once the row height is known; added first so it stays under the row text.
          const background = state === 'next' ? row.addChild(inkGraphics()) : null;
          // Owned rows dim the icon as well as the text so the whole row reads as muted.
          const iconLayer = state === 'owned' ? row.addChild(new Container()) : row;
          if (state === 'owned') { iconLayer.alpha = 0.5; iconLayer.eventMode = 'none'; }
          const color = colorOf(state);
          let height;
          if (narrow) {
            // Level on its own line, then icon + cost · effect; no column is dropped.
            const a = textNode(row, level, x + 6, rowTop + 4, width - 12, { size, weight: '750', color });
            const valueTop = a.y + a.height + 2;
            if (iconSize) drawImage(iconLayer, icon, x + 6, valueTop, iconSize, iconSize);
            const b = textNode(row, cost + ' · ' + effect, x + 6 + iconRoom, valueTop,
              width - 12 - iconRoom, { size, weight: '800', color });
            height = Math.max(b.y + b.height, valueTop + iconSize) - rowTop + 5;
          } else {
            const [[levelX, levelW], , [effectX, effectW]] = columns;
            const a = textNode(row, level, levelX, rowTop, levelW, { size, weight: '750', color, wrap: false });
            // Measured above; moved into the row so it draws over the row background.
            const b = row.addChild(costTexts[index]);
            b.x = blockLeft + iconRoom;
            const c = textNode(row, effect, effectX, rowTop, effectW,
              { size, weight: '800', color, align: 'right', wrap: false });
            height = Math.max(rowHeight, a.height + 6, b.height + 6, c.height + 6);
            a.y = rowTop + (height - a.height) / 2;
            c.y = rowTop + (height - c.height) / 2;
            b.y = rowTop + (height - b.height) / 2;
            if (iconSize) drawImage(iconLayer, icon, blockLeft, rowTop + (height - iconSize) / 2, iconSize, iconSize);
          }
          if (background) paintPanel(background, x + 1, rowTop + 1, width - 2, height - 1, palette.selection, null, 0);
          rowLayers.push({ layer: row, top: rowTop, bottom: rowTop + height });
          cursor += height;
        });
        if (headerHeight) parent.setChildIndex(panel(parent, x + 1, top + 1, width - 2, headerHeight - 1, palette.pale, null, 5), at);
        const border = panel(parent, x, top, width, cursor - top, palette.card, palette.line, 6);
        parent.setChildIndex(border, at);
        parent.addChild(line.stroke({ color: palette.line, width: 1 }));
        // Same viewport rule as scrollList rows; without a scroll observer every row stays visible.
        if (options.observeScroll && options.viewport) options.observeScroll((scroll) => {
          for (const { layer, top: rowTop, bottom } of rowLayers) {
            layer.visible = withinScrollViewport(rowTop, bottom, scroll, options.viewport, x, x + width);
          }
        });
        cursor += rowGap;
      },
      tile(id, label, onClick, { description, silhouette = false, guide } = {}) {
        const top = cursor;
        const size = Math.min(width - 20, 138);
        const artX = x + (width - size) / 2;
        const title = textNode(parent, label, x + 8, top + size + 13, width - 16,
          { size: 18 * scale(), align: 'center', weight: '800' });
        const extra = description ? textNode(parent, description, x + 8, title.y + title.height + 3,
          width - 16, { size: 12 * scale(), align: 'center', color: palette.muted }).height + 3 : 0;
        const height = title.y + title.height + extra - top + 10;
        const surface = (rowHeight) => {
          const bg = panel(parent, x, top, width, rowHeight, palette.card,
            onClick && controls.length === focusIndex ? palette.green : palette.border, 13);
          bg.label = 'catalog-tile';
          parent.setChildIndex(bg, parent.getChildIndex(title));
          if (onClick && !waiting) hitAt(bg, parent, x, top, width, rowHeight, onClick, guide);
        };
        if (options.rowSurfaces) options.rowSurfaces.push({ height, surface });
        else surface(height);
        drawImage(parent, id, artX, top + 8, size, size, false, true, { silhouette });
        cursor += height + rowGap;
      },
      // outline: optional status outline color (palette key or number), drawn thicker; keyboard focus still wins.
      // progress: optional { ratio, color, alpha } flat fill from the left, clipped to the card shape, under the content.
      card(draw, { padding = 10, gap = 9, style, onClick, showArrow = true, cornerAction, footer, bleedWorkshopArt = false, indicator = false, checked, guide,
        outline: statusColor, progress } = {}) {
        const top = cursor;
        const layer = new Container();
        parent.addChild(layer);
        const radius = style === 'subtle' ? 10 : 15;
        const cornerSize = 30;
        const cornerX = x + width - padding - cornerSize;
        const cornerY = top + Math.max(1, padding - 3);
        const contentWidth = width - padding * 2 - (onClick && showArrow ? 24 : 0);
        const child = layoutUI(layer, x + padding, top + padding, contentWidth, local, availableHeight, 0, undefined,
          { registerPlot: options.registerPlot, observeScroll: options.observeScroll, viewport: options.viewport, headingClearance: cornerAction
            ? { right: cornerX - 6, bottom: cornerY + cornerSize } : undefined,
          workshopStrip: bleedWorkshopArt ? { x, top, width, radius } : undefined });
        draw(child);
        let bottom = child.bottom;
        let footerLayer;
        if (footer) {
          footerLayer = layer.addChild(new Container());
          footerLayer.label = 'scroll-list-card-footer';
          const actions = layoutUI(footerLayer, x + padding, bottom, contentWidth, local, availableHeight);
          footer(actions);
          bottom = actions.bottom;
        }
        const height = bottom - top + Math.max(2, padding - 5);
        const hasCheck = typeof checked === 'boolean';
        const focused = onClick && controls.length === focusIndex;
        const fill = hasCheck && checked ? palette.selection : palette.card;
        const paletteColor = (color) => typeof color === 'string' ? palette[color] : color;
        const statusOutline = statusColor != null && !focused && !(hasCheck && checked) ? paletteColor(statusColor) : undefined;
        const outline = focused || (hasCheck && checked) ? palette.green : statusOutline
          ?? (style === 'subtle' ? palette.line : palette.border);
        const outlineWidth = statusOutline != null ? 2 : 1.1;
        const shadow = layer.addChildAt(inkGraphics(), 0);
        const bg = layer.addChildAt(inkGraphics(), 1);
        const progressFill = progress ? layer.addChildAt(inkGraphics(), 2) : undefined;
        const progressMask = progress ? layer.addChild(inkGraphics()) : undefined;
        if (progressFill) {
          progressFill.label = 'card-progress';
          progressFill.mask = progressMask;
        }
        const border = bleedWorkshopArt || statusOutline != null ? layer.addChild(inkGraphics()) : undefined;
        if (border) border.label = bleedWorkshopArt ? 'workshop-card-outline' : 'card-status-outline';
        const arrow = onClick && showArrow ? directionIcon(layer, 'right',
          x + width - padding - 18, top + (height - 22) / 2, 18, 22, { color: palette.green }) : undefined;
        const control = onClick && !waiting ? hitAt(bg, layer, x, top, width, height, onClick, guide) : undefined;
        const surface = (rowHeight) => {
          paintPanel(bg, x, top, width, rowHeight, fill, border ? null : outline, radius);
          paintPanel(shadow, x, top + 3, width, rowHeight, { color: 0x886643, alpha: 0.10 }, null, radius);
          if (progressFill) {
            progressFill.clear();
            progressMask.clear();
            const ratio = Math.min(1, Math.max(0, Number(progress.ratio) || 0));
            if (ratio > 0) {
              progressFill.rect(x, top, width * ratio, rowHeight)
                .fill({ color: paletteColor(progress.color), alpha: progress.alpha ?? 0.2 });
            }
            progressMask.roundRect(x, top, width, rowHeight, Math.min(radius, width / 2, rowHeight / 2)).fill(0xffffff);
          }
          border?.roundRect(x, top, width, rowHeight, radius).stroke({ color: outline, width: outlineWidth });
          if (footerLayer) footerLayer.y = rowHeight - height;
          if (arrow) arrow.y = (rowHeight - height) / 2;
          if (control) {
            bg.hitArea.height = rowHeight;
            control.height = rowHeight;
          }
        };
        if (options.rowSurfaces) {
          bg.label = 'scroll-list-card';
          options.rowSurfaces.push({ height, surface });
        } else surface(height);
        if (cornerAction) {
          const hit = inkGraphics();
          hit.label = cornerAction.label;
          layer.addChild(hit);
          if (!waiting && controls.length === focusIndex) {
            hit.roundRect(cornerX, cornerY, cornerSize, cornerSize, 4)
              .stroke({ color: palette.green, width: 1.5 });
          }
          drawPixelIcon(layer, { kind: 'close', outline: cornerAction.outline }, cornerX + 5, cornerY + 5, 20, 20);
          if (!waiting) hitAt(hit, layer, cornerX, cornerY, cornerSize, cornerSize, (event) => {
              event?.stopPropagation();
              cornerAction.onClick?.();
            }, cornerAction.guide);
        }
        if (hasCheck) {
          const checkX = x + width - padding - 18;
          const checkY = top + padding;
          panel(layer, checkX, checkY, 18, 18, checked ? palette.green : palette.cream,
            checked ? palette.green : palette.border, 4);
          if (checked) layer.addChild(inkGraphics().moveTo(checkX + 4, checkY + 9)
            .lineTo(checkX + 8, checkY + 13).lineTo(checkX + 14, checkY + 5)
            .stroke({ color: palette.cream, width: 2, cap: 'round', join: 'round' }));
        }
        if (indicator) drawIndicator(layer, x + width - 6, top + 6);
        cursor += height + gap;
      },
      split(left, right, { ratio = 0.64, divider = false } = {}) {
        if (width < 265 || scale() > 1.45) {
          left(ui);
          right(ui);
        } else {
          const leftWidth = Math.round(width * ratio) - 4;
          const a = layoutUI(parent, x, cursor, leftWidth, local, availableHeight);
          const b = layoutUI(parent, x + leftWidth + 8, cursor, width - leftWidth - 8, local, availableHeight);
          left(a);
          right(b);
          cursor = Math.max(a.bottom, b.bottom);
        }
        if (divider) {
          parent.addChild(inkGraphics().rect(x, cursor, width, 1).fill(palette.line));
          cursor += 9;
        }
      },
      section(label, icon, draw) {
        const top = cursor;
        const layer = new Container();
        parent.addChild(layer);
        const heading = textNode(layer, label, x + 45, top + 6, width - 52, { size: 20 * scale(), weight: '800' });
        const tagHeight = Math.max(41, heading.height + 12);
        const child = layoutUI(layer, x + 12, top + tagHeight + 11, width - 24, local, availableHeight);
        draw(child);
        const border = panel(layer, x, top + 20, width, child.bottom - top - 13, palette.card, palette.border, 8);
        layer.setChildIndex(border, 0);
        const tag = panel(layer, x + 7, top, Math.min(width - 14, heading.width + 49), tagHeight, palette.gold, palette.border, 7);
        layer.setChildIndex(tag, 1);
        drawImage(layer, icon, x + 15, top + (tagHeight - 27) / 2, 27, 27);
        cursor = child.bottom + 17;
      },
      // The shared language grid (two columns, single choice); a tap switches the language at once.
      languagePicker() {
        const height = drawLanguagePicker(parent, {
          x, y: cursor, width, entries: locales, current: getLocale(), palette,
          textNode, inkGraphics,
          size: 16 * scale(),
          focused: () => !waiting && controls.length === focusIndex,
          bind: (target, left, top, w, h, run) => { if (!waiting) hitAt(target, parent, left, top, w, h, run); },
          select: selectLanguage,
        });
        cursor += height + rowGap;
      },
      // The settings page's 「语言」 section, styled like `section`.
      languageSection() {
        ui.section(t('language.title'), 'menu-language', (child) => child.languagePicker());
      },
      // Switch centred in the column with its caption centred below it; the caption is one line
      // that shrinks to the full column width.
      settingToggle(label, checked, onClick) {
        const top = cursor;
        const trackX = x + (width - 55) / 2;
        const trackY = top + 8;
        const hit = inkGraphics().roundRect(trackX, trackY, 55, 25, 12)
          .fill(checked ? palette.green : 0xa39579).stroke({ color: palette.border, width: 1 });
        hit.circle(trackX + (checked ? 42 : 13), trackY + 12.5, 9.5).fill(palette.cream);
        parent.addChild(hit);
        const caption = textNode(parent, label, x, trackY + 30, width,
          { size: 13 * scale(), weight: '750', align: 'center', wrap: false });
        const height = Math.max(48, Math.ceil(caption.y - top + caption.height + 8));
        if (onClick && !waiting) hitAt(hit, parent, x, top, width, height, onClick);
        cursor += height + rowGap;
      },
      stepper(value, decrease, increase) {
        const top = cursor;
        const keyWidth = Math.min(62, Math.floor(width * 0.24));
        const height = Math.max(48, Math.ceil(35 * scale()));
        buttonAt(parent, x, top, keyWidth, height, '−', decrease, { tone: 'gold' });
        buttonAt(parent, x + width - keyWidth, top, keyWidth, height, '＋', increase, { tone: 'gold' });
        const middle = width - (keyWidth + 6) * 2;
        panel(parent, x + keyWidth + 6, top, middle, height, palette.card, palette.border, 6);
        const caption = textNode(parent, value, x + keyWidth + 6, top, middle,
          { size: Math.min(25 * scale(), middle / Math.max(3, String(value).length * 0.55)), align: 'center', weight: '800' });
        caption.y = top + (height - caption.height) / 2;
        cursor += height + rowGap;
      },
      // virtual: { key(entry, index) } builds only the rows near the viewport (virtualScrollList);
      // it applies inside a scroll area and is off by default.
      scrollList(items, draw, { columns = 1, focusIndex = -1, virtual } = {}) {
        const equalHeight = columns === 'auto';
        const count = equalHeight ? (width < 280 || scale() > 1.45 ? 1 : 2) : columns;
        const gap = 8;
        const cellWidth = (width - (count - 1) * gap) / count;
        if (virtual && options.observeScroll && options.viewport) {
          virtualScrollList(items, draw, { count, gap, cellWidth, equalHeight, focusAt: focusIndex, keyOf: virtual.key });
          return;
        }
        const rows = [];
        const outerRow = listRow;
        for (let index = 0; index < items.length; index += count) {
          const top = cursor;
          const layer = new Container();
          parent.addChild(layer);
          const row = { layer, top, outerRow, observeIndicators: Boolean(options.observeScroll) };
          listRow = row;
          const rowSurfaces = equalHeight ? [] : undefined;
          let next = top;
          items.slice(index, index + count).forEach((entry, column) => {
            const cell = layoutUI(layer, x + column * (cellWidth + gap), top, cellWidth, local, availableHeight,
              0, undefined, { rowSurfaces, registerPlot: options.registerPlot, observeScroll: options.observeScroll, viewport: options.viewport });
            draw(cell, entry, index + column);
            next = Math.max(next, cell.bottom);
          });
          if (rowSurfaces?.length) {
            const height = Math.max(...rowSurfaces.map((entry) => entry.height));
            for (const entry of rowSurfaces) entry.surface(height);
          }
          row.bottom = next;
          rows.push(row);
          if (focusIndex >= index && focusIndex < index + count) {
            local.scroll = Math.max(0, top - pinnedHeightAbove(options.viewport, top));
          }
          cursor = next;
        }
        listRow = outerRow;
        options.observeScroll?.((scroll) => {
          for (const row of rows) {
            const { layer, top, bottom, indicators } = row;
            layer.visible = withinScrollViewport(top, bottom, scroll, options.viewport, x, x + width);
            if (layer.visible && indicators) {
              row.indicators = undefined;
              for (const show of indicators) show();
            }
          }
        });
      },
      indexRows(items, onSelect) {
        const titleSize = 15 * scale();
        const statusSize = 13 * scale();
        const titleHeight = Math.ceil(titleSize * 1.36);
        const statusHeight = Math.ceil(statusSize * 1.36);
        const statusWidth = Math.max(1, width - 66);
        const style = new TextStyle(textStyle(statusWidth, { size: statusSize, wrap: false }));
        const measure = (text) => CanvasTextMetrics.measureText(text, style).width;
        const layouts = new Map();
        const heights = items.map((item) => {
          const text = number(item.status);
          const ranges = [];
          for (const term of item.statusEmphasis ?? []) {
            if (!term) continue;
            for (let at = text.indexOf(term); at !== -1; at = text.indexOf(term, at + term.length)) ranges.push([at, at + term.length]);
          }
          const lines = [[]];
          let lineText = '';
          let offset = 0;
          const place = (glyph) => {
            const red = ranges.some(([start, end]) => offset >= start && offset < end);
            const runs = lines.at(-1);
            if (!runs.length || runs.at(-1).red !== red) runs.push({ text: '', red });
            runs.at(-1).text += glyph;
            lineText += glyph;
            offset += glyph.length;
          };
          // 'cjk' breaks before any glyph; 'word' keeps each word (with its trailing spaces)
          // together and splits only a word wider than the line between glyphs.
          const units = localeTypography().lineBreak === 'word' ? text.match(/\S+\s*|\s+/g) ?? [] : Array.from(text);
          for (const unit of units) {
            if (lineText && measure(lineText + unit) > statusWidth) { lines.push([]); lineText = ''; }
            if (unit.length > 1 && measure(unit) > statusWidth) {
              for (const glyph of Array.from(unit)) {
                if (lineText && measure(lineText + glyph) > statusWidth) { lines.push([]); lineText = ''; }
                place(glyph);
              }
            } else for (const glyph of Array.from(unit)) place(glyph);
          }
          layouts.set(item, lines);
          return Math.max(48, titleHeight + lines.length * statusHeight + 11);
        });
        // `disabled` rows keep their place and height but are dimmed and ignore taps.
        const select = onSelect && ((item) => { if (!item.disabled) onSelect(item); });
        scrollChoices(items, select, 1, heights, (layer, item, left, top, span, height) => {
          if (item.disabled) layer.alpha = 0.45;
          panel(layer, left, top, span, height, palette.card, palette.line, 9);
          if (item.icon) drawImage(layer, item.icon, left + 7, top + (height - 32) / 2, 32, 32);
          const title = textNode(layer, item.label, left + 47, top + 4, span - 66,
            { size: titleSize, weight: '800', wrap: false });
          layouts.get(item).forEach((runs, row) => {
            let prefix = '';
            for (const run of runs) {
              textNode(layer, run.text, left + 47 + (prefix ? measure(prefix) : 0), top + 7 + titleHeight + row * statusHeight,
                statusWidth, { size: statusSize, wrap: false, color: run.red ? palette.red : palette.muted });
              prefix += run.text;
            }
          });
          if (onSelect && !item.disabled) directionIcon(layer, 'right', left + span - 20, top + (height - 18) / 2, 15, 18,
            { color: palette.green });
        });
      },
      // columns (optional) fixes the column count instead of fitting it to the width.
      choiceGrid(items, onSelect, { iconsOnly = false, columns: fixedColumns } = {}) {
        const font = Math.min(17, 13 * scale());
        const columns = fixedColumns ?? choiceColumns(iconsOnly);
        const padding = 6;
        const iconSize = 32;
        const titleGap = 2;
        const detailGap = 3;
        const titleOptions = { size: font, align: 'center', weight: '800', trackViewport: false };
        const detailOptions = { size: Math.max(10, font - 2), align: 'center', color: palette.muted, wrap: false };
        const cellWidth = choiceCellWidth(columns);
        const titleWidth = Math.max(1, cellWidth - 10);
        const detailWidth = cellWidth - 8;
        const tagOptions = { size: 10, align: 'center', color: palette.green, weight: '800', wrap: false };
        const tagLine = Math.ceil(tagOptions.size * 1.36) + 2;
        // Icon-only cells stack order tags as equal lines; each grid row takes its tallest stack.
        const infoLine = 18;
        const infoLines = (item) => item.orderTags?.length ?? 0;
        const rateBadge = choiceRateBadge;
        let heights = [];
        if (iconsOnly) {
          for (const [index, item] of items.entries()) {
            const row = Math.floor(index / columns);
            heights[row] = Math.max(heights[row] ?? 0, 49 + infoLines(item) * infoLine);
          }
        }
        if (!iconsOnly) {
          const style = new TextStyle(textStyle(titleWidth, titleOptions));
          const detailStyle = new TextStyle(textStyle(detailWidth, detailOptions));
          heights = [];
          for (const [index, { label, duration, assignmentSummary, orderTags }] of items.entries()) {
            const titleHeight = CanvasTextMetrics.measureText(number(label), style).height;
            const cycle = CanvasTextMetrics.measureText(number(duration), detailStyle);
            const assignmentHeight = assignmentSummary
              ? detailGap + CanvasTextMetrics.measureText(assignmentSummary, detailStyle).height : 0;
            const height = Math.ceil(padding * 2 + iconSize + titleGap + titleHeight + detailGap +
              cycle.height + assignmentHeight + (orderTags?.length ?? 0) * tagLine);
            const row = Math.floor(index / columns);
            heights[row] = Math.max(heights[row] ?? 0, height);
          }
        }
        scrollChoices(items, onSelect, columns, heights, (layer, item, left, top, span, height) => {
          const card = panel(layer, left, top, span, height,
            item.selected ? palette.selection : palette.card, item.selected ? palette.green : palette.line, 11);
          card.label = 'picker-choice:' + item.id;
          const tags = item.orderTags ?? [];
          if (iconsOnly) {
            drawImage(layer, item.icon ?? item.id, left + (span - iconSize) / 2, top + 8, iconSize, iconSize, false, false);
            let line = top + 44;
            for (const tag of tags) {
              const label = textNode(layer, tag, left, line, span, tagOptions);
              label.y = line + (infoLine - label.height) / 2;
              line += infoLine;
            }
            if (item.marketRate) rateBadge(layer, item.marketRate, left, top, span);
            return;
          }
          const content = new Container({ label: 'picker-content:' + item.id });
          content.eventMode = 'none';
          layer.addChild(content);
          drawImage(content, item.icon ?? item.id, (span - iconSize) / 2, 0, iconSize, iconSize, false, false);
          const title = textNode(content, item.label, 5, iconSize + titleGap, titleWidth, item.marketRate
            ? { ...titleOptions, color: item.marketRate > 0 ? palette.green : palette.red } : titleOptions);
          const duration = textNode(content, item.duration, 4, title.y + title.height + detailGap, detailWidth, detailOptions);
          const last = item.assignmentSummary
            ? textNode(content, item.assignmentSummary, 4, duration.y + duration.height + detailGap, detailWidth, detailOptions)
            : duration;
          const tagTop = last.y + last.height;
          tags.forEach((tag, index) => textNode(content, tag, 0, tagTop + 2 + index * tagLine, span, tagOptions));
          content.position.set(left, top + (height - tagTop - tags.length * tagLine) / 2);
          if (item.marketRate) rateBadge(layer, item.marketRate, left, top, span);
        });
      },
      // Production slots as the smallest list: choiceGrid's detailed columns and card style, each tile
      // with icon, name (green / red by market rate, rate badge top left), an optional red status line,
      // order tags and, for a slot with `source` ({ type, kind, index }), a batch progress bar at the
      // bottom. Every source is watched for yield floats like a countdown; a drawn tile shows its
      // slot's float above the bar. The bar advances per frame from the live batch; tiles exist only
      // while their row is within the viewport. `focusIndex` scrolls to that tile's row.
      productionTiles(items, onSelect, { focusIndex: focusAt = -1 } = {}) {
        const font = Math.min(17, 13 * scale());
        const columns = choiceColumns(false);
        const padding = 6;
        const iconSize = 32;
        const titleGap = 2;
        const detailGap = 3;
        const barGap = 5;
        const barHeight = 6;
        const titleOptions = { size: font, align: 'center', weight: '800', trackViewport: false };
        const statusOptions = { size: Math.max(10, font - 2), align: 'center', color: palette.red, weight: '700', wrap: false };
        const tagOptions = { size: 10, align: 'center', color: palette.green, weight: '800', wrap: false };
        const tagLine = Math.ceil(tagOptions.size * 1.36) + 2;
        const cellWidth = choiceCellWidth(columns);
        const titleWidth = Math.max(1, cellWidth - 10);
        const statusWidth = cellWidth - 8;
        const titleStyle = new TextStyle(textStyle(titleWidth, titleOptions));
        const statusHeight = Math.ceil(statusOptions.size * 1.36);
        const heights = [];
        for (const [index, item] of items.entries()) {
          if (item.source) yieldWatch.set(yieldKey(item.source), { type: item.source.type, kind: item.source.kind, index: item.source.index });
          const titleHeight = CanvasTextMetrics.measureText(number(item.label), titleStyle).height;
          const height = Math.ceil(padding * 2 + iconSize + titleGap + titleHeight +
            (item.status ? detailGap + statusHeight : 0) + (item.orderTags?.length ?? 0) * tagLine +
            (item.source ? barGap + barHeight : 0));
          const row = Math.floor(index / columns);
          heights[row] = Math.max(heights[row] ?? 0, height);
        }
        scrollChoices(items, onSelect, columns, heights, (layer, item, left, top, span, height) => {
          const card = panel(layer, left, top, span, height, palette.card, palette.line, 11);
          card.label = 'production-tile:' + item.key;
          const tags = item.orderTags ?? [];
          const barTop = top + height - padding - barHeight;
          const contentHeight = item.source ? barTop - barGap - top : height;
          const content = new Container({ label: 'production-tile-content:' + item.key });
          content.eventMode = 'none';
          layer.addChild(content);
          drawImage(content, item.icon, (span - iconSize) / 2, 0, iconSize, iconSize, false, false);
          const title = textNode(content, item.label, 5, iconSize + titleGap, titleWidth, item.marketRate
            ? { ...titleOptions, color: item.marketRate > 0 ? palette.green : palette.red } : titleOptions);
          let bottom = title.y + title.height;
          if (item.status) {
            const status = textNode(content, item.status, 4, bottom + detailGap, statusWidth, statusOptions);
            bottom = status.y + status.height;
          }
          tags.forEach((tag, index) => textNode(content, tag, 0, bottom + 2 + index * tagLine, span, tagOptions));
          content.position.set(left, top + (contentHeight - bottom - tags.length * tagLine) / 2);
          if (item.source) {
            const target = { ...item.source };
            const barLeft = left + 8;
            const barWidth = Math.max(1, span - 16);
            const track = panel(layer, barLeft, barTop, barWidth, barHeight, palette.line, null, barHeight / 2);
            track.label = 'batch-progress-track';
            const fill = inkGraphics();
            fill.label = 'batch-progress-fill';
            layer.addChild(fill);
            const epoch = navigationEpoch;
            let previous = -1;
            // A tile scrolled out of view is destroyed with its bar, which ends this update.
            const update = (clock) => {
              if (fill.destroyed || epoch !== navigationEpoch) return false;
              const active = currentBatch(target);
              const raw = active && active.end > active.start
                ? barWidth * clamp((clock - active.start) / (active.end - active.start), 0, 1) : 0;
              // Redraw only when the fill moves by a whole device pixel.
              const pixel = 1 / ((layout?.scale || 1) * (app.renderer.resolution || 1));
              const filled = raw >= barWidth ? barWidth : Math.min(barWidth, Math.round(raw / pixel) * pixel);
              if (filled !== previous) {
                markDirty();
                fill.clear();
                if (filled > 0) fill.roundRect(barLeft, barTop, filled, barHeight, Math.min(filled / 2, barHeight / 2)).fill(palette.leaf);
                previous = filled;
              }
              return true;
            };
            if (update(progressClock(performance.now()))) progressBars.add(update);
            yieldAnchor(layer, local, target, left + span - 4, barTop - 1);
          }
          if (item.marketRate) choiceRateBadge(layer, item.marketRate, left, top, span);
        }, { focusAt });
      },
      selectionGrid(items, onSelect) {
        const columns = width >= 374 ? 3 : width >= 206 ? 2 : 1;
        const titleSize = 14 * scale();
        const titleMaxHeight = Math.ceil(titleSize * 1.36) * 2 + 1;
        const detailSize = 12 * scale();
        const tagOptions = { size: 10, color: palette.green, weight: '800', wrap: false };
        const tagLine = Math.ceil(tagOptions.size * 1.36) + 2;
        const cellWidth = choiceCellWidth(columns);
        const textWidth = Math.max(1, cellWidth - 16);
        const titleStyle = new TextStyle(textStyle(textWidth, { size: titleSize, weight: '800' }));
        const detailStyle = new TextStyle(textStyle(textWidth, { size: detailSize }));
        const heights = [];
        for (const [index, item] of items.entries()) {
          const titleMeasured = Math.min(titleMaxHeight, Math.ceil(CanvasTextMetrics.measureText(number(item.label), titleStyle).height));
          const detailMeasured = item.detail != null ? Math.ceil(CanvasTextMetrics.measureText(number(item.detail), detailStyle).height) : 0;
          const tags = item.orderTags ?? [];
          const cardHeight = 39 + titleMeasured + (item.detail != null ? 3 + detailMeasured : 0)
            + (tags.length ? 2 + tags.length * tagLine : 0) + 6;
          const row = Math.floor(index / columns);
          heights[row] = Math.max(heights[row] ?? 0, cardHeight);
        }
        scrollChoices(items, onSelect, columns, heights, (layer, item, left, top, span, height) => {
          const card = panel(layer, left, top, span, height,
            item.selected ? palette.selection : palette.card, item.selected ? palette.green : palette.line, 9);
          card.label = 'selection-choice:' + item.id;
          drawImage(layer, item.icon ?? item.id, left + 8, top + 5, 32, 32, false, false);
          const checkX = left + span - 27;
          const checkY = top + 8;
          panel(layer, checkX, checkY, 18, 18, item.selected ? palette.green : palette.cream,
            item.selected ? palette.green : palette.border, 4);
          if (item.selected) layer.addChild(inkGraphics().moveTo(checkX + 4, checkY + 9)
            .lineTo(checkX + 8, checkY + 13).lineTo(checkX + 14, checkY + 5)
            .stroke({ color: palette.cream, width: 2, cap: 'round', join: 'round' }));
          const title = choiceTitle(layer, item, left + 8, top + 39, span - 16, titleMaxHeight, titleSize);
          let y = title.y + title.height;
          const tags = item.orderTags ?? [];
          if (item.detail != null) {
            const tagReserve = tags.length ? 2 + tags.length * tagLine : 0;
            const detail = textNode(layer, item.detail, left + 8, y + 3, span - 16,
              { size: detailSize, color: palette.muted });
            const fit = clampTextScale(Math.min((span - 16) / Math.max(1, detail.width),
              (top + height - 6 - tagReserve - detail.y) / Math.max(1, detail.height)));
            if (fit < 1) detail.scale.set(fit);
            y = detail.y + detail.height;
          }
          tags.forEach((tag, index) =>
            textNode(layer, tag, left + 8, y + 2 + index * tagLine, span - 16, tagOptions));
        }, { toggle: true });
      },
      slider(value, onChange, { min = 0, max = 100, step = 1, label = '', bubble = false, suffix = '', onCommit, onCancel } = {}) {
        if (label) ui.row(label, value + '%');
        // `suffix` (optional text right of the track) reserves the measured width of the widest
        // value `max + '%'`; without it the track keeps the full width.
        const suffixSize = 17 * scale();
        const suffixRoom = suffix ? Math.ceil(measureTextWidth(max + '%', suffixSize, '800')) + 6 : 0;
        const top = cursor, usable = Math.max(1, width - 24 - suffixRoom);
        const fraction = clamp((value - min) / Math.max(1, max - min), 0, 1);
        const trackY = top + (bubble ? 32 : 20);
        const thumbX = x + 12 + usable * fraction;
        const g = inkGraphics().roundRect(x + 12, trackY, usable, 10, 5).fill(palette.pale);
        g.label = 'ratio-slider';
        if (fraction > 0) g.roundRect(x + 12, trackY, usable * fraction, 10, 5).fill(palette.gold);
        if (!bubble) g.circle(thumbX, trackY + 5, 11).fill(palette.gold).stroke({ color: palette.border, width: 2 });
        parent.addChild(g);
        if (suffix) {
          const text = textNode(parent, suffix, x + width - suffixRoom, trackY, suffixRoom,
            { size: suffixSize, weight: '800', align: 'right', wrap: false, fit: false });
          text.y = trackY + 5 - text.height / 2;
        }
        if (bubble) {
          const labelX = clamp(thumbX - 27, x, x + width - 54);
          panel(parent, labelX, top, 54, 24, palette.gold, palette.line, 5);
          textNode(parent, value + '%', labelX, top + 2, 54, { size: 14, align: 'center', weight: '800' });
          drawImage(parent, 'coin', thumbX - 14, trackY - 9, 28, 28);
        }
        if (!waiting) {
          if (controls.length === focusIndex) parent.addChild(inkGraphics().roundRect(x, top, width, 50, 5)
            .stroke({ color: 0x168455, width: 2 }));
          const changeByKey = (next) => {
            if (next === value) return;
            onChange(next);
            onCommit?.(next);
          };
          const track = (event) => {
            if (event.pointerId !== track.pointerId) return;
            const localPoint = root.toLocal(event.global);
            const ratio = clamp((localPoint.x - track.startX) / usable, 0, 1);
            const next = clamp(min + Math.round((max - min) * ratio / step) * step, min, max);
            if (next !== track.current) { track.current = next; onChange(next); }
          };
          track.current = value;
          track.commit = () => onCommit?.(track.current);
          track.cancel = onCancel;
          g.eventMode = 'static';
          g.hitArea = new Rectangle(x, top, width - suffixRoom, 50);
          g.cursor = 'pointer';
          g.on('pointerdown', (event) => {
            event.stopPropagation();
            if (sliderDrag || !event.isPrimary || event.button !== 0) return;
            track.pointerId = event.pointerId;
            point = root.toLocal(event.global);
            track.startX = root.toLocal(parent.toGlobal({ x: x + 12, y: top })).x;
            sliderDrag = track;
            track(event);
          });
          controls.push({ parent, x, y: top, width, height: 50, run() {
            changeByKey(value >= max ? min : Math.min(max, value + step));
          }, key(key) {
            if (key === 'ArrowLeft' || key === 'ArrowDown') changeByKey(Math.max(min, value - step));
            else if (key === 'ArrowRight' || key === 'ArrowUp') changeByKey(Math.min(max, value + step));
            else if (key === 'Home') changeByKey(min);
            else if (key === 'End') changeByKey(max);
            else return false;
            return true;
          } });
        }
        cursor += 50;
      },
      // Scrolls so the content drawn next starts directly below the sticky rows above it; the
      // scroll target clamps the value to the scrollable range once the content height is known.
      scrollAnchor() {
        local.scroll = Math.max(0, cursor - pinnedHeightAbove(options.viewport, cursor));
      },
      get bottom() { return cursor; },
      get footerBlocks() { return trailingButtons; },
      get fillers() { return fillers ?? []; },
    };
    if (options.captureFooter) {
      for (const [name, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(ui))) {
        if (typeof descriptor.value !== 'function') continue;
        const draw = descriptor.value;
        ui[name] = (...args) => {
          const topLevel = methodDepth === 0;
          const footerButton = topLevel && (name === 'button' || name === 'buttons');
          if (topLevel && !footerButton) trailingButtons = [];
          const owner = parent;
          const layer = footerButton ? new Container() : undefined;
          const top = cursor;
          if (layer) { owner.addChild(layer); parent = layer; }
          methodDepth += 1;
          try { return draw(...args); }
          finally {
            methodDepth -= 1;
            if (layer) {
              parent = owner;
              if (cursor > top) trailingButtons.push({ layer, top, bottom: cursor });
            }
          }
        };
      }
    }
    return ui;
  }

  function observePlots(plots, { body, state, x, right, y, height, pins }) {
    const tab = state.tab;
    const maskLeft = Math.max(0, x);
    const maskRight = Math.min(frame.width, right);
    const maskTop = Math.max(0, -y);
    const maskBottom = Math.min(height, frame.height - y);
    for (const plot of plots) {
      const start = body.toLocal({ x: 0, y: 0 }, plot.art);
      const end = body.toLocal({ x: plot.box.width, y: plot.box.height }, plot.art);
      plot.bounds = new Rectangle(start.x, start.y, end.x - start.x, end.y - start.y);
    }
    return (scroll = state.scroll) => {
      visiblePlotIds.clear();
      if (!world || status?.busy || document.hidden || state !== locals[current] || state.tab !== tab) {
        for (const plot of activePlots) unmountPlot(plot);
        return;
      }
      // Stuck tab rows stack at the top of the scroll mask.
      const bands = pinnedBands(pins, scroll);
      // An open dialog keeps the plots it does not wholly hide playing behind its shade. The
      // opening screen keeps its previous behaviour of mounting regardless of a dialog.
      const cover = !openingScreen.blocking && modalCover;
      let animationFrame;
      for (const plot of plots) {
        const left = Math.max(plot.bounds.left, maskLeft);
        const right = Math.min(plot.bounds.right, maskRight);
        const top = Math.max(plot.bounds.top, scroll + maskTop);
        const bottom = Math.min(plot.bounds.bottom, scroll + maskBottom);
        const covered = bands.some((band) => left >= band.left && right <= band.right &&
          top >= band.top && bottom <= band.bottom) ||
          cover && left >= cover.left && right <= cover.right &&
          top - scroll + y >= cover.top && bottom - scroll + y <= cover.bottom;
        if (left >= right || top >= bottom || covered) {
          unmountPlot(plot);
          continue;
        }
        if (plot.type === 'mining') {
          const { batch, session, index } = plot;
          visiblePlotIds.add('mining:' + batch.id);
          const mineTextures = loadMiningTextures(batch.id);
          if (!openingScreen.complete) continue;
          if (plot.animation) {
            plot.updateWeather(performance.now());
            continue;
          }
          const source = facilitySceneSource(plot);
          const scenery = loadFacilityScene(source, sceneVariant).textures;
          if (!mineTextures) continue;
          const retained = {
            key: 'mining:' + index + ':' + batch.id + ':' + (session?.startedAt ?? batch.start),
            textures: mineTextures,
            signature: { session: session ?? { startedAt: batch.start, durationMs: batch.end - batch.start },
              width: plot.box.width, height: plot.box.height },
          };
          const now = performance.now();
          const frame = { clock: progressClock(now), now };
          if (adoptAnimation(plot, retained)) {
            plot.updateWeather(now);
            plot.animation.update(frame);
            continue;
          }
          if (!scenery) continue;
          plot.animation = mountMiningAnimation(animationHolder(plot), { ...mineTextures, ...scenery }, plot.box,
            miningVisuals, batch, session, () => world?.facilities.M?.[index]?.batch);
          plot.updateWeather = mountFacilityWeather(plot, source);
          plot.updateWeather(now);
          plot.retained = retained;
          plot.animation.update(frame);
          activePlots.add(plot);
          markDirty();
          continue;
        }
        if (plot.type === 'workshop') {
          visiblePlotIds.add('workshop:' + plot.kind + ':' + plot.id);
          const stationTextures = loadWorkshopTextures(plot.id, plot.kind);
          if (!stationTextures || plot.animation) continue;
          if (!animationFrame) {
            const now = performance.now();
            animationFrame = { clock: progressClock(now), now };
          }
          const motionKey = plot.kind + ':' + plot.index;
          let motion = workshopMotionStates.get(motionKey);
          if (!motion || motion.id !== plot.id) {
            motion = { kind: plot.kind, index: plot.index, id: plot.id, clock: 0, started: false };
            workshopMotionStates.set(motionKey, motion);
          }
          const retained = {
            key: 'workshop:' + plot.kind + ':' + plot.index + ':' + plot.id,
            textures: stationTextures, motion,
            signature: { width: plot.box.width, height: plot.box.height },
          };
          if (adoptAnimation(plot, retained)) {
            plot.animation.update(animationFrame);
            continue;
          }
          // The station is read through the slot (kind/index), which the retention key fixes.
          plot.animation = mountWorkshopAnimation(animationHolder(plot), stationTextures, plot.box, plot,
            () => world?.stations[plot.kind]?.[plot.index], motion);
          plot.retained = retained;
          plot.animation.update(animationFrame);
          activePlots.add(plot);
          markDirty();
          continue;
        }
        const { batch, index } = plot;
        if (!batch) continue;
        visiblePlotIds.add(batch.id);
        const livestock = plot.type === 'livestock';
        const fish = plot.type === 'fish';
        const plotTextures = fish ? loadFishTextures(batch.id) : livestock ? loadLivestockTextures(batch.id) : loadPlotTextures(batch.id);
        if (!openingScreen.complete) continue;
        if (plot.animation) {
          plot.updateWeather(performance.now());
          continue;
        }
        const source = facilitySceneSource(plot);
        const scenery = source && loadFacilityScene(source, sceneVariant).textures;
        if (!plotTextures) continue;
        if (!animationFrame) {
          const now = performance.now();
          animationFrame = { clock: progressClock(now), now };
        }
        // Each animation follows its own real batch from `batch.start`; there is no display floor.
        const tiny = livestock ? tinyLivestock[batch.id] : undefined;
        const livestockKey = 'L:' + index;
        const previousAnimal = livestock && !tiny ? livestockBatches.get(livestockKey) : undefined;
        const previousHarvestAt = livestock ? previousAnimal?.previousHarvestAt : undefined;
        const planting = !livestock && !fish ? world.facilities.C[index]?.planting : undefined;
        // Every mount input is part of the retention check; a parked animation is reused only
        // when it would be mounted with the same slot, batch, timeline, textures and box.
        const retained = {
          key: plot.type + ':' + index + ':' + batch.id + ':' + batch.start,
          textures: plotTextures,
          signature: {
            batch: { ...batch }, previousHarvestAt, planting: planting ?? null,
            width: plot.box.width, height: plot.box.height,
          },
        };
        if (adoptAnimation(plot, retained)) {
          plot.updateWeather(animationFrame.now);
          plot.animation.update(animationFrame);
          continue;
        }
        if (!scenery) continue;
        const holder = animationHolder(plot);
        if (fish) {
          plot.animation = mountFishAnimation(holder, { ...plotTextures, ...scenery }, plot.box, batch);
        } else if (livestock) {
          const textures = { ...plotTextures, ...scenery };
          plot.animation = tiny
            ? mountTinyLivestockAnimation(holder, textures, plot.box, batch.id, tiny,
              () => world?.facilities.L[index]?.batch?.id === batch.id ? tinyHarvests.get(livestockKey) : undefined)
            : mountLivestockAnimation(holder, textures, plot.box, batch, previousHarvestAt);
        } else {
          const shared = new Map([...plotTextures.shared, ...Object.entries(scenery)]);
          plot.animation = mountPlotAnimation(holder, { ...plotTextures, shared }, plot.box, batch, planting);
        }
        plot.updateWeather = mountFacilityWeather(plot, source);
        plot.updateWeather(animationFrame.now);
        plot.retained = retained;
        plot.animation.update(animationFrame);
        activePlots.add(plot);
        markDirty();
      }
    };
  }

  // backdrop: fill behind sticky tab rows; matches the container colour so the pinned row shows no band.
  function scrollArea(parent, x, y, width, height, state, draw, bleed = 0,
    { captureFooter = false, backdrop = palette.paper } = {}) {
    const body = new Container();
    const mask = inkGraphics().rect(x - bleed, y, width + bleed * 2, height).fill(0xffffff);
    parent.addChild(body, mask);
    body.mask = mask;
    // Sticky tab rows in content order; each stacks below the rows stuck above it.
    const pins = [];
    const viewport = { height, pins };
    const pinTabs = (top, choices, buttonOptions) => {
      const layer = new Container();
      parent.addChild(layer);
      layer.mask = mask;
      const group = layoutUI(layer, x + 2, 4, width - 4, state, height);
      group.buttons(choices, buttonOptions);
      const fill = panel(layer, x, 0, width, group.bottom, backdrop, null, 0);
      layer.setChildIndex(fill, 0);
      const offset = pins.reduce((sum, pin) => sum + pin.height, 0);
      pins.push({ layer, top, offset, left: x, right: x + width, height: group.bottom });
      return group.bottom;
    };
    const scrollObservers = [];
    const plots = [];
    const images = [];
    const ui = layoutUI(body, x + 2, 0, width - 4, state, height, bleed ? bleed + 2 : 0, pinTabs,
      {
        captureFooter, viewport, fillTree: true,
        observeScroll: (observe) => scrollObservers.push(observe),
        registerPlot: state === locals[current] ? (plot) => plots.push(plot) : undefined,
      });
    const previousImages = scrollImages;
    scrollImages = images;
    try { draw(ui); }
    finally { scrollImages = previousImages; }
    const footerBlocks = ui.footerBlocks;
    const footerTop = footerBlocks[0]?.top;
    if (footerBlocks.length) {
      const footerHeight = ui.bottom - footerTop + 10;
      height = Math.max(1, height - footerHeight);
      viewport.height = height;
      mask.clear().rect(x - bleed, y, width + bleed * 2, height).fill(0xffffff);
      const footer = new Container();
      footer.label = captureFooter ? 'dialog-footer' : 'page-footer';
      footer.position.y = y + height + 6 - footerTop;
      panel(parent, x - bleed, y + height, width + bleed * 2, footerHeight, palette.card, null, 0);
      parent.addChild(footer);
      for (const block of footerBlocks) footer.addChild(block.layer);
    }
    // Fill the visible space between the content above and the fixed footer.
    let fillBottom = 0;
    let contentBottom = footerTop ?? ui.bottom;
    const reservedBottom = contentBottom;
    for (const { top, minimum, mount, reserved } of ui.fillers) {
      // The minimum is measured against the viewport left after the fixed footer.
      const treeHeight = Math.max(minimum(height), Math.floor(height - top - 5));
      mount(treeHeight);
      fillBottom = Math.max(fillBottom, top + treeHeight);
      // A tree that ends the body gives back the reserved space it did not use.
      if (top + reserved === reservedBottom) contentBottom -= Math.max(0, reserved - treeHeight);
    }
    const bodyImages = [];
    for (const image of images) {
      // Layers removed during layout (a reward row's discarded single-line attempt) are never mounted.
      if (image.layer.destroyed) continue;
      // Fixed dialog-footer and sticky controls were moved out of the scroll body.
      let ancestor = image.layer.parent;
      while (ancestor && ancestor !== body) ancestor = ancestor.parent;
      if (!ancestor) {
        image.setVisible?.(true);
        image.mount?.();
        continue;
      }
      const { left, top, right, bottom } = image.bounds;
      image.start = body.toLocal({ x: left, y: top }, image.layer);
      image.end = body.toLocal({ x: right, y: bottom }, image.layer);
      bodyImages.push(image);
    }
    scrollObservers.push((scroll) => {
      for (const image of bodyImages) {
        const { layer, start, end, mount } = image;
        layer.visible = withinScrollViewport(start.y, end.y, scroll, viewport, start.x, end.x);
        image.setVisible?.(layer.visible);
        if (layer.visible && mount) {
          image.mount = undefined;
          mount();
        }
      }
    });
    setupScrollTarget(parent, body, state, x - bleed, x + width + bleed, y, height,
      Math.max(contentBottom, fillBottom) + 5, pins, scrollObservers);
    if (plots.length) {
      syncPlotVisibility = observePlots(plots, scrollTarget);
      scrollObservers.push(syncPlotVisibility);
    }
  }

  function setupScrollTarget(parent, body, state, x, right, y, height, contentHeight, pins, scrollObservers) {
    const max = Math.max(0, contentHeight - height);
    state.scroll = clamp(state.scroll ?? 0, 0, max);
    state.onScrollChange?.(state.scroll);
    for (const observe of scrollObservers) observe(state.scroll);
    if (navigation?.active && state === locals[current]) navigation.active.scroll = state.scroll;
    if (state === locals[current]) rememberContext();
    body.y = y - state.scroll;
    placePinnedRows(pins, y, state.scroll);
    scrollTarget = { body, state, max, x, right, y, height, pins, scrollObservers };
    if (max > 0) {
      const thumbH = Math.max(22, height * height / (height + max));
      const trackX = scrollTarget.right;
      const thumb = inkGraphics().roundRect(trackX - 5, 0, 5, thumbH, 2.5).fill(0x243d30);
      thumb.eventMode = 'static';
      thumb.cursor = 'ns-resize';
      thumb.hitArea = new Rectangle(trackX - 14, 0, 14, thumbH);
      thumb.on('pointerdown', (event) => {
        if (!event.isPrimary || event.button !== 0) return;
        event.stopPropagation();
        beginDrag(event, true);
      });
      thumb.on('pointerover', () => {
        if (scrollTarget?.thumb !== thumb) return;
        scrollTarget.thumbHover = true;
        updateScrollThumb(performance.now());
      });
      thumb.on('pointerout', () => {
        if (scrollTarget?.thumb !== thumb) return;
        scrollTarget.thumbHover = false;
        updateScrollThumb(performance.now());
      });
      parent.addChild(thumb);
      scrollTarget.thumb = thumb;
      scrollTarget.thumbRange = Math.max(1, height - thumbH);
      thumb.y = y + scrollTarget.thumbRange * (state.scroll / max);
      updateScrollThumb(performance.now());
    }
  }

  function openEstateSite(id) {
    if (!Object.hasOwn(estateDestinations, id)) return;
    const page = estateDestinations[id];
    delete locals[page].id;
    delete locals[page].positionedSourceId;
    delete locals[page].linkedResearchItem;
    go(page, id === 'merchant' && (expeditionRewardReady(world) || merchantCartWaiting(world)) ? { tab: '远征' } : undefined);
  }

  function syncSceneTime(now) {
    if (now >= nextSceneSample) {
      sceneTime = estateClock.sample();
      const nextShift = inNightShift(sceneTime.second);
      if (nightShift !== nextShift) {
        nightShift = nextShift;
        if (current !== homePage) requestRender();
      }
      nextSceneSample = now + 1000 / (sceneTime.rate ?? 1);
    }
    sceneVariant = sceneVariantAt(sceneTime, estateWeatherSession.rain >= 0.5);
  }

  function onDutyRole(role) {
    return nightShift ? 'robot' : role;
  }

  function dutyAppearance(role) {
    return world && managerStatus(world, role)?.gender;
  }

  function pageHasManagerReturn(world, page) {
    const role = managerPages[page];
    return Boolean(role && managerStatus(world, role)?.claim ||
      page === '角色管理' && managerStatus(world, 'robot')?.claim);
  }

  function taskExplanationText(taskId) {
    const role = onDutyRole('tasks');
    const gender = dutyAppearance(role);
    return gender ? taskExplanation(taskId, role === 'robot' ? 'male' : gender, world) : null;
  }

  // Whether the overlay is shown and owns input. A map wish talk drawn under its gift dialog
  // stays visible there, but the dialog owns every tap, key, drag and wheel.
  function onboardingShown() {
    return Boolean(onboardingMount && !onboardingMount.layer.destroyed && !onboardingUnderModal);
  }

  // A new estate's first loaded world starts the introduction on the estate map, clear sky first.
  function syncIntro() {
    if (introChecked || !world || status?.busy) return;
    introChecked = true;
    if (world.introPending !== true) return;
    const role = onDutyRole('tasks');
    const gender = dutyAppearance(role) ?? 'female';
    const lines = role === 'robot' ? robotIntroLines(gender) : introLines(gender);
    estateWeatherSession.setSunnyLock(true);
    endTaskGuide();
    intro = { stage: 'speech', role, gender, session: createOnboardingSpeech({ role, gender, lines }) };
    locals[homePage].scroll = 0;
    if (current !== homePage || modal || pendingModal || navigationMenu) go(homePage);
  }

  // Reaching the task page by any route releases the clear sky and starts the page's own telling.
  function enterIntroTaskPage() {
    if (!intro || intro.stage === 'taskPage') return;
    spotlightRect = undefined;
    estateWeatherSession.setSunnyLock(false);
    const { role, gender } = intro;
    const lines = role === 'robot' ? robotTaskPageLines : taskPageLines(gender);
    intro = { stage: 'taskPage', role, gender, session: createOnboardingSpeech({ role, gender, lines }) };
    // Continuing from the map, the banner's manager starts already hidden (no leaving animation).
    hideBannerAtOnce('任务');
  }

  // Arriving from another page, the banner's manager is already away: no leaving animation.
  // This runs in the build that drew the banner, so it applies before that frame shows.
  function hideBannerAtOnce(page) {
    bannerPage = page;
    bannerFade = bannerFadeTarget = 1;
    lastBannerFadeAt = undefined;
    applyTaskBannerFade();
  }

  // A 「前往」 from a starter task reached its page: that page's own manager explains the task here.
  function startPageGuide() {
    const pending = pendingPageGuide;
    pendingPageGuide = undefined;
    if (!pending || pending.page !== current || intro || taskTalk) return;
    const referenceRole = managerPages[current];
    const role = referenceRole && onDutyRole(referenceRole);
    const gender = role && dutyAppearance(role);
    if (!gender || !managerPortraits[role]?.[gender]) return;
    const guide = managerTaskGuide(world, pending.taskId, current, { role, gender });
    if (!guide?.text) return;
    // `pageGuide` marks this telling as a 「前往」 guide: its end may start the deep-button guide.
    taskTalk = { page: current, referenceRole, pageGuide: pending,
      session: createOnboardingSpeech({ role, gender, lines: [guide] }) };
    taskGuide = undefined;
    hideBannerAtOnce(current);
  }

  // After the task-page telling the manager has left: the introduction is recorded as complete.
  function finishIntro() {
    if (!intro) return;
    intro = undefined;
    spotlightRect = undefined;
    // The top banner's manager comes back (animated only when visible) and its sentence continues.
    if (!taskTalk && current === '任务') moveTaskBanner('任务', false);
    else if (!taskTalk) bannerFadeTarget = 0;
    estateWeatherSession.setSunnyLock(false);
    // Queued with the other actions, never dropped by a running one. An introduction
    // already recorded as finished returns { ok: false } and ends silently.
    queueMicrotask(() => { Promise.resolve(dispatch('completeIntro')).catch(() => {}); });
    requestRender();
  }

  function startTaskExplanation(taskId) {
    if (taskTalk || intro || current !== '任务' || modal || pendingModal) return;
    const role = onDutyRole('tasks');
    const gender = dutyAppearance(role);
    const text = taskExplanationText(taskId);
    if (!text) return;
    const line = role === 'robot' ? roboticLine({ text }) : text;
    taskTalk = { page: '任务', referenceRole: 'tasks', session: createOnboardingSpeech({ role, gender, lines: [line] }) };
    // Decided before the rebuild, while the drawn banner still reports what the player sees.
    // The overlay (dim, all taps) appears now; its manager rises once the banner's has sunk.
    moveTaskBanner('任务', true);
    focusIndex = -1;
    redraw();
  }

  // The line `manager` (or the night robot in its place, always in the male voice) says for a
  // page 「？」 topic; null when the speaker has no appearance or the topic no line.
  function pageExplanationText(topic, manager) {
    const role = onDutyRole(manager);
    const gender = dutyAppearance(role);
    return gender ? pageExplanation(topic, role === 'robot' ? 'male' : gender) : null;
  }

  // A manager page's 「？」: the named manager rises and explains, on the page or over a dialog
  // opened from it. The dialog stays open as it is (its content and scroll are kept in `modal`);
  // the overlay is drawn after it, so it covers the dialog until the telling ends. The page's
  // banner manager sinks meanwhile and comes back afterwards.
  function startPageExplanation(topic, manager) {
    if (taskTalk || intro || !managerPages[current] || pendingModal || navigationMenu) return;
    const role = onDutyRole(manager);
    const gender = dutyAppearance(role);
    const text = pageExplanationText(topic, manager);
    if (!text) return;
    const line = role === 'robot' ? roboticLine({ text }) : text;
    taskTalk = { page: current, session: createOnboardingSpeech({ role, gender, lines: [line] }) };
    moveTaskBanner(current, true);
    focusIndex = -1;
    redraw();
  }

  // A manager tapped on the estate map rises like the introduction's speaker and says one line
  // for what it is doing. The map keeps running behind the overlay, as during the introduction.
  function startMapChat(manager) {
    if (blockTap || waiting || openingBlocked() || !world || status?.busy || current !== homePage || !estateMap ||
        modal || pendingModal || navigationMenu || intro || taskTalk || onboardingShown()) return;
    const { role, gender } = manager;
    if (!managerPortraits[role]?.[gender]) return;
    // A manager showing a wish bubble names every wished item (inline icon + name) and offers one
    // 「送礼」 button per item below the words.
    const wishes = manager.wish ? managerWishes(role)?.slice(0, 3) : undefined;
    const names = wishes?.map((id) => itemName(id));
    const wishText = wishes?.length ? estateManagerWishLine({ role, gender,
      item: names.map((name) => wishIconMark + name).join(t('estate.mapWish.itemSeparator')) }) : undefined;
    const text = wishText || estateManagerChatLine(manager);
    if (!text) return;
    // One icon per mark in the line, in item order (an {item} used twice repeats the items).
    const marks = wishText ? Array.from(wishText).filter((glyph) => glyph === wishIconMark).length : 0;
    const line = wishText
      ? { text, emphasis: names, iconMark: wishIconMark, icons: Array.from({ length: marks }, (_, index) => wishes[index % wishes.length]) }
      : { text, emphasis: [] };
    taskTalk = { page: homePage, mapChat: true, wish: wishText ? { role, items: wishes } : undefined,
      session: createOnboardingSpeech({ role, gender, lines: [line] }) };
    coast = null;
    focusIndex = -1;
    redraw();
  }

  // Today's wished items of a map manager while its wish bubble may show: daytime (no robot
  // shift), wishes left and today's affinity below the daily cap. Undefined otherwise.
  function managerWishes(role) {
    if (nightShift || !world || status?.busy) return undefined;
    const relationship = world.managers?.roles?.[role];
    if (!relationship?.wants?.length || relationship.dailyGain >= managerDailyAffinityCap(world)) return undefined;
    return relationship.wants;
  }

  // A 「送礼」 button in a wish talk: the talk closes and the usual gift dialogs open for that
  // manager: only that item's quantity dialog when it can be given, otherwise the item picker. A completed gift brings
  // the manager back on the map with the usual thank-you line; closing without a gift does not.
  // The talk stays shown under the dialog; closing the dialog without a gift returns to it.
  function openMapWishGift(itemId) {
    const talk = taskTalk?.wish;
    if (!talk || waiting || modal || pendingModal || !world) return;
    const shownTalk = taskTalk;
    // The same members a manager page passes as page/opener: live world, dialogs and the world getter.
    openManagerGift({ get w() { return world; }, currentWorld: () => world, dialog: setDialog }, talk.role, {
      itemId,
      onThanks: (line) => startMapThanks(talk.role, line, shownTalk),
    });
  }

  // After a gift from a wish talk: the same talk turns into the thanks in place (the manager stays
  // risen, its portrait changes expression, the buttons go). Without that talk a new one starts.
  function startMapThanks(role, line, wishTalk) {
    if (!line?.text || !world || current !== homePage || !estateMap || modal || pendingModal || intro) return;
    if (wishTalk && taskTalk === wishTalk && !wishTalk.session.finished) {
      wishTalk.wish = undefined;
      wishTalk.expression = line.expression ?? 'smile';
      wishTalk.session.say([{ text: line.text, emphasis: [] }]);
      focusIndex = -1;
      return;
    }
    if (taskTalk) return;
    const gender = managerStatus(world, role)?.gender;
    if (!gender || !managerPortraits[role]?.[gender]) return;
    taskTalk = { page: homePage, mapChat: true, expression: line.expression ?? 'smile',
      session: createOnboardingSpeech({ role, gender, lines: [{ text: line.text, emphasis: [] }] }) };
    coast = null;
    focusIndex = -1;
  }

  // Banner bubble/words/buttons fade with `bannerFade`; the banner's manager sinks by the same
  // progress (ease-in going down, ease-out coming back) until fully below the banner's edge.
  function applyBannerFade(layer, portraitLayer, depth) {
    if (layer && !layer.destroyed) layer.alpha = 1 - bannerFade;
    if (!portraitLayer || portraitLayer.destroyed) return;
    const clip = portraitLayer.sinkClip;
    if (!portraitLayer.mask && clip && !clip.parent.destroyed) {
      // The sinking manager never shows below the banner, over the page content.
      portraitLayer.mask = clip.parent.addChild(inkGraphics().rect(clip.left, clip.top, clip.width, clip.height).fill(0xffffff));
    }
    // fade³ is ease-in while sinking (0→1) and ease-out while rising back (1→0).
    portraitLayer.y = Math.round(bannerFade ** 3 * depth);
    portraitLayer.visible = bannerFade < 1;
  }

  // The current page's banner while a telling owns it (any page's banner, not only the tasks one).
  function taskBannerMount() {
    return bannerPage !== undefined && current === bannerPage ? managerBannerMount : undefined;
  }

  function applyTaskBannerFade() {
    const mount = taskBannerMount();
    if (mount) applyBannerFade(mount.layer, mount.portraitLayer, mount.sinkDepth);
  }

  // Hide or show a page banner's manager. A player who can see that manager watches it sink
  // or rise (200ms); otherwise the state is set at once, with no waiting.
  function moveTaskBanner(page, hidden) {
    if (hidden) bannerPage = page;
    bannerFadeTarget = hidden ? 1 : 0;
    if (taskBannerMount()?.portraitShown()) return;
    bannerFade = bannerFadeTarget;
    lastBannerFadeAt = undefined;
    applyTaskBannerFade();
    markDirty();
  }

  // The manager has left: the banner's manager comes back and its sentence continues.
  function endTaskExplanation() {
    if (!taskTalk) return;
    const { page, pageGuide } = taskTalk;
    taskTalk = undefined;
    moveTaskBanner(page, false);
    // A 「前往」 guide's telling (not a 「？」 explanation) leads into the deep-button guide, when
    // the task has one on this page (docs/ui/pages/tasks.md#前往演出).
    if (pageGuide && pageGuide.page === current && world && !intro) {
      const chain = taskGuideChain(world, pageGuide.taskId, current, pageGuide.focus ?? {});
      taskGuide = chain ? { taskId: pageGuide.taskId, page: current, chain } : undefined;
    }
    requestRender();
  }

  // Ends the deep-button guide; the next build draws no overlay for it.
  function endTaskGuide() {
    if (!taskGuide && !taskGuideSpot) return;
    taskGuide = undefined;
    taskGuideSpot = undefined;
    requestRender();
  }

  // The first mark of the guide's chain (nearest to the final button) that is on screen now:
  // a control of this build (dialog controls only while a dialog is open), a guide cell of a
  // choice grid, or a marked research-tree node. Returns a control-like target or undefined.
  function findTaskGuideTarget(chain) {
    for (let step = 0; step < chain.length; step += 1) {
      const key = chain[step];
      for (const control of controls) {
        if (control.guide === key) return { control, step };
        const cell = control.guideCells?.find((entry) => entry.guide === key);
        if (cell) return { control: cell, step };
      }
      for (const tree of guideTrees) {
        const node = tree?.guideTarget?.(key);
        if (node) return { control: node, step };
      }
    }
    return undefined;
  }

  // Scrolls the current scroll area so the target is wholly visible (top first when taller than
  // the viewport) and returns its rectangle in root coordinates, clipped to what is shown; undefined
  // when nothing of it is on the canvas.
  function revealTaskGuideTarget(target) {
    const { parent, x, y, width, height } = target;
    if (!parent || parent.destroyed) return undefined;
    let inBody = false;
    if (scrollTarget) {
      let container = parent;
      while (container && container !== scrollTarget.body) container = container.parent;
      inBody = Boolean(container);
    }
    if (inBody) {
      const { body, state, height: viewHeight, pins } = scrollTarget;
      const start = body.toLocal(parent.toGlobal({ x, y }));
      const end = body.toLocal(parent.toGlobal({ x: x + width, y: y + height }));
      const pinned = pinnedHeightAbove({ pins }, start.y);
      const scroll = state.scroll ?? 0;
      let next = scroll;
      if (start.y < scroll + pinned || end.y - start.y > viewHeight - pinned) next = start.y - pinned;
      else if (end.y > scroll + viewHeight) next = end.y - viewHeight;
      if (next !== scroll) changeScroll(next, false);
    } else {
      // Outside a scroll area a hidden layer means the control is not shown.
      for (let layer = parent; layer && layer !== root; layer = layer.parent) {
        if (!layer.visible || layer.alpha <= 0) return undefined;
      }
    }
    const a = root.toLocal(parent.toGlobal({ x, y }));
    const b = root.toLocal(parent.toGlobal({ x: x + width, y: y + height }));
    let left = Math.min(a.x, b.x);
    let top = Math.min(a.y, b.y);
    let right = Math.max(a.x, b.x);
    let bottom = Math.max(a.y, b.y);
    if (inBody) {
      const pinned = pinnedHeightAbove({ pins: scrollTarget.pins }, scrollTarget.body.toLocal(parent.toGlobal({ x, y })).y);
      left = Math.max(left, scrollTarget.x);
      right = Math.min(right, scrollTarget.right);
      top = Math.max(top, scrollTarget.y + pinned);
      bottom = Math.min(bottom, scrollTarget.y + scrollTarget.height);
    }
    left = Math.max(0, left);
    top = Math.max(0, top);
    right = Math.min(frame.width, right);
    bottom = Math.min(frame.height, bottom);
    return right > left && bottom > top ? { left, top, right, bottom } : undefined;
  }

  // The deep-button guide's spotlight for this build, or undefined when the guide is not shown.
  // While an action runs or a dialog is about to open the overlay stays without a spotlight (input
  // held); otherwise a chain with no mark on screen ends the guide at once.
  function taskGuideSpotlight() {
    taskGuideSpot = undefined;
    if (!taskGuide) return undefined;
    if (taskGuide.page !== current || intro || !world || status?.busy || navigationMenu ||
        (modal && modal.flow === 'game-update')) {
      taskGuide = undefined;
      return undefined;
    }
    if ((waiting && !quietWaiting) || pendingModal) return { hold: true };
    const found = findTaskGuideTarget(taskGuide.chain);
    const rect = found && revealTaskGuideTarget(found.control);
    if (!rect) {
      taskGuide = undefined;
      return undefined;
    }
    taskGuideSpot = { rect, run: found.control.run, final: found.step === 0 };
    return { rect };
  }

  // A tap during the deep-button guide: inside the spotlight it runs the lit control; the final
  // button ends the guide. Taps elsewhere do nothing.
  function taskGuideTap(at) {
    const spot = taskGuideSpot;
    if (!spot || waiting || !at) return;
    const { rect } = spot;
    if (at.x < rect.left || at.x > rect.right || at.y < rect.top || at.y > rect.bottom) return;
    if (spot.final) {
      taskGuide = undefined;
      taskGuideSpot = undefined;
    }
    spot.run();
    requestRender();
  }

  function onboardingFinished() {
    if (intro?.stage === 'speech' && current === homePage) {
      intro.stage = 'spotlight';
      intro.session = undefined;
      requestRender();
    } else if (intro?.stage === 'taskPage' && current === '任务') finishIntro();
    else if (taskTalk) endTaskExplanation();
  }

  // The session the visible overlay is telling, if any.
  function overlaySession() {
    if (intro?.stage === 'speech' && current === homePage) return intro.session;
    if (intro?.stage === 'taskPage' && current === '任务') return intro.session;
    return taskTalk && current === taskTalk.page ? taskTalk.session : undefined;
  }

  // Taps anywhere advance the telling; while the task board is lit only it opens (its usual entry).
  function onboardingTap(at) {
    if (blockTap || openingBlocked() || !onboardingShown()) return;
    const session = overlaySession();
    if (session) {
      if (session.tap()) markDirty();
      return;
    }
    if (taskGuideSpot) {
      taskGuideTap(at);
      return;
    }
    if (intro?.stage !== 'spotlight' || waiting || !spotlightRect) return;
    if (at && (at.x < spotlightRect.left || at.x > spotlightRect.right ||
        at.y < spotlightRect.top || at.y > spotlightRect.bottom)) return;
    openEstateSite('tasks');
  }

  function drawOnboarding() {
    extraControls = [];
    if (intro && current === '任务') enterIntroTaskPage();
    // The introduction's task-page telling hides the top banner's manager like an explanation.
    if (intro?.stage === 'taskPage' && current === '任务') {
      bannerPage = '任务';
      bannerFadeTarget = 1;
    }
    // Leaving a telling's page by any route drops it without fading; banners draw as usual.
    if (taskTalk && current !== taskTalk.page) taskTalk = undefined;
    if (bannerPage !== undefined && current !== bannerPage) {
      bannerPage = undefined;
      bannerFade = bannerFadeTarget = 0;
    }
    startPageGuide();
    // A telling without lines ends at once instead of leaving an empty overlay.
    if (overlaySession()?.finished) onboardingFinished();
    const introShown = Boolean(intro && (intro.stage === 'taskPage' ? current === '任务' : current === homePage && estateMap));
    const session = overlaySession();
    taskGuideSpot = undefined;
    if (!introShown && !session) {
      // The deep-button guide: dim and a lit ring with its arrow, no manager and no words.
      const guide = taskGuideSpotlight();
      if (!guide) return;
      onboardingMount = mountOnboardingOverlay(root, {
        width: frame.width, height: frame.height,
        insetTop: layout.inset.top + 50, insetLeft: layout.inset.left, insetRight: layout.inset.right,
        spotlight: guide.rect, dim: 0.55,
        colors: { dim: palette.dark, card: palette.card, border: palette.border, ring: 0xfff0a9, arrow: palette.gold, arrowStroke: 0x76502a },
        onTap: onboardingTap, markDirty,
      });
      // The overlay owns every tap; keyboard input does not reach the page's controls.
      controls = [];
      focusIndex = -1;
      return;
    }
    let spotlight;
    if (introShown && intro.stage === 'spotlight') {
      const bounds = estateMap.siteBounds('tasks');
      const scroll = locals[homePage].scroll ?? 0;
      spotlight = bounds && { left: bounds.left, right: bounds.right, top: bounds.top - scroll, bottom: bounds.bottom - scroll };
    }
    spotlightRect = spotlight;
    const gender = session?.gender;
    const role = session?.role ?? 'tasks';
    const referenceRole = introShown ? 'tasks' : taskTalk?.referenceRole;
    const art = gender ? managerPortraits[role]?.[gender] : undefined;
    // A map thank-you after a wished gift shows the happy portrait.
    const expression = !introShown && taskTalk?.expression || 'smile';
    const url = art ? assetUrl(managerPortraitPath(role, gender, expression)) : undefined;
    if (url) touchImage(url, 'scene');
    const wishExtra = !introShown && taskTalk?.wish && session === taskTalk.session ? mapWishExtra(taskTalk.wish) : undefined;
    onboardingMount = mountOnboardingOverlay(root, {
      width: frame.width, height: frame.height,
      // Keep the arrow and bubble clear of the coin display / top bar.
      insetTop: layout.inset.top + 50, insetLeft: layout.inset.left, insetRight: layout.inset.right,
      session, spotlight, dim: 0.55, art,
      referenceArt: role === 'robot' && referenceRole && gender ? managerPortraits[referenceRole]?.[gender] : undefined,
      requestPortrait: url && ((mount) => {
        const cached = textures.get(url);
        if (cached && !cached.destroyed) mount(cached);
        else loadImage(url).then(mount);
      }),
      caption: wishExtra ? wishCaption : managerCaption,
      colors: { dim: palette.dark, card: palette.card, border: palette.border, ring: 0xfff0a9, arrow: palette.gold, arrowStroke: 0x76502a },
      onTap: onboardingTap, markDirty,
      extra: wishExtra,
    });
    // The overlay owns every tap; keyboard input reaches it through the keydown handler.
    controls = [...extraControls];
    focusIndex = -1;
  }

  // Inside the wish talk's bubble, below the words: one 「送礼」 button per wished item, showing
  // that item's icon, in rows centered in the bubble. Each opens the gift dialogs on its item.
  // The bubble is sized for the buttons from the start and shows them with the words.
  function mapWishLayout(wish, width) {
    const label = t('managers.banner.gift');
    const buttonHeight = 44;
    const gap = 8;
    // buttonAt: an 18px icon, 3px before the label, 8px label margin and room on both sides.
    const buttonWidth = Math.ceil(Math.min(width, Math.max(72, measureTextWidth(label, 16, '750') + 18 + 3 + 28)));
    const perRow = Math.max(1, Math.floor((width + gap) / (buttonWidth + gap)));
    const buttons = wish.items.map((id, index) => {
      const row = Math.floor(index / perRow);
      const inRow = Math.min(perRow, wish.items.length - row * perRow);
      const rowWidth = inRow * buttonWidth + (inRow - 1) * gap;
      return { id, x: (width - rowWidth) / 2 + (index % perRow) * (buttonWidth + gap), y: row * (buttonHeight + gap) };
    });
    const rows = Math.ceil(wish.items.length / perRow);
    return { label, buttons, buttonWidth, buttonHeight, height: rows * buttonHeight + (rows - 1) * gap };
  }

  function mapWishExtra(wish) {
    return {
      measure: (width) => mapWishLayout(wish, width).height,
      draw(container, left, top, width) {
        const shape = mapWishLayout(wish, width);
        const first = controls.length;
        for (const button of shape.buttons) {
          buttonAt(container, left + button.x, top + button.y, shape.buttonWidth, shape.buttonHeight, shape.label,
            (event) => {
              // The button opens the dialogs without advancing the talk underneath.
              event?.stopPropagation();
              openMapWishGift(button.id);
            }, { tone: 'gold', icon: button.id, compactLabel: true });
        }
        extraControls = controls.slice(first);
      },
    };
  }

  // Inline item icons in a wish talk's line, drawn where their mark glyph was measured.
  function wishCaption(layer, speech, x, y, width, height, preferredSize, maxLines) {
    return managerCaption(layer, speech, x, y, width, height, preferredSize, maxLines, (parent, id, left, top, size) => {
      const holder = parent.addChild(new Container({ label: 'caption-icon' }));
      holder.eventMode = 'none';
      drawImage(holder, id, left, top, size, size, false, false);
      return holder;
    });
  }

  // Item icons for the map's wish bubbles; URLs are kept so the per-frame lookup builds no strings.
  function wishIconUrl(id) {
    let url = wishIconUrls.get(id);
    if (!url) wishIconUrls.set(id, url = assetUrl(itemIconPath(id)));
    return url;
  }

  function destroyEstateArea() {
    const previous = retainedEstate;
    retainedEstate = undefined;
    estateMap = undefined;
    if (!previous) return;
    previous.body.mask = null;
    previous.body.destroy({ children: true });
    previous.mask.destroy();
  }

  function estateArea(parent, geometry, researchReady, hasClaimableReturn) {
    const { width, height } = geometry;
    // The stall shows its open model once expeditions open; buying and selling keep their own gate.
    const merchantUnlocked = expeditionStatus(world).unlocked;
    const managerGenders = estateManagerGenders(world);
    // Wish bubble icons stay in use while the map can show them, so the icon cache keeps them.
    for (const role of humanManagerIds) {
      for (const id of managerWishes(role) ?? []) {
        const url = wishIconUrl(id);
        if (textures.has(url)) touchImage(url, 'icon');
      }
    }
    const firstControl = controls.length;
    const presentation = {
      ordersReady: hasDeliverableOrder(world),
      merchantReady: merchantEntryIndicator(world),
      researchReady,
      returnGiftSites: new Set(hasClaimableReturn ? ['operations'] : []),
      guideTaskName: guideTaskTitle(world),
      merchantGuide: merchantCartWaiting(world) ? t('estate.merchantCart') : undefined,
      focusedIndex: focusIndex - firstControl,
    };
    const previous = retainedEstate;
    const locale = getLocale();
    // Signs and status texts are drawn in the language the map was mounted with.
    if (previous && sameState(previous.geometry, geometry) && previous.merchantUnlocked === merchantUnlocked &&
        sameState(previous.managerGenders, managerGenders) && previous.locale === locale) {
      parent.addChild(previous.body, previous.mask);
      controls.push(...previous.controls);
      previous.map.setPresentation(presentation);
    } else {
      const oldMap = previous?.map;
      // Real layout and model changes can still transfer compatible scene parts.
      const retainedLighting = oldMap?.lightingSnapshot();
      const retainedAtmosphere = oldMap?.parkAtmosphere();
      const retainedWeather = oldMap?.parkWeather();
      const retainedRoaming = oldMap?.parkRoaming();
      const retainedLiveScenes = oldMap?.parkLiveScenes();
      destroyEstateArea();
      // Optional map decoration is never requested by direct-linked subpages.
      loadOptionalAnimationImage(weatherCloudUrl);
      const body = new Container({ label: 'estate-map' });
      const mask = inkGraphics().rect(0, 0, width, height).fill(0xffffff);
      retainedEstate = { body, mask, geometry, merchantUnlocked, managerGenders, locale };
      parent.addChild(body, mask);
      body.mask = mask;
      try {
        retainedEstate.map = mountEstateMap(body, {
          ...geometry,
          ...presentation,
          onOpen: openEstateSite,
          onManagerTap: startMapChat,
          managerWish,
          estateSurprise: {
            state: estateSurpriseState,
            canSpawn: () => Boolean(world && !status?.busy && canSpawnEstateSurprise({
              estateSurprise: world.estateSurprise, introPending: world.introPending,
              wallAnchorMs: Math.max(world.wallAnchorMs, Date.now()),
            })),
            isBlocked: () => blockTap || waiting || openingBlocked() || modal || pendingModal || navigationMenu ||
              onboardingShown() || document.hidden || status?.busy || current !== homePage,
            async onClaim() {
              const surprise = world?.estateSurprise;
              if (!surprise) return { ok: false };
              const result = await dispatch('claimEstateSurprise', surprise.day, surprise.sequence);
              if (result?.message || result?.toast) toast(result.message || result.toast);
              return result;
            },
            loadImage: loadOptionalAnimationImage,
            getIcon: managerWish.getIcon,
            loadIcon: managerWish.loadIcon,
          },
          bind(target, x, y, w, h, run) {
            const control = hitAt(target, body, x, y, w, h, run);
            return ({ left, top, right, bottom }) => {
              const bounds = { x: left, y: top, width: right - left, height: bottom - top };
              Object.assign(control, bounds);
              Object.assign(target.hitArea, bounds);
            };
          },
          getImage: (url) => textures.get(url),
          loadImage: loadAnimationImage,
          loadAtmosphereImage: loadOptionalAnimationImage,
          // Async asset completion can settle while the detached scene is parked.
          markDirty: () => { if (current === homePage && world && !status?.busy) markDirty(); },
          lightingEnabled: app.renderer.type === RendererType.WEBGL,
          live3dEnabled: app.renderer.type === RendererType.WEBGL && app.renderer.context?.webGLVersion === 2,
          managerGenders,
          estateClock: developmentToolsEnabled ? { sample: () => estateClock.sample() } : estateClock,
          sessionSeed: estateSessionSeed,
          openingLoads: estateOpeningLoads,
          retainedAtmosphere,
          retainedWeather,
          retainedLiveScenes,
          retainedRoaming,
          retainedLighting,
          freezeLighting: Boolean(modal || pendingModal),
          renderer: app.renderer,
          weatherSession: estateWeatherSession,
          getWeatherCloud: () => textures.get(weatherCloudUrl),
          merchantUnlocked,
        });
      } catch (error) {
        retainedAtmosphere?.destroy();
        retainedWeather?.destroy();
        retainedRoaming?.destroy();
        for (const scene of retainedLiveScenes?.values() ?? []) scene.destroy();
        throw error;
      }
      retainedEstate.controls = controls.slice(firstControl);
    }
    const { body, map } = retainedEstate;
    const resuming = !estateMap;
    estateMap = map;
    setupScrollTarget(parent, body, locals[homePage], 0, width, 0, height, map.height, undefined,
      [(scroll) => map.setViewport(scroll, height)]);
    // Configure time-dependent poses before the first composite after remounting.
    const active = !document.hidden && !modal && !pendingModal;
    const now = performance.now();
    if (resuming) map.update(now, active && openingScreen.complete && !offlineOpening, active);
    else map.prepareBuildings(now, active);
  }

  function changeScroll(value, active = true) {
    if (!scrollTarget) return;
    const { max, body, state, y, thumb, thumbRange, pins, scrollObservers } = scrollTarget;
    state.scroll = clamp(value, 0, max);
    state.onScrollChange?.(state.scroll);
    for (const observe of scrollObservers) observe(state.scroll);
    if (navigation?.active && state === locals[current]) navigation.active.scroll = state.scroll;
    if (state === locals[current]) rememberContext();
    body.y = y - state.scroll;
    placePinnedRows(pins, y, state.scroll);
    if (thumb) thumb.y = y + thumbRange * (state.scroll / max);
    if (active) scrollActivity = performance.now();
    updateScrollThumb(performance.now());
    markDirty();
  }

  function updateScrollThumb(now) {
    if (!scrollTarget?.thumb) return;
    const idle = clamp((now - scrollActivity - 550) / 520, 0, 1);
    const alpha = (drag?.thumb || scrollTarget.thumbHover) ? 0.72 : 0.56 - 0.32 * idle;
    if (scrollTarget.thumb.alpha !== alpha) {
      scrollTarget.thumb.alpha = alpha;
      markDirty();
    }
  }

  function handleDevelopmentTitleTap(event) {
    if (!developmentToolsEnabled || !event || event.button !== 0 || blockTap || waiting ||
        current !== '设置' || !world || modal || pendingModal || status?.busy) return;
    settingsTitleClicks += 1;
    if (settingsTitleClicks !== 11) return;
    settingsTitleClicks = 0;
    point = root.toLocal(event.global);
    void action('grantDevelopmentTools');
  }

  function canUseEstateDevelopmentPanel() {
    return current === homePage && estateMap && world && !status?.busy && !waiting &&
      !openingBlocked() && !onboardingShown() && !modal && !pendingModal && !navigationMenu;
  }

  function closeEstateDevelopmentPanel() {
    developmentPanelRequest = undefined;
    if (estateDevelopmentPanel?.isOpen) estateDevelopmentPanel.close();
  }

  function playEstateDevelopmentAction(id, kind) {
    if (!canUseEstateDevelopmentPanel() || scrollTarget?.state !== locals[homePage]) return false;
    const map = estateMap;
    const center = map.developmentManagerActionScroll(id);
    if (!Number.isFinite(center)) return false;
    const queued = map.playDevelopmentManagerAction(id, kind);
    if (queued === false) return false;
    coast = null;
    changeScroll(center - scrollTarget.height / 2);
    return queued;
  }

  function toggleEstateDevelopmentPreview() {
    if (!canUseEstateDevelopmentPanel()) return false;
    const preview = !estateDayPreview;
    const url = new URL(browser.location.href);
    if (preview) url.searchParams.set('estateDay', '60');
    else url.searchParams.delete('estateDay');
    browser.history.replaceState(browser.history.state, '', url);
    estateDayPreview = preview;
    estateClock = createEstateClock(undefined, { preview });
    const now = performance.now();
    estateClock.start?.(now);
    nextSceneSample = 0;
    syncSceneTime(now);
    markDirty();
    return true;
  }

  async function openEstateDevelopmentPanel() {
    if (typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__) {
      if (!canUseEstateDevelopmentPanel() || developmentPanelRequest || estateDevelopmentPanel?.isOpen) return;
      const request = {};
      developmentPanelRequest = request;
      coast = null;
      try {
        if (!estateDevelopmentPanel) {
          const { mountEstateDevelopmentPanel } = await import('./estate-development-panel.js');
          if (developmentPanelRequest !== request || !canUseEstateDevelopmentPanel()) return;
          estateDevelopmentPanel = mountEstateDevelopmentPanel({
            document: app.canvas.ownerDocument,
            playAction: playEstateDevelopmentAction,
            grantTools: () => canUseEstateDevelopmentPanel() && action('grantDevelopmentTools'),
            togglePreview: toggleEstateDevelopmentPreview,
            previewEnabled: () => estateDayPreview,
          });
        }
        app.canvas.focus({ preventScroll: true });
        estateDevelopmentPanel.open();
      } catch (error) {
        if (developmentPanelRequest === request) console.error(error);
      } finally {
        if (developmentPanelRequest === request) developmentPanelRequest = undefined;
      }
    }
  }

  function estateDevelopmentButton(parent, left, top) {
    const focused = !waiting && !navigationMenu && focusIndex === controls.length;
    const button = panel(parent, left, top, 36, 36, palette.pale, focused ? palette.green : palette.border, 11);
    button.label = 'estate-development-test-button';
    const art = inkGraphics();
    art.position.set(left + 18, top + 18);
    art.poly([-5, -10, 5, -10, 3, -8, 3, -3, 9, 7, 8, 10, -8, 10, -9, 7, -3, -3, -3, -8])
      .fill(palette.pale).stroke({ color: palette.ink, width: 1.8, join: 'round' });
    art.poly([-4, 3, 4, 3, 7, 8, -7, 8]).fill(palette.green);
    art.circle(1, 0, 1).fill(palette.green);
    parent.addChild(art);
    if (!waiting) hitAt(button, parent, left - 6, top - 6, 48, 48, openEstateDevelopmentPanel);
  }

  function closeNavigationMenu() {
    if (!navigationMenu) return;
    focusIndex = navigationMenu.buttonIndex;
    navigationMenu = undefined;
    coast = null;
    redraw();
  }

  function selectLanguage(code) {
    setLocale(code).catch((error) => {
      console.error(error);
      if (!root.destroyed) toast(t('language.networkRequired'));
    });
  }

  // The menu's 「语言」 cell: closes the menu (activateDialog) and opens the language list.
  function openLanguageDialog() {
    setDialog(() => t('language.title'), (ui) => ui.languagePicker(), {
      center: true, flow: 'language', maxHeight: Math.max(172, 120 + languagePickerRows(locales.length) * 54),
    });
  }

  function openSaveDialog() {
    setDialog(() => t('management.settings.saves'), renderSaveActions, { center: true, maxHeight: 192 });
  }

  function navigationMenuButton(parent, right, top) {
    const layer = new Container();
    parent.addChild(layer);
    const size = 36;
    const left = right - size;
    const buttonIndex = controls.length;
    const focused = !waiting && (navigationMenu ? navigationMenu.focusIndex === 0 : focusIndex === buttonIndex);
    const button = panel(layer, left, top, size, size,
      navigationMenu ? palette.selection : palette.pale, focused ? palette.green : palette.border, 11);
    button.label = 'navigation-menu-button';
    drawImage(layer, 'nav-menu', left + 5, top + 5, 26, 26);
    const control = waiting ? undefined : hitAt(button, layer, left - 6, top - 6, size + 12, size + 12, () => {
      if (navigationMenu) { closeNavigationMenu(); return; }
      coast = null;
      navigationMenu = { buttonIndex, scroll: 0, focusIndex: 0 };
      focusIndex = -1;
      redraw();
    });
    return { layer, control, right, y: top + size + 8 };
  }

  function drawNavigationMenu(parent, { layer: trigger, control, right, y }, hasClaimableReturn) {
    // Give the overlay the only hit targets and keyboard controls while it is open.
    const layer = new Container();
    layer.label = 'navigation-menu';
    parent.addChild(layer);
    const outside = new Container();
    outside.eventMode = 'static';
    outside.hitArea = root.hitArea;
    outside.on('pointertap', (event) => {
      if (event.isPrimary && event.button === 0 && !blockTap) closeNavigationMenu();
    });
    layer.addChild(outside);
    controls = [control];

    const width = Math.min(288, Math.max(1, right - layout.inset.left - 8));
    const x = right - width;
    const columns = width >= 270 ? 3 : width >= 152 ? 2 : 1;
    const padding = 6;
    const rowHeight = 64;
    const gridRows = Math.ceil((menuPages.length - 1) / columns);
    const contentHeight = (gridRows + 1) * rowHeight + padding * 2;
    const height = Math.max(1, Math.min(contentHeight, frame.height - layout.inset.bottom - 8 - y));
    panel(layer, x, y, width, height, palette.card, palette.border, 11);

    const viewport = new Container();
    viewport.eventMode = 'static';
    viewport.hitArea = new Rectangle(x, y, width, height);
    const body = new Container();
    const mask = inkGraphics().rect(x, y, width, height).fill(0xffffff);
    layer.addChild(viewport);
    viewport.addChild(body, mask);
    body.mask = mask;
    const columnWidth = Math.max(1, (width - padding * 2 - (height < contentHeight ? 6 : 0)) / columns);
    const iconSize = Math.min(32, Math.max(1, columnWidth - 8));
    const labelSize = Math.min(14, Math.max(6, (columnWidth - 8) / 4));
    const gridPages = menuPages.filter((page) => page !== '设置');
    const settingsEntry = { page: '设置', icon: menuIcons.设置 };
    const lastRowEntries = [
      { icon: 'menu-language', labelKey: 'language.menu', open: openLanguageDialog },
      { icon: 'menu-save', labelKey: 'management.settings.saves', open: openSaveDialog },
      settingsEntry,
    ];
    const entries = [...gridPages.map((page) => ({ page, icon: menuIcons[page] })), ...lastRowEntries];
    for (const [index, { page, icon, labelKey, open }] of entries.entries()) {
      const slot = index - gridPages.length;
      const lastRow = slot >= 0;
      const tileWidth = lastRow ? columnWidth * columns / lastRowEntries.length : columnWidth;
      const tile = new Container();
      tile.label = icon;
      tile.position.set(x + padding + (lastRow ? slot * tileWidth : (index % columns) * columnWidth),
        padding + (lastRow ? gridRows : Math.floor(index / columns)) * rowHeight);
      body.addChild(tile);
      const focused = navigationMenu.focusIndex === controls.length;
      const surface = panel(tile, 2, 2, Math.max(1, tileWidth - 4), rowHeight - 4,
        focused ? palette.selection : palette.card, focused ? palette.green : palette.line, 8);
      drawImage(tile, icon, (tileWidth - iconSize) / 2, 6, iconSize, iconSize, false, false);
      const label = labelKey ? t(labelKey) : page === homePage ? homeLabel() : pageLabel(page);
      textNode(tile, label, 4, 40, tileWidth - 8, {
        size: labelSize, align: 'center', weight: '750', wrap: false,
      });
      if (hasClaimableReturn && (page === '经营' || page === '角色管理') ||
          page === '订单中心' && hasDeliverableOrder(world) ||
          page === '行脚商' && merchantEntryIndicator(world)) drawIndicator(tile, tileWidth - 2, 2);
      hitAt(surface, tile, 0, 0, tileWidth, rowHeight, open ?? (() => go(page, {
        menu: true, tab: page === '行脚商' && expeditionRewardReady(world) ? '远征' : undefined,
      })));
    }
    setupScrollTarget(layer, body, navigationMenu, x, right, y, height, contentHeight, undefined, []);
    layer.addChild(trigger);
  }

  function homeHud(parent, content, { left, top, right }) {
    const coinX = left + 8;
    const menuRight = frame.width - right - 8;
    const balanceHeight = 36;
    const balanceTop = top + 12;
    // Coins, then time capsules (spec 10.4); both fit beside the menu button at 320 wide.
    const room = menuRight - coinX - 43 - (developmentToolsEnabled ? 49 : 0);
    const gap = 6;
    const capsuleWidth = Math.min(100, Math.floor((room - gap) * 0.42));
    const coinWidth = Math.min(128, room - gap - capsuleWidth);
    const balance = (x, w, icon, value, label) => {
      const surface = panel(parent, x, balanceTop, w, balanceHeight, palette.pale, palette.line, 18);
      surface.label = label;
      drawImage(parent, icon, x + 7, balanceTop + 5, 25, 25);
      const amount = compactLabel(parent, value, x + 36, balanceTop, w - 42, { size: 22, weight: '800' });
      amount.y = balanceTop + (balanceHeight - amount.height) / 2;
    };
    if (coinWidth >= 48) balance(coinX, coinWidth, 'coin', content.coins, 'estate-coin-balance');
    if (coinWidth >= 48 && capsuleWidth >= 48) {
      balance(coinX + coinWidth + gap, capsuleWidth, 'time-capsule', content.capsules ?? 0n, 'estate-capsule-balance');
    }
    if (developmentToolsEnabled) estateDevelopmentButton(parent, menuRight - 85, balanceTop);
    return navigationMenuButton(parent, menuRight, balanceTop);
  }

  function topBar(parent, content, x, y, w, hasWorld) {
    const height = 59;
    panel(parent, 0, 0, frame.width, y + height, palette.paper, null, 0);
    parent.addChild(inkGraphics().rect(0, y + height - 1, frame.width, 1).fill(palette.line));
    const backWidth = 48;
    buttonAt(parent, x, y + 8, backWidth, 43, t('common.back'), back, { iconOnly: 'chevron-left' });
    const titleRoom = Math.max(1, w - (backWidth + 7) * 2);
    const titleX = x + (w - titleRoom) / 2;
    // One line; a name wider than the room shrinks (single-line rule).
    const title = textNode(parent, pageLabel(current), titleX, y, titleRoom, {
      size: Math.min(30, 25 * scale()), align: 'center', weight: '850', wrap: false,
    });
    title.y = y + (height - title.height) / 2;
    const menu = hasWorld ? navigationMenuButton(parent, x + w, y + 12) : undefined;
    if (developmentToolsEnabled && current === '设置' && content && !waiting && !status?.busy && !modal && !pendingModal) {
      const titleHit = inkGraphics();
      parent.addChild(titleHit);
      titleHit.label = 'development-settings-title';
      const hitWidth = Math.max(48, title.width + 8);
      titleHit.eventMode = 'static';
      titleHit.hitArea = new Rectangle(title.x + (title.width - hitWidth) / 2, y + 5, hitWidth, 49);
      titleHit.on('pointertap', handleDevelopmentTitleTap);
      developmentTitleTarget = titleHit;
    }
    return menu;
  }

  function drawFeedback() {
    if (!feedbackLayer) return;
    // Called on build, on new feedback and every frame while feedback is shown or fading out.
    markDirty();
    // Each message is built once per feedback layer; later frames only move and fade it.
    const live = (node, source) => node && node.source === source && !node.layer.destroyed &&
      node.layer.parent === feedbackLayer;
    const drop = (node) => {
      if (node && !node.layer.destroyed) node.layer.destroy({ children: true });
      node?.gradient?.destroy();
    };
    const now = performance.now();
    if (notices && notices.expires > now) {
      if (!live(noticeNode, notices)) {
        drop(noticeNode);
        const layer = new Container();
        layer.eventMode = 'passive';
        // The toast stays beneath a floating label, as when both were direct children.
        feedbackLayer.addChildAt(layer, 0);
        const source = notices;
        const inset = layout.inset.top;
        const width = frame.width - 28;
        const top = inset + 69;
        const size = 15 * Math.min(1.45, scale());
        let bubble;
        let contentHeight;
        if (source.message && typeof source.message === 'object') {
          // Reward toasts: leading text, then each group's label (「订单奖励」「任务奖励」) and icon + amount items.
          const { text, rewards } = source.message;
          bubble = layer.addChild(new Container());
          bubble.eventMode = 'none';
          const entries = [...(text ? [{ text: text + ' ·' }] : []), ...rewards.flatMap((group, index) =>
            [{ text: (index ? '· ' : '') + group.label }, ...group.items])];
          contentHeight = rewardFlow(bubble, entries, 23, 0, width - 66,
            { size, color: palette.cream, align: 'center', trackViewport: false });
        } else {
          bubble = textNode(layer, source.message, 23, top, width - 66,
            { size, color: palette.cream, align: 'center' });
          contentHeight = bubble.height;
        }
        const height = Math.max(48, contentHeight + 15);
        bubble.y = top + (height - contentHeight) / 2;
        const bg = panel(layer, 14, top, width, height, palette.dark, null);
        bg.eventMode = 'none';
        layer.setChildIndex(bg, 0);
        const closeLeft = 14 + width - 48;
        const closeTop = top + (height - 48) / 2;
        const close = layer.addChild(inkGraphics());
        close.eventMode = 'static';
        close.cursor = 'pointer';
        close.label = '关闭提示';
        close.hitArea = new Rectangle(closeLeft, closeTop, 48, 48);
        layer.addChild(inkGraphics().moveTo(closeLeft + 16, closeTop + 16).lineTo(closeLeft + 32, closeTop + 32)
          .moveTo(closeLeft + 32, closeTop + 16).lineTo(closeLeft + 16, closeTop + 32)
          .stroke({ color: 0xffffff, width: 2.5, cap: 'round' })).eventMode = 'none';
        close.on('pointerdown', (event) => event.stopPropagation());
        close.on('pointertap', (event) => {
          event.stopPropagation();
          if (notices !== source) return;
          notices = undefined;
          drawFeedback();
        });
        noticeNode = { source, layer };
      }
    } else {
      notices = undefined;
      drop(noticeNode);
      noticeNode = undefined;
    }
    // Centered floats hold fully opaque for 1000 ms, then fade over 500 ms. Floats above the press
    // fade while rising; touch ones stay a bit longer than mouse ones. Placement is fixed on the
    // first frame, before which the float has not ended.
    const floatHold = 1000;
    const floatFade = 500;
    const floatDuration = (source) => source.placement === 'middle' ? floatHold + floatFade :
      source.touch ? 900 : 650;
    const age = floating ? now - floating.started : 0;
    if (!floating || (floating.placement !== undefined && age >= floatDuration(floating))) {
      floating = undefined;
      drop(floatNode);
      floatNode = undefined;
      return;
    }
    const w = Math.min(210, frame.width - 24);
    const rise = 25;
    if (!live(floatNode, floating)) {
      drop(floatNode);
      const label = textNode(feedbackLayer, floating.message, 0, 0, w, { size: 17, align: 'center', color: palette.cream, weight: '800' });
      label.style.fill = floating.tone === 'danger' ? palette.red : palette.ink;
      label.style.stroke = { color: palette.cream, width: 4, join: 'round' };
      floatNode = { source: floating, layer: label, shift: label.x, textHeight: label.height };
      if (floating.placement === undefined) {
        // Middle text area: the label's box over its whole rise, widened by `floatMargin` on every side.
        const top = (frame.height - label.height) / 2;
        const at = floating.at;
        const covered = at && Math.abs(at.x - frame.width / 2) <= w / 2 + floatMargin &&
          at.y >= top - rise - floatMargin && at.y <= top + label.height + floatMargin;
        floating.placement = covered ? 'press' : 'middle';
      }
      if (floating.placement === 'middle') {
        // Centered floats sit on a dark band that fades out toward both canvas edges; band and text
        // share one container, built once here, so later frames only fade it.
        label.style.fill = floating.tone === 'danger' ? 0xff8a78 : palette.cream;
        label.style.stroke = { color: 0x111111, width: 4, join: 'round' };
        const padY = 10;
        const layer = new Container();
        layer.eventMode = 'none';
        feedbackLayer.addChild(layer);
        // Solid black under the text (its measured width plus 16 px on each side); only the rest
        // fades to clear at the canvas edges, with at least 4% of the width left to fade per side.
        const solidHalf = label.width / 2 + 16;
        const fadeEnd = clamp(0.5 - solidHalf / frame.width, 0.04, 0.5);
        const gradient = new FillGradient({
          type: 'linear', start: { x: 0, y: 0 }, end: { x: 1, y: 0 }, textureSpace: 'local',
          colorStops: [
            { offset: 0, color: 'rgba(0,0,0,0)' },
            { offset: fadeEnd, color: 'rgba(0,0,0,0.62)' },
            { offset: 1 - fadeEnd, color: 'rgba(0,0,0,0.62)' },
            { offset: 1, color: 'rgba(0,0,0,0)' },
          ],
        });
        const band = layer.addChild(new Graphics().rect(0, 0, frame.width, floatNode.textHeight + padY * 2).fill(gradient));
        band.eventMode = 'none';
        label.position.set((frame.width - w) / 2 + floatNode.shift, padY);
        layer.addChild(label);
        floatNode = { source: floating, layer, gradient, textHeight: floatNode.textHeight, padY };
      }
    }
    if (floating.placement === 'press') {
      // A finger covers the pressed spot, so touch floats start well above it; mouse floats start
      // just above the cursor instead of on top of it.
      const elapsed = Math.min(1, age / floatDuration(floating));
      floatNode.layer.alpha = 1 - elapsed;
      const lift = floating.touch ? 70 : 36;
      const y = clamp(floating.at.y - lift - elapsed * rise, 24, frame.height - 40);
      const x = clamp(floating.at.x - w / 2, 10, frame.width - w - 10);
      floatNode.layer.position.set(x + floatNode.shift, y);
    } else {
      // Centered floats stay in place, hold, then only fade out.
      floatNode.layer.position.set(0, (frame.height - floatNode.textHeight) / 2 - floatNode.padY);
      floatNode.layer.alpha = 1 - clamp((age - floatHold) / floatFade, 0, 1);
    }
  }

  function bareEstatePage() {
    return current === homePage && !modal && !pendingModal && !navigationMenu;
  }

  function redraw() {
    if (!layout || building) return;
    // The history event restores the map and paints it once after backTo().
    if (bareEstatePage() && navigation?.returning) return;
    if (treeGesture || (pressedPointer !== null && !sliderDrag)) {
      needsRender = true;
      markDirty();
      syncPlotVisibility?.();
      return;
    }
    needsRender = false;
    building = true;
    markDirty();
    // A throwing page must not leave `building` set, or every later redraw would be skipped.
    try { build(); }
    catch (error) { destroyEstateArea(); flushRetainedAnimations(); throw error; }
    finally { building = false; }
    drawn = { layout, world, status, epoch: progressTiming?.epoch,
      homeKey: current === homePage && world && !status?.busy ? homeViewKey(world) : undefined };
    if (pendingModal) {
      const next = pendingModal;
      pendingModal = undefined;
      activateDialog(next);
      recordRoute();
      requestRender();
    } else rememberContext();
    // Visible cards adopt their parked animations here; the rest unload as before.
    syncPlotVisibility?.();
    flushRetainedAnimations();
    trimImages();
  }

  function cachedResearchReadyTabs(world) {
    const { accountSeed, basicResearchPoints, coins, researchPoints, unlocked, inventory, tech } = world;
    // Committed and projected worlds expose these inputs as read-only snapshots.
    const inputs = { accountSeed, basicResearchPoints, coins, researchPoints, unlocked, inventory, tech };
    if (!sameState(lastResearchReady?.inputs, inputs)) {
      lastResearchReady = { inputs, tabs: researchReadyTabs(world) };
    }
    return lastResearchReady.tabs;
  }

  function estateManagerGenders(world) {
    return Object.fromEntries(humanManagerIds.map((role) => [role, managerStatus(world, role)?.gender]));
  }

  // Every value the estate map and its HUD read from `world` (build's home branch). Production
  // completions change inventory and statistics but none of these, so they keep the drawn map.
  function homeViewKey(world) {
    return {
      waiting: Boolean(waiting),
      coins: world.coins,
      capsules: world.capsules ?? 0n,
      researchReady: !waiting && cachedResearchReadyTabs(world).size > 0,
      claims: Object.keys(managerPages).filter((page) => pageHasManagerReturn(world, page)),
      ordersReady: hasDeliverableOrder(world),
      merchantReady: merchantEntryIndicator(world),
      guideTaskId: activeGuideTask(world)?.id,
      merchantCart: merchantCartWaiting(world),
      locale: getLocale(),
      merchantUnlocked: expeditionStatus(world).unlocked,
      managerGenders: estateManagerGenders(world),
    };
  }

  function build() {
    const { x, y, width, height, scale: zoom, inset } = layout;
    frame.width = width / zoom;
    frame.height = height / zoom;
    root.position.set(x, y);
    root.scale.set(zoom);
    root.eventMode = offlineOpening ? 'none' : 'static';
    root.hitArea = new Rectangle(0, 0, frame.width, frame.height);
    clip.clear().rect(x, y, width, height).fill(0xffffff);
    progressBars.clear();
    countdowns.clear();
    yieldWatch.clear();
    yieldNodes.clear();
    updateDialogSampleProgress = undefined;
    managerSpeechMount = undefined;
    managerCardSpeech?.pause();
    managerCardSpeech = undefined;
    managerCardSpeechMount = undefined;
    for (const { speech } of managerExtraCardReplies) speech.pause();
    managerExtraCardReplies.length = 0;
    managerBannerMount = undefined;
    visibleWeatherImages.clear();
    managerPortraitMounts = new Map();
    for (const plot of [...activePlots]) parkPlot(plot);
    syncPlotVisibility = undefined;
    modalCover = undefined;
    visiblePlotIds.clear();
    imagesInUse = new Set();
    const isHome = current === homePage;
    const hasWorld = world && (!status?.busy || Boolean(offlineOpening));
    const showEstate = hasWorld && isHome;
    const estateGeometry = { width: frame.width, height: frame.height, insetTop: inset.top, renderScale: zoom };
    if (!world || (!showEstate && retainedEstate && !sameState(retainedEstate.geometry, estateGeometry))) {
      destroyEstateArea();
    } else if (retainedEstate) {
      // Keep the retained body and its mask out of the page's normal teardown.
      retainedEstate.body.removeFromParent();
      retainedEstate.mask.removeFromParent();
      if (!showEstate) {
        estateMap?.suspend();
        estateMap = undefined;
      }
    }
    for (const child of root.removeChildren()) child.destroy({ children: true });
    controls = [];
    guideTrees = [];
    scrollTarget = undefined;
    if (developmentToolsEnabled) developmentTitleTarget = undefined;
    panel(root, 0, 0, frame.width, frame.height, palette.paper, null, 0);
    const margin = frame.width > 550 ? (frame.width - 520) / 2 : 8;
    const left = Math.max(margin, inset.left + 6);
    const w = Math.max(80, frame.width - left - Math.max(margin, inset.right + 6));
    if (!hasWorld) resetManagerSpeech();
    if (navigationMenu && (!hasWorld || waiting)) {
      navigationMenu = undefined;
      focusIndex = -1;
    }
    const hasClaimableReturn = Boolean(hasWorld && (isHome || navigationMenu) &&
      managerIds.some((role) => managerStatus(world, role)?.claim));
    let menu = isHome ? undefined : topBar(root, world, left, inset.top, w, hasWorld);
    const readyTabs = hasWorld && !waiting && (isHome || current === '研究')
      ? cachedResearchReadyTabs(world) : noResearchReadyTabs;
    const top = inset.top + 59;
    const bottom = frame.height - inset.bottom - 5;
    if (showEstate) {
      const hud = new Container();
      menu = homeHud(hud, world, inset);
      estateArea(root, estateGeometry, readyTabs.size > 0, hasClaimableReturn);
      root.addChild(hud);
    } else if (hasWorld) {
      const drawPage = current === '研究' ? (ui) => renderResearch(ui, readyTabs) : pages[current];
      const manager = managerPages[current];
      const draw = manager ? (ui) => {
        renderManager(ui, manager, readyTabs.has('品质'), current);
        drawPage(ui);
      } : drawPage;
      scrollArea(root, left, top, w, Math.max(40, bottom - top), locals[current], draw,
        Math.max(0, Math.min(left, frame.width - left - w)));
    } else {
      const ui = layoutUI(root, left, top + 20, w, {}, Math.max(40, bottom - top));
      ui.heading(status?.title ?? t('hud.recovery.preparing'));
      if (status?.message) ui.text(status.message);
      if (status?.recoverable) {
        if (status.confirmRestore) {
          if (status.recovery) {
            const time = new Intl.DateTimeFormat(getLocale(), { dateStyle: 'medium', timeStyle: 'short' })
              .format(status.recovery.wallAnchorMs);
            ui.row(t('hud.recovery.backupTime'), time);
          }
          ui.buttons([
            { label: t('common.back'), onClick: () => { status.confirmRestore = false; redraw(); } },
            { label: t('hud.recovery.confirmRestore'), onClick: restore, tone: 'gold' },
          ]);
        } else ui.button(t('hud.recovery.restore'), () => {
          status.confirmRestore = true;
          status.confirmReplace = false;
          redraw();
        }, { tone: 'gold' });
      }
      if (status?.retry) ui.button(t('hud.recovery.retry'), status.retry, { tone: 'gold' });
      const removing = Boolean(status?.unsupportedSave);
      if (status?.replaceable || removing) {
        if (status.confirmReplace) {
          ui.text(removing ? t('hud.recovery.deleteWarning') : t('hud.recovery.replaceWarning'));
          ui.buttons([
            { label: t('common.cancel'), disabled: status.replacing, onClick: () => { status.confirmReplace = false; redraw(); } },
            { label: removing ? t('hud.recovery.confirmDelete') : t('hud.recovery.confirmReplace'), disabled: status.replacing, onClick: replace, tone: 'danger' },
          ]);
        } else ui.button(removing ? t('hud.recovery.delete') : t('hud.recovery.replace'), () => {
          status.confirmReplace = true;
          status.confirmRestore = false;
          redraw();
        });
      }
    }

    if (navigationMenu && menu) drawNavigationMenu(root, menu, hasClaimableReturn);
    // A map wish talk stays shown under the gift dialog it opened: drawn before the dialog, whose
    // shade then takes every tap; the dialog's controls replace the talk's.
    onboardingUnderModal = Boolean(modal && hasWorld && isHome && taskTalk?.wish && taskTalk.page === homePage);
    if (onboardingUnderModal) {
      onboardingMount = undefined;
      drawOnboarding();
      onboardingUnderModal = Boolean(onboardingMount);
    }
    if (modal && hasWorld) {
      controls = [];
      guideTrees = [];
      const sheetBottom = frame.height - inset.bottom - 7;
      const shade = inkGraphics().rect(0, 0, frame.width, frame.height)
        .fill({ color: palette.dark, alpha: modal.variant === 'warehouse-sale' ? 0.36 : 0.64 });
      shade.eventMode = 'static';
      root.addChild(shade);
      const variant = modal.variant;
      const minimum = variant === 'warehouse-sale' ? 358 : variant === 'facility-upgrade' ? 475 : 250;
      const ratio = variant === 'warehouse-sale' ? 0.48 : variant === 'facility-upgrade' ? 0.57 : 0.77;
      const boxHeight = Math.min(Math.max(modal.minHeight ?? minimum, frame.height * ratio), sheetBottom - inset.top - 14,
        modal.maxHeight ?? Infinity);
      const boxY = modal.center ? (frame.height - boxHeight) / 2 : sheetBottom - boxHeight;
      const fullSheet = variant === 'warehouse-sale' || variant === 'facility-upgrade';
      const boxLeft = fullSheet ? inset.left + 2 : left;
      const boxWidth = fullSheet ? frame.width - boxLeft - inset.right - 2 : w;
      panel(root, boxLeft, boxY, boxWidth, boxHeight, palette.card, palette.border, 12);
      modalCover = { left: boxLeft, top: boxY, right: boxLeft + boxWidth, bottom: boxY + boxHeight };
      if (fullSheet) panel(root, boxLeft + 4, boxY + 4, boxWidth - 8, boxHeight - 8, palette.card, palette.line, 9);
      const headerHeight = Math.max(56, Math.ceil(26 * Math.min(scale(), 1.45) * 1.36) + 14);
      panel(root, boxLeft + 1, boxY + 1, boxWidth - 2, headerHeight, palette.green, null, 11);
      panel(root, boxLeft + 1, boxY + headerHeight - 12, boxWidth - 2, 13, palette.green, null, 0);
      const titleRoom = Math.max(1, boxWidth - 112);
      // A title may be a function so it follows a language change while the dialog stays open.
      // One line; a title wider than the room shrinks (single-line rule).
      const title = textNode(root, typeof modal.title === 'function' ? modal.title() : modal.title, boxLeft + 56, boxY, titleRoom, {
        size: 26 * Math.min(scale(), 1.45), align: 'center', color: palette.cream, weight: '800', wrap: false,
      });
      title.y = boxY + (headerHeight - title.height) / 2;
      buttonAt(root, boxLeft + boxWidth - 49, boxY + (headerHeight - 44) / 2, 44, 44,
        t('common.close'), closeDialog, { iconOnly: 'close' });
      const pad = 10;
      scrollArea(root, left + pad, boxY + headerHeight + 8, w - pad * 2,
        Math.max(1, boxHeight - headerHeight - 16), modal, modal.draw,
        fullSheet ? Math.max(0, left + pad - boxLeft) : pad, { captureFooter: true, backdrop: palette.card });
    }
    if (!onboardingUnderModal) {
      onboardingMount = undefined;
      if (hasWorld) drawOnboarding();
    }
    feedbackLayer = new Container();
    feedbackLayer.eventMode = 'passive';
    root.addChild(feedbackLayer);
    drawFeedback();
  }

  function beginDrag(event, thumb = false) {
    if (openingBlocked() || onboardingShown() || !scrollTarget?.max || !event.isPrimary || event.button !== 0) return;
    const p = root.toLocal(event.global);
    if (p.x < scrollTarget.x || p.x > scrollTarget.right ||
        p.y < scrollTarget.y || p.y > scrollTarget.y + scrollTarget.height) return;
    coast = null;
    blockTap = false;
    drag = { pointerId: event.pointerId, y: p.y, at: scrollTarget.state.scroll, thumb,
      lastScroll: scrollTarget.state.scroll, lastTime: performance.now(), velocity: 0 };
    scrollActivity = drag.lastTime;
  }
  // Capture phase: children that stop propagation still report the input type.
  root.addEventListener('pointerdown', (event) => { lastPressTouch = event.pointerType !== 'mouse'; }, { capture: true });
  root.on('pointerdown', (event) => {
    if (developmentToolsEnabled && event.target !== developmentTitleTarget) settingsTitleClicks = 0;
    coast = null;
    beginDrag(event);
  });
  root.on('globalpointermove', (event) => {
    if (offlineOpening) return;
    if (sliderDrag) { sliderDrag(event); return; }
    if (!drag || event.pointerId !== drag.pointerId || !scrollTarget) return;
    const distance = root.toLocal(event.global).y - drag.y;
    if (Math.abs(distance) > (drag.thumb ? 0 : 7)) blockTap = true;
    if (!blockTap) return;
    const ratio = drag.thumb ? scrollTarget.max / scrollTarget.thumbRange : -1;
    changeScroll(drag.at + distance * ratio);
    const now = performance.now();
    const position = scrollTarget.state.scroll;
    const instantaneous = (position - drag.lastScroll) / Math.max(10, now - drag.lastTime);
    drag.velocity = clamp(drag.velocity * 0.28 + instantaneous * 0.72, -2.6, 2.6);
    drag.lastScroll = position;
    drag.lastTime = now;
  });
  function endPointer(event, cancelled = false) {
    const activePointer = sliderDrag ?? drag;
    if (event && activePointer && event.pointerId !== activePointer.pointerId) return;
    const wasDragging = Boolean(drag || sliderDrag);
    const mapDrag = drag && !sliderDrag && bareEstatePage() && scrollTarget?.state === locals[homePage];
    // A content drag that moved past the tap threshold changed only the scroll offset, which
    // changeScroll already applied in place (as wheel scrolling does), and blockTap kept every tap
    // handler from running. With no deferred rebuild pending it needs a repaint, not a rebuild.
    // Plain taps (no movement) and scrollbar-thumb drags keep the rebuild.
    const scrollOnly = drag && !sliderDrag && !drag.thumb && blockTap && !needsRender;
    const finishSlider = cancelled && sliderDrag?.cancel ? sliderDrag.cancel : sliderDrag?.commit;
    const now = performance.now();
    if (drag && blockTap && !drag.thumb && !cancelled &&
        now - drag.lastTime < 95 && Math.abs(drag.velocity) > 0.06 && scrollTarget) {
      coast = { state: scrollTarget.state, velocity: drag.velocity, lastTime: now };
    }
    drag = null;
    sliderDrag = null;
    finishSlider?.();
    if (blockTap) setTimeout(() => { blockTap = false; }, 0);
    if (mapDrag || scrollOnly) markDirty();
    else if (wasDragging) requestRender();
  }
  root.on('pointerup', (event) => endPointer(event));
  root.on('pointerupoutside', (event) => endPointer(event));
  root.on('pointercancel', (event) => endPointer(event, true));
  app.canvas.addEventListener('pointerdown', (event) => {
    if (openingBlocked()) return;
    if (event.isPrimary && event.button === 0) pressedPointer = event.pointerId;
  }, { capture: true });
  function releasePointer(event) {
    if (event.pointerId !== pressedPointer) return;
    pressedPointer = null;
    endPointer(event, event.type === 'pointercancel');
    if (needsRender) requestRender();
  }
  window.addEventListener('pointerup', releasePointer);
  window.addEventListener('pointercancel', releasePointer);
  window.addEventListener('blur', () => {
    pressedPointer = null;
    treeGesture = false;
    coast = null;
    endPointer(undefined, true);
    if (needsRender) requestRender();
  });
  let scrollWheelEvent;
  root.on('wheel', (event) => {
    if (openingBlocked()) return;
    if (onboardingShown()) { scrollWheelEvent = event.nativeEvent; return; }
    if (!scrollTarget) return;
    if (navigationMenu) scrollWheelEvent = event.nativeEvent;
    const p = root.toLocal(event.global);
    if (p.x < scrollTarget.x || p.x > scrollTarget.right ||
        p.y < scrollTarget.y || p.y > scrollTarget.y + scrollTarget.height) return;
    coast = null;
    const unit = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? scrollTarget.height : 1;
    changeScroll(scrollTarget.state.scroll + event.deltaY * unit / layout.scale);
    scrollWheelEvent = event.nativeEvent;
  });
  // Pixi handles wheel in a passive capture listener; cancel only the event it consumed.
  function preventScrollWheel(event) {
    if (event !== scrollWheelEvent) return;
    scrollWheelEvent = undefined;
    event.preventDefault();
  }
  const wheelCanvas = app.canvas;
  const restoreEstateOutput = () => retainedEstate?.map?.invalidateLiveScenes();
  wheelCanvas.addEventListener('webglcontextrestored', restoreEstateOutput);
  wheelCanvas.addEventListener('wheel', preventScrollWheel, { passive: false });
  root.on('destroyed', () => {
    if (developmentToolsEnabled) {
      developmentPanelRequest = undefined;
      estateDevelopmentPanel?.destroy();
      estateDevelopmentPanel = undefined;
    }
    destroyEstateArea();
    wheelCanvas.removeEventListener('wheel', preventScrollWheel);
    wheelCanvas.removeEventListener('webglcontextrestored', restoreEstateOutput);
    scrollWheelEvent = undefined;
  });

  // Window capture runs before Pixi's canvas/document listeners and the canvas keydown handler.
  // Only activation-triggering input counts: mouse pointerdown, other pointerup, non-Escape keydown.
  function addPendingDirectLinkParents(event) {
    if (developmentToolsEnabled && estateDevelopmentPanel?.isOpen) return;
    if (offlineOpening || !directLinkParentsPending || event.target !== app.canvas) return;
    if (event.type === 'keydown' ? event.key === 'Escape'
      : (event.pointerType === 'mouse') !== (event.type === 'pointerdown')) return;
    const pending = directLinkParentsPending;
    directLinkParentsPending = undefined;
    if (navigation?.active === pending && !navigation.returning && pageParent) addDirectLinkParents();
  }
  for (const type of ['pointerdown', 'pointerup', 'keydown']) {
    window.addEventListener(type, addPendingDirectLinkParents, { capture: true });
  }

  app.canvas.addEventListener('keydown', (event) => {
    if (developmentToolsEnabled) {
      if (estateDevelopmentPanel?.isOpen) return;
      if (developmentPanelRequest && event.key === 'Escape') {
        event.preventDefault();
        closeEstateDevelopmentPanel();
        return;
      }
    }
    if (offlineOpening) { event.preventDefault(); return; }
    if (openingScreen?.blocking) {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openingScreen.retryFailed(); }
      return;
    }
    if (onboardingShown()) {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onboardingTap(); }
      else if (event.key === 'Tab' || event.key === 'Escape') event.preventDefault();
      return;
    }
    if (modal?.onKeyDown?.(event)) { event.preventDefault(); return; }
    if (event.key === 'Escape') { event.preventDefault(); back(); return; }
    if (!controls.length) return;
    const activeFocus = navigationMenu?.focusIndex ?? focusIndex;
    if (event.key === 'Tab') {
      event.preventDefault();
      const nextFocus = activeFocus < 0 ? (event.shiftKey ? controls.length - 1 : 0)
        : (activeFocus + (event.shiftKey ? -1 : 1) + controls.length) % controls.length;
      if (navigationMenu) navigationMenu.focusIndex = nextFocus;
      else focusIndex = nextFocus;
      const target = controls[nextFocus];
      if (scrollTarget) {
        let container = target.parent;
        while (container && container !== scrollTarget.body) container = container.parent;
        if (container) {
          const y = scrollTarget.body.toLocal(target.parent.toGlobal({ x: target.x, y: target.y })).y;
          changeScroll(y - Math.max(12, scrollTarget.height / 3));
        }
      }
      redraw();
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      controls[activeFocus]?.run();
    } else if (controls[activeFocus]?.key?.(event.key)) event.preventDefault();
  });
  app.canvas.addEventListener('paste', (event) => {
    if (openingBlocked()) return;
    // A telling over a dialog owns input like its keys: the dialog's entry stays as it was.
    if (onboardingShown()) { event.preventDefault(); return; }
    if (modal?.onPaste?.(event)) { event.preventDefault(); return; }
    if (!modal?.onImportText || waiting) return;
    event.preventDefault();
    const text = event.clipboardData?.getData('text/plain');
    if (text) Promise.resolve(modal.onImportText(text)).catch(() => toast(t('hud.import.unreadableText')));
  });
  app.canvas.addEventListener('dragover', (event) => {
    if (offlineOpening || modal?.onImportText || modal?.onImportFile) event.preventDefault();
  });
  app.canvas.addEventListener('drop', async (event) => {
    if (offlineOpening) { event.preventDefault(); return; }
    if (openingScreen?.blocking) return;
    const shown = modal;
    if (!shown?.onImportText && !shown?.onImportFile) return;
    event.preventDefault();
    if (waiting) return;
    const files = event.dataTransfer?.files;
    if (files?.length !== 1 || !/\.json$/i.test(files[0].name)) {
      toast(t('hud.import.dropJson'));
      return;
    }
    try {
      if (shown.onImportFile) await shown.onImportFile(files[0]);
      else {
        const text = typeof saveManagement.readImportFile === 'function'
          ? await saveAction('readImportFile', files[0]) : await files[0].text();
        if (modal === shown && !waiting) await shown.onImportText(text);
      }
    } catch (error) { toast(error?.userMessage || t('hud.import.unreadableFile')); }
  });
  document.addEventListener?.('visibilitychange', () => {
    markDirty();
    pauseManagerSpeech();
    syncPlotVisibility?.();
    // Browsers may suspend the ticker while hidden, so reset at the visibility
    // event as well as inactive ticks instead of counting any background gap.
    estateMap?.pauseAnimations();
    estateWeatherSession.pause();
  });
  // Input, focus, viewport and context events may change what is shown (hover, gestures in the
  // research tree, sliders, text entry); each marks the next frame dirty.
  for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'pointerleave', 'wheel',
    'keydown', 'keyup', 'paste', 'drop', 'dragover', 'focus', 'blur', 'webglcontextrestored']) {
    app.canvas.addEventListener(type, markDirty, { passive: true, capture: true });
  }
  for (const type of ['pointerup', 'pointercancel', 'blur', 'focus', 'resize', 'pageshow']) {
    window.addEventListener(type, markDirty, { passive: true });
  }
  window.visualViewport?.addEventListener('resize', markDirty, { passive: true });
  // A language change redraws every page in place: row shapes measured in the old language are
  // dropped and the estate map remounts its signs (estateArea compares the locale). Game state,
  // routes and open dialogs stay as they are.
  onLocaleChange(() => {
    virtualRowShapes.clear();
    // A map chat line was picked in the old language; it closes instead of showing it.
    if (taskTalk?.mapChat) taskTalk = undefined;
    redraw();
  });
  // Pixi tracks drags that leave the canvas through document-level pointer moves.
  document.addEventListener?.('pointermove', markDirty, { passive: true, capture: true });
  app.ticker.add(() => {
    if (notices || floating) drawFeedback();
    const now = performance.now();
    if (!openingScreen.complete) {
      // The first viewport's models finish loading first; a failed one is a failed opening
      // task, which keeps the screen up with its retry button.
      const estateSettled = !estateMap || estateMap.openingReady;
      openingScreen.update(now, estateSettled && !needsRender && !pendingRender && !building);
    }
    offlineOpening?.update(now, !needsRender && !pendingRender && !building);
    const gameShown = openingScreen.complete && !offlineOpening;
    const weatherMapActive = Boolean(estateMap && !document.hidden && !modal && !pendingModal &&
      gameShown && !status?.busy);
    estateWeatherSession.update(now, !document.hidden && gameShown, weatherMapActive);
    if (!document.hidden && world && !status?.busy) {
      const previousVariant = sceneVariant;
      syncSceneTime(now);
      if (sceneVariant !== previousVariant) syncPlotVisibility?.();
      for (const update of visibleWeatherImages) update(now);
    }
    audio.setRain?.(current === homePage && world && !status?.busy && gameShown && !document.hidden
      ? estateWeatherSession.rain : 0);
    if (onboardingMount) {
      // An explanation's manager starts rising only after the visible banner manager has sunk;
      // until then its telling stays in the not-yet-risen 'enter' state, where taps are ignored.
      const bannerSinking = taskTalk && current === taskTalk.page && bannerFade < bannerFadeTarget;
      if (!gameShown || document.hidden || status?.busy || bannerSinking) {
        onboardingMount.pause();
      } else {
        const onboardingUpdate = onboardingMount.update(now);
        if (onboardingUpdate?.audible) audio.typeDialogue?.();
        if (onboardingUpdate?.finished) onboardingFinished();
      }
    }
    if (bannerFade !== bannerFadeTarget) {
      const step = lastBannerFadeAt === undefined ? 0 : Math.max(0, now - lastBannerFadeAt) / 200;
      lastBannerFadeAt = now;
      bannerFade = bannerFadeTarget > bannerFade ? Math.min(bannerFadeTarget, bannerFade + step)
        : Math.max(bannerFadeTarget, bannerFade - step);
      applyTaskBannerFade();
      markDirty();
    } else {
      lastBannerFadeAt = undefined;
      // Fully back with no telling left: the banner draws as usual from the next build on.
      if (bannerPage !== undefined && bannerFade === 0 && !taskTalk && intro?.stage !== 'taskPage') bannerPage = undefined;
    }
    // An explanation, or the introduction's task-page telling, pauses the task banner's typing;
    // it continues from there afterwards.
    const speechVisible = !openingBlocked() && managerSpeechMount?.visible() && !document.hidden && !status?.busy &&
      !navigationMenu && !taskTalk && !(intro?.stage === 'taskPage' && current === '任务');
    if (!speechVisible && managerSpeechWasVisible) pauseManagerSpeech();
    managerSpeechWasVisible = speechVisible;
    const speechUpdate = managerSpeech?.update(now, speechVisible);
    if (speechUpdate?.changed) managerSpeechMount?.startLine();
    else if (speechUpdate) managerSpeechMount?.reveal();
    if (speechUpdate?.audible) audio.typeDialogue?.();
    const cardVisible = !openingBlocked() && managerCardSpeechMount?.visible() && !document.hidden && !status?.busy &&
      !navigationMenu;
    const cardSpeechUpdate = managerCardSpeech?.update(now, cardVisible);
    if (cardSpeechUpdate?.changed) managerCardSpeechMount?.startLine();
    else if (cardSpeechUpdate) managerCardSpeechMount?.reveal();
    // Backwards: a finished reply removes its own entry while the loop runs.
    for (let index = managerExtraCardReplies.length - 1; index >= 0; index -= 1) {
      const { speech, mount } = managerExtraCardReplies[index];
      const extraUpdate = speech.update(now, !openingBlocked() && mount.visible() && !document.hidden &&
        !status?.busy && !navigationMenu);
      if (extraUpdate?.changed) mount.startLine();
      else if (extraUpdate) mount.reveal();
    }
    const clock = world && !status?.busy && !document.hidden ? updateBatchDisplays(now) : undefined;
    if (yieldNodes.size && !document.hidden) {
      for (const update of yieldNodes) if (!update(now)) yieldNodes.delete(update);
    }
    if (sampleDialog(now)) requestRender();
    if (clock !== undefined) updateDialogSampleProgress?.(now);
    if (coast) {
      if (scrollTarget?.state !== coast.state) coast = null;
      else {
        const elapsed = Math.min(40, now - coast.lastTime);
        coast.lastTime = now;
        const next = scrollTarget.state.scroll + coast.velocity * elapsed;
        changeScroll(next);
        coast.velocity *= Math.exp(-elapsed / 165);
        if (next <= 0 || next >= scrollTarget.max || Math.abs(coast.velocity) < 0.03) coast = null;
      }
    }
    // Plots left mounted behind an open dialog keep playing; observePlots unloads the ones its sheet covers.
    if (activePlots.size && world && !document.hidden && !status?.busy) {
      const animationFrame = { clock: clock ?? progressClock(now), now };
      let animated = false;
      for (const plot of activePlots) {
        if (plot.updateWeather?.(now)) animated = true;
        if (plot.animation.update(animationFrame) !== false && plot.holder.visible) animated = true;
      }
      if (animated) markDirty();
    }
    if (estateMap) {
      const mapActive = !document.hidden && !modal && !pendingModal;
      const atmosphereActive = mapActive && gameShown && !status?.busy;
      if (estateMap.update(now, atmosphereActive, mapActive)) markDirty();
    }
    if (coast) markDirty();
    updateScrollThumb(now);
  });
  // The stage renders only on dirty frames (R6): Pixi's per-tick render is replaced by this
  // LOW-priority listener, which runs after every NORMAL update in the same tick (including
  // the game's own paint), so a change made in a frame is rendered in that frame. The frame
  // rate itself is unchanged while anything moves; idle frames render at most once a second.
  if (typeof app.render === 'function' && typeof app.ticker.remove === 'function') {
    app.ticker.remove(app.render, app);
    app.ticker.add(() => {
      const now = performance.now();
      if (!frameDirty && now - lastRenderAt < idleRenderMs) return;
      frameDirty = false;
      lastRenderAt = now;
      estateMap?.renderLiveScenes();
      app.render();
      openingScreen.afterRender();
      offlineOpening?.afterRender();
    }, undefined, UPDATE_PRIORITY.LOW);
  }

  if (navigation) {
    restoreRoute(true);
    const syncRoute = () => {
      if (navigation.active?.hash !== browser.location.hash ||
          browser.history.state?.farmNavigation?.key !== navigation.active?.key) restoreRoute();
    };
    browser.addEventListener('popstate', syncRoute);
    browser.addEventListener('hashchange', syncRoute);
  }

  function resize(nextLayout) {
    const resized = !layout || layout.width !== nextLayout.width || layout.height !== nextLayout.height;
    layout = nextLayout;
    openingScreen.resize(nextLayout);
    offlineOpening?.resize(nextLayout);
    markDirty();
    if (resized) { pressedPointer = null; treeGesture = false; coast = null; endPointer(undefined, true); floating = undefined; }
    // Keep captured pointer targets intact until a drag finishes.
    if (!drag && !sliderDrag) redraw();
  }

  function resetSession() {
    if (developmentToolsEnabled) closeEstateDevelopmentPanel();
    navigationEpoch += 1;
    clearEstateSurprise();
    destroyEstateArea();
    drawn = undefined;
    navigationMenu = undefined;
    pendingModal = undefined;
    activateDialog(undefined);
    pageParent = undefined;
    linkedEntryParent = undefined;
    current = homePage;
    lastResearchReady = undefined;
    for (const page of Object.keys(pages)) locals[page] = { scroll: 0 };
    livestockBatches.clear();
    tinyHarvests.clear();
    fishBatches.clear();
    workshopMotionStates.clear();
    for (const plot of activePlots) unmountPlot(plot);
    flushRetainedAnimations();
    visiblePlotIds.clear();
    progressTiming = undefined;
    progressEpoch = undefined;
    lastProgressClock = undefined;
    resetManagerSpeech();
    if (intro) estateWeatherSession.setSunnyLock(false);
    intro = undefined;
    introChecked = false;
    taskTalk = undefined;
    spotlightRect = undefined;
    bannerFade = bannerFadeTarget = 0;
    bannerPage = undefined;
    pendingPageGuide = undefined;
    taskGuide = undefined;
    taskGuideSpot = undefined;
    managerConversations.clear();
    managerCandidates.clear();
    managerTapTimes.clear();
    progressBars.clear();
    countdowns.clear();
    yieldWatch.clear();
    yieldFloats.clear();
    yieldNodes.clear();
    yieldBase = false;
    coast = null;
    drag = null;
    sliderDrag = null;
    treeGesture = false;
    pressedPointer = null;
    blockTap = false;
    focusIndex = -1;
    floating = undefined;
    notices = undefined;
    point = undefined;
    if (developmentToolsEnabled) settingsTitleClicks = 0;
    // A new history session leaves old browser entries unable to restore stale dialogs.
    directLinkParentsPending = undefined;
    navigation = gameHistory(browser);
    recordRoute(true);
    onNavigate?.(current);
    // The caller paints the replacement world before a new scene is mounted.
    requestRender();
  }

  function isImportingSave() {
    const pending = [modal, pendingModal];
    const visited = new Set();
    while (pending.length) {
      const dialog = pending.pop();
      if (!dialog || visited.has(dialog) || dialog.navigationEpoch !== navigationEpoch) continue;
      visited.add(dialog);
      if (dialog.flow === 'save-import' || dialog.onImportText || dialog.onImportFile) return true;
      pending.push(dialog.parentDialog);
    }
    return false;
  }

  return {
    go, toast, float, dialog: setDialog, close: closeDialog, dismiss: dismissDialog, resize, resetSession, isImportingSave,
    showGameUpdate,
    merchantBatchChanged, hasMerchantRefreshNotice,
    beginOfflineOpening, cancelOfflineOpening,
    get loading() { return openingBlocked(); },
    pauseProgress() {
      // Visibility changes: whatever finishes while hidden or catching up is not replayed.
      yieldBase = false;
      tinyHarvests.clear();
      if (world && progressTiming) progressClock(performance.now());
      progressTiming = undefined;
      pauseManagerSpeech();
    },
    render(nextLayout, nextWorld, nextStatus, nextProgressTiming) {
      // A new world or status may change anything that reads `world` lazily; render this frame.
      markDirty();
      if (developmentToolsEnabled && (!nextWorld || nextStatus?.busy)) closeEstateDevelopmentPanel();
      if (nextWorld?.estateSurprise?.day !== world?.estateSurprise?.day || nextWorld?.introPending) {
        clearEstateSurprise();
      }
      if (nextProgressTiming?.epoch !== undefined && nextProgressTiming.epoch !== progressEpoch) {
        progressEpoch = nextProgressTiming.epoch;
        lastProgressClock = undefined;
      }
      if (nextWorld?.completedRuns !== world?.completedRuns || nextWorld?.clockMs < world?.clockMs) {
        livestockBatches.clear();
        fishBatches.clear();
        workshopMotionStates.clear();
      }
      syncFishBatches(nextWorld);
      for (const [key, phase] of workshopMotionStates) {
        const station = nextWorld?.stations[phase.kind]?.[phase.index];
        if ((station?.batch?.id ?? station?.recipe) !== phase.id) workshopMotionStates.delete(key);
        else syncWorkshopMotion(phase, station, nextWorld.clockMs);
      }
      // Rebuild only when something a page draws statically may differ. When just the clock
      // moved, countdowns, progress bars and animations follow `world` frame by frame. A new
      // commit (such as the 5-second autosave) whose data equal the drawn world, apart from
      // the clock fields and save revision, needs no rebuild either (S1).
      let structural = !drawn || nextLayout !== layout || drawn.layout !== nextLayout ||
        nextStatus !== drawn.status ||
        nextProgressTiming?.epoch !== drawn.epoch || !sameState(nextWorld, drawn.world, clockOnlyFields) ||
        challengeCooldownActive(nextWorld) !== challengeCooldownActive(drawn.world) ||
        ((current === homePage || current === '行脚商' || current === '出售庄园' || navigationMenu) &&
          expeditionRewardReady(nextWorld) !== expeditionRewardReady(drawn.world)) ||
        // On the order page a falling rush price may make a disabled rush button affordable: rebuild once then.
        (current === '订单中心' && orderRushAffordability(nextWorld) !== orderRushAffordability(drawn.world)) ||
        // A falling caravan rush price may make its disabled button affordable: rebuild once then.
        (current === '行脚商' && expeditionRushAffordability(nextWorld) !== expeditionRushAffordability(drawn.world));
      // The bare estate map draws only `homeViewKey`; dialogs and the menu read more of `world`.
      if (structural && drawn?.homeKey && current === homePage && nextWorld && !nextStatus?.busy &&
          !modal && !pendingModal && !navigationMenu && nextLayout === layout && drawn.layout === nextLayout &&
          nextStatus === drawn.status && nextProgressTiming?.epoch === drawn.epoch &&
          sameState(homeViewKey(nextWorld), drawn.homeKey)) {
        structural = false;
        drawn.world = nextWorld;
      }
      // Yield floats compare two consecutive live worlds of the same session; the first live world
      // after a hidden, busy or offline stretch is only taken as the new base.
      const yieldNow = performance.now();
      const yieldLive = Boolean(nextWorld && nextProgressTiming && !nextStatus?.busy && !document.hidden);
      const continuous = yieldLive && yieldBase && world && nextProgressTiming.epoch === yieldEpoch &&
        nextWorld.completedRuns === world.completedRuns && nextWorld.clockMs >= world.clockMs &&
        yieldNow - yieldCheckedAt < 3000;
      if (!continuous) tinyHarvests.clear();
      syncLivestockBatches(nextWorld, continuous ? yieldNow : undefined);
      if (continuous && nextWorld !== world) detectYields(world, nextWorld);
      yieldBase = yieldLive;
      yieldEpoch = nextProgressTiming?.epoch;
      yieldCheckedAt = yieldNow;
      world = nextWorld;
      status = nextStatus;
      progressTiming = nextProgressTiming;
      if (!introChecked && world && !status?.busy) {
        syncSceneTime(performance.now());
        syncIntro();
        if (intro) structural = true;
      }
      if (world && !status?.busy) openingScreen.setWorld(world);
      openingScreen.pageState(Boolean(world && !status?.busy), !world && status && !status.busy ? status : undefined);
      offlineOpening?.pageState(Boolean(world && !status?.busy));
      // The restored page stays mounted during settlement; rebuild for viewport changes or the committed result.
      if (structural && (!offlineOpening || !status?.busy || nextLayout !== drawn?.layout)) resize(nextLayout);
      if (world && !status?.busy && !document.hidden) updateBatchDisplays(performance.now());
    },
  };
}
