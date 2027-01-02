import { CanvasSource, Container, EventBoundary, FillGradient, Graphics, ImageSource, Rectangle, Sprite, Text, TextStyle, CanvasTextMetrics, Texture, Assets, UPDATE_PRIORITY, updateRenderGroup } from '../gl-ui/index.ts';
import data from '../content/game-data.json' with { type: 'json' };
import { playGuideCandidates, playGuideTarget } from '../game/play-guides.ts';
import { furnishedRoomPieces } from '../game/house-capsules.ts';
import { findCourseHouse, houseCourseNeedsLock, nextHouseCourseStep, type HouseCourseStep } from '../game/house-course.ts';
import { nearestEmptyPlot } from '../game/production-lines.ts';
import { farmDecorKind } from '../game/harbor.ts';
import { decorationUnlocked } from '../game/crop-decorations.ts';
import { countDecorations, decorationAtLimit, decorationQuote } from '../game/decoration-economy.ts';
import { defaultHouseRoofColor, houseLayouts, isHouseKind, resolveHouseRoofColor, type HouseKind, type HouseRoofColorId } from '../game/house-catalog.ts';
import { isEntertainmentKind, type EntertainmentKind } from '../game/entertainment-catalog.ts';
import { mahjongActiveMatch } from '../game/mahjong/index.ts';
import { OLD_MAID_PAIR_KINDS } from '../game/boardgame/old-maid-engine.ts';
import { boardGameActiveMatch } from '../game/boardgame/save.ts';
import { isShopKind, shopDefinitions, shopKinds } from '../game/shop-catalog.ts';
import { getHouseInterior, HOUSE_NAME_MAX_WEIGHT, houseNameWeight, normalizeHouseName, truncateByWeight, type HouseQualification } from '../game/house-interior.ts';
import {
  defaultManorAppearance,
  MANOR_NAME_MAX_WEIGHT,
  manorNameWeight,
  manorOwnerCatalog,
  normalizeManorName,
  sanitizeManorAppearance,
  truncateManorName,
  type ManorOwnerAppearance,
  type ManorProfileInput,
} from '../game/manor-profile.ts';
import { isRoadside } from '../game/parking.ts';
import { managerDailyAffinityCap, managerIds, managerStatus } from '../game/managers.ts';
import { stagedCargo } from '../game/expedition.ts';
import { hasDeliverableOrder } from '../game/orders.ts';
import { capsulesPerMinute, capsuleStep, capsuleStepDurationMs, capsuleUseOffer } from '../game/capsules.ts';
import { planOrderLines } from '../game/order-plan.ts';
import { canSpawnEstateSurprise } from '../game/estate-surprise.ts';
import managerPortraits from '../content/manager-portraits.json' with { type: 'json' };
import { compact } from './numbers.ts';
import { performanceMonitorEnabled } from '../platform/graphics.ts';
import { endFrameWatch, frameTick, frameWork, mark, setDiagnosticSampler, traceFrame, watchFrames } from '../platform/diagnostics.ts';
import { coverArt, onCanvasReveal } from '../platform/canvas-cover.ts';
import type { createPerformanceHud } from './performance-hud.ts';
import { getLocale, loadTextGroup, localeTypography, locales, onLocaleChange, setLocale, t } from '../i18n/index.ts';
import { itemName, itemSubject } from '../i18n/game-text.ts';
import { homeLabel, pageLabel } from '../i18n/nav-text.ts';
import { drawLanguagePicker, languagePickerRows } from './language-picker.ts';
import { createCenterConfirm } from './center-confirm.ts';
import { CENTER_DIALOG_HEADER_H, createCenterDialogFrame, placeCenterDialogLayer } from './center-dialog-frame.ts';
import { createCenterInput } from './center-input.ts';
import { drawnIcons, drawPixelIcon, inkGraphics } from './drawn-icons.ts';
import { drawRaisedButtonFace, RAISED_BUTTON_HIGHLIGHT, RAISED_BUTTON_SHADOW } from './raised-button.ts';
import { createManorOwnerAvatarTexture, manorAppearanceKey } from './manor-owner-2d.ts';
import { createManorProfileModal } from './manor-profile-modal.ts';
import { createRewardNotice } from './reward-notice.ts';
import { gameHistory, pageForRoute, routeForPage } from './navigation.ts';
import { createCloudSaveIndicator, type OccupiedRect } from './cloud-save-indicator.ts';
import { cloudSaveAlert, renderCloudChoice, syncCodeInput } from './cloud-save-page.ts';
import { createEstateClock } from '../harbor/day-cycle.ts';
import type { TownSite } from '../harbor/addresses.ts';
import { getSharedThreeHost, type SharedThreeHost } from '../harbor/shared-renderer.ts';
import { createEstateWeatherSession, isRaining } from '../harbor/weather.ts';
import { inNightShift, mountSceneRain, sceneVariantAt, sceneVariantPath, sceneVariants } from './scene-weather.ts';
import { estateSurpriseAssetPaths } from './estate-surprise.ts';
import { tvAssetPaths } from '../harbor/interior/tv-programs.ts';
import { createLoadingTasks, loadWithDeadline } from './loading-tasks.ts';
import { orientationOf } from './loading-layout.ts';
import { createLoadingScreen, openingAssetPaths } from './loading-screen.ts';
import { openingLogoPathFor } from './opening-logo.ts';
import { assetUrl, normalizeAssetPath, onAssetRetry, reportAssetLoadFailure } from './asset-url.ts';
import {
  renderProduction, renderWorkshop, renderLineOverview, renderLineOverviewBanner, openMappedLine, drawPlotChoices, renderBuildManager, drawVarietyChoices, capsuleDuration,
} from './production-pages.ts';
import miningVisuals from '../content/mining-visuals.json' with { type: 'json' };
import { renderResearch, researchReadyTabs, techArt } from './research-page.ts';
import { mountResearchTree, productionTreeHeight } from './research-tree.ts';
import {
  houseBuyGuideChain, lessonGuideChain, lessonMapStep, lessonPage, lessonRole, lessonTalkKey, lessonTriggerPages, taskGuideChain, taskGuideRole,
} from './task-guide.ts';
import { houseCoursePraiseLines, playGuideAskButtons, playGuideDeclineText, playGuideTalk, playGuideTip } from './play-guide-text.ts';
import { merchantEntryIndicator, renderMerchant } from './merchant-page.ts';
import { expeditionRewardReady, expeditionRushAffordability } from './merchant-expedition.ts';
import { orderRushAffordability, renderOrders } from './order-page.ts';
import { hasCommerceRestockAlert, openShopDetail, renderCommerce, shopRemainingTexts } from './commerce-page.ts';
import { renderEntertainment } from './entertainment-page.ts';
import { houseDisplayName, houseKindIcons, missingHouseFurniture, renderHousing } from './housing-page.ts';
import { managerBackground, managerPages, openManagerGift, renderManager, renderManagerDirectory, renderSaveManager, renderShopManager } from './manager-page.ts';
import { renderStatistics, renderFarmSaleHistory } from './management-records.ts';
import { createManagerSpeechQueue, fitManagerSpeech, managerSpeechReadMs, managerSpeechTypingMs } from './manager-speech.ts';
import { createGuideTip, createOnboardingSpeech, mountOnboardingOverlay } from './onboarding-overlay.ts';
import { estateManagerChatLine, estateManagerWishLine, houseRobotChatLine } from './estate-manager-chat.ts';
import {
  introLines,
  pageExplanation,
  profileWelcomeLines,
  inheritAskLine,
  inheritButtons,
  inheritDoneLine,
  inheritFailureLine,
  robotPostProfileLines,
  robotProfileWelcomeLines,
  taskExplanation,
  taskPageLines,
} from './onboarding-text.ts';
import { managerTaskGuide, managerTutorial } from './manager-help.ts';
import { roboticLine, robotTaskPageLines } from './manager-dialogue.ts';
import {
  achievementsViewKey, catalogCanStepBack, closeCatalogDetail, objectiveIconKeys,
  renderWarehouse, renderCatalog, renderTasks, renderAchievements, renderSettings, renderSaveActions, renderFarmSale, renderManagement,
} from './management-pages.ts';
import type { HouseInteriorController } from './house-interior-ui.ts';
import type { MahjongParlorController } from './mahjong-parlor-ui.ts';
import { mountHelpMark } from './help-mark.ts';
import { drawHouseRoofColorSwatches, HOUSE_ROOF_COLOR_PANEL_HEIGHT, mountMapBottomPanel } from './house-roof-color-panel.ts';

declare const __DEV_TEST_MODE__: boolean;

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
  仓库: renderWarehouse, 订单中心: renderOrders, 行脚商: renderMerchant, 商业: renderCommerce,
  娱乐: renderEntertainment, 房屋: renderHousing, 研究: renderResearch, 经营: renderManagement,
  角色管理: renderManagerDirectory, 成就: renderAchievements, 统计: renderStatistics, 出售庄园历史: renderFarmSaleHistory,
  图鉴: renderCatalog, 任务: renderTasks, 出售庄园: renderFarmSale, 设置: renderSettings,
};
const menuPages = Object.keys(pages);
const menuIcons = {
  [homePage]: 'menu-map', 田地: 'menu-field', 畜牧: 'menu-livestock', 鱼塘: 'menu-fish', 矿洞: 'menu-mine',
  料坊: 'menu-processing', 工房: 'menu-refining', 仓库: 'menu-warehouse', 订单中心: 'menu-orders', 行脚商: 'menu-merchant',
  商业: 'menu-commerce', 娱乐: 'entertainment-hub', 房屋: 'menu-house',
  研究: 'menu-research', 经营: 'menu-operations', 图鉴: 'menu-catalog', 任务: 'menu-tasks',
  角色管理: 'manager-directory', 成就: 'menu-achievements', 统计: 'statistics', 出售庄园历史: 'sale-history',
  出售庄园: 'menu-farm-sale', 设置: 'menu-settings',
};
const estateDestinations = {
  field: '田地', livestock: '畜牧', fish: '鱼塘', mine: '矿洞', processing: '料坊', refining: '工房',
  warehouse: '仓库', orders: '订单中心', research: '研究', operations: '经营', tasks: '任务', merchant: '行脚商',
  commerce: '商业', entertainment: '娱乐', house: '房屋',
};
const noResearchReadyTabs = new Set();
const defaultDialogSampleEveryMs = 3000;
const heroKeys = new Set(['fields', 'livestock', 'fish', 'mining', 'workshop', 'warehouse', 'research',
  'tasks-banner', 'catalog-banner', 'sale-banner', 'settings-banner', 'merchant-banner', 'merchant-waiting']);
// Task card art (management-pages.ts taskArt).
const sceneKeys = new Set(['scene-wheat', 'scene-hen', 'scene-fish', 'scene-L10', 'scene-F10']);
const techIconPaths = new Map(Object.entries(techArt).map(([key, id]) => [id, `ui-icons/tech/${key}.webp`]));
const uiIconKeys = new Set([...Object.keys(drawnIcons), ...techIconPaths.keys(), 'nav-menu', 'nav-workshop', 'nav-warehouse', 'nav-research',
  'harbor-test', 'harbor-build', 'harbor-lines', 'decoration-shell', 'needs-parking', 'inn-sign',
  'harbor-cancel', 'harbor-delete', 'harbor-retrieve', 'harbor-variety', 'harbor-rotate', 'harbor-confirm',
  'harbor-house-edit', 'harbor-house-roof-color', 'harbor-house-rename', 'harbor-house-enter',
  'house-exit', 'house-decorate', 'house-rotate-left', 'house-rotate-right',
  'house-wall-full', 'house-wall-half', 'house-wall-low', 'house-reset-view',
  'house-light-on', 'house-light-off', 'house-apply-all',
  'mahjong-sign', 'mahjong-rules', 'mahjong-shuffle', 'mahjong-riichi', 'mahjong-trophy', 'mahjong-abandon',
  'boardgame-sign', 'entertainment-hub', 'boardgame-rules', 'boardgame-dice', 'boardgame-ludo', 'boardgame-sugoroku',
  'boardgame-item-double-dice', 'boardgame-item-remote-dice', 'boardgame-item-swap-place',
  'boardgame-item-banana-trap', 'boardgame-item-rocket-dash', 'boardgame-item-lucky-shield',
  'boardgame-event-tailwind-all', 'boardgame-event-big-wind-rotate', 'boardgame-event-random-swap',
  'boardgame-event-catchup-dash', 'boardgame-event-lucky-double', 'boardgame-event-leader-slip',
  'boardgame-event-rainbow-bridge', 'boardgame-event-gacha-party',
  'boardgame-abandon', 'boardgame-trophy', 'boardgame-coming-soon',
  'boardgame-reversi', 'boardgame-reversi-pass', 'boardgame-old-maid', 'boardgame-old-maid-shuffle',
  'boardgame-old-maid-offer', 'boardgame-old-maid-draw', 'boardgame-old-maid-skip',
  'owner-edit', 'owner-random', 'owner-none', 'owner-estate', 'owner-person', 'hud-medallion', 'hud-plaque', 'hud-flourish',
  ...Object.values(menuIcons), ...shopKinds.map((kind) => shopDefinitions[kind].icon), ...objectiveIconKeys,
  ...Object.values(houseKindIcons), 'menu-language', 'menu-save', 'task-surprise',
  'nav-catalog', 'facility-field', 'facility-empty-field',
  'mining-tab', 'facility-empty-mine',
  'facility-hen', 'facility-empty-barn', 'facility-fish', 'facility-empty-pond', 'facility-mill',
  'facility-kitchen', 'coin', 'research-point', 'research-point-basic', 'market-up', 'market-down', 'clock', 'task-barn', 'task-fish', 'task-process', 'task-product',
  'sale-retain', 'sale-reset', 'tech-water', 'tech-farm', 'tech-livestock',
  'expedition-suburb', 'expedition-harbor', 'expedition-capital',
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
// Production pages and their line kinds (guided play: capsule lessons and the {place} name).
const productionPageKinds = { 田地: 'C', 畜牧: 'L', 鱼塘: 'F', 矿洞: 'M', 料坊: 'I', 工房: 'P' };
const productionPages = Object.fromEntries(Object.entries(productionPageKinds).map(([page, kind]) => [kind, page]));
// A guide control's mark is one key or a list of keys (docs/tasks/2026-12-17-guided-play.md §15.4).
const hasGuideMark = (guide, key) => guide === key || (Array.isArray(guide) && guide.includes(key));
const number = (value) => typeof value === 'bigint' ? compact(value) : String(value ?? '—');
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const managerAsset = (id) => typeof id === 'string' && id.startsWith('manager-art:') ? id.slice(12) : undefined;
const managerMaxWidth = 520;
// Account resources drawn from wiki/icons/ that are not catalog items (time capsules, spec 10.1).
const resourceIconKeys = new Set(['time-capsule']);
const hasIcon = (id) => uiIconKeys.has(id) || Object.hasOwn(data.items, id) || resourceIconKeys.has(id) ||
  Boolean(managerAsset(id));

// public/ paths of runtime images; assetUrl() turns them into (hashed) URLs.
const itemIconPath = (id) => `wiki/icons/${id}.webp`;
const managerPortraitPath = (role, gender, expression) => `art/managers/portraits/${role}/${gender}-${expression}.webp`;
const mahjongFullPortraitPath = (role, gender) => `art/mahjong/full-portraits/${role}/${gender}-happy.webp`;

// The public path drawImage loads for an id; undefined when drawImage draws nothing.
// Icons drawn in code have no image file: a path for them would make assetUrl() throw in release builds.
function imageAssetPath(id) {
  if (Object.hasOwn(drawnIcons, id)) return undefined;
  const manager = managerAsset(id);
  const hero = heroKeys.has(id);
  const scene = sceneKeys.has(id);
  if (!hero && !scene && !hasIcon(id)) return undefined;
  if (manager) return 'art/managers/' + manager + '.webp';
  const techPath = techIconPaths.get(id);
  if (techPath) return techPath;
  const source = id === 'mining' ? miningVisuals.background?.path : undefined;
  if (source) return source;
  const directory = hero || scene ? 'art/' : uiIconKeys.has(id) ? 'ui-icons/' : 'wiki/icons/';
  return directory + (id === 'merchant-banner' ? 'merchant' : id) + '.webp';
}

// Manager art reachable through 'manager-art:' ids and speech portraits: expressions used by
// manager lines (manager-help.ts, manager-page.ts) plus the delivered angry set, and the
// manager-page.ts actionIcon() names.
const managerGenders = ['female', 'male'];
const managerExpressions = ['smile', 'happy', 'sad', 'angry'];
const managerActionIcons = ['gift', 'info', 'receive', 'switch'];
const outdoorManagerScenes = new Set(['estate', 'field', 'fish', 'livestock', 'merchant', 'mine', 'tasks']);
const managerScenePath = (role) => imageAssetPath(managerBackground(role));
const mapManagerIds = managerIds.filter((role) => role !== 'robot');
function addSceneVariants(add, path) {
  for (const variant of sceneVariants) add(sceneVariantPath(normalizeAssetPath(path), variant));
}

// Every public/ path the runtime can derive from catalog and visual data. The build fails when
// one of them is missing from the hashed asset manifest (scripts/build-asset-manifest.mjs).
export function runtimeAssetPaths() {
  const paths = new Set();
  const add = (path) => { if (path) paths.add(normalizeAssetPath(path)); };
  for (const id of new Set([...heroKeys, ...sceneKeys, ...uiIconKeys, ...Object.keys(data.items)])) {
    add(imageAssetPath(id));
  }
  // Preserve the item and scene inventory for the asset manifest.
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
  for (const path of estateSurpriseAssetPaths()) add(path);
  for (const path of openingAssetPaths()) add(path);
  for (const path of tvAssetPaths()) add(path);
  add('art/mahjong/parlor-bg.webp');
  add('art/mahjong/table-felt.webp');
  add('art/mahjong/score-flow-card.webp');
  add('art/mahjong/settlement-board.webp');
  add('art/mahjong/lobby-signboard.webp');
  add('art/mahjong/lobby-rule-ribbon.webp');
  add('art/mahjong/lobby-btn-green.webp');
  add('art/mahjong/lobby-btn-start.webp');
  add('art/mahjong/lobby-btn-cream.webp');
  add('art/mahjong/table-btn-walnut.webp');
  add('art/mahjong/table-btn-active.webp');
  add('art/mahjong/table-btn-forfeit.webp');
  add('art/mahjong/table-dora-frame.webp');
  add('art/mahjong/round-banner.webp');
  add('art/mahjong/brush-splash-red.webp');
  add('art/mahjong/han-medallion.webp');
  add('art/mahjong/action-seal.webp');
  add('art/boardgame/club-bg.webp');
  add('art/boardgame/table-wood.webp');
  add('art/boardgame/dice-pad.webp');
  add('art/boardgame/settlement-board.webp');
  for (const name of ['table', 'board-felt', 'emblem-moon', 'emblem-sun', 'settlement']) {
    add(`art/boardgame/reversi/${name}.webp`);
  }
  for (const name of ['table', 'card-back', 'settlement']) add(`art/boardgame/old-maid/${name}.webp`);
  for (const kind of [...OLD_MAID_PAIR_KINDS, 'ghost']) add(`art/boardgame/old-maid/card-${kind}.webp`);
  for (const role of managerIds) {
    for (const gender of managerGenders) add(mahjongFullPortraitPath(role, gender));
  }
  add('art/manor-owner-stage.webp');
  addSceneVariants(add, 'art/manor-owner-stage.webp');
  add('art/manor-hud-sky.webp');
  addSceneVariants(add, 'art/manor-hud-sky.webp');
  for (const skin of manorOwnerCatalog.skins) {
    add(skin.body_a);
    add(skin.body_b);
    add(skin.thumb);
  }
  if (manorOwnerCatalog.armMasks) {
    add(manorOwnerCatalog.armMasks.body_a);
    add(manorOwnerCatalog.armMasks.body_b);
  }
  for (const eye of manorOwnerCatalog.eyes) {
    for (const path of Object.values(eye.expressions)) add(path);
    add(eye.thumb);
  }
  for (const hair of manorOwnerCatalog.hair) {
    add(hair.path);
    if ('back_path' in hair) add(hair.back_path);
    add(hair.thumb);
  }
  for (const headwear of manorOwnerCatalog.headwear) {
    add(headwear.path);
    if ('back_path' in headwear) add(headwear.back_path);
    add(headwear.thumb);
  }
  for (const outfit of manorOwnerCatalog.outfits) {
    add(outfit.body_a);
    add(outfit.body_b);
    if ('body_a_back' in outfit) add(outfit.body_a_back);
    if ('body_b_back' in outfit) add(outfit.body_b_back);
    add(outfit.thumb);
  }
  for (const shoe of manorOwnerCatalog.shoes) {
    add(shoe.body_a);
    add(shoe.body_b);
    add(shoe.thumb);
  }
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
// Started minutes until `dueMs`: the step in which rush prices and waiting texts change.
const minutesUntil = (world, dueMs) => dueMs == null ? null : Math.max(0, Math.ceil((dueMs - world.clockMs) / 60_000));
// Button states simulated from the running batches; worlds are read-only snapshots, so the next comparison reuses them.
const clockStates = new WeakMap<object, Map<string, any>>();
function clockState(world, key, read) {
  let states = clockStates.get(world);
  if (!states) clockStates.set(world, states = new Map());
  if (!states.has(key)) states.set(key, read());
  return states.get(key);
}
// Whether the workshop footer's 「加速」 has anything to speed up (production-pages.ts capsuleUsable).
const workshopCapsuleUsable = (world, kind) => clockState(world, 'capsule:' + kind, () =>
  (world.capsules ?? 0n) >= capsuleStep && world.stations[kind].some((slot) => slot.recipe && slot.batch) &&
  capsuleUseOffer({ ...world, capsules: capsuleStep }, kind).maximum > 0n);
// Why each accepted order's 「安排生产」 is disabled, null while it is usable (order-page.ts planButton).
const orderPlanBlocks = (world) => world.orders.active.filter((order) => order.status === 'locked')
  .map((order) => clockState(world, 'plan:' + order.id, () => {
    const { status, reason, item, kind, short, rootRange } = planOrderLines(world, order.id, { completion: false });
    return status === 'ok' || rootRange?.max > rootRange?.min ? null : { reason, item, kind, short };
  }));
// Texture LRU limits for page icons and facility scenes. Animation textures are never evicted.
const iconCacheLimit = 200;
const sceneCacheLimit = 40;
// Locked-item silhouettes: one flat color at a fixed opacity over the icon's own alpha outline.
const silhouetteColor = '#3b2f25';
const silhouetteAlpha = 0.55;
// A guide's tapped final closing step without any action started this long after the tap is
// judged failed (guided play §6.5).
const guideActionWaitMs = 1500;
// Upper bound on how long an unchanged frame may stay on screen without a render.
const idleRenderMs = 1000;
// Space kept around the middle float's text area; a press inside it moves the float above the press.
const floatMargin = 40;
// Production yield floats: lifetime, rise and the icon size beside 「+数量」.
const yieldFloatMs = 900;
const yieldFloatRise = 28;
const yieldIconSize = 22;
// Plain-data equality for projected worlds; shared references short-circuit.
function sameState(a, b, skip?) {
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
// Whether two worlds differ only in what the clock moves. `clockRemainderMs` of the shops and of the
// entertainment business is such a field one level down; the texts it drives are compared as drawn (clockDrawnKey).
const worldClockFields = new Set([...clockOnlyFields, 'commerce', 'entertainmentBusiness']);
const businessClockFields = new Set(['clockRemainderMs']);
function sameWorld(a, b) {
  if (a === b) return true;
  return Boolean(a && b) && sameState(a, b, worldClockFields) &&
    sameState(a.commerce, b.commerce, businessClockFields) &&
    sameState(a.entertainmentBusiness, b.entertainmentBusiness, businessClockFields);
}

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

// A red circle with an exclamation mark, radius 8: a material shortage or a failed cloud save.
function drawAlertMark(parent, cx, cy) {
  parent.addChild(inkGraphics().circle(cx, cy, 8).fill(palette.red).stroke({ color: palette.card, width: 1.5 })
    .roundRect(cx - 1, cy - 5, 2, 6, 1).fill(palette.cream).circle(cx, cy + 3.5, 1.2).fill(palette.cream));
}

// Font stack and line breaking come from the current language pack (docs/i18n.md#排版).
function textStyle(width, { size = 16, color = palette.ink, align = 'left', weight = '600', wrap = true }): any {
  const { fontFamily, lineBreak } = localeTypography();
  return {
    fontFamily, fontSize: size, fontWeight: weight, fill: color, align, wordWrap: wrap,
    wordWrapWidth: Math.max(8, width),
    // gl-ui wraps between space-separated tokens and splits only a token wider than the line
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

// Single line: shrinks the font in proportion to the overflow, no smaller than 25% of `base`
// (or down to 4px when `strictFit` is true so oversized numbers never overflow narrow containers).
function fitTextWidth(label, width, base = label.style.fontSize, strictFit = false) {
  if (!(width > 0) || label.width <= width) return label;
  const minimum = strictFit ? Math.min(base * minimumTextScale, 4) : base * minimumTextScale;
  for (let step = 0; step < 8 && label.width > width && label.style.fontSize > minimum; step += 1) {
    const scaled = label.style.fontSize * width / label.width;
    const next = step > 0 && strictFit ? Math.min(scaled, label.style.fontSize * 0.96) : scaled;
    setFontSize(label, Math.max(minimum, next));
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
function textNode(parent, value, x, y, width, options: any = {}) {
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
function managerCaption(layer, speech, x, y, width, height, preferredSize, maxLines = 3, drawIcon?): any {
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

function compactLabel(parent, value, x, y, width, options: any = {}) {
  const label = textNode(parent, compact(value), x, y, width, { ...options, wrap: false, fit: false });
  for (let places = 1; label.width > width && places >= 0; places -= 1) {
    label.text = compact(value, places);
  }
  // Fewer decimal places first, then a smaller font (single-line rule).
  fitTextWidth(label, width, label.style.fontSize, Boolean(options.strictFit));
  if (options.align === 'right') label.x = x + Math.max(0, width - label.width);
  return label;
}

export function createGameView(app, dispatch, restore, replace, onNavigate, browser = window, saveManagement: any = {}, audio: any = {}, harborInput?) {
  const developmentToolsEnabled = typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__;
  let settingsTitleClicks = 0;
  let developmentTitleTarget;
  let estateDevelopmentPanel;
  let developmentPanelRequest;
  let performanceHud: ReturnType<typeof createPerformanceHud> | undefined;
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
  const visibleWeatherImages = new Set<any>();
  let managerPortraitMounts = new Map();
  let managerSpeechWasVisible = false;
  let routeDialogSequence = 0;
  let applyingRoute = false;
  let layout;
  let world;
  let status;
  let waiting = false;
  // The cloud operation holding `waiting` (cloudAction).
  let cloudLock: object | undefined;
  // True while the running action is a quiet one (see quietAction).
  let quietWaiting = false;
  let pendingRender = false;
  let navigationMenu;
  let modal;
  let pendingModal;
  // Separate lifetimes let a dialog slide over a page without restarting the page's entrance.
  let pageDrawer;
  let dialogDrawer;
  // Closed drawers still sliding out: { layer, side, distance, from, started, above, close, closeGuard }.
  const leavingDrawers = [];
  // The dialog under one sliding in over it: { layer, over }, `over` being the opened dialog.
  let coveredDrawer;
  // Top-left HUD staggered fade left/right cross-fade between manor info block and balance pills.
  const HUD_SWAP_MS = 260;
  let hudDisplayMode: 'manor' | 'balances' | undefined;
  let hudBalancesShowShells = false;
  let hudSwap: { from: 'manor' | 'balances'; to: 'manor' | 'balances'; startedAt: number } | undefined;
  let hudSwapNodes: { outWrap: Container; inWrap: Container; from: 'manor' | 'balances'; slidePx: number } | undefined;
  // A map action waiting for the history return that closes the open page or dialog.
  let mapActionAfterReturn;
  // The opaque sheet of the drawn dialog in frame coordinates.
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
  let pendingPlacement;
  let pendingDecorationEdit: string | undefined;
  // The placed building whose action bubble the bare map opens next.
  let pendingBuildingView: number | undefined;
  let retainedEstate;
  let activeHouse: { instanceId: number; kind: string; layer: Container; controller: HouseInteriorController } | undefined;
  // Full-screen entertainment buildings, in dispatch order.
  const mahjongPage = createEntertainmentPage({
    kind: 'mahjongParlor',
    routeKey: 'mahjong',
    label: 'mahjong-parlor',
    load: async () => {
      const [{ mountMahjongParlor }] = await Promise.all([import('./mahjong-parlor-ui.ts'), loadTextGroup('games')]);
      return mountMahjongParlor;
    },
    playSfx: (kind) => audio.playMahjong?.(kind),
  });
  const boardGamePage = createEntertainmentPage({
    kind: 'boardGameClub',
    routeKey: 'boardGame',
    label: 'boardgame-club',
    load: async () => {
      const [{ mountBoardGameClub }] = await Promise.all([import('./boardgame-club-ui.ts'), loadTextGroup('games')]);
      return mountBoardGameClub;
    },
    playSfx: (kind) => audio.playBoardGame?.(kind),
  });
  const entertainmentPages = [mahjongPage, boardGamePage];
  const activeEntertainment = () => entertainmentPages.find((page) => page.active)?.active;
  const entertainmentRoutePending = () => entertainmentPages.some((page) => page.routePending());
  let releaseIdleHousePreviews: (() => void) | undefined;
  let sceneResumePending = false;
  const sceneReady = () => !document.hidden && !sceneResumePending;
  let houseOpenRequest = 0;
  // The latest download started by entering a building, and its tip while shown (loadInterior).
  let interiorLoads = 0;
  let interiorNotice;
  let houseOpeningTarget: number | undefined;
  let pendingHouseRoute: number | undefined;
  const houseRoutePending = () => pendingHouseRoute != null || houseOpeningTarget != null;
  let sharedHost: SharedThreeHost | undefined;
  const ensureSharedHost = () => (sharedHost ??= getSharedThreeHost());
  if (developmentToolsEnabled) {
    // Read by the crash log's heartbeat.
    const rendererState = (renderer) => renderer && {
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
      programs: renderer.info.programs?.length ?? 0,
      lost: renderer.getContext().isContextLost(),
      canvas: `${renderer.domElement.width}x${renderer.domElement.height}`,
    };
    setDiagnosticSampler(() => ({
      page: current,
      inside: activeHouse ? 'house' : activeEntertainment() ? 'entertainment' : undefined,
      ui: rendererState(app.renderer?.three),
      scene: rendererState(sharedHost?.renderer),
      images: Assets.stats(),
    }));
  }
  let harborMountFn = typeof harborInput === 'function' ? harborInput : undefined;
  const harborLoader = typeof harborInput === 'object' && typeof harborInput?.load === 'function'
    ? harborInput.load : undefined;
  let harborLoadPromise: Promise<any> | undefined;
  let harborLoadFailed = false;
  // Build progress (0-1) of the running or finished load; undefined until its module has arrived.
  let harborBuildProgress: number | undefined;
  // Set while a map build waits for the opening art to reach the screen.
  const harborArtWaitMs = 4000;
  let releaseHarborBuild: (() => void) | undefined;
  // New-estate introduction ({ stage: 'speech' | 'spotlight', session }) and task explanation
  // ({ taskId, session }); both draw through one onboarding overlay mount.
  let intro;
  let introChecked = false;
  // 「继承存档」 is connecting; the next world to enter is the inherited one.
  let inheriting = false;
  // The opening screen covers the change to the inherited save: 'old' until the new estate leaves, then 'new'.
  let saveCover: 'old' | 'new' | undefined;
  let taskTalk;
  let presentedSession;
  let pendingHelp;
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
  // 0 = the speaker's own banner shown, 1 = faded out while that manager talks from the overlay.
  let bannerFade = 0;
  let bannerFadeTarget = 0;
  // The page whose top banner `bannerFade` applies to; banners elsewhere draw as usual.
  let bannerPage;
  // The telling's speaker ({ role, gender }), kept until its banner is back: only this manager's
  // banner follows `bannerFade`; any other manager's banner draws as usual under the dim.
  let bannerSpeaker;
  // A 「前往」 from a starter task: { taskId, page, focus } until that page is built.
  let pendingPageGuide;
  // The open drop-down of layoutUI.select: { owner (page locals or dialog), id, keyboard, layer }.
  // Closed by a choice, a tap outside its list, Escape, scrolling, a dialog or a page change.
  let selectPopup;
  // While a scroll area draws: its drop-down lists, mounted above the content once it is laid out.
  let scrollOverlays;
  // Deep-button guide (page segment) of a task's 「前往」 or of a lesson: { taskId | lessonId, page,
  // chain: GuideStep[] (task-guide.ts), speaker: { role, gender }, gates,
  // tip, tapped, placing, done }. Not saved; kept outside every rebuild.
  let taskGuide;
  // The lit control of the shown task guide: { rect, run, final, step, entry, control } in root coordinates.
  let taskGuideSpot;
  // Guided play (docs/tasks/2026-12-17-guided-play.md) before its page segment: the lesson asked,
  // led or lit on the map ({ id, target, speaker, scene, stage: 'ask' | 'lead' | 'map' | 'leave',
  // busy, buttonsShown, tip }). Its ask and lead lines are told as `taskTalk` with `lesson` set.
  let lesson;
  // The current visit of a trigger scene (§4.4): { page, started, entryChecked, settledAt }.
  let sceneVisit;
  // The save revision and the drawn world last seen by render(): a new revision (a committed save)
  // or a change outside the clock fields is a checkpoint of the shown scene (§4.2 checkpoint 2).
  let checkedRevision;
  let checkedWorld;
  let worldCheckpoint = false;
  // A closing line (§6.5) waiting for rewards and, for 「研究一次」, the draw's dialog:
  // { done, speaker, page, sawDialog, since }.
  let guideClosing;
  // Numbers of the last action (runAction) started and the last one ended; a closing step's tap
  // records `actionStarted` and is judged once a later action has ended (§6.5).
  let actionStarted = 0;
  let actionEnded = 0;
  // Set while a guide runs its lit control, so the map's own guard lets 「确认放置」 through.
  let guideRunning = false;
  // Lessons whose map or page segment ended this session other than by tapping the final step
  // (interruptions aside): not offered again until reload (§6.4). Not saved.
  const failedLessons = new Set();
  // Merchant sale holds being saved (reserveMerchantSale); a guide's ring holds meanwhile.
  let merchantSaleReserving = 0;
  // Research trees mounted in the current build; each offers guideTarget(key).
  let guideTrees = [];
  // House purchase & interior decoration course lock state (session-scoped; recovered from world on reload).
  let houseCourseAborted = false;
  let houseCourseMissingSince: number | null = null;
  const houseCourseSpokenChapters = new Set<string>();
  let houseCoursePendingSpeech: 'chapterEnter' | 'chapterWashroom' | 'chapterStudio' | null = null;
  let houseCoursePraisePending = false;
  let houseCourseSpeaker: { role: string; gender: string } | undefined;
  let houseCourseSpot: {
    rect: { left: number; top: number; right: number; bottom: number };
    run: () => void;
    key: string;
    secondary?: Array<{ left: number; top: number; right: number; bottom: number }>;
  } | undefined;
  let houseCourseTip: { key: string; state: any } | undefined;
  // This build's controls covered by the course overlay; the per-frame probe still finds its target here.
  let houseCourseControls: any[] | undefined;
  let lastBannerFadeAt;
  let lastResearchReady;
  // The shown dialog has the time capsule stepper: its offer is simulated from the running batches, so
  // every clock change draws it again.
  let capsuleOfferDrawn = false;
  // Any change to the stage sets this; the stage is rendered only on dirty frames (plus a slow
  // safety refresh), never skipped when something may have changed.
  let frameDirty = true;
  let lastRenderAt = -Infinity;
  const markDirty = () => { frameDirty = true; };
  const stopCanvasReveal = onCanvasReveal(markDirty);
  const openingTasks = createLoadingTasks(markDirty);
  const estateWeatherSession = createEstateWeatherSession();
  let estateDayPreview = new URLSearchParams(browser?.location?.search).get('estateDay') === '60';
  let estateClock: any = createEstateClock(undefined, { preview: estateDayPreview });
  const initialSceneTime = estateClock.sample();
  let nightShift = inNightShift(initialSceneTime.second);
  let sceneTime = initialSceneTime;
  let sceneVariant = sceneVariantAt(sceneTime, false);
  let nextSceneSample = 0;

  const estateSessionSeed = Math.floor(Math.random() * 0x100000000);
  let openingScreen;
  let offlineOpening;
  let harborOpening;
  let backgroundedInHouse = false;
  // Only LOW (after the UI draw) may advance to 'presented'. Only the next
  // NORMAL tick can release the map, including redraws requested by history.
  let harborReturn: 'cover' | 'presented' | 'restoring' | undefined;
  const coveringHarbor = () => harborReturn === 'cover' || harborReturn === 'presented';
  let harborTasks;
  let lastManagerArt;
  const openingBlocked = () => Boolean(openingScreen?.blocking || offlineOpening || harborOpening);
  // Reserve a Back step at the unchanged URL. It contains only the underlying page,
  // never the callbacks or the confirmation state, so Forward cannot resubmit it.
  let confirmEntry;
  let deferredOffline;
  let pendingHouseName: { house: any; cancellable: boolean } | undefined;
  // What waits for the centered dialogs to be gone and their Back step to be given back: closing a drawer,
  // starting an action or opening the next confirmation. One runs per frame, in order.
  const confirmFollowUps: (() => void)[] = [];
  // 「行脚商已换货」, from the batch change until the notice has left the screen.
  let merchantNotice: { afterClose?: () => void } | undefined;
  let houseRoofColorDraft: {
    instanceId: number;
    kind: HouseKind;
    x: number;
    z: number;
    initialColor: HouseRoofColorId;
    selectedColor: HouseRoofColorId;
    submitting: boolean;
  } | undefined;
  function reserveConfirmEntry() {
    confirmEntry = navigation?.write(routeSnapshot(), undefined, false, locals[current].scroll, captureContext());
  }
  function ensureConfirmEntry() {
    if (!confirmEntry || navigation?.active !== confirmEntry) reserveConfirmEntry();
  }
  function releaseConfirmEntry() {
    if (confirmEntry && navigation?.active === confirmEntry) {
      if (!navigation.backTo(routeSnapshot(), undefined, captureContext())) confirmEntry = undefined;
    }
  }
  const manorProfileModal = createManorProfileModal({
    stage: app.stage,
    panel,
    textNode,
    getAssetTexture(relPath) {
      const url = assetUrl(relPath);
      touchImage(url, 'icon');
      const cached = textures.get(url);
      return cached && !cached.destroyed ? cached : undefined;
    },
    loadAssetTexture(relPath) {
      const url = assetUrl(relPath);
      touchImage(url, 'icon');
      return loadImage(url, false);
    },
    getSceneVariant: () => sceneVariant,
    getRainAmount: () => estateWeatherSession.rain,
    palette,
    markDirty,
    canInteract: () => !!world && !document.hidden && !openingBlocked() && !status?.busy && !waiting &&
      !centerInput.active && !centerConfirm.active && !activeGamesModal.active && intro?.stage !== 'profileWelcome',
    onOpen() {
      if (closeHouseRoofColor(false)) requestRender();
      coast = null;
      root.eventMode = 'none';
      ensureConfirmEntry();
    },
    onClosed() {
      if (!centerConfirm.active && !centerInput.active && !activeGamesModal.active) releaseConfirmEntry();
      root.eventMode = offlineOpening || harborOpening || centerModalActive() ? 'none' : 'static';
      flushDeferredOffline();
    },
  });
  const onboardingTopLayer = app.stage.addChild(new Container({ label: 'onboarding-top-layer' }));
  onboardingTopLayer.eventMode = 'passive';
  function clearOnboardingTopLayer() {
    for (const top of [onboardingTopLayer, confirmGuideLayer]) {
      if (top.destroyed) continue;
      for (const child of top.removeChildren()) child.destroy({ children: true });
    }
  }
  const centerConfirm = createCenterConfirm({
    stage: app.stage, panel, textNode, palette, markDirty,
    drawIcon(parent, id, x, y, size) {
      drawImage(parent, id, x, y, size, size, false, false);
      const path = imageAssetPath(id);
      const url = path && assetUrl(path);
      // drawImage asks for no rebuild when another view is already loading the file.
      if (url && !textures.has(url)) void loadImage(url).then((asset) => { if (asset) requestRender(); });
    },
    canInteract: () => !!world && !document.hidden && !openingBlocked() && !status?.busy && !waiting,
    onOpen() {
      if (closeHouseRoofColor(false)) requestRender();
      coast = null;
      root.eventMode = 'none';
      ensureConfirmEntry();
      app.canvas.focus?.({ preventScroll: true });
    },
    // A guide's ring appears on the shown button, and leaves with the prompt.
    onShown() { if (taskGuide) requestRender(); },
    onClosing() {
      if (!centerInput.active && !manorProfileModal.active && !activeGamesModal.active) releaseConfirmEntry();
      if (taskGuide) requestRender();
    },
    onClosed() {
      if (taskGuide) requestRender();
      root.eventMode = offlineOpening || harborOpening || centerModalActive() ? 'none' : 'static';
      if (pendingHouseName && !centerInput.active) {
        const next = pendingHouseName;
        pendingHouseName = undefined;
        openHouseNameDialog(next.house, { cancellable: next.cancellable });
      }
      flushDeferredOffline();
    },
  });
  // The guide's ring on a confirmation's button, above the confirmation.
  const confirmGuideLayer = app.stage.addChild(new Container({ label: 'confirm-guide-layer' }));
  confirmGuideLayer.eventMode = 'passive';
  const centerInput = createCenterInput({
    stage: app.stage, panel, textNode, palette, markDirty, canvas: app.canvas,
    canInteract: () => !!world && !document.hidden && !openingBlocked() && !status?.busy && !waiting,
    onOpen() {
      if (closeHouseRoofColor(false)) requestRender();
      coast = null;
      root.eventMode = 'none';
      ensureConfirmEntry();
    },
    onClosing() {
      if (!centerConfirm.active && !manorProfileModal.active && !activeGamesModal.active) releaseConfirmEntry();
    },
    onClosed() {
      root.eventMode = offlineOpening || harborOpening || centerModalActive() ? 'none' : 'static';
      flushDeferredOffline();
    },
  });
  type ActiveGameEntry = {
    kind: 'mahjongParlor' | 'boardGameClub';
    icon: string;
    shortLabel: string;
    title: string;
    open: () => void;
  };
  function collectActiveGames(w = world): ActiveGameEntry[] {
    if (!w) return [];
    const list: ActiveGameEntry[] = [];
    if (mahjongActiveMatch(w)) {
      const parlor = w.decorations?.find((d) => d.kind === 'mahjongParlor');
      if (parlor) {
        list.push({
          kind: 'mahjongParlor',
          icon: 'mahjong-sign',
          shortLabel: t('harbor.mahjongEntry'),
          title: t('harbor.mahjongParlor'),
          open: () => { void mahjongPage.open(parlor); },
        });
      }
    }
    if (boardGameActiveMatch(w)) {
      const club = w.decorations?.find((d) => d.kind === 'boardGameClub');
      if (club) {
        list.push({
          kind: 'boardGameClub',
          icon: 'boardgame-sign',
          shortLabel: t('harbor.boardGameEntry'),
          title: t('harbor.boardGameClub'),
          open: () => { void boardGamePage.open(club); },
        });
      }
    }
    return list;
  }
  const activeGamesModal = (() => {
    const layer = app.stage.addChild(new Container({ label: 'active-games-modal' }));
    layer.visible = false;
    layer.eventMode = 'static';
    const fadeMs = 150;
    let modalLayout: any;
    let open = false;
    let closing = false;
    let started = 0;
    let fromAlpha = 0;
    let focus = -1;
    let entries: ActiveGameEntry[] = [];

    const canInteract = () => !!world && !document.hidden && !openingBlocked() && !status?.busy && !waiting &&
      !centerConfirm.active && !centerInput.active && !manorProfileModal.active;

    function clear() {
      if (layer.destroyed) return;
      for (const child of layer.removeChildren()) child.destroy({ children: true });
    }

    function draw() {
      if (!open || !modalLayout || layer.destroyed) return;
      clear();
      const { width, height, inset } = placeCenterDialogLayer(layer, modalLayout);
      const { card, mount } = createCenterDialogFrame({
        parent: layer, width, height, panel, textNode, palette,
        onBackdropTap() {
          if (canInteract()) cancel();
        },
      });

      const availableWidth = width - inset.left - inset.right;
      const availableHeight = height - inset.top - inset.bottom;
      const w = Math.min(372, Math.max(220, availableWidth - 32));
      const padX = 16;
      const padTop = CENTER_DIALOG_HEADER_H + 16;
      const padBottom = 18;
      const rowH = 62;
      const rowGap = 10;
      const h = padTop + entries.length * rowH + Math.max(0, entries.length - 1) * rowGap + padBottom;
      mount({
        w, h, title: t('harbor.activeGamesTitle'),
        area: { left: inset.left, top: inset.top, width: availableWidth, height: availableHeight },
        onCardTap: (event) => event.stopPropagation(),
        closeLabel: t('common.close'),
        onClose(event) {
          event.stopPropagation();
          if (canInteract()) cancel();
        },
      });

      const rowW = w - padX * 2;
      const btnW = Math.min(92, Math.max(68, Math.floor(rowW * 0.28)));
      const btnH = 38;
      const iconSize = 36;
      entries.forEach((entry, index) => {
        const rowY = padTop + index * (rowH + rowGap);
        if (focus === index) {
          panel(card, padX - 3, rowY - 3, rowW + 6, rowH + 6, palette.ink, null, 15);
        }
        const rowHit = panel(card, padX, rowY, rowW, rowH, palette.pale, palette.border, 12);
        rowHit.label = entry.title;
        rowHit.hitArea = new Rectangle(padX, rowY, rowW, rowH);
        rowHit.eventMode = 'static';
        rowHit.cursor = 'pointer';
        rowHit.on('pointertap', (event) => {
          event.stopPropagation();
          select(entry);
        });

        const iconX = padX + 12;
        const iconY = rowY + (rowH - iconSize) / 2;
        const iconPath = imageAssetPath(entry.icon);
        if (iconPath) {
          const url = assetUrl(iconPath);
          touchImage(url, 'icon');
          const tex = textures.get(url);
          if (tex && !tex.destroyed) {
            const spr = new Sprite(tex);
            const factor = Math.min(iconSize / Math.max(1, tex.width), iconSize / Math.max(1, tex.height));
            spr.scale.set(factor);
            spr.position.set(
              iconX + (iconSize - tex.width * factor) / 2,
              iconY + (iconSize - tex.height * factor) / 2,
            );
            spr.eventMode = 'none';
            card.addChild(spr);
          } else if (!failedImages.has(url)) {
            void loadImage(url, false).then((asset) => {
              if (asset && open && !closing && !layer.destroyed) draw();
            });
          }
        }

        const btnX = padX + rowW - 10 - btnW;
        const btnY = rowY + (rowH - btnH) / 2;
        panel(card, btnX, btnY + 2, btnW, btnH - 2, 0xb77919, null, 11);
        panel(card, btnX, btnY, btnW, btnH - 3, palette.gold, 0xd69a24, 11);
        panel(card, btnX + 1.5, btnY + 1, btnW - 3, btnH - 5, { color: palette.cream, alpha: 0 }, 0xfff5db, 10);
        const btnLabel = textNode(card, t('harbor.activeGamesResume'), btnX + 6, btnY, btnW - 12, {
          size: 15, weight: '800', color: palette.ink, wrap: false, fit: true, align: 'center',
        });
        btnLabel.y = btnY + (btnH - 3 - btnLabel.height) / 2;

        const titleX = iconX + iconSize + 10;
        const titleW = Math.max(40, btnX - 10 - titleX);
        const nameNode = textNode(card, entry.title, titleX, rowY, titleW, {
          size: 18, weight: '800', color: palette.ink, wrap: false, fit: true, align: 'left',
        });
        nameNode.y = rowY + (rowH - nameNode.height) / 2;
      });
      markDirty();
    }

    function select(entry: ActiveGameEntry) {
      if (!open || closing || !canInteract()) return;
      open = false;
      closing = false;
      entries = [];
      focus = -1;
      clear();
      layer.visible = false;
      root.eventMode = offlineOpening || harborOpening || centerModalActive() ? 'none' : 'static';
      markDirty();
      // Keep confirmEntry in place so the destination scene's recordRoute() consumes it cleanly.
      entry.open();
    }

    function cancel() {
      if (!open || closing) return;
      closing = true;
      fromAlpha = layer.alpha;
      started = performance.now();
      if (!centerConfirm.active && !centerInput.active && !manorProfileModal.active) releaseConfirmEntry();
      markDirty();
    }

    function finish() {
      if (!open) return;
      open = false;
      closing = false;
      entries = [];
      focus = -1;
      clear();
      layer.visible = false;
      root.eventMode = offlineOpening || harborOpening || centerModalActive() ? 'none' : 'static';
      flushDeferredOffline();
      markDirty();
    }

    return {
      get active() { return open; },
      show(list: ActiveGameEntry[]) {
        if (open || !modalLayout || !list.length) return false;
        entries = list;
        open = true;
        closing = false;
        focus = -1;
        layer.visible = true;
        layer.alpha = 0;
        started = performance.now();
        if (closeHouseRoofColor(false)) requestRender();
        coast = null;
        root.eventMode = 'none';
        ensureConfirmEntry();
        app.canvas.focus?.({ preventScroll: true });
        draw();
        return true;
      },
      cancel,
      reset: finish,
      refresh() {
        if (!open || closing) return;
        if (world) {
          const next = collectActiveGames(world);
          if (!next.length) {
            cancel();
            return;
          }
          entries = next;
          if (focus >= entries.length) focus = entries.length - 1;
        }
        draw();
      },
      syncWorld(w: any) {
        if (!open || closing) return;
        if (!w || status?.busy || !bareEstatePage() || activeHouse || activeEntertainment() || estateMap?.edit) {
          cancel();
          return;
        }
        const next = collectActiveGames(w);
        if (!next.length) {
          cancel();
          return;
        }
        const prevSig = entries.map((e) => e.kind).join(',');
        const nextSig = next.map((e) => e.kind).join(',');
        entries = next;
        if (focus >= entries.length) focus = entries.length - 1;
        if (prevSig !== nextSig) draw();
      },
      resize(nextLayout: any) {
        if (modalLayout === nextLayout) return;
        modalLayout = nextLayout;
        if (open) draw();
      },
      key(event: KeyboardEvent) {
        if (!open || closing || !canInteract()) return;
        if (event.key === 'Escape') {
          cancel();
        } else if (event.key === 'Tab' || event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          if (!entries.length) return;
          const step = event.key === 'ArrowUp' || (event.key === 'Tab' && event.shiftKey) ? -1 : 1;
          focus = focus < 0 ? (step < 0 ? entries.length - 1 : 0) : (focus + step + entries.length) % entries.length;
          draw();
        } else if ((event.key === 'Enter' || event.key === ' ') && focus >= 0 && entries[focus] && !event.repeat) {
          select(entries[focus]);
        }
      },
      update(now: number) {
        if (!open) return;
        if (!closing && layer.alpha === 1) return;
        const progress = Math.min(1, Math.max(0, (now - started) / fadeMs));
        layer.alpha = closing ? fromAlpha * (1 - progress) : progress;
        markDirty();
        if (closing && progress === 1) finish();
      },
      dispose() {
        open = false;
        closing = false;
        entries = [];
        clear();
        if (!layer.destroyed) layer.destroy({ children: true });
      },
    };
  })();
  const centerModalActive = () => centerConfirm.active || centerInput.active || manorProfileModal.active || activeGamesModal.active;
  // The open confirmation is a step of the running guide: its button carries a mark of the chain.
  const guidedConfirm = () => Boolean(taskGuide && centerConfirm.guide &&
    taskGuide.chain.some((entry) => entry?.mark && hasGuideMark(centerConfirm.guide, entry.mark)));

  function afterConfirm(run: () => void) {
    confirmFollowUps.push(run);
    markDirty();
  }

  function runConfirmFollowUp() {
    if (!confirmFollowUps.length || !world || status?.busy || waiting || building || openingBlocked() || centerModalActive() ||
        navigation?.returning || (confirmEntry && navigation?.active === confirmEntry)) return;
    confirmFollowUps.shift()!();
    flushDeferredOffline();
  }

  function dropConfirmFollowUps() {
    confirmFollowUps.length = 0;
    // The dropped closing leaves its dialog open: it shows the current world again.
    if (modal) delete modal.heldWorld;
    if (merchantNotice && !centerConfirm.active) endMerchantNotice(merchantNotice);
  }
  // The balances at the top and the controls over the map near the bottom edge, collected on every build.
  const occupiedRects: OccupiedRect[] = [];
  // Whether a tap in the box could reach a button, or the box covers a balance or a table's plates: the cloud save
  // capsule then takes another corner. Asked once per appearance, so the whole page tree is searched.
  function cornerOccupied({ x, y, width, height }: OccupiedRect): boolean {
    const interior = activeEntertainment() ?? activeHouse;
    const rects = [...occupiedRects, ...interior?.controller.bottomControls?.() ?? []];
    if (rects.some((rect) => rect.x < x + width && rect.x + rect.width > x &&
        rect.y < y + height && rect.y + rect.height > y)) return true;
    // Nodes built since the last frame have no current transform yet.
    updateRenderGroup(app.stage);
    const boundary = new EventBoundary(app.stage);
    // The page under a reward shows its buttons again as soon as the reward is closed.
    const { eventMode } = rewardNotice.layer;
    rewardNotice.layer.eventMode = 'none';
    try {
      const columns = Math.ceil(width / 12);
      const rows = Math.ceil(height / 12);
      for (let column = 0; column <= columns; column += 1) {
        for (let row = 0; row <= rows; row += 1) {
          const at = root.toGlobal({ x: x + width * column / columns, y: y + height * row / rows });
          if (isButton(boundary.hitTest(at.x, at.y))) return true;
        }
      }
      return false;
    } finally { rewardNotice.layer.eventMode = eventMode; }
  }
  // Surfaces over a quarter of the screen are backdrops, and the map's own buildings and people are no buttons.
  function isButton(target: Container | null): boolean {
    let found = false;
    for (let node = target; node; node = node.parent) {
      if (node === retainedEstate?.body) return false;
      if (found || !node.isInteractive() || !node.listenerCount('pointertap')) continue;
      const area = node.hitArea instanceof Rectangle ? node.hitArea : node.getLocalBounds();
      found = area.width * area.height <= frame.width * frame.height / 4;
    }
    return found;
  }
  // Without cloud saves none of this exists. The view object of `cloud` never changes.
  const cloudView = saveManagement.cloud;
  const cloudIndicator = cloudView && createCloudSaveIndicator({
    textNode, markDirty,
    blocked: () => openingBlocked() || coveringHarbor() || !world || Boolean(status?.busy),
    // Buttons take no taps while an action runs, and move with an opening drawer.
    ready: () => !waiting && !drawerMoving(),
    occupied: cornerOccupied,
  });
  // Above the center dialogs, which are on the stage already; the opening screens come later and cover it.
  if (cloudIndicator) app.stage.addChild(cloudIndicator.layer);
  let cloudAlertShown = cloudSaveAlert(cloudView);
  const stopCloudIndicator = cloudView?.onIndicator((event) => {
    if (event === 'ended') cloudIndicator.cancel();
    else cloudIndicator.phase(event);
  });
  const stopCloudState = cloudView?.subscribe(() => {
    const shown = cloudSaveAlert(cloudView);
    if (shown === cloudAlertShown) return;
    cloudAlertShown = shown;
    requestRender();
  });
  const needsProfileSetup = () => Boolean(world && world.manorProfile?.completed !== true);
  let manorAvatarCache: {
    key?: string;
    texture?: Texture;
    destroy?: () => void;
    loadingKey?: string;
    requestId: number;
  } = { requestId: 0 };
  function clearManorAvatarCache() {
    manorAvatarCache.requestId += 1;
    manorAvatarCache.destroy?.();
    manorAvatarCache.key = undefined;
    manorAvatarCache.texture = undefined;
    manorAvatarCache.destroy = undefined;
    manorAvatarCache.loadingKey = undefined;
  }
  function ensureManorAvatarTexture(appearance: ManorOwnerAppearance, targetCssSize?: number): Texture | undefined {
    const safe = sanitizeManorAppearance(appearance);
    const dpr = typeof window !== 'undefined' ? Math.min(2, Math.max(1, window.devicePixelRatio || 1)) : 1;
    const targetPx = Math.max(64, Math.min(256, Math.ceil(((targetCssSize ?? 64) * dpr) / 16) * 16));
    const key = `${manorAppearanceKey(safe, 'smile')}@${targetPx}`;
    if (manorAvatarCache.key === key && manorAvatarCache.texture && !manorAvatarCache.texture.destroyed) {
      return manorAvatarCache.texture;
    }
    if (manorAvatarCache.loadingKey !== key) {
      const reqId = ++manorAvatarCache.requestId;
      manorAvatarCache.loadingKey = key;
      void createManorOwnerAvatarTexture(safe, 'smile', targetPx, { smooth: true }).then((created) => {
        if (manorAvatarCache.requestId !== reqId || root.destroyed) {
          created.destroy();
          return;
        }
        manorAvatarCache.destroy?.();
        manorAvatarCache.key = key;
        manorAvatarCache.texture = created.texture;
        manorAvatarCache.destroy = created.destroy;
        manorAvatarCache.loadingKey = undefined;
        requestRender();
      }).catch(() => {
        if (manorAvatarCache.loadingKey === key) manorAvatarCache.loadingKey = undefined;
      });
    }
    return manorAvatarCache.texture && !manorAvatarCache.texture.destroyed ? manorAvatarCache.texture : undefined;
  }
  function openManorNameInput(
    field: 'owner' | 'estate',
    currentDisplayName: string,
    onDone: (nextName: string) => void,
  ) {
    if (!world || status?.busy || openingBlocked() || centerInput.active || centerConfirm.active || activeGamesModal.active) return;
    const isOwner = field === 'owner';
    centerInput.show({
      title: () => t(isOwner ? 'manorProfile.editOwnerTitle' : 'manorProfile.editEstateTitle'),
      placeholder: () => t(isOwner ? 'manorProfile.ownerNamePlaceholder' : 'manorProfile.estateNamePlaceholder'),
      defaultValue: currentDisplayName,
      maxWeight: MANOR_NAME_MAX_WEIGHT,
      measureWeight: manorNameWeight,
      truncate: truncateManorName,
      cancellable: true,
      cancel: () => t('common.cancel'),
      confirm: () => t('common.confirm'),
      tone: 'green',
      validate: (v) => normalizeManorName(v) === null ? t('manorProfile.nameEmpty') : null,
      async onConfirm(rawValue) {
        const normalized = normalizeManorName(rawValue);
        if (normalized === null) return 'retry';
        onDone(normalized);
      },
    });
  }
  function openManorProfileModal(firstTimeSetup: boolean) {
    if (!world || status?.busy || openingBlocked() || centerConfirm.active || centerInput.active || activeGamesModal.active) return;
    if (manorProfileModal.active) return;
    manorProfileModal.open({
      world,
      firstTime: firstTimeSetup,
      initialMode: firstTimeSetup ? 'edit' : 'detail',
      getWorld: () => world,
      getStageFactory: () => harborMountFn?.createManorOwnerStage,
      onEditName: openManorNameInput,
      async onSubmit(payload: ManorProfileInput) {
        const ok = await action('updateManorProfile', payload);
        if (!ok) return false;
        if (firstTimeSetup) {
          manorProfileModal.close();
          estateWeatherSession.setSunnyLock(true);
          const role = onDutyRole('tasks');
          const gender = dutyAppearance(role) ?? 'female';
          const lines = role === 'robot' ? robotPostProfileLines() : introLines(gender);
          intro = {
            stage: 'speech',
            role,
            gender,
            afterRewards: false,
            session: createOnboardingSpeech({ role, gender, lines }),
          };
          requestRender();
        } else {
          toast(t('manorProfile.savedToast'));
          requestRender();
        }
        return true;
      },
    });
  }
  let progressTiming;
  let progressEpoch;
  let lastProgressClock;
  const lineObservers = [];
  const liveLinePreviews = new Map();
  let scrollImages;
  let listRow;
  // While set, touchImage also records each [url, category] here (a virtual list row's shape).
  let imageTouchLog;
  // While set, a countdown also records each production slot it watches for yield floats here
  // (a virtual list row's shape), so rows left unbuilt keep watching their slots as a full list does.
  let yieldWatchLog;
  // Virtual scrollList row shapes by content key, oldest first: { height, controls, touches, watches }.
  const virtualRowShapes = new Map();
  const virtualRowShapeLimit = 4096;
  const progressBars = new Set<any>();
  const countdowns = new Set<any>();
  // Production yield floats. `yieldWatch` holds the slots whose countdown the last build drew
  // (key -> { type, kind, index }); `yieldFloats` the running floats by slot key ({ id, amount,
  // started }), which outlive rebuilds; `yieldNodes` the per-frame updates of drawn floats.
  const yieldWatch = new Map();
  const yieldFloats = new Map();
  const yieldNodes = new Set<any>();
  // The drawn world counts as a comparison base only when it was shown live (visible, not busy).
  let yieldBase = false;
  let yieldEpoch;
  let yieldCheckedAt = -Infinity;
  const locals: any = Object.fromEntries(Object.keys(pages).map((page) => [page, { scroll: 0 }]));
  const textures = new Map();
  // Only the selected CG and logo opening URLs use smooth sampling. Keep the policy by URL
  // so a later caller/retry cannot switch a shared opening source back to nearest.
  const smoothImages = new Set();
  // Linear, mipmapped views of nearest-sampled images for strong downscaling (shared pixels, own GPU texture).
  const smoothTextures = new Map();
  // Silhouette copies of loaded images (url -> texture), generated once per source image.
  const silhouetteTextures = new Map();
  const grayscaleTextures = new WeakMap<Texture, Texture>();
  const failedImages = new Set();
  const loadingImages = new Map();
  // LRU order (oldest first) of page icons and scenes drawn by drawImage, url -> category.
  const imageUse = new Map();
  // Urls used by any animation loader: never evicted, even if a page also draws them as icons.
  const pinnedImages = new Set();
  // Urls drawn since the current page build started; these may be on screen and are never evicted.
  let imagesInUse = new Set();
  const unloadingImages = new Map();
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

  function currentBatch(source, fallback?) {
    if (!source) return fallback;
    const collection = source.type === 'station' ? world?.stations : world?.facilities;
    return collection?.[source.kind]?.[source.index]?.batch;
  }

  function bindCountdownText(label, readValue, align, readTone?) {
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
    const spent: any = (previous.capsules ?? 0n) - (next.capsules ?? 0n);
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

  // An opening image arrived after it was reported as failed: the opening goes on by itself.
  function lateOpeningImage() {
    if (!openingScreen.complete) openingScreen.retryArt();
    else harborOpening?.retryArt();
    requestRender();
  }

  // Waits before an opening image is requested again. A weak network drops single requests.
  const openingImageRetryMs = [1000, 3000];

  function loadImage(url, requiredForOpening = true, taskRegistry = openingTasks) {
    const texture = textures.get(url);
    if (texture && !texture.destroyed) return Promise.resolve(texture);
    if (texture) textures.delete(url);
    if (failedImages.has(url)) return Promise.resolve(undefined);
    if (loadingImages.has(url)) return loadingImages.get(url);
    // Assets owns the cache. Wait for any prior eviction before requesting it again.
    const unloading = unloadingImages.get(url);
    const activeTasks = requiredForOpening && taskRegistry?.active ? taskRegistry : undefined;
    let reported = false;
    const requestTexture = async () => {
      if (unloading) await unloading;
      for (const wait of activeTasks ? openingImageRetryMs : []) {
        try { return await Assets.load(url); } catch { await new Promise((resolve) => { setTimeout(resolve, wait); }); }
        // Reported as failed meanwhile: from then on only the retry button requests it again.
        if (reported) throw new Error('图片加载失败');
      }
      return Assets.load(url);
    };
    const fetchTexture = async () => {
      // A stalled request may finish late. It may publish only while it is still the current one:
      // after the retry button its texture is destroyed.
      const asset = await requestTexture() as Texture;
      if (!asset || asset.destroyed || !asset.width || !asset.height || Assets.get(url) !== asset) throw new Error('图片无效');
      asset.source.scaleMode = smoothImages.has(url) ? 'linear' : 'nearest';
      failedImages.delete(url);
      textures.set(url, asset);
      markDirty();
      return asset;
    };
    const request = activeTasks
      ? activeTasks.run('image:' + url, fetchTexture, { stalls: true, onLate: lateOpeningImage }) : fetchTexture();
    const pending = request.catch(() => {
      reported = true;
      failedImages.add(url);
      // A hashed image missing from the server usually means a newer build replaced this one.
      reportAssetLoadFailure();
    }).finally(() => loadingImages.delete(url));
    loadingImages.set(url, pending);
    return pending;
  }

  // A failed image stays blank only until the next attempt. Images an opening screen reports as
  // failed keep waiting for its own retry button.
  const stopAssetRetry = onAssetRetry(() => {
    const opening = new Set([openingTasks, harborTasks]
      .flatMap((tasks) => tasks?.active ? tasks.snapshot().failed.map((task) => task.key) : []));
    const urls = [...failedImages].filter((url) => !opening.has('image:' + url));
    for (const url of urls) failedImages.delete(url);
    void Promise.all(urls.map((url) => loadImage(url, false))).then((loaded) => {
      if (root.destroyed || !loaded.some(Boolean)) return;
      activeHouse?.controller.onIconsLoaded?.();
      activeEntertainment()?.controller.onIconsLoaded?.();
      activeGamesModal.refresh();
      requestRender();
    });
    // Composed portraits are requested again while the page is drawn.
    activeEntertainment()?.controller.onIconsLoaded?.();
    activeGamesModal.refresh();
    manorProfileModal.refresh();
    requestRender();
  });

  function loadOpeningImage(url, scaleMode = 'linear', required = true, taskRegistry = openingTasks) {
    // Opening URLs belong only to this overlay. Its selected textures have
    // no icon/scene LRU category and retain the existing cache ownership.
    // The scene for the other orientation is optional: it never blocks or fails the opening.
    if (scaleMode === 'linear') smoothImages.add(url);
    return loadImage(url, required, taskRegistry);
  }

  async function retryOpeningResources() {
    // Failed Assets promises are explicitly removed before a fresh request. Successful
    // page/animation textures retain their normal bounded/pinned cache ownership.
    // What is still loading goes on undisturbed.
    const failedKeys = new Set(openingTasks.snapshot().failed.map((task) => task.key));
    const failed = [...failedImages].filter((url) => failedKeys.has('image:' + url));
    await Promise.allSettled(failed.map((url) => {
      if (Assets.abandon(url as string)) return undefined;
      let unloading = unloadingImages.get(url);
      if (!unloading) {
        unloading = Assets.unload(url as string).catch(() => {}).finally(() => {
          if (unloadingImages.get(url) === unloading) unloadingImages.delete(url);
        });
        unloadingImages.set(url, unloading);
      }
      // Keep the actual unload in the shared map even when this short wait times out;
      // a new request must never race an outstanding texture destruction.
      return loadWithDeadline(() => unloading, 5000);
    }));
    for (const url of failed) failedImages.delete(url);
    openingTasks.clearFailures(failedKeys);
    // The retained map issues new opening tasks for its failed images.
    retainedEstate?.map?.retryFailedAssets(failedKeys);
    if (harborLoadFailed || failedKeys.has('harbor:module')) void ensureHarborLoaded(true);
    openingScreen.retryArt();
    requestRender();
  }

  openingScreen = createLoadingScreen(app, {
    tasks: openingTasks, load: loadOpeningImage, markDirty, retry: retryOpeningResources, stage: harborStage,
    waitingArt: true,
    retryStartup: () => saveManagement.retryInitialization?.(),
    onComplete: () => {
      watchFrames(15000);
      harborReturn = undefined;
      const now = performance.now();
      estateClock.start?.(now);
      estateWeatherSession.start(now);
      syncSceneTime(now);
      syncLinePreviews();
      requestRender();
    },
  });

  function beginOfflineOpening() {
    if (!openingScreen.complete || offlineOpening || harborReturn) return;
    const logoPath = openingLogoPathFor();
    const completedArt = openingScreen.completedArt;
    const cachedManagerArt = lastManagerArt ?? (completedArt && !completedArt.isHouse ? completedArt : undefined);
    const preparedArt = cachedManagerArt
      ? (cachedManagerArt.logoPath === logoPath
        ? cachedManagerArt
        : { ...cachedManagerArt, logoPath: undefined, textures: { ...cachedManagerArt.textures, logo: undefined } })
      : undefined;
    const logoTexture = preparedArt
      ? undefined
      : (completedArt?.logoPath === logoPath ? completedArt.textures?.logo : undefined);
    if (!preparedArt && !world) return;
    if (developmentToolsEnabled) closeEstateDevelopmentPanel();
    endTaskGuide();
    mark('offline-opening', { cachedArt: Boolean(preparedArt) });
    offlineOpening = createLoadingScreen(app, {
      preparedArt, logoTexture, load: loadOpeningImage, markDirty,
      onComplete: () => {
        if (offlineOpening?.completedArt && !offlineOpening.completedArt.isHouse) {
          lastManagerArt = offlineOpening.completedArt;
        }
        cancelOfflineOpening();
      },
    });
    if (!preparedArt && world) offlineOpening.setWorld(world);
    syncLinePreviews();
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

  function cancelOfflineOpening(silent = false) {
    if (!offlineOpening) return;
    harborReturn = undefined;
    offlineOpening.cancel();
    offlineOpening = undefined;
    root.eventMode = centerModalActive() || harborOpening ? 'none' : 'static';
    if (!silent) {
      flushDeferredOffline();
      consumePendingHouseRoute();
      for (const page of entertainmentPages) page.consumePendingRoute();
      syncLinePreviews();
    }
    markDirty();
  }

  function syncHarborOpeningState() {
    if (harborReturn) {
      const screen = harborOpening ?? offlineOpening ?? openingScreen;
      screen.pageState(Boolean(world && !status?.busy && harborReturn === 'restoring' &&
        estateMap?.openingReady && !estateMap.needsRendererRestore));
      return;
    }
    if (!harborOpening) return;
    harborOpening.pageState(Boolean(harborMountFn && world && !status?.busy && !harborLoadFailed && saveCover !== 'old'), undefined);
  }

  // The map's share of the opening: download, build, then the shaders of its first frame.
  function harborStage() {
    if ((!harborLoader && !harborMountFn) || activeHouse || activeEntertainment() ||
        houseRoutePending() || entertainmentRoutePending()) return undefined;
    const downloaded = harborMountFn || harborBuildProgress !== undefined ? 1 : 0;
    const built = harborMountFn ? 1 : harborBuildProgress ?? 0;
    return 0.1 * downloaded + 0.45 * built + 0.45 * (saveCover === 'old' ? 0 : estateMap?.openingProgress ?? 0);
  }

  const openingArtSettled = () => (harborOpening ?? openingScreen).artSettled;

  // Resolves once the current opening art is on screen or cannot appear, at most 4 seconds later.
  // The ticker checks it, so a rendered image has had a whole frame to reach the display.
  function openingArtShown() {
    if (openingArtSettled()) return Promise.resolve();
    return new Promise<void>((resolve) => {
      const release = () => {
        clearTimeout(timer);
        if (releaseHarborBuild === release) releaseHarborBuild = undefined;
        resolve();
      };
      // Runs while the page is hidden too; the build itself then pauses until it is visible.
      const timer = setTimeout(release, harborArtWaitMs);
      releaseHarborBuild = release;
    });
  }

  function ensureHarborLoaded(force = false) {
    if (harborMountFn) return Promise.resolve(harborMountFn);
    if (!harborLoader) return undefined;
    if (harborLoadPromise) return harborLoadPromise;
    if (harborLoadFailed && !force) return undefined;
    harborLoadFailed = false;
    syncHarborOpeningState();
    const runLoad = async () => {
      harborBuildProgress = undefined;
      try {
        const mountFn = await harborLoader({
          ready: openingArtShown(),
          onProgress: (value) => {
            harborBuildProgress = Math.max(harborBuildProgress ?? 0, clamp(value, 0, 1));
            openingTasks.noteArrival();
            harborTasks?.noteArrival();
          },
        });
        if (typeof mountFn !== 'function') throw new Error('大地图加载失败');
        return mountFn;
      } finally {
        // A failed download leaves the wait and its timer behind.
        releaseHarborBuild?.();
      }
    };
    const activeTasks = harborTasks?.active ? harborTasks : openingTasks.active ? openingTasks : undefined;
    const pending = (activeTasks ? activeTasks.run('harbor:module', runLoad) : runLoad())
      .then((mountFn) => {
        harborLoadPromise = undefined;
        harborMountFn = mountFn;
        harborLoadFailed = false;
        syncHarborOpeningState();
        requestRender();
        return mountFn;
      }, () => {
        harborLoadPromise = undefined;
        harborLoadFailed = true;
        reportAssetLoadFailure();
        syncHarborOpeningState();
        markDirty();
        return undefined;
      });
    harborLoadPromise = pending;
    return pending;
  }

  async function retryHarborLoad() {
    if (harborTasks) {
      const failedKeys = new Set(harborTasks.snapshot().failed.map((task) => task.key));
      const failedUrls = [...failedImages].filter((url) => failedKeys.has('image:' + url));
      await Promise.allSettled(failedUrls.map((url) => {
        if (Assets.abandon(url as string)) return undefined;
        let unloading = unloadingImages.get(url);
        if (!unloading) {
          unloading = Assets.unload(url as string).catch(() => {}).finally(() => {
            if (unloadingImages.get(url) === unloading) unloadingImages.delete(url);
          });
          unloadingImages.set(url, unloading);
        }
        return loadWithDeadline(() => unloading, 5000);
      }));
      for (const url of failedUrls) failedImages.delete(url);
      harborTasks.clearFailures(failedKeys);
    }
    harborLoadFailed = false;
    syncHarborOpeningState();
    harborOpening?.retryArt();
    return ensureHarborLoaded(true);
  }

  function beginHarborOpening(fade: { enterMs?: number; leaveMs?: number } = {}) {
    if (harborOpening || offlineOpening) return;
    if (developmentToolsEnabled) closeEstateDevelopmentPanel();
    endTaskGuide();
    const logoPath = openingLogoPathFor();
    const completedArt = openingScreen.completedArt;
    const cachedManagerArt = lastManagerArt ?? (completedArt && !completedArt.isHouse ? completedArt : undefined);
    const preparedArt = cachedManagerArt
      ? (cachedManagerArt.logoPath === logoPath
        ? cachedManagerArt
        : { ...cachedManagerArt, logoPath: undefined, textures: { ...cachedManagerArt.textures, logo: undefined } })
      : undefined;
    const logoTexture = preparedArt
      ? undefined
      : (completedArt?.logoPath === logoPath ? completedArt.textures?.logo : undefined);
    harborTasks = createLoadingTasks(markDirty);
    harborOpening = createLoadingScreen(app, {
      preparedArt, logoTexture, tasks: harborTasks, stage: harborStage, ...fade,
      load: (url, scaleMode = 'linear', required = true) => {
        const tasks = harborTasks;
        const key = 'image:' + url;
        const request = loadOpeningImage(url, scaleMode, required, tasks);
        // An earlier optional rotation may still be pending or have failed
        // outside this registry. If now required, include it in Retry.
        if (!required || tasks.state(key) || textures.has(url)) return request;
        return tasks.run(key, async () => {
          const image = await request;
          if (!image || image.destroyed) throw new Error('图片无效');
          return image;
        }, { stalls: true, onLate: lateOpeningImage }).catch(() => undefined);
      },
      markDirty,
      retry: retryHarborLoad,
      onComplete: () => {
        if (harborOpening?.completedArt && !harborOpening.completedArt.isHouse) {
          lastManagerArt = harborOpening.completedArt;
        }
        cancelHarborOpening();
      },
    });
    if (!preparedArt && world) harborOpening.setWorld(world);
    if (harborLoadPromise) {
      const inFlight = harborLoadPromise;
      void harborTasks.run('harbor:module', async () => {
        const mountFn = await inFlight;
        if (!mountFn) throw new Error('大地图加载失败');
        return mountFn;
      }).catch(() => {});
    }
    syncHarborOpeningState();
    syncLinePreviews();
    root.eventMode = 'none';
    pressedPointer = null;
    treeGesture = false;
    coast = null;
    const cancelSlider = sliderDrag?.cancel;
    sliderDrag = null;
    endPointer(undefined, true);
    cancelSlider?.();
    if (layout) harborOpening.resize(layout);
    markDirty();
  }

  function cancelHarborOpening(silent = false) {
    if (!harborOpening) return;
    harborReturn = undefined;
    harborOpening.cancel();
    harborOpening = undefined;
    harborTasks = undefined;
    saveCover = undefined;
    root.eventMode = centerModalActive() || offlineOpening ? 'none' : 'static';
    if (!silent) {
      flushDeferredOffline();
      consumePendingHouseRoute();
      for (const page of entertainmentPages) page.consumePendingRoute();
      syncLinePreviews();
    }
    markDirty();
  }

  // Before 「继承存档」 swaps the saves: fades the opening screen in over the new estate and resolves once it covers
  // everything. It fades out when the inherited estate's map is ready. Other save changes are not covered.
  function coverSaveChange(): Promise<void> {
    if (!inheriting || !openingScreen.complete || !harborMountFn || harborOpening || offlineOpening) return Promise.resolve();
    saveCover = 'old';
    beginHarborOpening({ enterMs: 450, leaveMs: 600 });
    return harborOpening.covered;
  }

  // Startup, before offline settlement and the first commit: lock the opening art and start its
  // download together with the map's. A direct house, mahjong or boardGame link loads no map. Repeated calls do nothing.
  function prepareOpening(nextWorld) {
    if (openingScreen.complete || !nextWorld) return;
    estateWeatherSession.prepare();
    const house = routedHouse(nextWorld);
    const directEntertainment = !house && entertainmentPages.some((page) => page.routed(nextWorld));
    openingScreen.setWorld(nextWorld, house);
    if (!house && !directEntertainment) void ensureHarborLoaded();
  }

  function requestHarborLoad() {
    if (harborMountFn || !harborLoader) return;
    if (openingScreen.complete && !offlineOpening && !harborOpening) beginHarborOpening();
    void ensureHarborLoaded();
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

  // Loads one expression ahead, so that the portrait never blanks when it changes to it. Repeated calls
  // request nothing more.
  function preloadPortrait(role, gender, expression) {
    const url = assetUrl(managerPortraitPath(role, gender, expression));
    touchImage(url, 'scene');
    if (!textures.has(url)) void loadImage(url, false);
  }

  // Whenever a manager or merchant portrait is shown, its plain portrait is loaded too. The gift reaction
  // ('happy') is loaded by the gift dialogs, once a wished item is about to be given (preloadWishedPortrait).
  function preloadPlainPortrait(role, gender) {
    preloadPortrait(role, gender, 'smile');
  }

  // Evicts least recently drawn icons and scenes beyond their limits. Only loaded textures that
  // no animation uses and the current page has not drawn are candidates.
  function trimImages() {
    const kept = (url) => pinnedImages.has(url) || entertainmentPages.some((page) => page.portraits.has(url));
    for (const [category, limit] of [['icon', iconCacheLimit], ['scene', sceneCacheLimit]] as [string, number][]) {
      let count = 0;
      for (const [url, kind] of imageUse) if (kind === category && textures.has(url) && !kept(url)) count += 1;
      if (count <= limit) continue;
      for (const [url, kind] of imageUse) {
        if (count <= limit) break;
        if (kind !== category || !textures.has(url) || kept(url) || imagesInUse.has(url) ||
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

  function mountWeatherImage(parent, pathFor, box, { crop, rounded, outdoor }: any) {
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
    const rain = outdoor && mountSceneRain(layer, box);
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
      // The mask is hidden together with its layer, so a hidden layer leaves no visible mask behind (pixijs#12295).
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

  // Evicting an icon or a 3D preview releases its grayscale copy with the original.
  function grayscaleTexture(original: Texture) {
    const cached = grayscaleTextures.get(original);
    if (cached) return cached;
    const copy = new Texture({ source: CanvasSource.grayscaleCopy(original.source) });
    grayscaleTextures.set(original, copy);
    original.once('destroy', () => {
      grayscaleTextures.delete(original);
      copy.destroy(true);
    });
    return copy;
  }

  function drawImage(parent, id, x, y, w, h, crop = false, trackViewport = true,
    { smooth = false, silhouette = false, grayscale = false }: any = {}) {
    if (!id || w < 1 || h < 1) return;
    if (drawnIcons[id]) { drawPixelIcon(parent, drawnIcons[id], x, y, w, h); return; }
    const manager = managerAsset(id);
    const hero = heroKeys.has(id);
    const scene = sceneKeys.has(id);
    if (!hero && !scene && !hasIcon(id)) return;
    const url = assetUrl(imageAssetPath(id));
    touchImage(url, scene || manager && !manager.startsWith('icons/') ? 'scene' : hero ? undefined : 'icon');
    const portraitOf = manager?.match(/^portraits\/([^/]+)\/(female|male)-/);
    if (portraitOf) preloadPlainPortrait(portraitOf[1], portraitOf[2]);
    const shown = (texture) => grayscale ? grayscaleTexture(texture)
      : silhouette ? silhouetteTexture(url, texture) : smooth ? smoothTexture(url, texture) : texture;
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
      // A locked card can open while another view is already loading this icon.
      if ((grayscale || !loadingImages.has(url)) && !failedImages.has(url)) {
        loadImage(url).then((asset) => { if (asset) requestRender(); });
      }
      return;
    }
    mountImage(parent, shown(texture), x, y, w, h, crop, scene);
  }

  const nineSliceTextures = new WeakMap<Texture['source'], Map<number, Texture[]>>();

  function drawNineSlice(parent, id, x, y, w, h, sliceSrc, borderDraw) {
    if (!id || w < 1 || h < 1 || !hasIcon(id)) return;
    const url = assetUrl(imageAssetPath(id));
    touchImage(url, 'icon');
    const texture = textures.get(url);
    if (!texture || texture.destroyed || texture.source.destroyed) {
      if (!loadingImages.has(url) && !failedImages.has(url)) {
        loadImage(url).then((asset) => { if (asset) requestRender(); });
      }
      return;
    }
    const baseX = texture.frame.x;
    const baseY = texture.frame.y;
    const srcW = texture.frame.width;
    const srcH = texture.frame.height;
    if (srcW < 3 || srcH < 3) return;
    const s = Math.max(1, Math.min(Math.round(sliceSrc), Math.floor((srcW - 1) / 2), Math.floor((srcH - 1) / 2)));
    let bySlice = nineSliceTextures.get(texture.source);
    if (!bySlice) {
      bySlice = new Map();
      nineSliceTextures.set(texture.source, bySlice);
    }
    let slices = bySlice.get(s);
    if (!slices || slices.length !== 9 || slices.some((slice) => slice.destroyed)) {
      slices = [];
      const sx = [baseX, baseX + s, baseX + srcW - s];
      const sw = [s, srcW - s * 2, s];
      const sy = [baseY, baseY + s, baseY + srcH - s];
      const sh = [s, srcH - s * 2, s];
      for (let row = 0; row < 3; row += 1) {
        for (let col = 0; col < 3; col += 1) {
          slices.push(new Texture({
            source: texture.source,
            frame: new Rectangle(sx[col], sy[row], sw[col], sh[row]),
          }));
        }
      }
      bySlice.set(s, slices);
    }
    const x0 = Math.round(x);
    const y0 = Math.round(y);
    const x3 = Math.round(x + w);
    const y3 = Math.round(y + h);
    const drawW = x3 - x0;
    const drawH = y3 - y0;
    if (drawW < 1 || drawH < 1) return;
    const b = Math.max(0, Math.round(Math.min(borderDraw, Math.floor(drawW / 2), Math.floor(drawH / 2))));
    const x1 = x0 + b;
    const x2 = x3 - b;
    const y1 = y0 + b;
    const y2 = y3 - b;
    const dx = [x0, x1, x2];
    const dw = [x1 - x0, x2 - x1, x3 - x2];
    const dy = [y0, y1, y2];
    const dh = [y1 - y0, y2 - y1, y3 - y2];
    const group = new Container({ label: `nine-slice:${id}` });
    group.eventMode = 'none';
    for (let row = 0; row < 3; row += 1) {
      const cellH = dh[row];
      if (cellH < 1) continue;
      for (let col = 0; col < 3; col += 1) {
        const cellW = dw[col];
        if (cellW < 1) continue;
        const sprite = new Sprite({
          texture: slices[row * 3 + col],
          roundPixels: true,
          width: cellW,
          height: cellH,
        });
        sprite.eventMode = 'none';
        sprite.position.set(dx[col], dy[row]);
        group.addChild(sprite);
      }
    }
    parent.addChild(group);
    markDirty();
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
      const label = textNode(parent, entry.text != null ? entry.text : (icon || entry.icon ? compact(entry.value) : ''), 0, 0, width,
        { size, color: entry.tone === 'danger' ? palette.red : color, weight: icon ? '700' : '600', wrap: false, fit: false });
      const offset = icon ? iconSize + iconGap : 0;
      const mark: any = entry.marketRate ? marketMark(parent, width, entry.marketRate, size, trackViewport) : undefined;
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
      // The mask is hidden together with its portrait, so a hidden portrait leaves no visible mask behind (pixijs#12295).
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
      preloadPlainPortrait(speech.role, speech.gender);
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

  // `guide` (optional) names the control for the task guide (task-guide.ts); it rides on the control.
  function hitAt(g, parent, x, y, width, height, fn, guide?) {
    g.eventMode = 'static';
    g.cursor = 'pointer';
    const hitArea = new Rectangle(x, y, width, height);
    g.hitArea = hitArea;
    const run = (event?) => {
      if (blockTap || waiting || centerModalActive() || openingBlocked()) return;
      if (developmentToolsEnabled) settingsTitleClicks = 0;
      if (event) point = root.toLocal(event.global);
      else point = root.toLocal(parent.toGlobal({ x: hitArea.x + hitArea.width / 2, y: hitArea.y + hitArea.height / 2 }));
      fn(event);
    };
    g.on('pointertap', run);
    const control: any = { run, parent, x, y, width, height };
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
      if (blockTap || waiting || centerModalActive() || openingBlocked()) return;
      if (developmentToolsEnabled) settingsTitleClicks = 0;
      if (event) point = root.toLocal(event.global);
      else point = root.toLocal(parent.toGlobal({ x: x + width / 2, y: y + height / 2 }));
      float(reason, { tone: 'danger' });
    });
  }

  // A small round 「？」 drawn around its own origin (the circle's center); the caller positions it.
  // Its tap runs `fn` only: it owns its surface, so the enclosing card's tap does not fire.
  function helpButton(parent, size, fn, minimumHit = 30) {
    const { holder, face, hit } = mountHelpMark(parent, size, {
      palette,
      minimumHit,
      focused: !waiting && controls.length === focusIndex,
      drawLabel: (target, text, width, style) => textNode(target, text, 0, 0, width, { ...style, wrap: false }),
    });
    if (!waiting) hitAt(face, holder, -hit / 2, -hit / 2, hit, hit, (event) => {
      event?.stopPropagation();
      fn();
    });
    return holder;
  }

  function directionIcon(parent, direction, x, y, width, height, { arrow = false, color = palette.ink }: any = {}) {
    return drawPixelIcon(parent, { kind: arrow ? 'arrow' : 'chevron', direction, color }, x, y, width, height);
  }

  function transitionNode(parent, from, to, x, y, width,
    { size = 16, color = palette.ink, arrowColor = color, align = 'right' }: any = {}) {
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

  function buttonCaptionMetrics(width, height, options: any = {}) {
    const faceHeight = Math.max(1, height - (options.segment ? 4 : 3));
    const contentHeight = Math.max(1, faceHeight - (options.compactLabel ? 2 : 4));
    const iconSize = Math.min(18, contentHeight);
    // leadingIconSize: a larger leading icon than the label-sized one, e.g. the map's build button.
    const leadSize = Math.min(options.leadingIconSize ?? iconSize, contentHeight);
    const icon = options.icon && hasIcon(options.icon) && width >= 63 ? leadSize + 3 : 0;
    const trailing = options.trailingIcon && hasIcon(options.trailingIcon) ? iconSize + 4 : 0;
    // midIcon + midText continue the label after it: label, icon, then midText on one line.
    const midSize = Math.min(options.midIconSize ?? iconSize, contentHeight);
    const mid = options.midIcon && hasIcon(options.midIcon) ? midSize + 4 : 0;
    // checked (boolean) leads the content with a checkbox; a tick inside marks the on state.
    const check = typeof options.checked === 'boolean' ? iconSize + 5 : 0;
    const chrome = check + icon + trailing + mid;
    return {
      faceHeight, contentHeight, iconSize, leadSize, icon, trailing, midSize, mid, check, chrome,
      captionWidth: Math.max(1, width - 8 - chrome),
    };
  }

  // Label font size buttonAt picks for a text button: shrinks with the label length to fit the width.
  function buttonLabelSize(width, height, label, options: any = {}) {
    const { mid, captionWidth } = buttonCaptionMetrics(width, height, options);
    const baseSize = options.emphasis ? 23 : 18;
    // Half-width characters (digits, Latin letters, spaces) take about 0.6 of a full-width glyph.
    const labelUnits = Array.from(String(label) + (mid ? String(options.midText ?? '') : ''))
      .reduce((units, char) => units + (char.charCodeAt(0) < 0x2e80 ? 0.6 : 1), 0);
    return options.compactLabel ? 15 * scale() : Math.min(baseSize * scale(),
      (captionWidth - 2) / Math.max(2, labelUnits));
  }

  function buttonAt(parent, x, y, width, height, label, fn, options: any = {}) {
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
      g = drawRaisedButtonFace({
        panel, parent, x, y, width, height, fill, stroke, palette,
        shadow: green ? 0x205e28 : gold ? 0xb77919 : RAISED_BUTTON_SHADOW,
        highlight: green ? null : RAISED_BUTTON_HIGHLIGHT,
      });
    }
    const role = closeOrBackRole(label, options.role);
    const iconOnly = options.iconOnly ?? (role === 'close' ? 'close' : role === 'back' ? 'chevron-left' : undefined);
    if (iconOnly) {
      const size = Math.min(options.iconOnlySize ?? 24, Math.max(8, Math.min(width, height) - 8));
      drawImage(parent, iconOnly, x + (width - size) / 2, y + (height - size) / 2, size, size,
        false, true, { smooth: !!options.iconOnlySize, grayscale: options.grayscaleIcon });
    } else {
      const faceY = y + (options.segment ? 2 : 0);
      const {
        faceHeight, contentHeight, iconSize, leadSize, icon, trailing, midSize, mid, check, captionWidth,
      } = buttonCaptionMetrics(width, height, options);
      // labelSize: a row-wide size chosen by buttons({ uniformLabel }).
      const size = options.labelSize ?? buttonLabelSize(width, height, label, options);
      // A wrapped caption shrinks as a block when its lines overflow the button face; a compact
      // caption stays on one line and scales to the content box; singleLineLabel keeps one line
      // with fitTextWidth fallback so narrow segmented tabs never wrap or spill past their pill.
      const singleLine = Boolean(options.compactLabel || options.singleLineLabel);
      const caption = textNode(parent, label, 0, 0, captionWidth,
        { size: Math.max(8, size), align: 'center', color: disabled ? palette.muted : green ? palette.cream : palette.ink,
          weight: '750', wrap: !singleLine, fit: !options.compactLabel, maxHeight: faceHeight });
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
      if (icon) drawImage(parent, options.icon, contentLeft + check, faceY + (faceHeight - leadSize) / 2, leadSize, leadSize);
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
      closeHouseRoofColor(false);
      navigationMenu = undefined;
    }
    if (modal === dialog) return;
    if (modal?.sample) delete modal.sampledValue;
    modal = dialog;
    nextDialogSampleAt = 0;
    updateDialogSampleProgress = undefined;
    if (modal?.sample) sampleDialog(performance.now());
    activeHouse?.controller.onDialogStateChange?.();
  }

  // A report arriving during an overwrite must not take its Back step or cover the
  // placement it returns to. Recheck the report ID after editing / line detail ends.
  function flushDeferredOffline() {
    if (!deferredOffline || confirmFollowUps.length || merchantNotice || taskTalk?.inherited || centerModalActive() || confirmEntry || navigation?.returning || openingBlocked() ||
        waiting || building || status?.busy || estateMap?.edit || houseRoofColorDraft || activeHouse || activeEntertainment() ||
        houseRoutePending() || entertainmentRoutePending() ||
        modal || pendingModal || navigationMenu) return;
    const { title, draw, options } = deferredOffline;
    deferredOffline = undefined;
    if (world && options.available(world)) setDialog(title, draw, options);
  }

  function setDialog(title, draw, options: any = false) {
    // The report follows the manager's word that the save was inherited.
    if (options?.flow === 'offline-report' && (confirmFollowUps.length || merchantNotice || taskTalk?.inherited || centerModalActive() ||
        confirmEntry || deferredOffline || activeHouse || activeEntertainment() || houseRoutePending() || entertainmentRoutePending())) {
      deferredOffline = { title, draw, options };
      return;
    }
    if (navigation?.returning) return;
    closeHouseRoofColor(false);
    coast = null;
    const info = typeof options === 'object'
      ? { title, draw, scroll: 0, ...options } : { title, draw, scroll: 0, center: options };
    info.routeKey = String(++routeDialogSequence);
    info.parentDialog = modal;
    info.ownerPage = current;
    info.navigationEpoch = navigationEpoch;
    if (current === '行脚商') info.merchantDialogEpoch = merchantDialogEpoch;
    if (current === homePage && (taskGuide?.lessonId || lesson)) info.guidedVisit = true;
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
    if (!openingScreen.complete || offlineOpening || harborOpening || !world || status?.busy || document.hidden || waiting || modal || pendingModal ||
        navigationMenu || navigation?.returning || building || pendingRender || drag || sliderDrag || treeGesture ||
        centerModalActive() || confirmFollowUps.length || merchantNotice || deferredOffline || estateMap?.edit || houseRoofColorDraft || activeHouse || activeEntertainment() ||
        houseRoutePending() || entertainmentRoutePending() ||
        pendingPlacement || pendingDecorationEdit || pendingBuildingView !== undefined || mapActionAfterReturn || drawerMoving() ||
        onboardingShown() || intro || taskTalk || estateDevelopmentPanel?.isOpen || developmentPanelRequest ||
        pressedPointer !== null || !isAvailable()) return false;
    endTaskGuide();
    let message = '';
    let opening = false;
    let invalidated = false;
    let dismissed = false;
    const shown = centerConfirm.show({
      title: () => t('hud.update.title'), body: () => t('hud.update.ready'),
      cancel: () => t('hud.update.later'), confirm: () => t('hud.update.confirm'), tone: 'gold',
      status: busy => opening ? t('hud.update.opening') : busy ? t('hud.update.saving')
        : invalidated ? t('hud.update.changed') : message,
      disabledReason: () => invalidated ? t('hud.update.staleReason') : !isAvailable() ? t('hud.update.unavailableReason') : '',
      async onConfirm() {
        try {
          const result = await accept();
          if (result?.ok) { opening = true; return 'reload'; }
          message = result?.message || t('hud.update.failed');
        } catch { message = t('hud.update.failed'); }
        return 'retry';
      },
      onDismiss() { dismissed = true; onDismiss?.(); },
    });
    if (!shown) return false;
    return { invalidate() {
      if (dismissed) return;
      invalidated = true;
      centerConfirm.refresh();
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

  function managerBannerDialog(top = modal) {
    for (let dialog = top; dialog; dialog = dialog.parentDialog) {
      if (dialog.lineDetailKind || dialog.buildMenu || dialog.shopKind || dialog.lineBanner || dialog.saveBanner) return dialog;
    }
  }

  // Line details, the build menu, shops, 「全部产线」, 「智能排产」, 「产线升级」 and 「存档管理」 own their conversations through
  // the dialogs opened over them that have no banner of their own.
  function managerBannerOwner() {
    return managerBannerDialog() ?? locals[current];
  }

  function conversationFor(owner, role, gender, greeting, { inCard = false }: any = {}) {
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

  function bannerSpeech(owner, { role, gender, greeting, messages = [], nextGreeting, message }) {
    const speech = conversationFor(owner, role, gender, greeting);
    managerCandidates.set(role + ':' + gender, { messages, nextGreeting });
    const selection = managerSelections.get(speech);
    if (selection && selection.candidates !== JSON.stringify(messages)) managerSelections.delete(speech);
    speech.offer(managerSelections.get(speech)?.line ?? message ?? managerDailyLines.get(speech));
    return speech;
  }

  function queueManagerSpeech(role, gender, line, { inCard = false }: any = {}) {
    const owner = modal?.managerRole === role && modal.managerFocus !== '管理员资料' ? modal : managerBannerOwner();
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

  function advanceManagerSpeech(role, gender, { messages, nextGreeting, inCard = false }: any = {}) {
    const now = performance.now();
    if (now - (managerTapTimes.get(role) ?? -Infinity) < 300) return;
    managerTapTimes.set(role, now);
    const owner = modal?.managerRole === role && modal.managerFocus !== '管理员资料' ? modal : managerBannerOwner();
    const speech = conversationFor(owner, role, gender, undefined, { inCard });
    const candidates = messages ?? (inCard ? [] : managerCandidates.get(role + ':' + gender)?.messages) ?? [];
    const nextDaily = nextGreeting ?? managerCandidates.get(role + ':' + gender)?.nextGreeting;
    const currentText = speech.line?.text;
    const help = candidates.filter((line, index) => line?.text &&
      candidates.findIndex((other) => other?.text === line.text) === index);
    const currentIndex = help.findIndex((line) => line.text === currentText);
    const another = help.find((line, index) => index > currentIndex && line.text !== currentText)
      ?? help.find((line) => line.text !== currentText);
    // A build tab, a `lineBanner` dialog and 「存档管理」 have one hint. Continue from the last greeting when it is tapped again.
    const previousGreeting = (owner.buildMenu || owner.lineBanner || owner.saveBanner) && !inCard ? managerDailyLines.get(speech)?.text : undefined;
    const daily = !another && nextDaily?.(previousGreeting ?? currentText);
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

  // Back: one step, first through the dialog's own earlier steps (canStepBack).
  function closeDialog() {
    return leaveDialog();
  }

  // × on a dialog closes that dialog only, whatever its own earlier steps. A repeated tap can still
  // reach the × of a dialog that has closed while its rebuild is pending.
  function closeDialogDrawer() {
    if (modal) void leaveDialog({ replace: true });
  }

  async function leaveDialog(options?) {
    if (waiting || navigation?.returning) return;
    const shown = modal;
    if (shown?.closing) return;
    if (shown?.onClose) {
      shown.closing = true;
      try {
        if (await shown.onClose(options) === false || modal !== shown) return;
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

  // A guide's ring waits while a merchant sale hold is being saved (guided play §5.8).
  async function reserveMerchantSale(hold) {
    merchantSaleReserving += 1;
    try { return await dispatch('reserveMerchantSale', hold); }
    finally {
      merchantSaleReserving -= 1;
      if (taskGuide) requestRender();
    }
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

  // Production line tabs (docs/tasks/2026-12-19-production-line-tabs.md): one production page swaps
  // for another in the open drawer, as go() changes pages. Each page keeps its own locals (scroll,
  // filters); Back still leads to where the first production page was entered from, and the
  // browser entry is replaced so Back does not step through the tabs.
  function switchProductionPage(page) {
    if (page === current || !Object.hasOwn(productionPageKinds, page) || !Object.hasOwn(productionPageKinds, current) ||
        waiting || navigation?.returning || modal || pendingModal) return;
    pendingPageGuide = undefined;
    navigationMenu = undefined;
    if (developmentToolsEnabled) {
      settingsTitleClicks = 0;
      closeEstateDevelopmentPanel();
    }
    coast = null;
    rememberContext();
    resetManagerSpeech();
    current = page;
    delete locals[page].managerSpeechKeys;
    delete locals[page].managerReplyRoles;
    // One-shot entry focus belongs to the navigation that set it.
    delete locals[page].focusSlot;
    delete locals[page].focusSource;
    onNavigate?.(current);
    activateDialog(undefined);
    focusIndex = -1;
    recordRoute(true);
    redraw();
  }

  // `deferred`: hide the list now and rebuild on the next frame (scrolling is applying in place).
  function closeSelectPopup(deferred = false) {
    if (!selectPopup) return false;
    if (selectPopup.layer && !selectPopup.layer.destroyed) selectPopup.layer.visible = false;
    selectPopup = undefined;
    markDirty();
    if (deferred) requestRender();
    else redraw();
    return true;
  }

  function hasMerchantRefreshNotice() {
    return Boolean(merchantNotice);
  }

  // The shelf changed on the open trading page: the page starts afresh under one notice. Returns whether
  // the notice displaced the offline report, which `afterClose` shows again.
  function merchantBatchChanged(afterClose) {
    if (current !== '行脚商') return false;
    // Shelf changes do not invalidate expedition cargo or its independent quote.
    const { tab } = locals.行脚商;
    if ((tab ?? '远征') === '远征') return false;
    // A second change before the notice is closed needs no other one.
    if (merchantNotice) return false;
    const notice = merchantNotice = { afterClose };
    if (centerModalActive() || confirmEntry) {
      // A restock confirmation still holds the page's Back step, so the address changes once it is gone.
      // One not submitted yet offered the previous shelf and closes.
      centerConfirm.cancel();
      clearMerchantPage(false);
      locals.行脚商.tab = tab;
      afterConfirm(() => openMerchantNotice(notice));
      return false;
    }
    const preemptedOffline = modal?.flow === 'offline-report' || pendingModal?.flow === 'offline-report';
    openMerchantNotice(notice);
    return preemptedOffline;
  }

  function openMerchantNotice(notice) {
    if (merchantNotice !== notice) return;
    if (current !== '行脚商') {
      endMerchantNotice(notice);
      return;
    }
    clearMerchantPage(false);
    pendingModal = undefined;
    activateDialog(undefined);
    focusIndex = -1;
    recordRoute(true);
    requestRender();
    afterConfirm(() => {
      if (merchantNotice !== notice) return;
      const shown = centerConfirm.show({
        title: () => t('hud.merchantRestocked'), body: () => t('hud.merchantRestockedBody'), icon: () => 'menu-merchant',
        cancel: () => t('common.gotIt'), tone: 'gold',
        onDismiss: () => endMerchantNotice(notice),
      });
      if (!shown) endMerchantNotice(notice);
    });
  }

  function endMerchantNotice(notice) {
    if (merchantNotice !== notice) return;
    merchantNotice = undefined;
    if (notice.afterClose) queueMicrotask(notice.afterClose);
    flushDeferredOffline();
  }

  function captureContext(sourceDialog = modal) {
    const local = locals[current];
    return {
      page: current, local: current === '行脚商'
        ? { tab: local.tab, scroll: local.scroll, merchantDialogEpoch }
        : copyViewState(local),
      modal: sourceDialog,
      houseId: activeHouse?.instanceId,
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
    closeHouseRoofColor(false);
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
    pageParent = current === '行脚商' ? mapParent(context.parent) : context.parent;
    linkedEntryParent = context.linkedEntryParent;
    pendingModal = undefined;
    activateDialog(availableDialog(context.modal) ? context.modal : undefined);
    focusIndex = -1;
    if (changedPage) onNavigate?.(current);
    return true;
  }

  // The parent of a page opened from the menu or a direct link. `implied`: the player has not opened it,
  // so × skips it; Escape and browser Back still lead to it.
  function defaultParent(page) {
    const parent = ['图鉴', '出售庄园', '角色管理', '成就', '统计', '出售庄园历史'].includes(page) ? '经营' : homePage;
    return {
      page: parent, local: copyViewState(locals[parent]), modal: undefined,
      parent: parent === homePage ? undefined : defaultParent(parent), epoch: navigationEpoch, implied: true,
    };
  }

  function mapParent(source) {
    for (let context = source; context; context = context.parent) {
      if (context.page === homePage && context.epoch === navigationEpoch) {
        return { ...context, modal: undefined, parent: undefined, linkedEntryParent: undefined };
      }
    }
    return { page: homePage, local: copyViewState(locals[homePage]), epoch: navigationEpoch };
  }

  // × on a page closes the catalog's item detail onto its list, otherwise the page onto the page or
  // dialog it was opened from, or onto the map.
  function closePageDrawer() {
    if (waiting || navigation?.returning || current === homePage || modal || pendingModal) return;
    coast = null;
    pendingPageGuide = undefined;
    applyingRoute = true;
    let moved;
    try {
      moved = current === '图鉴' && closeCatalogDetail(locals[current]) ||
        restoreContext(hasParentDrawer() && !pageParent.implied ? pageParent : mapParent(pageParent));
    } finally { applyingRoute = false; }
    if (moved) returnToRecordedParent();
  }

  // A map tap that opens something (a site, a line, the build menu, a chat or a move) while a page
  // or dialog is open first closes all of it, then runs as from the bare map. A dialog that keeps
  // itself open (a pending save) keeps the map action from running.
  async function replaceWithMapAction(run?) {
    if (waiting || navigation?.returning) return;
    if (current === homePage && !modal && !pendingModal) { run?.(); return; }
    for (let shown = modal; shown; shown = shown.parentDialog) {
      if (!availableDialog(shown) || !shown.onClose) continue;
      if (await shown.onClose({ replace: true }) === false) return;
    }
    if (waiting || navigation?.returning) return;
    coast = null;
    pendingPageGuide = undefined;
    pendingModal = undefined;
    focusIndex = -1;
    activateDialog(undefined);
    if (current !== homePage) restoreContext(mapParent(pageParent));
    mapActionAfterReturn = run;
    returnToRecordedParent();
    if (!navigation?.returning) flushMapAction();
  }

  function flushMapAction() {
    const run = mapActionAfterReturn;
    mapActionAfterReturn = undefined;
    if (run && !waiting && current === homePage && !modal && !pendingModal) run();
  }

  // Closes the whole stack, parent dialogs and pages included, back to the map. A dialog that refuses to
  // close (a pending save or import) keeps everything open.
  function closeAllDrawers() {
    void replaceWithMapAction();
  }

  // A page has a drawer to go back to when it was opened from another page, or from a dialog that is
  // still available (a dialog on the map included: Back reopens it over the map).
  function hasParentDrawer() {
    return Boolean(current !== homePage && pageParent && pageParent.epoch === navigationEpoch &&
      Object.hasOwn(pages, pageParent.page) && (pageParent.page !== homePage || availableDialog(pageParent.modal)));
  }

  // The catalog's item trail: ‹ goes back through it one item at a time.
  function canStepBack() {
    return current === '图鉴' && catalogCanStepBack(locals[current]);
  }

  // A production page entered from the map or from 「全部产线」 shows the house at the left. The line
  // tabs keep the page's origin, so switching them does not change this.
  function lineHomeShown() {
    if (!Object.hasOwn(productionPageKinds, current)) return false;
    return !hasParentDrawer() || (pageParent.page === homePage && Boolean(pageParent.modal?.lineOverview));
  }

  function backToParentDrawer() {
    if (waiting || navigation?.returning || modal || pendingModal) return;
    const step = canStepBack();
    if (!step && !hasParentDrawer()) return;
    if (developmentToolsEnabled) settingsTitleClicks = 0;
    coast = null;
    pendingPageGuide = undefined;
    applyingRoute = true;
    let moved;
    try { moved = step ? locals[current].onBack?.() : restoreContext(pageParent); }
    finally { applyingRoute = false; }
    if (moved) returnToRecordedParent();
  }

  function go(destination, options: any = {}, sourceDialog?) {
    const page = pageForRoute(destination, options.tab);
    if (needsProfileSetup() && page !== homePage) return;
    if (options.menu && page === homePage && current === homePage && !modal && !pendingModal) estateMap?.home();
    const tab = page === destination ? options.tab : undefined;
    if (!Object.hasOwn(pages, page) || navigation?.returning) return;
    if (page !== homePage) {
      pendingPlacement = undefined;
      pendingDecorationEdit = undefined;
      pendingBuildingView = undefined;
    }
    pendingHouseRoute = undefined;
    houseOpeningTarget = undefined;
    for (const page of entertainmentPages) page.cancelRoute();
    closeHouseRoofColor(false);
    closeHouse();
    for (const entertainment of entertainmentPages) entertainment.close(page !== homePage, true);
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
      options.slot !== undefined || options.source !== undefined || options.shop !== undefined;
    if (!changedPage && !directedEntry && modal) {
      dismissDialog();
      return;
    }
    const source = availableDialog(sourceDialog) && sourceDialog.ownerPage !== current
      ? { ...sourceDialog.pageContext, modal: sourceDialog }
      : captureContext(availableDialog(sourceDialog) ? sourceDialog : modal);
    if (page === homePage) pageParent = undefined;
    else if (page === '行脚商') pageParent = mapParent(source);
    // A menu switch hides the existing dialog. Keep its draft and return chain for Back.
    else if (options.menu) pageParent = modal ? source : defaultParent(page);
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
    if (page === '商业' && options.shop !== undefined && isShopKind(options.shop)) {
      locals[page].openShopKind = options.shop;
      locals[page].scroll = 0;
    }
    pendingModal = undefined;
    activateDialog(undefined);
    focusIndex = -1;
    recordRoute();
    redraw();
  }

  function back() {
    if ((waiting && !(activeEntertainment() && quietWaiting)) || navigation?.returning) return;
    if (developmentToolsEnabled) settingsTitleClicks = 0;
    coast = null;
    if (navigationMenu) { closeNavigationMenu(); return; }
    if (modal) { closeDialog(); return; }
    if (activeHouse) {
      if (activeHouse.controller.handleBack()) { markDirty(); return; }
      exitHouse();
      return;
    }
    for (const page of entertainmentPages) {
      if (!page.active) continue;
      if (page.active.controller.handleBack()) { markDirty(); return; }
      page.exit();
      return;
    }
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
    const entertainment = entertainmentPages.find((page) => page.active || page.routePending());
    if (entertainment) {
      return {
        ...routeForPage(homePage, undefined),
        id: undefined,
        house: undefined,
        ...(entertainment.routeKey === 'mahjong' ? { mahjong: true } : { boardGame: true }),
        dialog: undefined,
      };
    }
    const house = activeHouse?.instanceId ?? houseOpeningTarget ?? pendingHouseRoute;
    if (house != null) {
      return {
        ...routeForPage(homePage, undefined),
        id: undefined,
        house,
        dialog: modal?.routeKey,
      };
    }
    const local = locals[current];
    const tab = current === '图鉴' ? (local.showUses || local.tab === '用途' ? '用途' : undefined) : local.tab;
    return {
      ...routeForPage(current, tab),
      id: (current === '图鉴' ? local.id ?? local.catalogId : local.id ?? local.linkedResearchItem) || undefined,
      shop: current === '商业' && isShopKind(modal?.shopKind) ? modal.shopKind : undefined,
      house: undefined,
      dialog: modal?.routeKey,
    };
  }

  function recordRoute(replace = false) {
    if (!navigation || applyingRoute || navigation.returning) return;
    const route = routeSnapshot();
    const prior = navigation.active;
    if (prior && Object.keys(route).every((key) => route[key] === prior.route[key]) &&
        Object.keys(prior.route).every((key) => route[key] === prior.route[key])) {
      rememberContext();
      return;
    }
    // A purchase opening its line detail consumes the temporary Back step in place.
    if (confirmEntry && prior === confirmEntry) {
      confirmEntry = undefined;
      replace = true;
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
    closeHouseRoofColor(false);
    navigationMenu = undefined;
    if (developmentToolsEnabled) {
      settingsTitleClicks = 0;
      closeEstateDevelopmentPanel();
    }
    const entry = navigation.read();
    if (needsProfileSetup()) {
      pendingHouseRoute = undefined;
      houseOpeningTarget = undefined;
      for (const page of entertainmentPages) page.cancelRoute();
      if (activeHouse) closeHouse(true);
      for (const page of entertainmentPages) if (page.active) page.close(true, false);
      coast = null;
      applyingRoute = true;
      try {
        if (current !== homePage) {
          resetManagerSpeech();
          current = homePage;
          delete locals[homePage].managerSpeechKeys;
          delete locals[homePage].managerReplyRoles;
          onNavigate?.(current);
        }
        pageParent = undefined;
        linkedEntryParent = undefined;
        pendingModal = undefined;
        activateDialog(undefined);
        focusIndex = -1;
      } finally {
        applyingRoute = false;
      }
      recordRoute(true);
      if (!initial) redraw();
      return;
    }
    const targetHouse = Number.isSafeInteger(entry.route.house) && entry.route.house > 0 ? entry.route.house : undefined;
    const targetEntertainment = entertainmentPages.filter((page) => entry.route[page.routeKey]);
    for (const page of targetEntertainment) {
      if (initial || !page.active) continue;
      page.pendingRoute = false;
      redraw();
      return;
    }
    let leftEntertainment = false;
    for (const page of entertainmentPages) {
      const targeted = targetEntertainment.includes(page);
      if (!initial && page.active && !targeted) {
        page.close(Boolean(targetHouse || targetEntertainment.length), true);
        leftEntertainment = true;
      }
      page.pendingRoute = targeted && !page.active;
    }
    // Staying inside the same house while opening/closing a dialog (e.g. Back from #/house?house=3&dialog=1).
    if (!initial && activeHouse && targetHouse === activeHouse.instanceId) {
      pendingHouseRoute = undefined;
      coast = null;
      applyingRoute = true;
      try {
        pendingModal = undefined;
        activateDialog(availableDialog(entry.modal) ? entry.modal : undefined);
        activeHouse.controller.onDialogStateChange?.();
        focusIndex = -1;
      } finally {
        applyingRoute = false;
      }
      if (!entry.key || (entry.modal && !modal)) recordRoute(true);
      else rememberContext();
      redraw();
      return;
    }
    let leftHouse = false;
    if (!initial && activeHouse && targetHouse !== activeHouse.instanceId) {
      closeHouse(Boolean(targetHouse || targetEntertainment.length));
      leftHouse = true;
    }
    pendingHouseRoute = targetHouse;
    const { page: destination, tab: routeTab, id } = entry.route;
    const page = pageForRoute(destination, routeTab);
    if (!initial && (page !== homePage || targetHouse || targetEntertainment.length)) {
      pendingPlacement = undefined;
      pendingDecorationEdit = undefined;
      pendingBuildingView = undefined;
    }
    const tab = page === destination ? routeTab : undefined;
    applyingRoute = true;
    coast = null;
    const restoringTab = !modal && !entry.modal && page === current &&
      page === '研究' && routeSnapshot().tab !== routeTab;
    if (entry.backward && !leftHouse && !leftEntertainment && !targetHouse && !targetEntertainment.length && !restoringTab && (modal || current !== homePage)) {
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
      if (page === '商业') {
        if (entry.route.shop && isShopKind(entry.route.shop)) local.openShopKind = entry.route.shop;
        else delete local.openShopKind;
      }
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
    if (!initial && pendingHouseRoute != null) consumePendingHouseRoute();
    if (!initial) for (const page of entertainmentPages) page.consumePendingRoute();
  }

  function refresh() {
    recordRoute();
    redraw();
  }

  // A reward survives page rebuilds. Mount late images directly on its tile, including
  // loads already in flight for another page, without a redraw of the whole interface.
  const rewardNotice = createRewardNotice({
    textNode, textStyle, markDirty,
    rewardCue: (phase, index) => audio.rewardCue?.(phase, index),
    stopReward: () => audio.stopReward?.(),
    onEmpty() {
      // Closing the last reward unlocks the usual page and dialog checks. The
      // automatic lesson checkpoints are picked up by syncLessonVisit below.
      if (intro?.afterRewards || taskTalk?.afterRewards || guideClosing || pendingPageGuide ||
          pendingHelp || lesson?.queuedLead || houseCoursePendingSpeech || houseCoursePraisePending ||
          isHouseCourseLockedNow()) requestRender();
    },
    drawIcon(parent, icon, x, y, size) {
      const draw = () => drawImage(parent, icon, x, y, size, size, false, false);
      if (drawnIcons[icon]) return draw();
      const url = assetUrl(imageAssetPath(icon));
      touchImage(url, 'icon');
      if (textures.has(url)) return draw();
      loadImage(url, false).then(asset => {
        if (asset && !parent.destroyed) draw();
      });
    },
  });

  function toast(message, { placement = 'top' }: any = {}) {
    if (message?.rewards) {
      rewardNotice.reward(message.rewards);
      if (rewardNotice.pending) deferUnshownTelling();
      if (!message.text) return;
      message = message.text;
    }
    notices = { message, placement, expires: performance.now() + 2500 };
    drawFeedback();
  }

  // A float shows in the middle of the canvas. When the press that caused it lies within the
  // middle text area (plus a margin above and below), it moves above the press instead, where the
  // finger or cursor does not cover it. The choice is made once, when the label is first measured.
  function float(message, { tone }: any = {}) {
    floating = { message, tone, at: point ? { x: point.x, y: point.y } : undefined, started: performance.now(),
      touch: lastPressTouch };
    drawFeedback();
  }

  // In-scene feedback shown directly above a placed or edited object on the estate map or inside a
  // house: rises and fades immediately without a dark band. Falls back to the visible safe area's
  // center when `at` is missing or outside it.
  function sceneFloat(message, at?: { x: number; y: number }) {
    const anchor = at && Number.isFinite(at.x) && Number.isFinite(at.y) ? { x: at.x, y: at.y } : undefined;
    floating = { message, placement: 'spot', at: anchor, started: performance.now(), touch: lastPressTouch };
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
    // Numbered so a guide's closing step can tell the first action started after its tap (§6.5).
    const sequence = ++actionStarted;
    let succeeded = false;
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
      succeeded = true;
      if (result.float) float(result.float);
      if (result.toast) toast(result.toast);
      return result.qualityDraw ?? result.managerGift ?? result.giftAll ?? true;
    } finally {
      waiting = false;
      quietWaiting = false;
      actionEnded = sequence;
      settleGuideStep(sequence, succeeded);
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

  // A cloud save operation shares the save actions' lock. Undefined: another action holds it.
  async function cloudAction(operation) {
    if (waiting) return undefined;
    const lock = {};
    waiting = true;
    cloudLock = lock;
    try {
      const pending = operation();
      redraw();
      return await pending;
    } catch {
      return { ok: false };
    } finally {
      releaseCloudLock(lock);
      redraw();
    }
  }

  function releaseCloudLock(lock = cloudLock) {
    if (!lock || cloudLock !== lock) return;
    cloudLock = undefined;
    waiting = false;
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

  // The market mark can wrap below the name. Anchor the image to the name alone.
  function drawLabelIcon(parent, block, title, { id, span, silhouette }) {
    const size = span - 3;
    const left = block === title ? 0 : title.x;
    const center = (block === title ? 0 : title.y) + title.height / 2;
    block.y += Math.max(0, size / 2 - center);
    drawImage(parent, id, block.x + left - span, block.y + center - size / 2, size, size, false, true, { silhouette });
  }

  function marketLabel(parent, value, x, y, width, rate, options: any = {}) {
    if (!rate) {
      const title = textNode(parent, value, x, y, width, options);
      if (options.labelIcon) drawLabelIcon(parent, title, title, options.labelIcon);
      return title;
    }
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
      if (options.maxLines != null) fitTextBlock(title, options);
      if (title.width > span) title.scale.set(clampTextScale(span / title.width));
      title.x = inset(title.width);
      mark.layer.position.set(inset(mark.width), title.height + 1);
    }
    if (options.labelIcon) drawLabelIcon(parent, layer, title, options.labelIcon);
    return layer;
  }

  function layoutUI(parent, x, y, width, local, availableHeight, fullBleed = 0, pinTabs?, options: any = {}) {
    let cursor = y;
    const { viewport } = options;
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
      return Math.max(1, Math.floor((width + 7) / (minimum + 7)));
    };
    // `focusAt` (item index) scrolls the page so that item's row starts at the top of the viewport.
    function scrollChoices(items, onSelect, columns, heights, draw, { toggle = false, focusAt = -1 }: any = {}) {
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
    // together with the list geometry and waiting state (while waiting, an idle shape of the same
    // content is used first; see the shape lookup). Rows that are not built keep placeholder
    // controls at their indices, so control order, Tab scrolling and focus match the full list.
    // Rows draw anything a full list row draws, including 3D line previews (lineArt: a destroyed row
    // releases its preview; the scroll area's line observer runs after this list's observer, so a
    // row built on scrolling gets its preview in the same pass), countdowns and progress bars (they
    // drop themselves once their node is destroyed) and equal-height cells; `registerPlot`
    // animations are not supported. The content key must change whenever anything that sets the
    // row's height, controls, guide marks, images or watched slots changes; text that only follows
    // the clock (countdowns) stays out of it.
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
        const saved = { controls, scrollImages, listRow, imageTouchLog, yieldWatchLog };
        const registered = [];
        const touches = [];
        const watches = [];
        controls = registered;
        scrollImages = [];
        listRow = { layer: scratch, top: 0, observeIndicators: true };
        imageTouchLog = touches;
        yieldWatchLog = watches;
        try {
          const height = drawCells(scratch, entries, index, 0, () => {});
          return {
            height, touches, watches,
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
          yieldWatchLog = saved.yieldWatchLog;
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
        // The content key missed something that changes the controls: measure again next build. While
        // an action runs, a row drawn in the waiting state differs from the idle shape it borrowed by
        // design (see the shape lookup below), so that shape stays.
        if (!waiting) virtualRowShapes.delete(row.key);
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
      // Equal-height cards shift footer controls, including the cached guide and focus targets.
      const geometry = [x, cellWidth, count, equalHeight, availableHeight].join('\u0002');
      const idleScope = geometry + '\u00020\u00020';
      const scope = [geometry, waiting ? 1 : 0, quietWaiting ? 1 : 0].join('\u0002');
      // While an action runs (`waiting`, quiet or not), a row takes the idle shape already cached for its
      // content: its height, images, watched slots and placeholder controls. Only without one is the
      // row measured in the waiting state, cached under the waiting key. Rows built now are drawn in the
      // waiting state and register their real controls. Equivalence: the waiting state changes only
      // which controls and hit areas register (each `hitAt` behind `!waiting`, and buttonAt's quiet-less
      // `disabled`), focus outlines and button colours; no row height, position, image or watched slot
      // depends on it. Placeholders take no input meanwhile: taps reach only built rows, every control's
      // run returns while `waiting`, a placeholder hands input to its built row's control, and runAction
      // refuses a second action. runAction redraws when the action ends, which restores the idle shapes.
      // Within that window only control order differs from a full list drawn while waiting: a Tab step
      // or a quiet action's task-guide mark can still land on an unbuilt row's idle placeholder.
      const rows = [];
      for (let index = 0; index < items.length; index += count) {
        const entries = items.slice(index, index + count);
        const content = entries.map((entry, column) => keyOf(entry, index + column)).join('\u0001');
        const idleKey = idleScope + '\u0002' + content;
        const key = waiting && virtualRowShapes.has(idleKey) ? idleKey : scope + '\u0002' + content;
        let shape = virtualRowShapes.get(key);
        if (shape) virtualRowShapes.delete(key);
        else shape = measure(entries, index);
        virtualRowShapes.set(key, shape);
        if (virtualRowShapes.size > virtualRowShapeLimit) virtualRowShapes.delete(virtualRowShapes.keys().next().value);
        // A full list draws every row's images during the build; keep them in use the same way.
        for (const [url, category] of shape.touches) touchImage(url, category);
        // A full list's countdowns watch every row's slot for yield floats during the build; a row
        // scrolled into view later then shows a float that is still running, as a full list does.
        for (const watched of shape.watches) yieldWatch.set(yieldKey(watched), watched);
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
    const ui: any = {
      // A dialog that closes once its submission succeeds is drawn from the world before it until it has left.
      w: local.heldWorld ?? world, local, width, height: availableHeight, nightShift, refresh, back, action, quietAction, float, toast,
      currentWorld: () => world, reserveMerchantSale, switchMerchantTab, switchProductionPage,
      go: (page, settings) => go(page, settings, local.routeKey ? local : undefined),
      placeOnMap(kind,cost,plot,index=-1) {
        const guided=Boolean(taskGuide?.chain.some((step)=>step?.mark==='map.confirmPlace'));
        // A guided purchase previews on the empty plot nearest the town (no line, ghost or
        // decoration; guided play §5.3) instead of a matching ghost or a plot near the camera.
        if(guided&&!plot&&world) plot=nearestEmptyPlot(world)??plot;
        pendingPlacement={kind,cost,plot,index};
        // A chain that goes on to the placement panel's 「确认放置」 follows the purchase onto the map
        // (guided play §5.3: not a page change); any other guide ends here.
        if(guided){
          taskGuide.page=homePage;taskGuide.placing=true;taskGuide.placingSince=performance.now();
        }
        else endTaskGuide();
        if(current===homePage) dismissDialog();
        else go(homePage);
      },
      openBuildOnMap, editShopOnMap, enterBuilding, showBuildingOnMap,
      isActive: () => local.routeKey ? modal === local && local.navigationEpoch === navigationEpoch : locals[current] === local,
      // Whether an action or save operation runs now; action and quietAction refuse to start meanwhile.
      isBusy: () => waiting,
      saveManagement, saveAction, cloudAction,
      // The centered confirmation and text input, above every page and dialog.
      centerConfirm: (spec) => centerConfirm.show(spec), centerInput: (spec) => centerInput.show(spec),
      // Runs once the centered confirmation has left the screen and given its Back step back: closing this
      // dialog, starting an action that closes it, or asking the next confirmation.
      afterConfirm,
      // The operating clock at this moment; `w` and `currentWorld()` can be a few seconds older.
      clockNow: () => progressClock(performance.now()),
      dialog: setDialog, close: closeDialog, closeManagerGift, queueManagerSpeech, queueManagerReplies, advanceManagerSpeech,
      // The portrait of the thanks for a wished gift. Every gift dialog draws with this object, including
      // those opened from the map, and may ask again on each redraw.
      preloadWishedPortrait: (role, gender) => preloadPortrait(role, gender, 'happy'),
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
          isWaiting: () => waiting || !!navigationMenu || drawerMoving() || (local.routeKey ? modal !== local : Boolean(modal)),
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
      heading(value, { aside, asideNoWrap = false, asideFill = 'pale', style, size = style === 'production' ? 27 : 22, marketRate, maxLines }: any = {}) {
        const clearance = options.headingClearance;
        const headingWidth = clearance && cursor < clearance.bottom
          ? Math.max(1, Math.min(width, clearance.right - x)) : width;
        if (aside == null) {
          const t = marketLabel(parent, value, x, cursor + 2, headingWidth, marketRate, { size: size * scale(), weight: '800', maxLines });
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
            marketRate, { size: size * scale(), weight: '800', maxLines });
          info.position.set(x + headingWidth - info.width - 7,
            beside ? title.y + Math.max(0, (title.height - info.height) / 2) : title.y + title.height + 7);
          const badge = panel(parent, info.x - 6, info.y - 2, info.width + 13, info.height + 4,
            palette[asideFill], null, 13);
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
      titleBar(title, label, fn, allOptions: any = {}) {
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
      text(value, options: any = {}) {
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
      // A problem that needs attention: the alert mark and the message in red.
      alertText(value) {
        const size = 15 * scale();
        const label = textNode(parent, value, x + 24, cursor, Math.max(1, width - 24),
          { size, weight: '750', color: palette.red });
        const height = Math.max(20, label.height);
        label.y = cursor + (height - label.height) / 2;
        drawAlertMark(parent, x + 10, label.y + Math.min(label.height, Math.ceil(size * 1.36)) / 2);
        cursor += height + rowGap;
      },
      // Shared empty-list placeholder: a soft panel with a muted icon, message and optional hint.
      // `valueAtClock` adds a live clock line under the text; `progressAtClock` a live bar at the bottom.
      // `action` ({ label, onClick, tone, disabled, reason }) adds one button inside the box under the content.
      empty(message, { icon, hint, height = 112, valueAtClock, progressAtClock, action }: any = {}) {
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
      rewards(entries, { fontSize = 15, muted = false, align, label }: any = {}) {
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
      row(label, value, options: any = {}) {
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
        if (options.action) {
          const action = options.action;
          const buttonWidth = Math.max(88, Math.ceil(measureTextWidth(action.label, 16, '750')) + 26);
          const helpWidth = options.help ? 48 : 0;
          const beside = width - buttonWidth - 10 >= helpWidth + 92;
          const span = width - (beside ? buttonWidth + 10 : 0);
          const nameWidth = measureTextWidth(label, size, '750');
          const inline = nameWidth + helpWidth + 8 + measureTextWidth(value, 17, '800') <= span;
          const name = textNode(parent, label, x, start, span - helpWidth,
            { size, weight: '750', color: palette.muted });
          const state = textNode(parent, value, x, start, inline ? span - name.width - helpWidth - 8 : span - helpWidth,
            { size: 17, weight: '800', color: valueColor });
          const height = Math.max(48, inline ? Math.max(name.height, state.height) : name.height + state.height + 2);
          name.y = start + (inline ? (height - name.height) / 2 : (height - name.height - state.height - 2) / 2);
          state.position.set(inline ? x + span - state.width : x, inline ? start + (height - state.height) / 2 :
            name.y + name.height + 2);
          if (options.help) helpButton(parent, 21, options.help, helpWidth).position.set(
            x + (inline ? name.width : Math.max(name.width, state.width)) + helpWidth / 2, start + height / 2);
          const buttonTop = beside ? start + (height - 48) / 2 : start + height + 6;
          buttonAt(parent, beside ? x + width - buttonWidth : x, buttonTop, beside ? buttonWidth : width,
            48, action.label, action.onClick, { labelSize: 16 });
          cursor = (beside ? start + height : buttonTop + 48) + rowGap;
          return;
        }
        if (options.valueAtClock) value = options.valueAtClock(progressClock(performance.now()));
        const transition = value && typeof value === 'object' && value.from != null && value.to != null ? value :
          options.from != null && options.to != null ? { from: options.from, to: options.to } : undefined;
        const valueStr = transition ? number(transition.from) + ' ' + number(transition.to) : number(value);
        // By default the small round 「？」 follows the label.
        const helpSize = options.help ? Math.round(18 * Math.min(scale(), 1.3)) : 0;
        const helpRoom = helpSize ? helpSize + 6 : 0;
        if (options.noWrap && value != null && !options.marketRate && !options.valueMarketRate) {
          const inlineValueIcon = Boolean(icon && options.valueIcon);
          const valueIconSize = inlineValueIcon ? Math.round(size * 1.15) : 0;
          const valueIconGap = inlineValueIcon ? 3 : 0;
          const valueIconRoom = inlineValueIcon ? valueIconSize + valueIconGap : 0;
          const nameX = x + (options.valueIcon ? 0 : icon) + (options.pill ? 6 : 0);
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
          const height = Math.max(32, minimumHeight, Math.ceil(size * 1.36) + 4, options.valueIcon ? valueIconSize : icon);
          let valueIconNode: Container | undefined;
          const align = () => {
            amount.scale.set(1);
            const textWidth = nameWidth + Math.max(amount.width, baselineWidth);
            const fit = inlineValueIcon
              ? clampTextScale(Math.max(1, room - helpRoom - valueIconRoom - 6) / Math.max(1, textWidth))
              : clampTextScale(room / (nameWidth + helpRoom + Math.max(amount.width, baselineWidth) + 6));
            name.scale.set(fit);
            amount.scale.set(fit);
            name.y = start + (height - name.height) / 2;
            help?.position.set(name.x + name.width + 4 + helpSize / 2, start + height / 2);
            amount.position.set(x + width - amount.width, start + (height - amount.height) / 2);
            valueIconNode?.position.set(amount.x - valueIconGap - valueIconSize, start + (height - valueIconSize) / 2);
          };
          align();
          if (inlineValueIcon) {
            const iconX = amount.x - valueIconGap - valueIconSize;
            const iconY = start + (height - valueIconSize) / 2;
            if (options.valueAtClock) {
              valueIconNode = new Container();
              valueIconNode.eventMode = 'none';
              valueIconNode.position.set(iconX, iconY);
              parent.addChild(valueIconNode);
              drawImage(valueIconNode, options.icon, 0, 0, valueIconSize, valueIconSize, false, false,
                { silhouette: options.silhouette });
            } else {
              drawImage(parent, options.icon, iconX, iconY, valueIconSize, valueIconSize, false, true,
                { silhouette: options.silhouette });
            }
          }
          bindCountdownText(amount, options.valueAtClock, align, options.toneAtClock);
          if (background) paintPanel(background, x, start, width, height, palette.pale, null, 9);
          if (options.divider) parent.addChild(
            inkGraphics().rect(x, start + height, width, 1).fill({ color: palette.line, alpha: 0.7 }));
          cursor += height + (compactRow ? 3 : rowGap);
          return;
        }
        // Keep a plain value and its trailing 「？」 together, including the entire tap target.
        if (helpSize && options.helpAfterValue && value != null) {
          const hit = Math.max(30, helpSize + 12);
          const span = Math.max(1, width - hit);
          const amount = textNode(parent, valueStr, x, start, span,
            { size, align: 'right', weight: '800', color: valueColor, wrap: false });
          const room = span - amount.width - 12;
          const inline = !options.stack && scale() <= 1.45 && measureTextWidth(label, size, '750') <= room;
          const name = textNode(parent, label, x, start, inline ? room : width, { size, weight: '750' });
          const top = inline ? start : start + name.height + 2;
          const height = Math.max(hit, amount.height, inline ? name.height : 0);
          if (inline) name.y = top + (height - name.height) / 2;
          amount.y = top + (height - amount.height) / 2;
          helpButton(parent, helpSize, options.help, hit).position.set(x + width - hit / 2, top + height / 2);
          cursor = top + height + rowGap;
          return;
        }
        const iconFirst = Boolean(icon && options.valueIcon && options.iconBeforeValue);
        // A quoted item keeps this layout even when today's rate is neutral.
        const labelIcon = iconFirst && !transition && Object.hasOwn(options, 'valueMarketRate')
          ? { id: options.icon, span: icon, silhouette: options.silhouette } : undefined;
        let aWidth = options.stack || scale() > 1.45 || value == null ? width :
          Math.floor(width * (options.compact ? 0.68 : metric ? 0.65 : 0.53));
        const nameX = x + (options.valueIcon ? 0 : icon) + (options.pill ? 6 : 0);
        const amountSize = (metric || comparison ? 20 : compactRow ? 17 : 15) * scale();
        let requiredWidth = valueStr.length * amountSize * 0.55;
        if (labelIcon && aWidth < width) {
          requiredWidth = icon + measureTextWidth(valueStr, amountSize, '800') + (options.onClick ? 20 : 0);
          if (options.valueMarketRate) {
            const size = marketMarkSize(amountSize);
            const amount = CanvasTextMetrics.measureText(marketRateText(options.valueMarketRate),
              new TextStyle(textStyle(Infinity, { size, weight: '800', wrap: false })));
            requiredWidth += marketLabelGap + marketMarkLayout(Infinity, size, amount).width;
          }
          const labelWidth = Math.ceil(nameX - x + measureTextWidth(label, size, '750') + 12 + helpRoom);
          aWidth = labelWidth + requiredWidth <= width ? labelWidth : width;
        } else if (options.valueMarketRate && aWidth < width) {
          const measure = textNode(parent, label, 0, 0, width, { size, weight: '750', wrap: false, fit: false });
          aWidth = Math.min(aWidth, Math.ceil(nameX - x + measure.width + 12 + helpRoom));
          measure.destroy();
        }
        const a = marketLabel(parent, label, nameX, cursor + 2,
          x + aWidth - nameX - (value == null && options.onClick ? 20 : 0) - helpRoom, options.marketRate,
          { size, weight: '750' });
        const sameLine = !options.stack && value != null && scale() <= 1.45 && requiredWidth <= width - aWidth;
        let b;
        // `iconBeforeValue` draws the value icon left of the value text; the pair stays right-aligned.
        const valueLeft = (sameLine ? x + aWidth : x) + (iconFirst ? icon : 0);
        const valueTop = sameLine ? cursor : cursor + a.height + 2;
        const valueWidth = Math.max(1, (sameLine ? width - aWidth : width) -
          (options.valueIcon ? icon : 0) - (options.onClick ? 20 : 0));
        if (value != null) b = transition
          ? transitionNode(parent, transition.from, transition.to, valueLeft, valueTop, valueWidth,
            { size: amountSize, color: valueColor,
              arrowColor: comparison ? 0xce8918 : options.tone === 'danger' ? palette.red : palette.ink })
          : marketLabel(parent, valueStr, valueLeft, valueTop, valueWidth, options.valueMarketRate,
            { size: amountSize, align: 'right', weight: '800', color: valueColor, labelIcon });
        if (icon && options.valueIcon && !labelIcon) drawImage(parent, options.icon,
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
      detailRows(entries, { variant = 'label' }: any = {}) {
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
      button(label, fn, options: any = {}) {
        if (dialogContent && closeOrBackRole(label, options.role)) return;
        const h = Math.max(48, Math.ceil(27 * scale()));
        const large = options.style === 'primary' || options.style === 'production';
        const buttonWidth = Math.min(width, options.maxWidth ?? Math.min(480, options.style === 'primary' ? width * 0.86 : width));
        buttonAt(parent, x + (width - buttonWidth) / 2, cursor, buttonWidth, h, label, fn,
          { emphasis: large, ...options });
        cursor += h + rowGap;
      },
      iconButton(icon, label, fn, { align = 'right', ...options }: any = {}) {
        const height = Math.max(44, Math.ceil(26 * scale()));
        const left = align === 'left' ? x : align === 'center' ? x + (width - height) / 2 : x + width - height;
        buttonAt(parent, left, cursor, height, height, label, fn, { ...options, iconOnly: icon });
        cursor += height + rowGap;
      },
      // uniformLabel: the whole list stays on one line and every label uses the smallest fitted size.
      // trailing: optional { icon, label, onClick } square icon button at the right end of the first row;
      // the buttons share the remaining width.
      buttons(list, { style, size, compact = false, uniformLabel = false, trailing }: any = {}) {
        if (dialogContent) list = list.filter((item) => closeOrBackRole(item.label, item.role) !== 'close' &&
          !(list.length === 1 && closeOrBackRole(item.label, item.role) === 'back'));
        if (!list.length) return;
        const segmented = style === 'segmented' || style === 'framed';
        const filter = style === 'filter';
        const gap = segmented || compact ? 2 : 6;
        const trailingSize = trailing ? Math.max(44, Math.ceil(26 * scale())) : 0;
        const trailingGap = trailing ? 6 : 0;
        const span = segmented || filter || compact || trailing ? width
          : Math.min(width, Math.max(480, 220 * list.length));
        const rowLeft = x + (width - span) / 2;
        const rowWidth = span - trailingSize - trailingGap;
        // The six decoration filters wrap together on narrow screens, keeping 48px touch targets.
        const minimum = size === 'touch' ? 48 : 36;
        const count = compact ? Math.max(1, Math.floor((rowWidth + gap) / (minimum + gap))) :
          rowWidth >= 240 && scale() <= 1.6 ? 4 :
          ((rowWidth >= 180 && segmented) || (rowWidth >= 225 && style === 'production')) && scale() <= 1.6 ? 3 : 2;
        const rowCount = Math.ceil(list.length / count);
        const perLine = uniformLabel ? list.length
          : compact ? Math.ceil(list.length / rowCount) : Math.min(count, list.length);
        const height = Math.max(size === 'large' ? 53 : filter && size !== 'touch' ? (compact ? 44 : 43) : 48, Math.ceil(26 * scale()));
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
          const singleLineLabel = segmented && uniformLabel && !compact;
          let labelSize;
          if (uniformLabel && !compact) {
            const items = part.map((item) => ({ item, options: optionsOf(item) }));
            let candidate = Math.min(...items.map(({ item, options }) =>
              buttonLabelSize(buttonWidth, height, item.label, options)));
            if (candidate > 0) {
              const pad = segmented ? 10 : 8;
              let ratio = 1;
              for (const { item, options } of items) {
                const { mid, chrome } = buttonCaptionMetrics(buttonWidth, height, options);
                const availableWidth = Math.max(1, buttonWidth - pad - chrome);
                const measured = measureTextWidth(item.label, candidate, '750') +
                  (mid ? measureTextWidth(String(options.midText ?? ''), candidate, '750') : 0);
                if (measured > availableWidth) ratio = Math.min(ratio, availableWidth / measured);
              }
              if (ratio < 1) candidate *= ratio;
            }
            labelSize = candidate;
          }
          part.forEach((item, pos) => buttonAt(parent, rowLeft + pos * (buttonWidth + gap), cursor,
            buttonWidth, height, item.label, item.onClick, labelSize === undefined ? optionsOf(item)
              : { ...optionsOf(item), labelSize, ...(singleLineLabel && { singleLineLabel: true }) }));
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
      // guides: optional { <key>: guide mark } for the task and lesson guides; the selected tab carries none.
      tabs(values, selected, onSelect, { keepScroll = false, sticky = false, style, size, compact, uniformLabel, indicatorTabs, trailing, guides }: any = {}) {
        const choices = values.map((value) => {
          const key = typeof value === 'object' && value !== null ? value.key : value;
          const label = typeof value === 'object' && value !== null ? value.label : value;
          const guide = key !== selected && guides && Object.hasOwn(guides, key) ? guides[key] : undefined;
          return {
            label, onClick: () => { onSelect(key); if (!keepScroll && local.scroll) resetScroll(); },
            tone: key === selected ? 'green' : 'plain',
            indicator: indicatorTabs?.has(key),
            ...(guide && { guide }),
          };
        });
        const buttonOptions = { style, size, compact, ...(uniformLabel && { uniformLabel }), ...(trailing && { trailing }) };
        if (sticky && pinTabs) cursor += pinTabs(cursor, choices, buttonOptions);
        else ui.buttons(choices, buttonOptions);
      },
      // Currently unused: no page calls it (the workshop source filter went back to a button group).
      // A labelled drop-down on its own row, right-aligned as one group: `label` (e.g. 「筛选：」), then
      // a box as wide as the longest option plus its padding and down chevron, showing the selected
      // option's label; the row's left stays empty. A tap on the box (Enter when focused) opens the
      // option list over the content, below the box, or above it when the viewport has more room
      // there; the selected option is highlighted. Choosing an option closes the list and calls
      // `onSelect(key)` when the key changed; a tap outside the list, Escape, scrolling, a dialog
      // or a page change closes it without a change. `id` names the drop-down within its page or
      // dialog; `options` is [{ key, label }]. The list is mounted by the enclosing scroll area.
      select(id, label, options, selected, onSelect) {
        if (!options.length) return;
        const size = 15 * scale();
        // The height of compact filter buttons (ui.buttons style 'filter', compact).
        const height = Math.max(44, Math.ceil(26 * scale()));
        const top = cursor;
        const gap = 8;
        const padding = 10;
        const chevron = Math.min(18, Math.max(8, height - 20));
        const widest = Math.max(...options.map((option) => measureTextWidth(option.label, size, '750')));
        // Fitted to the longest option: padding, label, a 6px gap, chevron, padding.
        const boxWidth = Math.max(1, Math.min(width * 0.6, Math.ceil(widest) + padding * 2 + 6 + chevron));
        const boxLeft = x + width - boxWidth;
        const caption = textNode(parent, label, x, top, Math.max(1, Math.min(width * 0.4, width - boxWidth - gap)),
          { size, weight: '750', wrap: false });
        caption.position.set(boxLeft - gap - caption.width, top + (height - caption.height) / 2);
        const chosen = options.find((option) => option.key === selected) ?? options[0];
        const open = Boolean(selectPopup && selectPopup.owner === local && selectPopup.id === id);
        const focused = !waiting && controls.length === focusIndex;
        const box = panel(parent, boxLeft, top, boxWidth, height, palette.card,
          focused || open ? palette.green : palette.border, 10);
        const value = textNode(parent, chosen.label, boxLeft + padding, top, Math.max(1, boxWidth - padding * 2 - 6 - chevron),
          { size, weight: '750', wrap: false });
        value.y = top + (height - value.height) / 2;
        drawImage(parent, 'chevron-' + (open ? 'up' : 'down'), boxLeft + boxWidth - padding - chevron,
          top + (height - chevron) / 2, chevron, chevron);
        if (!waiting) hitAt(box, parent, boxLeft, top, boxWidth, height, (event) => {
          if (open) { closeSelectPopup(); return; }
          selectPopup = { owner: local, id, keyboard: !event };
          redraw();
        });
        cursor += height + rowGap;
        if (!open) return;
        const boxParent = parent;
        const mount = (layer, toArea, area) => {
          selectPopup.layer = layer;
          const at = toArea(boxLeft, top, boxParent);
          const pad = 4;
          const listHeight = options.length * height + pad * 2;
          const below = area.bottom - (at.y + height + 4);
          const above = at.y - 4 - area.top;
          const upward = below < listHeight && above > below;
          const listTop = upward ? Math.max(area.top, at.y - 4 - listHeight) : at.y + height + 4;
          // Taps outside the list only close it; the content under it does not receive them.
          const outside = inkGraphics();
          outside.eventMode = 'static';
          outside.hitArea = new Rectangle(area.left, area.top, area.right - area.left, area.catchBottom - area.top);
          outside.on('pointertap', (event) => {
            if (event.button === 0 && !blockTap && !waiting) closeSelectPopup();
          });
          layer.addChild(outside);
          // The list stays inside the scroll viewport.
          const list = layer.addChild(new Container({ label: 'select-options' }));
          if (area.clip) list.mask = area.clip;
          panel(list, at.x, listTop + 2, boxWidth, listHeight, 0xe2c9a6, null, 10);
          panel(list, at.x, listTop, boxWidth, listHeight, palette.card, palette.border, 10);
          // Opened from the keyboard: focus starts on the selected option.
          if (selectPopup.keyboard) {
            focusIndex = controls.length + Math.max(0, options.indexOf(chosen));
            selectPopup.keyboard = false;
          }
          options.forEach((option, index) => {
            const rowTop = listTop + pad + index * height;
            const picked = option === chosen;
            const rowFocused = !waiting && controls.length === focusIndex;
            const surface = panel(list, at.x + pad, rowTop, boxWidth - pad * 2, height,
              picked ? palette.selection : { color: palette.card, alpha: 0 }, rowFocused ? palette.green : null, 8);
            const text = textNode(list, option.label, at.x + 14, rowTop, Math.max(1, boxWidth - 28),
              { size, weight: picked ? '800' : '650', color: picked ? palette.green : palette.ink, wrap: false });
            text.y = rowTop + (height - text.height) / 2;
            if (!waiting) hitAt(surface, list, at.x + pad, rowTop, boxWidth - pad * 2, height, () => {
              selectPopup = undefined;
              if (option.key !== selected) onSelect(option.key);
              else redraw();
            });
          });
        };
        if (scrollOverlays) scrollOverlays.push(mount);
        else {
          const layer = parent.addChild(new Container({ label: 'select-popup' }));
          const bottom = y + availableHeight;
          mount(layer, (px, py) => ({ x: px, y: py }), { left: x, right: x + width, top: y, bottom, catchBottom: bottom });
        }
      },
      badges(entries, { style, center = false }: any = {}) {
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
      image(id, size = 56, { maxHeight = 162, center = false }: any = {}) {
        const hero = heroKeys.has(id);
        const bleed = hero ? fullBleed : 0;
        const h = hero ? Math.max(id === 'research' ? 54 : 66, Math.min(maxHeight, size)) : size;
        const span = hero ? width + bleed * 2 : Math.min(width, size);
        const left = center && !hero ? x + Math.round((width - span) / 2) : x - bleed;
        drawImage(parent, id, left, cursor, span, h, hero);
        cursor += h + rowGap;
      },
      managerExpression(role, gender, { inCard = false }: any = {}) {
        const owner = local.managerFocus === '管理员资料' ? managerBannerOwner() : local;
        const speech = managerConversations.get(owner.managerSpeechKeys?.[managerSpeechKey(role, inCard)]);
        return speech?.gender === gender ? speech.line?.expression ?? 'smile' : 'smile';
      },
      managerBanner(config, speech = bannerSpeech(local, config)) {
        const { role, gender, background, message, messages = [], nextGreeting, receive, receiveIcon, actions } = config;
        const bannerDialog = managerBannerDialog();
        if (!receive && current === '角色管理' && local.managerReplyRoles) {
          for (const replyRole of local.managerReplyRoles) {
            const cardSpeech = managerConversations.get(local.managerSpeechKeys?.[managerSpeechKey(replyRole, true)]);
            if (!cardSpeech?.replying || cardSpeech.gender !== managerStatus(world, replyRole).gender) dropManagerReplyRole(local, replyRole);
          }
        }
        managerSpeech = speech;
        // Dialogs keep their extra 4px of content padding per side below the banner.
        const bannerWidth = local === bannerDialog ? width + 8 : width;
        const height = Math.max(66, Math.min(205, Math.round(bannerWidth * 0.45)));
        const bleed = fullBleed;
        const sceneWidth = width + bleed * 2;
        const span = Math.min(sceneWidth, managerMaxWidth);
        const left = x - bleed;
        const right = left + span;
        const top = cursor;
        // The background stays opaque. While this banner's own manager talks from the overlay, it
        // sinks below the banner's lower edge (clipped to the banner) and the bubble, words and
        // buttons in `banner` fade; both follow `bannerFade`. Another speaker leaves it as it is.
        panel(parent, left, top, sceneWidth, height, 0xd8e5c7, null, 0);
        const scenePath = imageAssetPath(background);
        const roleScene = managerAsset(background).split('/').at(-1);
        const setWeatherVisible = mountWeatherImage(parent, (variant) => sceneVariantPath(scenePath, variant),
          { x: left, y: top, width: sceneWidth, height }, { crop: true, outdoor: outdoorManagerScenes.has(roleScene) });
        const portraitLayer = parent.addChild(new Container({ label: 'manager-portrait-layer' }));
        portraitLayer.eventMode = 'none';
        const banner = parent.addChild(new Container({ label: 'manager-banner' }));
        const tight = span < 275;
        const gap = tight ? 3 : bannerWidth < 350 ? 6 : 8;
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
        if (bannerFollowsSpeaker({ role, gender })) applyBannerFade(banner, portraitLayer, height);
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
          preloadPlainPortrait(role, gender);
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
            bubbleHeight - claimHeight - 6, bannerWidth < 350 ? 14 : 16, Infinity);
          reveal(speech.shown);
          showPortrait();
          updateManagerPortraits(speech);
          markDirty();
        };
        const mount = {
          inCard: false,
          visible: () => bannerDialog?.managerBubbleVisible ?? bubbleVisible,
          startLine,
          reveal: () => { if (reveal(speech.shown)) markDirty(); },
        };
        managerSpeechMount = mount;
        startLine();
        const observe = (scroll) => {
          const viewport = options.viewport ?? { height: availableHeight };
          portraitVisible = withinScrollViewport(top, top + height, scroll, viewport, left, right);
          setWeatherVisible(portraitVisible || (sceneWidth > span &&
            withinScrollViewport(top, top + height, scroll, viewport, left, left + sceneWidth)));
          portrait.visible = portraitVisible && portrait.texture !== Texture.EMPTY && !portrait.texture.destroyed;
          const covered = pinnedBands(viewport.pins, scroll).some((band) => dialogueX < band.right &&
            dialogueX + dialogueWidth > band.left && bubbleY < band.bottom && bubbleY + bubbleHeight > band.top);
          bubbleVisible = !covered && bubbleY + bubbleHeight > scroll && bubbleY < scroll + viewport.height;
          if (local === bannerDialog) bannerDialog.managerBubbleVisible = bubbleVisible;
          if (!mount.visible()) speech.pause();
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
          config,
          urgent: Boolean(receive),
          role,
          gender,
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
      recipeChange(from, to, { reserve = true }: any = {}) {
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
        silhouette = false, linePreview }: any = {}) {
        if (iconSize != null || badges) {
          // Icon on the left; title, description and badges stacked on the right and centered on the icon.
          const top = cursor;
          const size = linePreview || hasIcon(id) ? iconSize ?? 52 : 0;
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
          if (linePreview) lineArt(viewport, parent, linePreview, x, top + (height - size) / 2, size, size);
          else if (size) drawImage(parent, id, x, top + (height - size) / 2, size, size, crop, true, { smooth, silhouette });
          cursor += height + rowGap;
          return;
        }
        const icon = linePreview || hasIcon(id) ? 60 : 0;
        if (linePreview) lineArt(viewport, parent, linePreview, x, cursor, 52, 52);
        else if (icon) drawImage(parent, id, x, cursor, 52, 52, false, true, { silhouette });
        const label = marketLabel(parent, title ?? itemTitle(id), x + icon, cursor,
          width - icon, marketRate, { size: 18 * scale(), weight: '800' });
        const extra = description == null ? 0 : textNode(parent, description, x + icon, cursor + label.height + 2,
          width - icon, { size: 13 * scale(), color: palette.muted }).height + 2;
        cursor += Math.max(icon ? 52 : 0, label.height + extra) + rowGap;
      },
      feature(id, draw, { ratio = 0.31, onClick, style, surface, align, artAspect, cover, silhouette = false,
        linePreview, managerReply, moveAction,
        copyClick = false, guide }: any = {}) {
        const top = cursor;
        const scene = Boolean(linePreview) || sceneKeys.has(id);
        const stacked = style !== 'workshop' && (width < 210 || scale() > 1.6);
        // A dialog of a line opened from the map puts its move button under the line's 3D view; the
        // view is then at least wide enough for the button's icon and label. The view and the button
        // form one block: the art box is the model's visible height (a flat fishpond fills only a band
        // of its square card), so the button sits right under the model and the block centres as one.
        const lineMove = linePreview && local.routeKey && local.lineMove?.kind === linePreview.kind &&
          local.lineMove.index === linePreview.index ? local.lineMove : undefined;
        const move = lineMove ?? moveAction;
        const moveFill = lineMove ? lineFills.get(linePreview.kind + linePreview.index) ?? 1 : 1;
        const sideWidth = Math.floor(width * clamp(ratio, 0.16, 0.48));
        const artWidth = stacked ? Math.min(width, 135)
          : move ? Math.max(sideWidth, Math.min(124, Math.floor(width * 0.4))) : sideWidth;
        const artHeight = lineMove ? Math.max(1, Math.round(artWidth * moveFill))
          : Math.round(artWidth * (artAspect ?? (style === 'facility' ? 1.08 : 1)));
        const artX = stacked ? x + (width - artWidth) / 2 : x;
        const moveHeight = move ? 48 : 0;
        const column = artHeight + (move ? 8 + moveHeight : 0);
        const drawX = stacked ? x : x + artWidth + 16;
        const drawY = stacked ? top + column + 8 : top;
        const copy = new Container();
        parent.addChild(copy);
        const child = layoutUI(copy, drawX, drawY, width - (drawX - x), local, availableHeight,
          0, undefined, { headingClearance: options.headingClearance, observeScroll: options.observeScroll, viewport: options.viewport });
        draw(child);
        const copyHeight = child.bottom - top - rowGap;
        const height = Math.max(column, copyHeight);
        // Only facility cards extend the divider to the footer. Workshops continue at full width.
        const lineLayout = !stacked && linePreview && style !== 'workshop' && options.lineLayout;
        if (!stacked && !lineLayout && (align === 'center' || style === 'upgrade')) copy.y = (height - copyHeight) / 2;
        const artY = stacked || lineLayout ? top : top + (height - column) / 2;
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
        if (linePreview) {
          // With a move button the square card is centred on the visible band; its transparent rest overhangs.
          if (move) {
            lineArt(viewport, parent, linePreview, artX + inset, artY + artHeight / 2 - imageWidth / 2,
              imageWidth, imageWidth, true);
          } else lineArt(viewport, parent, linePreview, artX + inset, artY + inset, imageWidth, imageHeight);
        } else {
          const portrait = managerAsset(id)?.match(/^portraits\/([^/]+)\/([^-]+)-/);
          if (portrait) {
            const owner = local.managerFocus === '管理员资料' ? managerBannerOwner() : local;
            const speech = conversationFor(owner, portrait[1], portrait[2], undefined,
              { inCard: Boolean(managerReply) || Boolean(local.managerInCard) });
            mountManagerPortrait(parent, speech, artX + inset, artY + inset, imageWidth, imageHeight, crop,
              options.observeScroll, options.viewport, availableHeight);
          } else drawImage(parent, id, artX + inset, artY + inset, imageWidth, imageHeight, crop, true, { silhouette });
        }
        if (move) {
          buttonAt(parent, artX, artY + artHeight + 8, artWidth, moveHeight, move.label, move.run,
            { icon: move.icon, leadingIconSize: 26, compactLabel: true });
        }
        if (!stacked) {
          const divider = parent.addChild(inkGraphics());
          const drawDivider = (extra) => divider.rect(x + artWidth + 7, top, 1, height + extra).fill(palette.line);
          if (lineLayout) lineLayout.drawDivider = drawDivider;
          else drawDivider(0);
        }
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
            let reveal: any = () => false;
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
      stats(entries, { columns = entries.length, style }: any = {}) {
        if (style === 'lineDetail' && entries.length) {
          const size = 22 * scale();
          const widest = Math.max(...entries.map(({ value }) => measureTextWidth(value, size, '800')));
          const stacked = entries.length > 1 && width / entries.length < Math.max(104, widest * 18 / 22 + 16);
          const span = stacked ? width : width / entries.length;
          const valueSize = size * clampTextScale((span - 16) / Math.max(1, widest));
          const background = parent.addChild(inkGraphics());
          const cells = entries.map(({ label, value, icon, tone, yieldSource }, index) => {
            const left = x + (stacked ? 0 : index * span) + 8;
            const iconSize = icon && hasIcon(icon) ? 22 : 0;
            const iconRoom = iconSize ? iconSize + 5 : 0;
            const name = textNode(parent, label, left + iconRoom, cursor, span - 16 - iconRoom,
              { size: 14 * scale(), align: 'center', color: palette.muted });
            const amount = textNode(parent, value, left, cursor, span - 16, {
              size: valueSize, align: 'center', wrap: false, weight: '800', color: tone === 'green' ? palette.green : palette.ink,
            });
            return { name, amount, icon, iconSize, iconRoom, yieldSource };
          });
          const labelHeight = Math.max(...cells.map(({ name, iconSize }) => Math.max(name.height, iconSize)));
          const amountHeight = Math.max(...cells.map(({ amount }) => amount.height));
          const height = labelHeight + amountHeight + 18;
          paintPanel(background, x, cursor, width, height * (stacked ? cells.length : 1), palette.pale, null, 10);
          cells.forEach(({ name, amount, icon, iconSize, iconRoom, yieldSource }, index) => {
            const top = cursor + (stacked ? index * height : 0);
            if (index) {
              if (stacked) background.rect(x + 12, top, width - 24, 1).fill(palette.border);
              else background.rect(x + index * span, top + 10, 1, height - 20).fill(palette.border);
            }
            name.y = top + 8 + (labelHeight - name.height) / 2;
            if (iconSize) drawImage(parent, icon, name.x - iconRoom, top + 8 + (labelHeight - iconSize) / 2, iconSize, iconSize);
            amount.y = top + height - 8 - amount.height;
            if (yieldSource) yieldAnchor(parent, local, yieldSource, amount.x + amount.width, amount.y);
          });
          cursor += height * (stacked ? cells.length : 1) + rowGap;
          return;
        }
        const workshop = style === 'workshop';
        let count = (!workshop && width < 185) || scale() > 1.5 ? 1 : Math.max(1, columns);
        const gap = 5;
        if (workshop) {
          const room = (width - gap * (count - 1)) / count - 8;
          // Keep both amounts intact. Long translations that cannot share a row with the
          // amount at 13px get a full-width box each, with the label above the value.
          if (count === 1 || entries.some(({ label, value }) =>
            measureTextWidth(label, 14 * scale()) > room || measureTextWidth(value, 22 * scale(), '800') > room)) {
            const fitsRows = entries.every(({ label, value }) =>
              measureTextWidth(label, 13 * scale(), '750') + measureTextWidth(value, 13 * scale(), '800') + 8 <= width);
            if (fitsRows) {
              for (const { label, value } of entries) ui.row(label, value, { style: 'metric', noWrap: true });
              return;
            }
            count = 1;
          }
        }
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
              { size: (workshop ? 14 : 13) * scale(), align: 'center', color: palette.ink });
            const valueColor = tone === 'danger' ? palette.red : tone === 'green' ? palette.green : palette.ink;
            const b = textNode(layer, value, left + 4, a.y + a.height, cellWidth - 8,
              { size: (workshop ? 22 : 17) * scale(), wrap: !workshop, align: 'center', weight: '800', color: valueColor });
            height = Math.max(height, b.y + b.height - top + 5);
            cells.push({ layer, left });
          });
          for (const { layer, left } of cells) {
            const bg = panel(layer, left, top, cellWidth, height, workshop ? palette.card : palette.pale,
              workshop ? palette.line : null, 6);
            layer.setChildIndex(bg, 0);
          }
          cursor += height + rowGap;
        }
      },
      balance(label, value, { variant, accent, inline = false, icon }: any = {}) {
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
      countdown(label, source, { format, inactiveText = t('hud.countdown.paused'), inactiveTone = 'plain', yieldFloat = true, ...options }: any = {}) {
        const target = { ...source };
        if (target.type && target.kind && target.index !== undefined) {
          const watched = { type: target.type, kind: target.kind, index: target.index };
          yieldWatch.set(yieldKey(target), watched);
          yieldWatchLog?.push(watched);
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
      goalProgress(fraction, { complete = false, marker }: any = {}) {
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
      // A labelled on/off switch; the whole row toggles. `guide` names it for the task and lesson guides.
      toggle(label, on, onChange, { guide }: any = {}) {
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
        if (!waiting) hitAt(surface, parent, x, top, width, height, () => onChange(!on), guide);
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
      materialTable(rows, { style, title, ownedLabel }: any = {}) {
        if (!rows.length) return;
        const detail = style === 'lineDetail';
        if (title && !detail) ui.heading(title, { size: 21 });
        if (!detail && (width < 195 || scale() > 1.5)) {
          // A row with onClick opens it with a tap on the whole row.
          for (const { id, label, owned, needed, marketRate, onClick } of rows) {
            const start = cursor;
            ui.row(label ?? itemTitle(id), number(owned) + ' / ' + number(needed), {
              icon: id, marketRate, tone: owned < needed ? 'danger' : 'plain',
            });
            if (onClick && !waiting) {
              const hit = inkGraphics();
              parent.addChild(hit);
              hitAt(hit, parent, x, start, width, Math.max(1, cursor - start - rowGap), onClick);
            }
          }
          return;
        }
        const featured = detail || ['workshop', 'research'].includes(style);
        // Rows with onClick end in a chevron that marks the row as a link.
        const tail = rows.some((row) => row.onClick) ? 18 : 0;
        // Keep quantity columns aligned, moving the material name above both when space is short.
        const amountSize = (featured ? 18 : 14) * scale();
        const amountRoom = detail ? 8 + Math.max(52, ...rows.map(({ owned, needed }) =>
          Math.max(measureTextWidth(owned, amountSize, '800'), measureTextWidth(needed, amountSize, '800')))) : 0;
        const stacked = detail && width - tail - amountRoom * 2 < 108;
        const nameWidth = stacked ? Math.max(48, Math.floor((width - tail) / 3)) : Math.floor(Math.min(width * (featured ? 0.52 : 0.44),
          width - tail - amountRoom * 2));
        const amountWidth = (width - nameWidth - tail) / 2;
        const top = cursor;
        const at = parent.children.length;
        const line = inkGraphics();
        const headings = [detail ? title ?? t('hud.material.name') : featured ? '' : t('hud.material.name'),
          ownedLabel ?? t('hud.material.owned'), t('hud.material.needed')];
        const labels = headings.map((label, index) => {
          const heading = detail && index === 0;
          const inset = heading ? 9 : 5;
          const left = index === 0 ? x + inset : x + nameWidth + (index - 1) * amountWidth;
          const w = index === 0 ? nameWidth - inset : amountWidth - 6;
          return textNode(parent, label, left, top + 3, w, {
            size: (heading ? 15 : 13) * scale(), weight: heading ? '800' : '600',
            align: index === 0 ? 'left' : 'right', color: heading ? palette.ink : palette.muted,
          });
        });
        const headerHeight = detail ? Math.max(30, ...labels.map((label) => label.height + 10))
          : Math.ceil((featured ? 29 : 23) * scale());
        if (detail) for (const label of labels) label.y = top + (headerHeight - label.height) / 2;
        cursor += headerHeight;
        for (const { id, label, owned, needed, marketRate, onClick } of rows) {
          line.moveTo(x, cursor).lineTo(x + width, cursor);
          const icon = hasIcon(id) ? (featured ? 38 : 27) : 0;
          if (icon && !detail) drawImage(parent, id, x + 3, cursor + 5, icon - 4, icon - 4);
          const shortage = detail && owned < needed;
          const iconRoom = detail ? Math.max(icon + 5, 18) : icon;
          const a = marketLabel(parent, label ?? itemTitle(id), x + iconRoom + 4, cursor + 4,
            (stacked ? width - tail : nameWidth) - iconRoom - 7, marketRate, { size: (featured ? 17 : 14) * scale(), weight: '750' });
          const b = textNode(parent, owned, x + nameWidth, cursor + 4, amountWidth - 6,
            { size: amountSize, align: 'right', wrap: !detail, color: owned < needed ? palette.red : palette.ink, weight: '800' });
          const c = textNode(parent, needed, x + nameWidth + amountWidth, cursor + 4, amountWidth - 6,
            { size: amountSize, align: 'right', wrap: !detail, weight: '800' });
          const amountHeight = Math.max(b.height, c.height);
          const height = stacked ? Math.max(48, a.height + amountHeight + 12) :
            Math.max(detail ? 48 : onClick || featured ? 45 : 34, a.height + 8, amountHeight + 8);
          const center = cursor + height / 2;
          const nameCenter = stacked ? cursor + 5 + a.height / 2 : center;
          const amountCenter = stacked ? cursor + height - 5 - amountHeight / 2 : center;
          a.y = nameCenter - a.height / 2;
          b.y = amountCenter - b.height / 2;
          c.y = amountCenter - c.height / 2;
          if (detail && icon) drawImage(parent, id, x + 3, center - (icon - 4) / 2, icon - 4, icon - 4);
          if (shortage) drawAlertMark(parent, x + iconRoom - 5, center + (icon ? 12 : 0));
          if (onClick) drawImage(parent, 'chevron-right', x + width - tail, cursor + (height - 14) / 2, 14, 14);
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
      levelTable(rows, { headings = [], icon }: any = {}) {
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
      tile(id, label, onClick, { description, silhouette = false, guide }: any = {}) {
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
      card(draw, { padding = 10, gap = 9, style, onClick, showArrow = true, cornerAction, footer, indicator = false, checked, guide,
        outline: statusColor, progress, managerContent = false }: any = {}) {
        const top = cursor;
        const layer = new Container();
        parent.addChild(layer);
        const radius = style === 'subtle' ? 10 : 15;
        const cornerSize = 30;
        const cornerX = x + width - padding - cornerSize;
        const cornerY = top + Math.max(1, padding - 3);
        const innerWidth = width - padding * 2 - (onClick && showArrow ? 24 : 0);
        const contentWidth = managerContent ? Math.min(innerWidth, managerMaxWidth) : innerWidth;
        const lineLayout: any = style === 'production' && options.rowSurfaces ? {} : undefined;
        const child = layoutUI(layer, x + padding, top + padding, contentWidth, local, availableHeight, 0, undefined,
          { observeScroll: options.observeScroll, viewport, lineLayout, headingClearance: cornerAction
            ? { right: cornerX - 6, bottom: cornerY + cornerSize } : undefined });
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
        const border = statusOutline != null ? layer.addChild(inkGraphics()) : undefined;
        if (border) border.label = 'card-status-outline';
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
          // Only the body grows. Leave the original gap between its divider and the moved footer.
          lineLayout?.drawDivider?.(rowHeight - height);
          if (footerLayer) footerLayer.y = rowHeight - height;
          if (arrow) arrow.y = (rowHeight - height) / 2;
          if (control) {
            (bg.hitArea as any).height = rowHeight;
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
      split(left, right, { ratio = 0.64, divider = false }: any = {}) {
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
      // Time capsule amounts only (capsuleOfferDrawn).
      stepper(value, decrease, increase) {
        capsuleOfferDrawn = true;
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
      scrollList(items, draw, { columns = 1, equalHeight = columns === 'auto', focusIndex = -1, virtual }: any = {}) {
        const gap = 8;
        // Keep detailed page cards at least phone-sized, and let compact grids gain columns.
        const count = columns === 'auto' ? (width < 280 || scale() > 1.45 ? 1 : Math.max(2, Math.floor((width + gap) / 188)))
          : columns === 1 && viewport?.page ? Math.max(1, Math.floor((width + gap) / 368)) : columns;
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
          const row: any = { layer, top, outerRow, observeIndicators: Boolean(options.observeScroll) };
          listRow = row;
          const rowSurfaces = equalHeight ? [] : undefined;
          let next = top;
          items.slice(index, index + count).forEach((entry, column) => {
            const cell = layoutUI(layer, x + column * (cellWidth + gap), top, cellWidth, local, availableHeight,
              0, undefined, { rowSurfaces, observeScroll: options.observeScroll, viewport });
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
      choiceGrid(items, onSelect, { iconsOnly = false, columns: fixedColumns }: any = {}) {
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
      // Build dialog cards: a picture, the name and, when given, the price beneath it.
      // `kind` shows a decoration's 3D preview; `icon` shows an image ID instead.
      // `price` is { coins }, { shells } (icon and compact amount) or { text }. A `disabled` card is
      // gray and a tap floats its `reason`.
      buildCards(items, onSelect, { focusAt = -1 } = {}) {
        const columns = width >= 402 ? 4 : width >= 242 ? 3 : 2;
        const caption = 26;
        const priced = items.some(item => item.price);
        const priceLine = priced ? 20 : 0;
        const picture = Math.min(96, Math.round(choiceCellWidth(columns) * .82));
        const select = item => item.disabled ? item.reason && float(item.reason, { tone: 'danger' }) : onSelect(item);
        scrollChoices(items, select, columns, picture + caption + priceLine + 5, (layer, item, left, top, span, height) => {
          panel(layer, left, top, span, height, item.selected ? palette.green : item.disabled ? palette.gray : palette.pale,
            item.selected ? palette.green : palette.border, 10);
          panel(layer, left + 3, top + 3, span - 6, picture, item.disabled ? 0xe3ddd2 : 0xe4efd6, null, 8);
          // Reserve the picture layer below the hint before either kind of image can arrive.
          const art = new Container();
          art.eventMode = 'none';
          layer.addChild(art);
          if (item.icon) {
            if (item.disabled && !item.purchaseHint) art.alpha = .55;
            const size = Math.round(picture * .72);
            drawImage(art, item.icon, left + (span - size) / 2, top + 3 + (picture - size) / 2, size, size,
              false, false, { grayscale: Boolean(item.purchaseHint) });
          } else if (item.preview) {
            if (item.disabled && !item.purchaseHint) art.alpha = .55;
            const cancelLoad = item.preview(texture => {
              if (!texture || texture.destroyed || art.destroyed) return;
              for (const child of art.removeChildren()) child.destroy();
              mountImage(art, item.purchaseHint ? grayscaleTexture(texture) : texture,
                left + 4, top + 3, span - 8, picture, false, false);
            });
            if (typeof cancelLoad === 'function') layer.once('destroyed', cancelLoad);
          } else {
            const cancelLoad = estateMap?.decorationPreview(item.kind, texture => {
              if (art.destroyed) return;
              mountImage(art, item.purchaseHint ? grayscaleTexture(texture) : texture,
                left + 4, top + 3, span - 8, picture, false, false);
            }, item.choice);
            if (cancelLoad) layer.once('destroyed', cancelLoad);
          }
          if (item.badges?.length) {
            const bh = 16;
            const maxLeft = Math.floor((span - 10) * 0.56);
            const maxRight = Math.floor((span - 10) * 0.42);
            let leftCursor = left + 5;
            let rightCursor = left + span - 5;
            for (const badge of item.badges) {
              if (!badge?.label) continue;
              const rightSide = badge.align === 'right';
              const maxW = Math.max(24, rightSide ? maxRight : maxLeft);
              const bw = clamp(Math.ceil(measureTextWidth(badge.label, 10, '750') + 8), 24, maxW);
              const bx = rightSide ? rightCursor - bw : leftCursor;
              const by = top + 5;
              panel(layer, bx, by, bw, bh, { color: badge.color, alpha: 0.88 }, null, 5);
              const badgeText = textNode(layer, badge.label, bx + 2, by, bw - 4,
                { size: 10, weight: '750', color: palette.cream, align: 'center', wrap: false });
              badgeText.y = by + (bh - badgeText.height) / 2;
              if (rightSide) rightCursor = bx - 3;
              else leftCursor = bx + bw + 3;
            }
          }
          if (item.purchaseHint) {
            const strokeWidth = 3;
            const hint = textNode(layer, item.purchaseHint, left + span / 2, top + 3 + picture / 2, span - 8 - strokeWidth,
              { size: 14, weight: '900', color: 0x353535, wrap: false });
            hint.style.stroke = { color: 0xffffff, width: strokeWidth, join: 'round' };
            hint.anchor.set(0.5);
          }
          const color = item.selected ? palette.cream : item.disabled ? palette.muted : palette.ink;
          const title = textNode(layer, item.label, left + 4, top, span - 8,
            { align:'center', wrap:false, weight:'750', size:14, color });
          const titleHeight = item.price ? caption : caption + priceLine;
          title.y = top + picture + 3 + (titleHeight - title.height) / 2;
          if (!item.price) return;
          const priceTop = top + picture + 3 + caption - 4;
          drawBuildPrice(layer, item.price, left + 4, priceTop + priceLine / 2, span - 8, { disabled: item.disabled });
        }, { toggle: true, focusAt });
      },
      // Production slots as the smallest list: choiceGrid's detailed columns and card style, each tile
      // with icon, name (green / red by market rate, rate badge top left), an optional red status line,
      // order tags and, for a slot with `source` ({ type, kind, index }), a batch progress bar at the
      // bottom. Every source is watched for yield floats like a countdown; a drawn tile shows its
      // slot's float above the bar. The bar advances per frame from the live batch; tiles exist only
      // while their row is within the viewport. `focusIndex` scrolls to that tile's row.
      productionTiles(items, onSelect, { focusIndex: focusAt = -1 }: any = {}) {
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
          const content = new Container({ label: 'production-tile-content:' + item.key });
          content.eventMode = 'none';
          content.position.set(left, top + padding);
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
      // `guide` names it for the task and lesson guides; a lit slider takes drags and taps in its ring.
      slider(value, onChange, { min = 0, max = 100, step = 1, label = '', bubble = false, suffix = '', onCommit, onCancel, guide }: any = {}) {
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
          const track: any = (event) => {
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
          const press = (event) => {
            event.stopPropagation();
            if (sliderDrag || !event.isPrimary || event.button !== 0) return;
            track.pointerId = event.pointerId;
            point = root.toLocal(event.global);
            track.startX = root.toLocal(parent.toGlobal({ x: x + 12, y: top })).x;
            sliderDrag = track;
            track(event);
          };
          g.on('pointerdown', press);
          // `press` lets a guide's ring hand its presses to the slider (guided play §6.3).
          controls.push({ parent, x, y: top, width, height: 50, slider: true, press, ...(guide && { guide }), run() {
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
          // `inline: true` keeps a choice list (not the dialog's own actions) in the content flow.
          const inline = (name === 'button' ? args[2] : name === 'buttons' ? args[1] : undefined)?.inline;
          const footerButton = topLevel && (name === 'button' || name === 'buttons') && !inline;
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

  // The harbor owns textures, time and weather. Keep its local holder across rebuilds only
  // for the same map, drawer, line and size. The new slot supplies position and clipping.
  function releaseLinePreview(key) {
    const view = liveLinePreviews.get(key);
    if (!view) return;
    liveLinePreviews.delete(key);
    view.cancel();
    if (!view.holder.destroyed) view.holder.destroy({ children: true });
    markDirty();
  }

  // Visible share of each line's square 3D card, as last rendered (kind+index → 0..1).
  const lineFills = new Map();
  function noteLineFill(id, fill) {
    const known = lineFills.get(id);
    if (known !== undefined && Math.abs(known - fill) < 0.02) return;
    lineFills.set(id, fill);
    // Reported while a page may be mounting its previews; rebuild after this pass.
    queueMicrotask(requestRender);
  }

  // watchFill: the caller lays out around the model's visible height and is rebuilt when it changes.
  function lineArt(viewport, parent, line, x, y, width, height, watchFill = false) {
    const art = parent.addChild(new Container({ label: 'line-preview' }));
    art.eventMode = 'none';
    art.position.set(x, y);
    const key = [viewport.page, line.kind, line.index, width, height].join(':');
    const watch = watchFill ? (fill) => noteLineFill(line.kind + line.index, fill) : undefined;
    const slot = { key, art, line, watch, box: new Rectangle(0, 0, width, height) };
    viewport.lines.add(slot);
    // scrollChoices destroys virtual tiles on scroll, independently of a page rebuild.
    art.once('destroyed', () => {
      viewport.lines.delete(slot);
      if (liveLinePreviews.get(key)?.slot === slot) releaseLinePreview(key);
    });
    return art;
  }

  function observeLinePreviews(viewport, { body, state, y }) {
    const tab = state.tab;
    return (scroll = state.scroll) => {
      // This layout's page or dialog was replaced and its rebuild is pending (a press defers it): keep
      // the previews as they are. The next build keeps them in a closing drawer or releases them.
      if (state !== (viewport.page ? locals[current] : modal)) return;
      const shown = estateMap && world && !status?.busy && sceneReady() && openingScreen.complete &&
        !offlineOpening && !harborOpening && state.tab === tab;
      const cover = viewport.page && dialogDrawer?.settled && modalCover;
      for (const slot of viewport.lines) {
        const { key, art, box, line, watch } = slot;
        const view = liveLinePreviews.get(key);
        // Measure once after layout, including the centering offset of a tile's content.
        slot.start ??= body.toLocal({ x: 0, y: 0 }, art);
        const { x: left, y: top } = slot.start;
        const right = left + box.width;
        const bottom = top + box.height;
        const covered = cover && left >= cover.left && right <= cover.right &&
          y + Math.max(0, top - scroll) >= cover.top &&
          y + Math.min(viewport.height, bottom - scroll) <= cover.bottom;
        if (!shown || covered || !withinScrollViewport(top, bottom, scroll, viewport, left, right)) {
          if (view?.slot === slot) releaseLinePreview(key);
          continue;
        }
        if (view?.slot === slot) continue;
        const holder = art.addChild(view?.holder ?? new Container());
        holder.eventMode = 'none';
        if (view) view.slot = slot;
        else liveLinePreviews.set(key, { slot, holder, cancel: estateMap.linePreview(holder, line, box, watch) });
        markDirty();
      }
    };
  }

  function syncLinePreviews() {
    for (const observe of lineObservers) observe();
  }

  // backdrop: fill behind sticky tab rows; matches the container colour so the pinned row shows no band.
  function scrollArea(parent, x, y, width, height, state, draw, bleed = 0,
    { captureFooter = false, backdrop = palette.paper }: any = {}) {
    const body = new Container();
    const mask = inkGraphics().rect(x - bleed, y, width + bleed * 2, height).fill(0xffffff);
    parent.addChild(body, mask);
    body.mask = mask;
    // Sticky tab rows in content order; each stacks below the rows stuck above it.
    const pins = [];
    const viewport = { height, pins, page: state === locals[current], lines: new Set() };
    // Leave two touch rows of usable scrolling room on short landscape viewports.
    const minBody = 96;
    const pinTabs = (top, choices, buttonOptions) => {
      const layer = new Container();
      const group = layoutUI(layer, x + 2, 4, width - 4, state, height);
      group.buttons(choices, buttonOptions);
      const fill = panel(layer, x, 0, width, group.bottom, backdrop, null, 0);
      layer.setChildIndex(fill, 0);
      const offset = pins.reduce((sum, pin) => sum + pin.height, 0);
      if (height - offset - group.bottom < minBody) {
        layer.y = top;
        body.addChild(layer);
        return group.bottom;
      }
      parent.addChild(layer);
      layer.mask = mask;
      pins.push({ layer, top, offset, left: x, right: x + width, height: group.bottom });
      return group.bottom;
    };
    const scrollObservers = [];
    const images = [];
    const ui = layoutUI(body, x + 2, 0, width - 4, state, height, bleed ? bleed + 2 : 0, pinTabs,
      {
        captureFooter, viewport, fillTree: true,
        observeScroll: (observe) => scrollObservers.push(observe),
      });
    const previousImages = scrollImages;
    const previousOverlays = scrollOverlays;
    const overlays = [];
    // The viewport before a fixed footer takes its share: an open drop-down's outside area covers both.
    const fullHeight = height;
    scrollImages = images;
    scrollOverlays = overlays;
    try { draw(ui); }
    finally {
      scrollImages = previousImages;
      scrollOverlays = previousOverlays;
    }
    const footerBlocks = ui.footerBlocks;
    const footerHeight = footerBlocks.length ? ui.bottom - footerBlocks[0].top + 10 : 0;
    const pinned = pins.reduce((sum, pin) => sum + pin.height, 0);
    let footerTop;
    // A tall keypad or trade summary stays in the scroll body with its actions reachable.
    if (footerHeight && height - pinned - footerHeight >= minBody) {
      footerTop = footerBlocks[0].top;
      height -= footerHeight;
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
    // An open drop-down list sits above the content, sticky rows and footer of this scroll area,
    // placed at the final scroll position (scrolling closes it).
    for (const mount of overlays) {
      const layer = parent.addChild(new Container({ label: 'select-popup' }));
      mount(layer, (px, py, from) => {
        const point = body.toLocal({ x: px, y: py }, from);
        return { x: point.x + body.x, y: point.y + body.y };
      }, { left: x - bleed, right: x + width + bleed, top: y, bottom: y + height, catchBottom: y + fullHeight, clip: mask });
    }
    // Observe after the virtual grid, even when its first visible row is initially empty.
    const observe = observeLinePreviews(viewport, scrollTarget);
    lineObservers.push(observe);
    scrollObservers.push(observe);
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
    if (id === 'construction') {
      closeHouseRoofColor(false);
      openBuildMenu();
      return;
    }
    if (!Object.hasOwn(estateDestinations, id)) return;
    closeHouseRoofColor(false);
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
        if (current !== homePage || managerBannerDialog()) requestRender();
      }
      nextSceneSample = now + 1000 / (sceneTime.rate ?? 1);
    }
    sceneVariant = sceneVariantAt(sceneTime, isRaining(estateWeatherSession.rain));
  }

  function onDutyRole(role) {
    return nightShift ? 'robot' : role;
  }

  function dutyAppearance(role) {
    return world && managerStatus(world, role)?.gender;
  }

  function pageHasManagerReturn(world, page) {
    if (page === '成就') return false;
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
    return Boolean(onboardingMount && !onboardingMount.layer.destroyed && !onboardingUnderModal &&
      !intro?.afterRewards && !taskTalk?.afterRewards);
  }

  // A committed world can be painted before its reward toast is delivered in
  // the same frame. Keep a newly created session at the start of its entrance.
  function deferUnshownTelling() {
    const telling = intro?.session ? intro : taskTalk;
    if (!telling || telling.mapChat || telling.afterRewards || telling.session === presentedSession) return;
    telling.afterRewards = true;
    if (bannerPage === current && bannerFadeTarget === 1) {
      bannerFade = bannerFadeTarget = 0;
      lastBannerFadeAt = undefined;
      applyTaskBannerFade();
      bannerPage = undefined;
      bannerSpeaker = undefined;
    }
    if (onboardingMount) {
      onboardingMount.pause();
      onboardingMount.layer.visible = false;
      redraw();
    }
  }

  // A new estate's first loaded world starts the introduction on the estate map, clear sky first.
  function syncIntro() {
    if (introChecked || !world || status?.busy) return;
    introChecked = true;
    const inherited = inheriting;
    inheriting = false;
    const needsProfile = needsProfileSetup();
    if (!needsProfile && world.introPending !== true) {
      if (inherited) tellInherited();
      return;
    }
    const hadHouseRoute = houseRoutePending() || Boolean(activeHouse) || entertainmentRoutePending() || Boolean(activeEntertainment());
    pendingHouseRoute = undefined;
    houseOpeningTarget = undefined;
    for (const page of entertainmentPages) page.cancelRoute();
    closeHouseRoofColor(false);
    if (activeHouse) closeHouse(true);
    for (const page of entertainmentPages) if (page.active) page.close(true, false);
    const role = onDutyRole('tasks');
    const gender = dutyAppearance(role) ?? 'female';
    endTaskGuide();
    if (needsProfile) {
      const lines = role === 'robot' ? robotProfileWelcomeLines(gender) : profileWelcomeLines(gender);
      if (inherited) lines[0] = inheritDoneLine(role, gender);
      // Asked after a cleared save too. A linked one keeps its cloud save until this estate is registered.
      intro = cloudView && world.introPending === true && !inherited ? {
        stage: 'inherit',
        role,
        gender,
        afterRewards: false,
        // Told after 「新玩家」, over the profile dialog.
        rest: lines.slice(1),
        session: createOnboardingSpeech({ role, gender, lines: [lines[0], inheritAskLine(role, gender)] }),
      } : {
        stage: 'profileWelcome',
        role,
        gender,
        afterRewards: false,
        session: createOnboardingSpeech({ role, gender, lines }),
      };
    } else {
      estateWeatherSession.setSunnyLock(true);
      const lines = role === 'robot' ? robotPostProfileLines() : introLines(gender);
      // An estate that never finished its introduction goes on with it.
      if (inherited) lines.unshift(inheritDoneLine(role, gender));
      intro = {
        stage: 'speech',
        role,
        gender,
        afterRewards: rewardNotice.pending,
        session: createOnboardingSpeech({ role, gender, lines }),
      };
    }
    locals[homePage].scroll = 0;
    const changedRoute = hadHouseRoute || current !== homePage || Boolean(modal || pendingModal || navigationMenu);
    if (changedRoute) {
      navigationMenu = undefined;
      directLinkParentsPending = undefined;
      pageParent = undefined;
      linkedEntryParent = undefined;
      pendingModal = undefined;
      activateDialog(undefined);
      if (current !== homePage) {
        resetManagerSpeech();
        current = homePage;
        delete locals[homePage].managerSpeechKeys;
        delete locals[homePage].managerReplyRoles;
        onNavigate?.(current);
      }
      focusIndex = -1;
      recordRoute(true);
    }
  }

  // The inherited estate's own task manager (or the night robot) rises on its map and confirms it.
  function tellInherited() {
    const role = onDutyRole('tasks');
    const gender = dutyAppearance(role);
    if (!gender || !managerPortraits[role]?.[gender]) return;
    taskTalk = { page: homePage, inherited: true,
      session: createOnboardingSpeech({ role, gender, lines: [inheritDoneLine(role, gender)] }) };
  }

  // 「新玩家」: the same speaker goes on to the profile dialog.
  function startAsNewPlayer() {
    if (intro?.stage !== 'inherit' || waiting || centerInput.active) return;
    intro.stage = 'profileWelcome';
    intro.session.say(intro.rest);
    openManorProfileModal(true);
    requestRender();
  }

  // 「继承存档」: the sync code input over the speaker. Cancelling returns to the question; a failure is
  // told by the speaker, with both answers again; success replaces the new estate and ends the introduction.
  function inheritEstate() {
    if (intro?.stage !== 'inherit' || waiting || centerInput.active || !cloudView) return;
    const asked = intro;
    centerInput.show(syncCodeInput(cloudView, async (code) => {
      inheriting = true;
      const result = await cloudAction(() => cloudView.link(code, { replace: true }));
      if (!result?.ok) {
        inheriting = false;
        if (saveCover) cancelHarborOpening(true);
      }
      if (!result) return undefined;
      if (result.ok) return true;
      const failure = result.failure ?? 'NET-FAILED';
      if (intro === asked) {
        asked.buttonsShown = false;
        asked.session.say([inheritFailureLine(asked.role, asked.gender, failure)]);
        requestRender();
      }
      return failure;
    }, cloudView.state.code));
  }

  function inheritAskExtra(asking, session) {
    const { newPlayer, inherit } = inheritButtons();
    // The greeting before the question has no buttons, so its bubble has no room for them.
    return { ...askExtra(asking, session, [newPlayer, startAsNewPlayer], [inherit, inheritEstate]), waiting: !session.last };
  }

  // Reaching the task page by any route releases the clear sky and starts the page's own telling.
  function enterIntroTaskPage() {
    if (!intro || intro.stage === 'taskPage') return;
    spotlightRect = undefined;
    estateWeatherSession.setSunnyLock(false);
    const { role, gender } = intro;
    const lines = role === 'robot' ? robotTaskPageLines : taskPageLines(gender);
    intro = { stage: 'taskPage', role, gender, afterRewards: rewardNotice.pending,
      session: createOnboardingSpeech({ role, gender, lines }) };
    // Continuing from the map, the speaker's own banner starts already hidden (no leaving animation).
    if (!intro.afterRewards) hideBannerAtOnce('任务');
  }

  // Arriving from another page, the speaker's own banner is already empty: no leaving animation.
  // This runs in the build that drew the banner, so it applies before that frame shows.
  function hideBannerAtOnce(page) {
    setBannerSpeaker(page);
    bannerFade = bannerFadeTarget = 1;
    lastBannerFadeAt = undefined;
    applyTaskBannerFade();
  }

  // A 「前往」 from a starter task reached its page: that page's own manager explains the task here.
  function startPageGuide() {
    const pending = pendingPageGuide;
    if (pending?.page === current && rewardNotice.pending) {
      pending.afterRewards = true;
      return;
    }
    pendingPageGuide = undefined;
    if (!pending || pending.page !== current || intro || taskTalk || lesson) return;
    // The page's own role speaks; the capsule template's task speaks for the tasks role (guided
    // play §7). The speaker chosen here also says the ring lines afterwards.
    const referenceRole = taskGuideRole(pending.taskId, current);
    const role = referenceRole && onDutyRole(referenceRole);
    const gender = role && dutyAppearance(role);
    if (!gender || !managerPortraits[role]?.[gender]) return;
    const guide = managerTaskGuide(world, pending.taskId, current, { role, gender });
    if (!guide?.text) return;
    // `pageGuide` marks this telling as a 「前往」 guide: its end may start the deep-button guide.
    taskTalk = { page: current, pageGuide: pending, speaker: { role, gender },
      session: createOnboardingSpeech({ role, gender, lines: [guide] }) };
    taskGuide = undefined;
    hideBannerAtOnce(current);
  }

  // After the task-page telling the manager has left: the introduction is recorded as complete.
  function finishIntro() {
    if (!intro) return;
    intro = undefined;
    spotlightRect = undefined;
    // A speaker from the top banner comes back there (animated only when visible); the banner's
    // sentence continues.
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
    if (rewardNotice.pending) {
      pendingHelp = { page: current, modal, play: () => startTaskExplanation(taskId) };
      return;
    }
    const role = onDutyRole('tasks');
    const gender = dutyAppearance(role);
    const text = taskExplanationText(taskId);
    if (!text) return;
    const line = role === 'robot' ? roboticLine({ text }) : text;
    taskTalk = { page: '任务', helpOwner: modal,
      session: createOnboardingSpeech({ role, gender, lines: [line] }) };
    // Decided before the rebuild, while the drawn banner still reports what the player sees.
    // The overlay (dim, all taps) appears now; its manager rises once it has sunk from the banner,
    // or at once when the banner shows another manager.
    moveTaskBanner('任务', true);
    focusIndex = -1;
    redraw();
  }

  // The line `manager` (or the night robot in its place: the topic's robot wording, else the male
  // voice) says for a page 「？」 topic; null when the speaker has no appearance or the topic no line.
  function pageExplanationText(topic, manager) {
    const role = onDutyRole(manager);
    const gender = dutyAppearance(role);
    return gender ? pageExplanation(topic, role === 'robot' ? 'male' : gender, world, role === 'robot') : null;
  }

  // A manager page's 「？」: the named manager rises and explains, on the page or over a dialog
  // opened from it. The dialog stays open as it is (its content and scroll are kept in `modal`);
  // the overlay is drawn after it, so it covers the dialog until the telling ends. When the
  // speaker is the banner's own manager, it sinks there meanwhile and comes back afterwards.
  function startPageExplanation(topic, manager) {
    if (taskTalk || intro || !managerPages[current] || pendingModal || navigationMenu) return;
    if (rewardNotice.pending) {
      pendingHelp = { page: current, modal, play: () => startPageExplanation(topic, manager) };
      return;
    }
    const role = onDutyRole(manager);
    const gender = dutyAppearance(role);
    const text = pageExplanationText(topic, manager);
    if (!text) return;
    const line = role === 'robot' ? roboticLine({ text }) : text;
    taskTalk = { page: current, helpOwner: modal, session: createOnboardingSpeech({ role, gender, lines: [line] }) };
    moveTaskBanner(current, true);
    focusIndex = -1;
    redraw();
  }

  function explainTavernParking() {
    const role = onDutyRole('construction');
    const gender = dutyAppearance(role);
    if (!gender) return;
    const voice = role === 'robot' ? 'robot' : gender;
    startMapChat({ role, gender }, t('harbor.constructionHelp.' + voice + '.needsParking'));
  }

  // The 「？」 of a house's move-in notice: the house robot rises and says, tap by tap, which
  // furniture groups (named as in the decorate drawer) are missing and how many rooms have no lamp.
  function explainHouseMoveIn(gender: 'female' | 'male', qualification: HouseQualification) {
    if (!activeHouse) return;
    const separator = t('estate.mapWish.itemSeparator');
    const items = missingHouseFurniture(qualification);
    const lines: Array<{ text: string; emphasis?: string[] }> = [{ text: t('house.moveIn.lead') }];
    // Lit while the last line, the one about lamps, is told.
    let floorRoomIds: readonly string[] | undefined;
    if (items.length) {
      lines.push({ text: t('house.moveIn.furniture', { items: items.join(separator) }), emphasis: [...items, t('house.decorate')] });
    }
    if (!qualification.everyRoomLit) {
      const unlit = qualification.unlitRoomIds;
      if (unlit.length === houseLayouts[activeHouse.kind as HouseKind].rooms.length) lines.push({ text: t('house.moveIn.lightsAll') });
      else {
        // The layout's room names say nothing about how the player uses a room: count them and light their floors.
        const count = compact(unlit.length);
        lines.push({ text: t('house.moveIn.lights', { count }), emphasis: [count] });
        floorRoomIds = unlit;
      }
    }
    startMapChat({ role: 'robot', gender, houseChat: true, floorRoomIds }, lines);
  }

  // The 「？」 of a house's furnishing notice: what furnished rooms give, then how many are still bare, with
  // their floors lit.
  function explainHouseFurnishing(gender: 'female' | 'male', bareRoomIds: readonly string[]) {
    if (!activeHouse) return;
    const count = compact(bareRoomIds.length);
    const pieces = compact(furnishedRoomPieces);
    startMapChat({ role: 'robot', gender, houseChat: true, floorRoomIds: bareRoomIds }, [
      { text: t('house.furnishing.lead') },
      { text: t('house.furnishing.rooms', { count, pieces }), emphasis: [count, pieces] },
    ]);
  }

  // A manager tapped on the estate map (or the shift robot inside a house) rises like the
  // introduction's speaker and says one line for what it is doing. The scene keeps running behind
  // the overlay, as during the introduction. `explanation` replaces that line: one text, or several
  // lines told tap by tap.
  function startMapChat(manager, explanation?: string | Array<{ text: string; emphasis?: string[] }>) {
    if (blockTap || waiting || openingBlocked() || !world || status?.busy || current !== homePage ||
        (!estateMap && !activeHouse) || isHouseCourseLockedNow() || houseCoursePraisePending ||
        modal || pendingModal || navigationMenu || intro || taskTalk || onboardingShown()) return;
    const { role, gender } = manager;
    if (!managerPortraits[role]?.[gender]) return;
    // A manager showing a wish bubble names every wished item (inline icon + name) and offers one
    // 「送礼」 button per item below the words.
    const wishes = manager.wish ? managerWishes(role)?.slice(0, 3) : undefined;
    const names = wishes?.map((id) => itemName(id));
    const wishText = wishes?.length ? estateManagerWishLine({ role, gender,
      item: names.map((name) => wishIconMark + name).join(t('estate.mapWish.itemSeparator')) }) : undefined;
    const told = typeof explanation === 'string' ? (explanation ? [{ text: explanation }] : undefined) : explanation;
    const text = told?.[0]?.text || wishText || (manager.houseChat ? houseRobotChatLine(manager) : estateManagerChatLine(manager));
    if (!text) return;
    // One icon per mark in the line, in item order (an {item} used twice repeats the items).
    const marks = wishText ? Array.from(wishText).filter((glyph) => glyph === wishIconMark).length : 0;
    const line = wishText
      ? { text, emphasis: names, iconMark: wishIconMark, icons: Array.from({ length: marks }, (_, index) => wishes[index % wishes.length]) }
      : { text, emphasis: [] };
    const houseRobot = Boolean(manager.houseChat && activeHouse);
    if (!houseRobot) closeHouseRoofColor(false);
    taskTalk = { page: homePage, mapChat: true, houseRobot, floorRoomIds: manager.floorRoomIds, wish: wishText ? { role, items: wishes } : undefined,
      session: createOnboardingSpeech({ role, gender, lines: told ?? [line] }) };
    if (activeHouse && role === 'robot') {
      activeHouse.controller.setRobotTalking(true);
      activeHouse.controller.onDialogStateChange();
    }
    coast = null;
    focusIndex = -1;
    redraw();
  }

  // Today's wished items of a map manager while its wish bubble may show: daytime (no robot
  // shift; the robot itself may show wishes all day), wishes left and today's affinity below the
  // daily cap. Undefined otherwise.
  function managerWishes(role) {
    if ((role !== 'robot' && nightShift) || !world || status?.busy) return undefined;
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
    if (!line?.text || !world || current !== homePage || (!estateMap && !activeHouse) || modal || pendingModal || intro) return;
    if (wishTalk && taskTalk === wishTalk && !wishTalk.session.finished) {
      wishTalk.wish = undefined;
      wishTalk.expression = line.expression ?? 'smile';
      wishTalk.session.say([{ text: line.text, emphasis: [] }]);
      if (activeHouse && role === 'robot') activeHouse.controller.setRobotTalking(true);
      focusIndex = -1;
      return;
    }
    if (taskTalk) return;
    const gender = managerStatus(world, role)?.gender;
    if (!gender || !managerPortraits[role]?.[gender]) return;
    const houseRobot = Boolean(activeHouse && role === 'robot');
    taskTalk = { page: homePage, mapChat: true, houseRobot, expression: line.expression ?? 'smile',
      session: createOnboardingSpeech({ role, gender, lines: [{ text: line.text, emphasis: [] }] }) };
    if (activeHouse && role === 'robot') {
      activeHouse.controller.setRobotTalking(true);
      activeHouse.controller.onDialogStateChange();
    }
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

  // Whether a banner of the current page shows the telling's speaker, so it follows `bannerFade`.
  function bannerFollowsSpeaker({ role, gender }) {
    return bannerPage !== undefined && current === bannerPage &&
      bannerSpeaker?.role === role && bannerSpeaker.gender === gender;
  }

  // The current page's banner while its own manager is the telling's speaker (any page's banner,
  // not only the tasks one); undefined for another manager's banner.
  function taskBannerMount() {
    return managerBannerMount && bannerFollowsSpeaker(managerBannerMount) ? managerBannerMount : undefined;
  }

  // The telling now on `page` owns `bannerFade`. When the speaker changes, a banner still part way
  // back for the previous one is put back whole first, and the fade starts over.
  function setBannerSpeaker(page) {
    const speaker = overlaySession();
    if (bannerSpeaker?.role !== speaker?.role || bannerSpeaker?.gender !== speaker?.gender) {
      bannerFade = 0;
      lastBannerFadeAt = undefined;
      applyTaskBannerFade();
    }
    bannerSpeaker = speaker;
    bannerPage = page;
  }

  function applyTaskBannerFade() {
    const mount = taskBannerMount();
    if (mount) applyBannerFade(mount.layer, mount.portraitLayer, mount.sinkDepth);
  }

  // Hide or show the speaker in its own page banner. A player who can see it there watches it sink
  // or rise (200ms); otherwise, or when the banner shows another manager (which stays as it is),
  // the state is set at once, with no waiting.
  function moveTaskBanner(page, hidden) {
    if (hidden) setBannerSpeaker(page);
    bannerFadeTarget = hidden ? 1 : 0;
    if (taskBannerMount()?.portraitShown()) return;
    bannerFade = bannerFadeTarget;
    lastBannerFadeAt = undefined;
    applyTaskBannerFade();
    markDirty();
  }

  // The manager has left: it comes back in its own banner, and the banner's sentence continues.
  function endTaskExplanation() {
    if (!taskTalk) return;
    const { page, pageGuide, speaker, lesson: told, closing, houseCourse, houseCoursePraise } = taskTalk;
    taskTalk = undefined;
    if (activeHouse) {
      activeHouse.controller.setRobotTalking(false);
      activeHouse.controller.onDialogStateChange();
    }
    moveTaskBanner(page, false);
    if (houseCoursePraise) {
      queueMicrotask(() => { Promise.resolve(dispatch('finishPlayGuide', 'house')).catch(() => {}); });
      requestRender();
      return;
    }
    if (houseCourse) {
      requestRender();
      return;
    }
    // A closing line (§6.5) ends the play: the page is usable again, no guide follows it.
    if (closing) {
      requestRender();
      return;
    }
    if (told) {
      lessonTold(told);
      requestRender();
      return;
    }
    // A 「前往」 guide's telling (not a 「？」 explanation) leads into the deep-button guide, when
    // the task has one on this page (docs/ui/pages/tasks.md#前往演出), said by the same speaker.
    if (pageGuide && pageGuide.page === current && world && !intro) {
      const chain = taskGuideChain(world, pageGuide.taskId, current, pageGuide.focus ?? {});
      taskGuide = chain?.length && speaker
        ? newTaskGuide({ taskId: pageGuide.taskId, page: current, chain, speaker }) : undefined;
    }
    requestRender();
  }

  // A page segment's state; it lives outside every rebuild (guided play §15.6).
  function newTaskGuide(fields) {
    // progress: the deepest step tapped so far (smallest index); the chain never goes back past it.
    // settled: an endable step was tapped, so ending without the final step is a normal end.
    // done: the last tapped closing step (§6.5) { done, action, at, final, trip, ok, expired }; ok is
    // the outcome of the first action started after the tap (undefined until it ends).
    // sliding: the slider step pressed through the guide, kept lit while that drag lasts (§6.3).
    return { ...fields, gates: new Set(), tip: undefined, tapped: undefined, placing: false, progress: undefined, settled: false,
      done: undefined, sliding: undefined };
  }

  // Ends the deep-button guide and any lesson before it; the next build draws no overlay for them.
  // A closing line waiting or being said goes with it (interruptions, §6.5).
  function endTaskGuide() {
    pendingHelp = undefined;
    if (rewardNotice.pending || pendingPageGuide?.afterRewards) pendingPageGuide = undefined;
    if (taskTalk?.afterRewards) taskTalk = undefined;
    endLesson();
    dropGuideClosing();
    houseCourseSpot = undefined;
    if (!taskGuide && !taskGuideSpot) return;
    taskGuide = undefined;
    taskGuideSpot = undefined;
    requestRender();
  }

  // The control of this build that carries guide mark `key`: a control (dialog controls only while
  // a dialog is open), a guide cell of a choice grid, or a marked research-tree node.
  function findGuideMark(key, list = controls) {
    for (const control of list) {
      if (hasGuideMark(control.guide, key)) return control;
      const cell = control.guideCells?.find((entry) => hasGuideMark(entry.guide, key));
      if (cell) return cell;
    }
    for (const tree of guideTrees) {
      const node = tree?.guideTarget?.(key);
      if (node) return node;
    }
    return undefined;
  }

  // The step of the guide's chain to light now (guided play §5.1): the step nearest to the final
  // button that is on screen, whether the page was reached from the map or the lesson started on it.
  // An untapped gate step on screen keeps every deeper step dark. Returns { control, step, entry }.
  function findTaskGuideTarget(guide) {
    const { chain, gates } = guide;
    // An open confirmation covers every other step.
    if (guidedConfirm()) {
      const step = chain.findIndex((entry) => entry?.mark && hasGuideMark(centerConfirm.guide, entry.mark));
      const control = centerConfirm.guideTarget;
      return control && { control, step, entry: chain[step] };
    }
    const shown = chain.map((entry) => (entry?.mark ? findGuideMark(entry.mark) : undefined));
    for (let step = chain.length - 1; step >= 0; step -= 1) {
      if (chain[step].gate && shown[step] && !gates.has(chain[step].mark)) {
        return { control: shown[step], step, entry: chain[step] };
      }
    }
    // A slider pressed through the guide keeps the ring while it is held, even once a deeper step
    // shows (§6.3); after the release the step is chosen anew.
    if (guide.sliding !== undefined) {
      const held = sliderDrag ? shown[guide.sliding] : undefined;
      if (held) return { control: held, step: guide.sliding, entry: chain[guide.sliding] };
      guide.sliding = undefined;
    }
    const step = shown.findIndex(Boolean);
    return step < 0 ? undefined : { control: shown[step], step, entry: chain[step] };
  }

  // Scrolls the current scroll area so the target is wholly visible (top first when taller than
  // the viewport) and returns its rectangle in root coordinates, clipped to what is shown; undefined
  // when nothing of it is on the canvas.
  function revealTaskGuideTarget(target) {
    const { parent, x, y, width, height } = target;
    if (!parent || parent.destroyed) return undefined;
    if (inScrollBody(parent)) {
      const { body, state, height: viewHeight, pins } = scrollTarget;
      const start = body.toLocal(parent.toGlobal({ x, y }));
      const end = body.toLocal(parent.toGlobal({ x: x + width, y: y + height }));
      const pinned = pinnedHeightAbove({ pins }, start.y);
      const scroll = state.scroll ?? 0;
      let next = scroll;
      if (start.y < scroll + pinned || end.y - start.y > viewHeight - pinned) next = start.y - pinned;
      else if (end.y > scroll + viewHeight) next = end.y - viewHeight;
      if (next !== scroll) changeScroll(next, false);
    }
    return taskGuideTargetRect(target);
  }

  // Whether `parent` lies inside the current scroll area's body.
  function inScrollBody(parent) {
    if (!scrollTarget) return false;
    let container = parent;
    while (container && container !== scrollTarget.body) container = container.parent;
    return Boolean(container);
  }

  // The target's rectangle in root coordinates as it is now (no scrolling), clipped to the scroll
  // area and the canvas; undefined when nothing of it is shown.
  function taskGuideTargetRect(target) {
    const { parent, x, y, width, height } = target;
    if (!parent || parent.destroyed) return undefined;
    const inBody = inScrollBody(parent);
    if (!inBody) {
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
  // Also returns `avoid`, the open dialog's rectangle, for a ring inside a dialog (§6.3), and keeps
  // the lit step's small-bubble line in `taskGuide.tip`.
  function taskGuideSpotlight() {
    taskGuideSpot = undefined;
    const guide = taskGuide;
    if (!guide) return undefined;
    // 「选择位置」 / 「前往建造」 takes the chain to the map's placement (§5.3); that trip is not a page change.
    const placingTrip = guide.placing && Boolean(pendingPlacement || mapActionAfterReturn);
    // A tapped 「确认放置」 of a purchase task closes on whatever screen the placement ends on (§6.5).
    const placedTrip = Boolean(guide.done?.trip && guide.done.final);
    if ((guide.page !== current && !placingTrip && !placedTrip) || intro || !world || status?.busy || navigationMenu ||
        (centerModalActive() && !guidedConfirm())) {
      taskGuide = undefined;
      return undefined;
    }
    // A tapped step is judged only once its action has ended (quiet actions included), including a
    // placement still being submitted and a merchant sale hold still being saved.
    if ((waiting && (!quietWaiting || guide.tapped)) || pendingModal || placingTrip || estateMap?.committing ||
        merchantSaleReserving > 0) return { hold: true };
    // §6.5: a tapped final closing step keeps the dim without a ring until it is judged: by the
    // first action started after the tap (settleGuideStep), or as failed when none started within
    // 1.5 seconds. 「改吧」 closes its dialog before its action starts; that gap is held too.
    const record = guide.done;
    if (record?.final) {
      if (record.ok === undefined) {
        if (actionStarted > record.action && actionEnded > record.action) record.ok = false;
        else if (actionStarted === record.action && performance.now() - record.at >= guideActionWaitMs) record.ok = false;
        else return { hold: true };
      }
      // The play ends here: with the closing line when the step succeeded, otherwise as before
      // (no closing, not counted against the lesson).
      taskGuide = undefined;
      if (record.ok) beginGuideClosing(record, guide.speaker);
      return undefined;
    }
    // The confirmation fades in or out: no ring yet, and the tap that opened it has done its part.
    const inConfirm = guidedConfirm();
    if (inConfirm && !centerConfirm.settled) {
      guide.tapped = undefined;
      return { hold: true };
    }
    const found = findTaskGuideTarget(guide);
    const rect = found && revealTaskGuideTarget(found.control);
    if (!rect && drawerMoving()) return { hold: true };
    const tapped = guide.tapped;
    guide.tapped = undefined;
    // The chain only moves on: a step shallower than the deepest one already tapped ends it (§5.1).
    const regressed = Boolean(rect && guide.progress !== undefined && found.step > guide.progress);
    // No step on screen, or the tapped step is lit again after its action ended (a failed or
    // refused action): the guide ends at once, leaving no dim (§6.4). A slider step never counts.
    // Same step means the same mark at the same place: another control with that mark (a second
    // 「全部」 row) lit next is progress.
    const near = (a, b) => Math.abs(a - b) <= 1;
    const stalled = Boolean(rect && tapped && tapped.step === found.step && tapped.mark === found.entry.mark && tapped.rect &&
        near(tapped.rect.left, rect.left) && near(tapped.rect.top, rect.top) &&
        near(tapped.rect.right, rect.right) && near(tapped.rect.bottom, rect.bottom));
    if (!rect || stalled || regressed) {
      // A closing step that succeeded before the chain ran out (「接受」 with 「交付」 not
      // available) ends normally, with its closing line (§6.5). A non-final closing step never holds
      // the chain; one whose action has not ended (or never started) by now counts as failed.
      const closed = Boolean(record?.ok);
      // A lesson that ends here (no step on screen, at the start or after a tap, a tapped step that
      // did not move on, or one going back) did not finish by its final step: not offered again this session.
      // After an endable step (an order's 「接受」) the chain may end without its final step; that
      // counts as a normal end unless the tapped step stalled (§5.4, §6.4).
      if (guide.lessonId && !closed && (stalled || !guide.settled)) failedLessons.add(guide.lessonId);
      taskGuide = undefined;
      if (closed) beginGuideClosing(record, guide.speaker);
      return undefined;
    }
    const { entry } = found;
    const tipKey = found.step + '\u0001' + entry.mark + '\u0001' + entry.tip;
    if (guide.tip?.key !== tipKey) {
      const { role, gender } = guide.speaker;
      const text = entry.tip ? playGuideTip(entry.tip, role, gender, entry.params ?? {}) : null;
      guide.tip = { key: tipKey, state: createGuideTip({ role, gender, text: text ?? '' }) };
    }
    // §6.3: a slider step already passed (between the lit step, not yet tapped, and the deepest
    // tapped one) stays adjustable where it is; its press lights it again while held (guideSliderPress).
    let passed;
    for (let step = found.step + 1; guide.progress !== undefined && step <= guide.progress && step < guide.chain.length; step += 1) {
      const passedEntry = guide.chain[step];
      if (!passedEntry?.slider) continue;
      const control = findGuideMark(passedEntry.mark);
      const passedRect = control && typeof control.press === 'function' ? taskGuideTargetRect(control) : undefined;
      if (passedRect) { passed = { step, control, rect: passedRect }; break; }
    }
    taskGuideSpot = { rect, run: found.control.run, final: found.step === 0, step: found.step, entry, control: found.control, passed };
    // The passed slider keeps a ring without the arrow or the small bubble (§6.3).
    const avoid = inConfirm ? taskGuideTargetRect(centerConfirm.guideTarget.card) : modal && modalCover ? modalCover : undefined;
    return { rect, avoid, inConfirm, secondary: passed ? [passed.rect] : undefined };
  }

  // A tap during the deep-button guide: inside the spotlight it runs the lit control; the final
  // button ends the guide (a closing one once its action has ended, §6.5). Taps elsewhere do
  // nothing. A lit or passed slider takes its presses directly (guideSliderPress), so a tap on it adds nothing.
  function taskGuideTap(at) {
    const spot = taskGuideSpot;
    const guide = taskGuide;
    if (!spot || !guide || waiting || !at) return;
    const { rect, entry } = spot;
    if (at.x < rect.left || at.x > rect.right || at.y < rect.top || at.y > rect.bottom) return;
    if (entry.slider) return;
    guide.progress = Math.min(guide.progress ?? spot.step, spot.step);
    if (entry.endable) guide.settled = true;
    if (entry.gate) guide.gates.add(entry.mark);
    // A closing step (§6.5) is recorded with the last action number at the press (a later tap of a
    // closing step replaces it); an opening step (「留存数量」, 「出售庄园」 entry) succeeds on the press itself.
    const opening = Boolean(entry.done?.open);
    if (entry.done) {
      guide.done = { done: entry.done, action: actionStarted, at: performance.now(), final: spot.final,
        trip: Boolean(guide.placing), ok: opening ? true : undefined, expired: false };
    }
    // A final step with a closing line to judge keeps the play (held dim) until its action ends.
    const judged = spot.final && entry.done && !opening;
    if (spot.final) {
      if (!judged) taskGuide = undefined;
      taskGuideSpot = undefined;
      // The farm-sale lesson ends on opening the sale page; its chain counts as done (§6.4).
      if (guide.lessonId === 'sellFarm') {
        queueMicrotask(() => { Promise.resolve(dispatch('finishPlayGuide', 'sellFarm')).catch(() => {}); });
      }
    }
    if (!spot.final || judged) guide.tapped = { step: spot.step, mark: entry.mark, rect: { ...rect } };
    guideRunning = true;
    try { spot.run(); }
    finally { guideRunning = false; }
    // An opening final step closes on what it opened: the farm-sale page or the reserve dialog (§6.5).
    if (spot.final && opening) beginGuideClosing(guide.done, guide.speaker);
    requestRender();
  }

  // §6.5: the first action started after a closing step's tap decides it. Failed actions commit a
  // save too (main.ts dispatch), so the action's own outcome is read, not the save revision.
  function settleGuideStep(sequence, succeeded) {
    const record = taskGuide?.done;
    if (record && record.ok === undefined && sequence === record.action + 1) record.ok = succeeded;
  }

  // §6.5: the play's speaker says the closing line of the step that succeeded; 「研究一次」 waits
  // until the draw's dialogs have closed.
  function beginGuideClosing(record, speaker) {
    if (!record?.done || !speaker) return;
    const closing = { done: record.done, speaker, page: current };
    // The draw's result dialog opens only after its action returns, so the closing always waits
    // to see a dialog first (sawDialog), then for it to close; see the ticker for no dialog at all.
    if (record.done.afterDialog || rewardNotice.pending) {
      guideClosing = { ...closing, sawDialog: !record.done.afterDialog || Boolean(modal || pendingModal),
        since: performance.now() };
    } else startGuideClosing(closing);
  }

  // The closing line rises like a lesson's speaker (§6.5 step 1): on a page whose banner shows the
  // speaker it sinks there first; on the estate map it rises as a map talk. A tap once typed lets it leave
  // (endTaskExplanation). No line, no closing.
  function startGuideClosing({ done, speaker }) {
    if (!world || intro || taskTalk || lesson) return;
    const { role, gender } = speaker;
    const text = guideClosingLine(done, role, gender);
    if (!text) return;
    const page = current;
    taskTalk = { page, closing: true,
      session: createOnboardingSpeech({ role, gender, lines: [text] }) };
    if (page !== homePage) moveTaskBanner(page, true);
    coast = null;
    focusIndex = -1;
    requestRender();
  }

  // The closing line of `done` (§6.5 table), with {item} and {time} filled from the world as it is now.
  function guideClosingLine(done, role, gender) {
    if (done.tip === 'doneAssign') {
      const { kind, slot, item } = done;
      // The same name the line page shows for the assignment (蛋鸡, not 鸡蛋).
      const params: any = { item: itemSubject(item) ?? itemName(item) };
      const batch = assignedLine(kind, slot, item)?.batch;
      if (batch?.id !== item) return playGuideTip('doneAssignWait', role, gender, params);
      params.time = capsuleDuration(Math.max(1000, batch.end - world.clockMs));
      return playGuideTip('doneAssign', role, gender, params);
    }
    if (done.tip === 'doneStart') {
      const active = world.expedition?.active;
      if (!active) return null;
      return playGuideTip('doneStart', role, gender, { time: capsuleDuration(Math.max(1000, active.endMs - world.clockMs)) });
    }
    return playGuideTip(done.tip, role, gender, {});
  }

  // The line an assignment's closing speaks of: the chain's line, or for a line bought just now
  // (slot null) the line of that kind on the item with the latest batch start.
  function assignedLine(kind, slot, item) {
    const lines = world.facilities?.[kind] ?? world.stations?.[kind] ?? [];
    if (slot != null) return lines[slot];
    let best;
    for (const line of lines) {
      if (line.recipe !== item && line.batch?.id !== item) continue;
      if (!best || (line.batch?.start ?? -Infinity) >= (best.batch?.start ?? -Infinity)) best = line;
    }
    return best;
  }

  // A closing line waiting or said ends at once (page change, offline opening, update, load).
  function dropGuideClosing() {
    guideClosing = undefined;
    if (!taskTalk?.closing) return;
    const { page } = taskTalk;
    taskTalk = undefined;
    moveTaskBanner(page, false);
    requestRender();
  }

  // A press inside a lit slider's ring, or on a passed slider where it is (spot.passed), drags or
  // sets that slider (guided play §6.3). While the drag lasts the ring stays on that slider
  // (findTaskGuideTarget); going back to a passed slider is not a regression and ends nothing.
  function guideSliderPress(event) {
    const spot = taskGuideSpot;
    if (!spot || waiting || blockTap || openingBlocked()) return;
    const at = root.toLocal(event.global);
    const inside = (rect) => at.x >= rect.left && at.x <= rect.right && at.y >= rect.top && at.y <= rect.bottom;
    const target = spot.entry.slider && typeof spot.control.press === 'function' && inside(spot.rect)
      ? { step: spot.step, control: spot.control }
      : spot.passed && inside(spot.passed.rect) ? spot.passed : undefined;
    if (!target) return;
    const guide = taskGuide;
    if (guide) guide.progress = Math.min(guide.progress ?? target.step, target.step);
    const before = sliderDrag;
    target.control.press(event);
    if (guide && sliderDrag && sliderDrag !== before) {
      guide.sliding = target.step;
      requestRender();
    }
  }

  function onboardingFinished() {
    if (intro?.stage === 'profileWelcome' && current === homePage) {
      intro.stage = 'profileSetup';
      intro.session = undefined;
      clearOnboardingTopLayer();
      onboardingMount = undefined;
      if (!manorProfileModal.active) openManorProfileModal(true);
      requestRender();
    } else if (intro?.stage === 'speech' && current === homePage) {
      intro.stage = 'spotlight';
      intro.session = undefined;
      requestRender();
    } else if (intro?.stage === 'taskPage' && current === '任务') finishIntro();
    else if (taskTalk) endTaskExplanation();
  }

  // The session the visible overlay is telling, if any.
  function overlaySession() {
    if ((intro?.stage === 'inherit' || intro?.stage === 'profileWelcome' || intro?.stage === 'speech') &&
        current === homePage) return intro.session;
    if (intro?.stage === 'taskPage' && current === '任务') return intro.session;
    return taskTalk && current === taskTalk.page ? taskTalk.session : undefined;
  }

  // Taps anywhere advance the telling; while the task board is lit only it opens (its usual entry).
  function onboardingTap(at?) {
    if (blockTap || openingBlocked() || !onboardingShown()) return;
    const session = overlaySession();
    if (session) {
      // A question: a tap only completes the typing; once typed, only its two buttons act (§6.1).
      if ((taskTalk?.lesson && session === taskTalk.session && taskTalk.lesson.stage === 'ask') ||
          (intro?.stage === 'inherit' && session === intro.session && session.last)) {
        if (session.phase === 'speak' && session.line && session.shown < session.line.glyphs.length && session.tap()) {
          requestRender();
        }
        return;
      }
      if (session.tap()) {
        if (taskTalk?.floorRoomIds && session === taskTalk.session) {
          activeHouse?.controller.setTalkRooms(session.phase === 'speak' && session.last ? taskTalk.floorRoomIds : null);
        }
        // The question's bubble is larger than the greeting's.
        if (intro?.stage === 'inherit' && session === intro.session) requestRender();
        else markDirty();
      }
      return;
    }
    if (houseCourseSpot) {
      houseCourseTap(at);
      return;
    }
    if (taskGuideSpot) {
      taskGuideTap(at);
      return;
    }
    // A lesson's map step: only the lit building opens, the usual way (§6.2).
    if (lesson?.stage === 'map') {
      if (waiting || !spotlightRect) return;
      if (at && (at.x < spotlightRect.left || at.x > spotlightRect.right ||
          at.y < spotlightRect.top || at.y > spotlightRect.bottom)) return;
      openLessonSite();
      return;
    }
    if (intro?.stage !== 'spotlight' || waiting || !spotlightRect) return;
    if (at && (at.x < spotlightRect.left || at.x > spotlightRect.right ||
        at.y < spotlightRect.top || at.y > spotlightRect.bottom)) return;
    openEstateSite('tasks');
  }

  function drawOnboarding() {
    clearOnboardingTopLayer();
    extraControls = [];
    if (intro && !['inherit', 'profileWelcome', 'profileSetup'].includes(intro.stage) && current === '任务') {
      enterIntroTaskPage();
    }
    if (intro?.stage === 'profileSetup') return;
    // Leaving a telling's page by any route drops it without fading; banners draw as usual.
    if (taskTalk && current !== taskTalk.page) taskTalk = undefined;
    if (taskTalk?.afterRewards && 'helpOwner' in taskTalk && taskTalk.helpOwner !== modal) taskTalk = undefined;
    if (pendingHelp && (pendingHelp.page !== current || pendingHelp.modal !== modal)) pendingHelp = undefined;
    // A lesson whose question or lead line was dropped with its page ends with it (no record is
    // written); its map step ends when the bare map is no longer shown (§6.4).
    if (lesson && (lesson.stage === 'map' ? current !== homePage || modal || pendingModal || !estateMap
      : taskTalk?.lesson !== lesson)) {
      lesson = undefined;
      spotlightRect = undefined;
    }
    if (bannerPage !== undefined && current !== bannerPage) {
      bannerPage = undefined;
      bannerSpeaker = undefined;
      bannerFade = bannerFadeTarget = 0;
    }
    const telling = intro?.session ? intro : taskTalk;
    if (telling?.afterRewards) {
      if (rewardNotice.pending) return;
      telling.afterRewards = false;
      if (telling.pageGuide || (intro?.stage === 'taskPage' && current === '任务')) hideBannerAtOnce(current);
      else if (telling === taskTalk && current !== homePage) moveTaskBanner(current, true);
    }
    if (intro?.stage === 'taskPage' && current === '任务') {
      setBannerSpeaker('任务');
      bannerFadeTarget = 1;
    }
    // Only 「研究一次」 waits for its result dialog. Other closing lines may
    // rise over a dialog as soon as the reward queue is empty.
    if (guideClosing) {
      if (guideClosing.page !== current || intro) guideClosing = undefined;
      else if (guideClosing.done.afterDialog && (modal || pendingModal)) guideClosing.sawDialog = true;
      else if (!rewardNotice.pending && guideClosing.sawDialog && !waiting && !taskTalk) {
        const closing = guideClosing;
        guideClosing = undefined;
        startGuideClosing(closing);
      }
    }
    startPageGuide();
    if (!rewardNotice.pending && pendingHelp && !taskTalk && !guideClosing && !intro && !taskGuide && !lesson) {
      const help = pendingHelp;
      pendingHelp = undefined;
      help.play();
    }
    if (!rewardNotice.pending && lesson?.queuedLead && taskTalk?.lesson === lesson) {
      leadLesson(lesson, lesson.queuedLead);
    }
    // A telling without lines ends at once instead of leaving an empty overlay.
    if (overlaySession()?.finished) onboardingFinished();
    const introShown = Boolean(intro && (intro.stage === 'taskPage' ? current === '任务' : current === homePage && estateMap));
    let session = overlaySession();
    taskGuideSpot = undefined;
    houseCourseSpot = undefined;
    if (!introShown && !session) {
      if (lesson?.stage === 'map') {
        drawLessonMapStep();
        return;
      }
      if (isHouseCourseLockedNow()) {
        drawHouseCourseSpotlight();
        return;
      }
      // The deep-button guide: dim and a lit ring with its arrow, and beside it the speaker's
      // portrait and line (guided play §6.3).
      const guide = taskGuideSpotlight();
      if (guide) {
        const lit = guide.rect && taskGuide?.tip;
        onboardingMount = mountOnboardingOverlay(guide.inConfirm ? confirmGuideLayer : root, {
          width: frame.width, height: frame.height,
          insetTop: layout.inset.top + 50, insetLeft: layout.inset.left, insetRight: layout.inset.right,
          insetBottom: layout.inset.bottom,
          spotlight: guide.rect, dim: 0.55, avoid: guide.avoid, secondary: guide.secondary,
          tip: lit ? guideTipOptions(taskGuide.speaker, taskGuide.tip.state) : undefined,
          caption: managerCaption,
          colors: { dim: palette.dark, card: palette.card, border: palette.border, ring: 0xfff0a9, arrow: palette.gold, arrowStroke: 0x76502a },
          onTap: onboardingTap, markDirty,
        });
        // A lit slider takes presses inside its ring (drag or tap), as on the page.
        onboardingMount.layer.on('pointerdown', guideSliderPress);
        // The overlay owns every tap; keyboard input does not reach the page's controls.
        controls = [];
        focusIndex = -1;
        return;
      }
      // The step just judged may have started its closing line (§6.5): it is drawn in this build.
      session = overlaySession();
      if (!session) return;
    }
    let spotlight;
    let introTip;
    if (introShown && intro.stage === 'spotlight') {
      const bounds = estateMap?.revealSite('tasks');
      const scroll = locals[homePage].scroll ?? 0;
      spotlight = bounds && { left: bounds.left, right: bounds.right, top: bounds.top - scroll, bottom: bounds.bottom - scroll };
      // The lit task house carries the introduction speaker's small bubble (guided play §10.2).
      if (spotlight) {
        const { role: introRole, gender: introGender } = intro;
        intro.tip ??= createGuideTip({ role: introRole, gender: introGender,
          text: playGuideTip('building', introRole, introGender, { building: pageLabel('任务') }) ?? '' });
        introTip = guideTipOptions({ role: introRole, gender: introGender }, intro.tip);
      }
    }
    spotlightRect = spotlight;
    const gender = session?.gender;
    const role = session?.role ?? 'tasks';
    const art = gender ? managerPortraits[role]?.[gender] : undefined;
    // A map thank-you after a wished gift shows the happy portrait.
    const expression = !introShown && taskTalk?.expression || 'smile';
    const url = art ? assetUrl(managerPortraitPath(role, gender, expression)) : undefined;
    if (url) touchImage(url, 'scene');
    const wishExtra = !introShown && taskTalk?.wish && session === taskTalk.session ? mapWishExtra(taskTalk.wish) : undefined;
    const asking = !introShown && taskTalk?.lesson && session === taskTalk.session && taskTalk.lesson === lesson &&
      lesson.stage === 'ask' ? lesson : undefined;
    const mountParent = intro?.stage === 'profileWelcome' && current === homePage ? onboardingTopLayer : root;
    onboardingMount = mountOnboardingOverlay(mountParent, {
      width: frame.width, height: frame.height,
      // Keep the arrow and bubble clear of the coin display / top bar.
      insetTop: layout.inset.top + 50, insetLeft: layout.inset.left, insetRight: layout.inset.right,
      insetBottom: layout.inset.bottom, tip: introTip,
      session, spotlight, dim: 0.55, art, managerMaxWidth,
      requestPortrait: url && ((mount) => {
        const cached = textures.get(url);
        if (cached && !cached.destroyed) mount(cached);
        else loadImage(url).then(mount);
      }),
      caption: wishExtra ? wishCaption : managerCaption,
      colors: { dim: palette.dark, card: palette.card, border: palette.border, ring: 0xfff0a9, arrow: palette.gold, arrowStroke: 0x76502a },
      onTap: onboardingTap, markDirty,
      extra: wishExtra ?? (asking ? lessonAskExtra(asking, session)
        : intro?.stage === 'inherit' && session === intro.session ? inheritAskExtra(intro, session) : undefined),
    });
    if (intro?.stage === 'profileWelcome' && !manorProfileModal.active) {
      onboardingMount.layer.visible = false;
    }
    // The overlay owns every tap; keyboard input reaches it through the keydown handler.
    controls = [...extraControls];
    focusIndex = -1;
  }

  // The small bubble's speaker portrait: the role list's portrait (the robot's at night), cover-cropped.
  function guideTipOptions({ role, gender }, state) {
    const url = gender && managerPortraits[role]?.[gender] ? assetUrl(managerPortraitPath(role, gender, 'smile')) : undefined;
    if (url) touchImage(url, 'scene');
    return {
      state, avatarAspect: 1.12,
      requestAvatar: url && ((mount) => {
        const cached = textures.get(url);
        if (cached && !cached.destroyed) mount(cached);
        else loadImage(url).then(mount);
      }),
    };
  }

  // ---- Guided play (docs/tasks/2026-12-17-guided-play.md) ----

  // The trigger scene the player is in now (§4.1): the bare estate map or a page without a dialog;
  // undefined elsewhere (a drawer, dialog, confirmation, map chat or placement is open).
  function lessonScene() {
    if (!world || status?.busy || openingBlocked() || centerModalActive() || navigationMenu || modal || pendingModal ||
        activeHouse || houseRoutePending() || activeEntertainment() || entertainmentRoutePending() || navigation?.returning || mapActionAfterReturn) return undefined;
    if (current === homePage) return estateMap && !estateMap.edit && !houseRoofColorDraft && !pendingPlacement && !pendingDecorationEdit &&
      pendingBuildingView === undefined ? homePage : undefined;
    return current;
  }

  // §4.3: nothing else is telling or guiding, the introduction is done and no action is running.
  function lessonIdle() {
    // A closing line waiting for its dialogs (§6.5) still belongs to the play that ended.
    return Boolean(world && !needsProfileSetup() && world.introPending === false && !intro && !taskTalk && !taskGuide && !pendingPageGuide &&
      !pendingHelp && !saveManagement.rewardSettlementPending?.() &&
      !lesson && !guideClosing && !offlineOpening && !harborOpening && !waiting && !building && !document.hidden && !onboardingShown());
  }

  function lessonVisitKey() {
    if (activeHouse) return 'house';
    if (current === homePage) {
      for (let dialog = modal ?? pendingModal; dialog; dialog = dialog.parentDialog) {
        if (dialog.buildMenu) return dialog.guidedVisit ? homePage : 'map-drawer:build';
      }
    }
    return current;
  }

  // Whether render() compares the drawn worlds for checkpoint 2 (§4.2): only while the shown scene's
  // visit had its entry check and has no lesson yet; other states clear the checkpoint anyway.
  function lessonWatching() {
    return Boolean(sceneVisit && sceneVisit.key === lessonVisitKey() && sceneVisit.entryChecked && !sceneVisit.started &&
      !worldCheckpoint && !isHouseCourseLockedNow() && !houseCoursePraisePending);
  }

  // Called every frame: tracks the visit of the current scene and runs its checkpoints (§4.2):
  // once the scene has been settled (drawers still, no press) for 0.3 seconds after the visit began,
  // and whenever the drawn world changes (a committed save, a completion, a new order...) while the
  // scene stays shown. At most one lesson per visit (§4.4).
  function syncLessonVisit(now) {
    if (!world || status?.busy) return;
    const visitKey = lessonVisitKey();
    // A visit is one stay on a page, the map, the map's build drawer or a house interior; other dialogs and chats opened there do not start another.
    if (sceneVisit?.key !== visitKey) {
      sceneVisit = { key: visitKey, page: current, started: false, entryChecked: false, settledAt: undefined };
      worldCheckpoint = false;
    }
    if (sceneVisit.started || isHouseCourseLockedNow() || houseCoursePraisePending) {
      sceneVisit.settledAt = undefined;
      worldCheckpoint = false;
      return;
    }
    // Preserve both a due entry check and a world checkpoint across the award.
    if (rewardNotice.pending) return;
    if (lessonScene() !== current) {
      sceneVisit.settledAt = undefined;
      worldCheckpoint = false;
      return;
    }
    if (!lessonIdle() || drawerMoving() || leavingDrawers.length || pressedPointer !== null) {
      sceneVisit.settledAt = undefined;
      return;
    }
    sceneVisit.settledAt ??= now;
    if (!sceneVisit.entryChecked) {
      // §4.2 checkpoint 1: 0.3 seconds settled.
      if (now - sceneVisit.settledAt < 300) return;
      sceneVisit.entryChecked = true;
      worldCheckpoint = false;
      runLessonCheckpoint();
    } else if (worldCheckpoint) {
      worldCheckpoint = false;
      runLessonCheckpoint();
    }
  }

  // The first due lesson of this scene in §3.1 order: every candidate on the map, on a page only the
  // lessons that page triggers (a capsule lesson only on a production page of an accelerable kind).
  function runLessonCheckpoint() {
    const page = sceneVisit?.page;
    if (!page || !world) return;
    const due = playGuideCandidates(world).find(({ id, target }) => !failedLessons.has(id) && (page === homePage ||
      (lessonTriggerPages(id).includes(page) &&
        (id !== 'capsule' || Boolean(target?.kinds?.includes(productionPageKinds[page]))))));
    if (due && startLesson(due.id, due.target)) sceneVisit.started = true;
  }

  // The ask and lead lines of a lesson for its speaker; {place} names the capsule category.
  function lessonTalk(id, target, { role, gender }, page) {
    const talk = playGuideTalk(lessonTalkKey(id, target), role, gender);
    if (!talk?.ask || !talk?.lead) return null;
    const kind = productionPageKinds[lessonPage(id, target, page)];
    const place = id === 'capsule' && kind ? t('production.capsuleCategory.' + kind) : '';
    const fill = (text) => text.replace(/\{place\}/g, place);
    return { ask: fill(talk.ask), lead: fill(talk.lead) };
  }

  // §6.1: the lesson's role on duty rises (chosen now, kept to the end) and asks; a lesson already
  // accepted skips the question and says its lead line. A speaker shown in the page's banner sinks first.
  function startLesson(id, target) {
    if (!world || !target) return false;
    const referenceRole = lessonRole(id);
    const role = referenceRole && onDutyRole(referenceRole);
    const gender = role && dutyAppearance(role);
    if (!gender || !managerPortraits[role]?.[gender]) return false;
    const speaker = { role, gender };
    const scene = current;
    const talk = lessonTalk(id, target, speaker, scene);
    if (!talk) return false;
    const accepted = Boolean(world.playGuides?.accepted?.includes(id));
    lesson = { id, target, speaker, scene, stage: accepted ? 'lead' : 'ask', busy: false, buttonsShown: false, tip: undefined };
    taskTalk = { page: scene, lesson,
      session: createOnboardingSpeech({ role, gender, lines: [accepted ? talk.lead : talk.ask] }) };
    if (scene !== homePage) moveTaskBanner(scene, true);
    coast = null;
    focusIndex = -1;
    redraw();
    return true;
  }

  // 「教教我」「不用了」 below the typed question (§6.1 step 3), drawn once the line is typed in full.
  // The bubble is sized for them from the start.
  function lessonAskExtra(asking, session) {
    const { teach, skip } = playGuideAskButtons();
    return askExtra(asking, session, [teach, () => { void acceptLesson(asking); }], [skip, () => declineLesson(asking)]);
  }

  // Two answers below a question, [label, run] each, shown once its last line is typed in full.
  function askExtra(asking, session, [firstLabel, runFirst], [secondLabel, runSecond]) {
    const buttonHeight = 44;
    const gap = 8;
    return {
      measure: () => buttonHeight,
      draw(container, left, top, width) {
        if (!session.told) return;
        asking.buttonsShown = true;
        const buttonWidth = (width - gap) / 2;
        const first = controls.length;
        // The buttons act without advancing the line underneath.
        const press = (run) => (event) => {
          event?.stopPropagation();
          run();
        };
        buttonAt(container, left, top, buttonWidth, buttonHeight, firstLabel, press(runFirst), { tone: 'gold', compactLabel: true });
        buttonAt(container, left + buttonWidth + gap, top, buttonWidth, buttonHeight, secondLabel, press(runSecond), { compactLabel: true });
        extraControls = controls.slice(first);
      },
    };
  }

  // 「教教我」: the conditions are checked again; when they hold the lesson is recorded as accepted
  // and the same bubble says the lead line. Otherwise (or when saving fails) the speaker leaves.
  async function acceptLesson(asking) {
    if (lesson !== asking || asking.stage !== 'ask' || asking.busy || !world) return;
    const target = playGuideTarget(world, asking.id);
    const talk = target && lessonTalk(asking.id, target, asking.speaker, asking.scene);
    if (!talk) {
      retireLesson(asking);
      return;
    }
    asking.busy = true;
    let result;
    try { result = await dispatch('acceptPlayGuide', asking.id); }
    catch { result = undefined; }
    asking.busy = false;
    if (lesson !== asking || asking.stage !== 'ask') return;
    if (!result?.ok || taskTalk?.lesson !== asking) {
      retireLesson(asking);
      return;
    }
    asking.target = target;
    if (rewardNotice.pending) {
      asking.queuedLead = talk.lead;
      asking.busy = true;
      return;
    }
    leadLesson(asking, talk.lead);
  }

  function leadLesson(asking, line) {
    asking.queuedLead = undefined;
    asking.busy = false;
    asking.stage = 'lead';
    taskTalk.session.say([line]);
    focusIndex = -1;
    requestRender();
  }

  // 「不用了」: a centered confirmation over the asking speaker. 「取消」 returns to the question;
  // 「不再提示」 records the refusal and the speaker leaves; a failed save keeps the confirmation.
  function declineLesson(asking) {
    if (lesson !== asking || asking.stage !== 'ask' || asking.busy) return;
    let declined = false;
    centerConfirm.show({
      title: () => playGuideDeclineText(asking.id).title,
      body: () => playGuideDeclineText(asking.id).body,
      cancel: () => playGuideDeclineText(asking.id).cancel,
      confirm: () => playGuideDeclineText(asking.id).confirm,
      // 「不再提示」 is red, as the ghost-overwrite confirmation's button.
      tone: 'danger',
      async onConfirm() {
        if (lesson !== asking) return undefined;
        let result;
        try { result = await dispatch('declinePlayGuide', asking.id); }
        catch { result = undefined; }
        if (!result?.ok) return 'retry';
        declined = true;
        return undefined;
      },
      onDismiss() {
        if (declined) retireLesson(asking);
      },
    });
  }

  // The speaker leaves without a record (failed check or refusal); the dim goes with it.
  function retireLesson(asking) {
    if (lesson !== asking) return;
    asking.stage = 'leave';
    if (taskTalk?.lesson === asking) taskTalk.session.say([]);
    else lesson = undefined;
    requestRender();
  }

  // Ends the lesson at once (interruptions, §6.4): a speaker still asking or leading is dropped
  // without its leaving animation and nothing is recorded.
  function endLesson() {
    if (!lesson) return;
    const told = lesson;
    lesson = undefined;
    if (!intro) spotlightRect = undefined;
    if (taskTalk?.lesson === told) {
      const { page } = taskTalk;
      taskTalk = undefined;
      moveTaskBanner(page, false);
    }
    requestRender();
  }

  // The lesson's speaker has left after its lead line: on the map the target building is lit next
  // (§6.2); on the lesson's page the page segment starts from the deepest step on screen (§5.1).
  function lessonTold(told) {
    if (lesson !== told) return;
    if (told.stage !== 'lead' || !world || intro || current !== told.scene) {
      lesson = undefined;
      return;
    }
    if (told.id === 'house') {
      lesson = undefined;
      houseCourseSpeaker = told.speaker;
      const target = playGuideTarget(world, 'house') ?? told.target;
      if (target?.mode === 'buy') {
        const chain = houseBuyGuideChain();
        taskGuide = chain?.length
          ? newTaskGuide({ lessonId: 'house', page: homePage, chain, speaker: told.speaker }) : undefined;
        if (!taskGuide) failedLessons.add('house');
      }
      return;
    }
    if (told.scene === homePage) {
      told.stage = 'map';
      told.tip = undefined;
      return;
    }
    lesson = undefined;
    showAllLessonSources(told.id, current);
    const target = playGuideTarget(world, told.id) ?? told.target;
    const chain = lessonGuideChain(world, told.id, target, current);
    taskGuide = chain?.length
      ? newTaskGuide({ lessonId: told.id, page: current, chain, speaker: told.speaker }) : undefined;
    // Without a chain the page segment ends before it starts: not offered again this session.
    if (!taskGuide) failedLessons.add(told.id);
  }

  // §6.2: dim with the target building lit (the camera first brings it wholly into view) and the
  // speaker's small bubble. A building that cannot be shown ends the lesson at once.
  function drawLessonMapStep() {
    const step = lessonMapStep(lesson.id, lesson.target);
    const bounds = step?.site && estateMap?.revealSite?.(step.site);
    if (!bounds) {
      failedLessons.add(lesson.id);
      lesson = undefined;
      spotlightRect = undefined;
      return;
    }
    const scroll = locals[homePage].scroll ?? 0;
    const spotlight = { left: bounds.left, right: bounds.right, top: bounds.top - scroll, bottom: bounds.bottom - scroll };
    spotlightRect = spotlight;
    const { speaker } = lesson;
    lesson.tip ??= createGuideTip({ role: speaker.role, gender: speaker.gender,
      text: playGuideTip(step.tip ?? 'building', speaker.role, speaker.gender, step.params ?? {}) ?? '' });
    onboardingMount = mountOnboardingOverlay(root, {
      width: frame.width, height: frame.height,
      insetTop: layout.inset.top + 50, insetLeft: layout.inset.left, insetRight: layout.inset.right,
      insetBottom: layout.inset.bottom,
      spotlight, dim: 0.55, tip: guideTipOptions(speaker, lesson.tip), caption: managerCaption,
      colors: { dim: palette.dark, card: palette.card, border: palette.border, ring: 0xfff0a9, arrow: palette.gold, arrowStroke: 0x76502a },
      onTap: onboardingTap, markDirty,
    });
    // The overlay owns every tap (only the lit building opens); keys reach it through the keydown handler.
    controls = [];
    focusIndex = -1;
  }

  // The processing and refining lessons start their page segment with the page's source filter on
  // 「全部」 (the workshop pages' first source in their filter drop-down, production-pages.ts
  // renderWorkshop), so every station shows.
  function showAllLessonSources(lessonId, page) {
    if (lessonId !== 'processing' && lessonId !== 'refining') return;
    const kind = productionPageKinds[page];
    if (kind !== 'I' && kind !== 'P') return;
    locals[page]['workshopSource' + kind] = '全部';
    // An item focus would override the source filter there.
    delete locals[page].id;
    delete locals[page].positionedSourceId;
  }

  // The lit building was tapped: its page opens as from a map tap, and the page segment starts
  // there from the deepest step on screen (§5.1).
  function openLessonSite() {
    const told = lesson;
    if (!told || told.stage !== 'map' || !world) return;
    const step = lessonMapStep(told.id, told.target);
    const page = estateDestinations[step?.site];
    lesson = undefined;
    spotlightRect = undefined;
    if (!page) {
      failedLessons.add(told.id);
      requestRender();
      return;
    }
    const target = playGuideTarget(world, told.id);
    const chain = target ? lessonGuideChain(world, told.id, target, page) : null;
    taskGuide = chain?.length
      ? newTaskGuide({ lessonId: told.id, page, chain, speaker: told.speaker }) : undefined;
    // Without a chain the page segment ends before it starts: not offered again this session.
    if (!taskGuide) failedLessons.add(told.id);
    // The lesson goes on into this page: the visit it opens has its lesson already (§4.4).
    sceneVisit = { key: page, page, started: true, entryChecked: true, settledAt: undefined };
    showAllLessonSources(told.id, page);
    openEstateSite(step.site);
    requestRender();
  }

  // ---- House purchase & interior decoration course lock ----

  function isHouseCourseLockedNow(): boolean {
    return Boolean(world && !houseCourseAborted && houseCourseNeedsLock(world));
  }

  function activeHouseCourseStep(w = world): HouseCourseStep | null {
    if (!w || houseCourseAborted || !houseCourseNeedsLock(w)) return null;
    const courseHouse = findCourseHouse(w);
    return courseHouse ? (nextHouseCourseStep(w, courseHouse.instanceId)?.step ?? null) : null;
  }

  function resolveHouseCourseSpeaker(): { role: string; gender: string } | null {
    if (houseCourseSpeaker && managerPortraits[houseCourseSpeaker.role]?.[houseCourseSpeaker.gender]) {
      return houseCourseSpeaker;
    }
    const role = onDutyRole('construction');
    const gender = dutyAppearance(role);
    if (!gender || !managerPortraits[role]?.[gender]) return null;
    houseCourseSpeaker = { role, gender };
    return houseCourseSpeaker;
  }

  function houseCourseStepItemName(step: HouseCourseStep): string {
    if (step.kind === 'surface') {
      const group = step.surfaceKind === 'floor' ? 'floors' : step.surfaceKind === 'wall' ? 'walls' : 'doors';
      return t(`house.${group}.${step.styleId}`);
    }
    return t(`house.furniture.${step.furnitureId}`);
  }

  function clampSpotRect(rect: { left: number; top: number; right: number; bottom: number } | null | undefined) {
    if (!rect) return null;
    const left = Math.max(0, rect.left);
    const top = Math.max(0, rect.top);
    const right = Math.min(frame.width, rect.right);
    const bottom = Math.min(frame.height, rect.bottom);
    return right > left && bottom > top ? { left, top, right, bottom } : null;
  }

  function houseCourseEditPreviewSecondary(
    ctrl: HouseInteriorController,
    rect: { left: number; top: number; right: number; bottom: number },
  ): Array<{ left: number; top: number; right: number; bottom: number }> | undefined {
    const preview = clampSpotRect(ctrl.getEditPreviewBounds?.());
    if (!preview) return undefined;
    const maxBottom = rect.top - 24;
    const bottom = Math.min(preview.bottom, maxBottom);
    if (bottom - preview.top < 24) return undefined;
    return [{ left: preview.left, top: preview.top, right: preview.right, bottom }];
  }

  function startHouseCourseSpeech(lines: string[], extra: { houseCoursePraise?: boolean } = {}): boolean {
    if (!world || !lines.length || intro || taskTalk) return false;
    const speaker = resolveHouseCourseSpeaker();
    if (!speaker) return false;
    taskTalk = {
      page: current,
      houseCourse: true,
      houseCoursePraise: Boolean(extra.houseCoursePraise),
      session: createOnboardingSpeech({ role: speaker.role, gender: speaker.gender, lines }),
    };
    if (activeHouse) activeHouse.controller.onDialogStateChange();
    coast = null;
    focusIndex = -1;
    redraw();
    return true;
  }

  function startHouseCoursePraise() {
    houseCoursePraisePending = false;
    houseCourseSpot = undefined;
    houseCourseTip = undefined;
    houseCourseMissingSince = null;
    const speaker = resolveHouseCourseSpeaker();
    const lines = speaker ? houseCoursePraiseLines(speaker.role, speaker.gender) : [];
    if (!lines.length || !startHouseCourseSpeech(lines, { houseCoursePraise: true })) {
      queueMicrotask(() => { Promise.resolve(dispatch('finishPlayGuide', 'house')).catch(() => {}); });
      requestRender();
    }
  }

  function handleHouseCourseAction(_kind: 'surface' | 'furniture', stepId: string) {
    if (!world || houseCourseAborted) return;
    const courseHouse = findCourseHouse(world);
    if (!courseHouse) return;
    const next = nextHouseCourseStep(world, courseHouse.instanceId);
    if (!next) {
      if (!world.playGuides?.done?.includes('house') && !world.playGuides?.declined?.includes('house')) {
        houseCoursePraisePending = true;
      }
      houseCourseSpot = undefined;
      houseCourseTip = undefined;
      houseCourseMissingSince = null;
      requestRender();
      return;
    }
    if (stepId === 'surface:door:frostedBathDoor' && next.step.chapter === 'washroom' &&
        !houseCourseSpokenChapters.has('chapterWashroom')) {
      houseCoursePendingSpeech = 'chapterWashroom';
    } else if (stepId === 'furniture:tlWoodSquareCeiling' && next.step.chapter === 'studio' &&
        !houseCourseSpokenChapters.has('chapterStudio')) {
      houseCoursePendingSpeech = 'chapterStudio';
    }
    houseCourseMissingSince = null;
    requestRender();
  }

  function computeHouseCourseSpot(reveal = false): any {
    if (!world || !isHouseCourseLockedNow()) return null;
    const courseHouse = findCourseHouse(world);
    if (!courseHouse) return null;
    if (current === homePage && !activeHouse && !houseRoutePending() && !activeEntertainment() && !entertainmentRoutePending()) {
      if (!estateMap || estateMap.suspendedForInterior || modal || pendingModal || navigationMenu) return null;
      const enterRect = clampSpotRect(estateMap.houseActionBounds?.(courseHouse.instanceId, 'enter'));
      if (enterRect) {
        return {
          key: 'map.enter:' + courseHouse.instanceId,
          rect: enterRect,
          run: () => { void openHouse(courseHouse); },
          tipKey: 'enterCabin',
          tipParams: {},
          avoid: undefined,
        };
      }
      const houseRect = clampSpotRect(estateMap.revealHouse?.(courseHouse.instanceId));
      if (houseRect) {
        return {
          key: 'map.tap:' + courseHouse.instanceId,
          rect: houseRect,
          run: () => { estateMap?.openHouseActionsById?.(courseHouse.instanceId); },
          tipKey: 'tapCabin',
          tipParams: {},
          avoid: undefined,
        };
      }
      return null;
    }
    if (activeHouse && activeHouse.instanceId === courseHouse.instanceId) {
      const ctrl = activeHouse.controller;
      if (!ctrl.loadingFinished || ctrl.isCommitting?.()) return null;
      const next = nextHouseCourseStep(world, courseHouse.instanceId);
      if (!next) return null;
      const { step } = next;
      const mode = ctrl.isInEditOrPaint();
      if (modal?.flow === 'house-decorate') {
        const targetTab = step.kind === 'surface'
          ? (step.surfaceKind === 'floor' ? 'floors' : step.surfaceKind === 'wall' ? 'walls' : 'doors')
          : step.category;
        const cardMark = step.kind === 'surface'
          ? `house.surface.${step.surfaceKind}.${step.styleId}`
          : `house.furniture.${step.furnitureId}`;
        const cardControl = findGuideMark(cardMark, houseCourseControls ?? controls);
        if (cardControl) {
          const rect = reveal ? revealTaskGuideTarget(cardControl) : taskGuideTargetRect(cardControl);
          if (rect) {
            return {
              key: 'interior.card:' + step.id,
              rect,
              run: () => cardControl.run(),
              tipKey: step.kind === 'surface' ? 'pickSurface' : 'pickFurniture',
              tipParams: { item: houseCourseStepItemName(step) },
              avoid: modalCover,
            };
          }
          if (!reveal) return { key: 'interior.card:' + step.id, needsReveal: true };
        }
        const tabMark = `house.tab.${targetTab}`;
        const tabControl = findGuideMark(tabMark, houseCourseControls ?? controls);
        if (tabControl) {
          const rect = reveal ? revealTaskGuideTarget(tabControl) : taskGuideTargetRect(tabControl);
          if (rect) {
            return {
              key: 'interior.tab:' + step.id + ':' + targetTab,
              rect,
              run: () => tabControl.run(),
              tipKey: 'tabDecor',
              tipParams: { tab: t('house.tabs.' + targetTab) },
              avoid: modalCover,
            };
          }
          if (!reveal) return { key: 'interior.tab:' + step.id + ':' + targetTab, needsReveal: true };
        }
        return null;
      }
      if (!modal && !mode) {
        const openSpot = ctrl.getCourseSpot('house.openDecorate');
        const rect = clampSpotRect(openSpot?.rect);
        if (openSpot && rect) {
          return {
            key: 'interior.openDecorate:' + step.id,
            rect,
            run: openSpot.run,
            tipKey: 'openDecorate',
            tipParams: {},
            avoid: undefined,
          };
        }
        return null;
      }
      if (!modal && mode === 'paint' && step.kind === 'surface') {
        const activePaint = ctrl.getActivePaintState?.();
        if (!activePaint || activePaint.kind !== step.surfaceKind || activePaint.styleId !== step.styleId) {
          return null;
        }
        if (!ctrl.hasPaintTargetSelected(step.targetId)) {
          const spotKey = step.surfaceKind === 'door'
            ? `house.paint.door:${step.targetId}`
            : `house.paint.room:${step.targetId}`;
          const targetSpot = ctrl.getCourseSpot(spotKey);
          const rect = clampSpotRect(targetSpot?.rect);
          if (targetSpot && rect) {
            return {
              key: `interior.paint.target:${step.id}`,
              rect,
              run: targetSpot.run,
              tipKey: step.surfaceKind === 'door' ? 'tapDoor' : 'tapRoom',
              tipParams: step.surfaceKind === 'door' ? {} : { room: t('house.rooms.' + step.targetId) },
              avoid: undefined,
            };
          }
          return null;
        }
        const confirmSpot = ctrl.getCourseSpot('house.paint.confirm');
        const rect = clampSpotRect(confirmSpot?.rect);
        if (confirmSpot && rect) {
          return {
            key: `interior.paint.confirm:${step.id}`,
            rect,
            run: confirmSpot.run,
            tipKey: 'confirmSurface',
            tipParams: {},
            avoid: undefined,
          };
        }
        return null;
      }
      if (!modal && mode === 'edit' && step.kind === 'furniture') {
        const activeEdit = ctrl.getActiveEditState?.();
        if (!activeEdit || activeEdit.furnitureId !== step.furnitureId || activeEdit.moveUid !== null) {
          return null;
        }
        if (step.teachRotate && ctrl.getActiveEditTurn() !== step.turn) {
          const rotateSpot = ctrl.getCourseSpot('house.edit.rotate');
          const rect = clampSpotRect(rotateSpot?.rect);
          if (rotateSpot && rect) {
            return {
              key: `interior.edit.rotate:${step.id}`,
              rect,
              secondary: houseCourseEditPreviewSecondary(ctrl, rect),
              run: rotateSpot.run,
              tipKey: 'rotateFurniture',
              tipParams: {},
              avoid: undefined,
            };
          }
          return null;
        }
        const confirmSpot = ctrl.getCourseSpot('house.edit.confirm');
        const rect = clampSpotRect(confirmSpot?.rect);
        if (confirmSpot && rect) {
          return {
            key: `interior.edit.confirm:${step.id}`,
            rect,
            secondary: houseCourseEditPreviewSecondary(ctrl, rect),
            run: confirmSpot.run,
            tipKey: 'confirmFurniture',
            tipParams: {},
            avoid: undefined,
          };
        }
        return null;
      }
    }
    return null;
  }

  function houseCourseTap(at?) {
    const spot = houseCourseSpot;
    if (!spot || waiting) return;
    if (at && (at.x < spot.rect.left || at.x > spot.rect.right || at.y < spot.rect.top || at.y > spot.rect.bottom)) return;
    houseCourseSpot = undefined;
    guideRunning = true;
    try { spot.run(); }
    finally { guideRunning = false; }
    requestRender();
  }

  function drawHouseCourseSpotlight() {
    houseCourseSpot = undefined;
    if (!world || !isHouseCourseLockedNow() || intro || status?.busy || navigationMenu || centerModalActive()) return;
    if (houseRoutePending() || entertainmentRoutePending() || activeEntertainment() ||
        (activeHouse && !activeHouse.controller.loadingFinished)) return;
    if (waiting || activeHouse?.controller.isCommitting?.() || pendingModal || drawerMoving() || houseCoursePendingSpeech) {
      onboardingMount = mountOnboardingOverlay(root, {
        width: frame.width, height: frame.height,
        insetTop: layout.inset.top + 50, insetLeft: layout.inset.left, insetRight: layout.inset.right,
        insetBottom: layout.inset.bottom,
        spotlight: undefined, dim: 0.55,
        caption: managerCaption,
        colors: { dim: palette.dark, card: palette.card, border: palette.border, ring: 0xfff0a9, arrow: palette.gold, arrowStroke: 0x76502a },
        onTap: onboardingTap, markDirty,
      });
      houseCourseControls ??= controls;
      controls = [];
      focusIndex = -1;
      return;
    }
    const spot = computeHouseCourseSpot(true);
    if (!spot || !spot.rect) return;
    houseCourseMissingSince = null;
    const speaker = resolveHouseCourseSpeaker();
    const tipCacheKey = `${spot.key}\u0001${spot.tipKey}\u0001${speaker?.role ?? ''}\u0001${speaker?.gender ?? ''}`;
    if (speaker && houseCourseTip?.key !== tipCacheKey) {
      const text = playGuideTip(spot.tipKey, speaker.role, speaker.gender, spot.tipParams ?? {}) ?? '';
      houseCourseTip = { key: tipCacheKey, state: createGuideTip({ role: speaker.role, gender: speaker.gender, text }) };
    }
    houseCourseSpot = { rect: spot.rect, run: spot.run, key: spot.key, secondary: spot.secondary };
    onboardingMount = mountOnboardingOverlay(root, {
      width: frame.width, height: frame.height,
      insetTop: layout.inset.top + 50, insetLeft: layout.inset.left, insetRight: layout.inset.right,
      insetBottom: layout.inset.bottom,
      spotlight: spot.rect, secondary: spot.secondary, dim: 0.55, avoid: spot.avoid,
      tip: speaker && houseCourseTip ? guideTipOptions(speaker, houseCourseTip.state) : undefined,
      caption: managerCaption,
      colors: { dim: palette.dark, card: palette.card, border: palette.border, ring: 0xfff0a9, arrow: palette.gold, arrowStroke: 0x76502a },
      onTap: onboardingTap, markDirty,
    });
    houseCourseControls ??= controls;
    controls = [];
    focusIndex = -1;
  }

  function syncHouseCourse(now: number) {
    if (!world || status?.busy || openingBlocked() || centerModalActive() || rewardNotice.pending ||
        waiting || activeHouse?.controller.isCommitting?.() || building || intro || navigation?.returning || mapActionAfterReturn) {
      houseCourseMissingSince = null;
      return;
    }
    if (houseCoursePraisePending) {
      if (!taskTalk && !modal && !pendingModal && !drawerMoving()) startHouseCoursePraise();
      return;
    }
    if (!isHouseCourseLockedNow()) {
      houseCourseMissingSince = null;
      if (houseCourseSpot) {
        houseCourseSpot = undefined;
        houseCourseTip = undefined;
        requestRender();
      }
      return;
    }
    if (lesson) endLesson();
    if (taskGuide) {
      taskGuide = undefined;
      taskGuideSpot = undefined;
    }
    const courseHouse = findCourseHouse(world);
    if (!courseHouse) return;
    if (current !== homePage) {
      houseCourseMissingSince = null;
      go(homePage);
      return;
    }
    if (navigationMenu) {
      houseCourseMissingSince = null;
      closeNavigationMenu();
      return;
    }
    if (modal && (!activeHouse || modal.flow !== 'house-decorate')) {
      houseCourseMissingSince = null;
      closeAllDrawers();
      return;
    }
    if (!activeHouse && estateMap?.edit) {
      houseCourseMissingSince = null;
      estateMap.cancel();
      return;
    }
    if (!activeHouse && houseRoofColorDraft) {
      houseCourseMissingSince = null;
      closeHouseRoofColor(true);
      return;
    }
    if (taskTalk || pendingModal || drawerMoving() || leavingDrawers.length) {
      houseCourseMissingSince = null;
      return;
    }
    if (activeHouse && activeHouse.instanceId !== courseHouse.instanceId) {
      houseCourseMissingSince = null;
      exitHouse();
      return;
    }
    if (houseRoutePending() || entertainmentRoutePending() || activeEntertainment() ||
        (activeHouse && !activeHouse.controller.loadingFinished)) {
      houseCourseMissingSince = null;
      return;
    }
    if (!activeHouse && (!estateMap || estateMap.suspendedForInterior)) {
      houseCourseMissingSince = null;
      return;
    }
    if (!activeHouse && houseCoursePendingSpeech === 'chapterEnter') {
      houseCoursePendingSpeech = null;
      houseCourseSpokenChapters.add('chapterEnter');
      const speaker = resolveHouseCourseSpeaker();
      const line = speaker ? playGuideTip('chapterEnter', speaker.role, speaker.gender) : null;
      if (line && startHouseCourseSpeech([line])) {
        houseCourseMissingSince = null;
        return;
      }
    }
    if (activeHouse && activeHouse.instanceId === courseHouse.instanceId) {
      if (houseCoursePendingSpeech === 'chapterWashroom' || houseCoursePendingSpeech === 'chapterStudio') {
        const speechKey = houseCoursePendingSpeech;
        houseCoursePendingSpeech = null;
        houseCourseSpokenChapters.add(speechKey);
        const speaker = resolveHouseCourseSpeaker();
        const line = speaker ? playGuideTip(speechKey, speaker.role, speaker.gender) : null;
        if (line && startHouseCourseSpeech([line])) {
          houseCourseMissingSince = null;
          return;
        }
      }
      if (!houseCourseSpokenChapters.has('welcome') && !modal && !activeHouse.controller.isInEditOrPaint()) {
        houseCourseSpokenChapters.add('welcome');
        const next = nextHouseCourseStep(world, courseHouse.instanceId);
        const speaker = resolveHouseCourseSpeaker();
        const line = speaker
          ? (next && next.index === 0
            ? playGuideTip('chapterWelcome', speaker.role, speaker.gender)
            : playGuideTalk('houseInterior', speaker.role, speaker.gender)?.lead)
          : null;
        if (line && startHouseCourseSpeech([line])) {
          houseCourseMissingSince = null;
          return;
        }
      }
    }
    const probed = computeHouseCourseSpot(false);
    if (!probed || probed.needsReveal) {
      houseCourseMissingSince ??= now;
      if (now - houseCourseMissingSince >= 2500) {
        console.warn('[house-course] fallback release');
        houseCourseAborted = true;
        houseCourseMissingSince = null;
        houseCourseSpot = undefined;
        houseCourseTip = undefined;
        requestRender();
      } else if (probed) requestRender();
      return;
    }
    houseCourseMissingSince = null;
    const cur = houseCourseSpot;
    const curSecondary = cur?.secondary ?? [];
    const probedSecondary = probed.secondary ?? [];
    const secondaryMoved = curSecondary.length !== probedSecondary.length ||
      curSecondary.some((box, i) => {
        const nextBox = probedSecondary[i];
        return Math.abs(box.left - nextBox.left) > 1 || Math.abs(box.top - nextBox.top) > 1 ||
          Math.abs(box.right - nextBox.right) > 1 || Math.abs(box.bottom - nextBox.bottom) > 1;
      });
    const moved = !cur || cur.key !== probed.key || !onboardingMount || onboardingMount.layer.destroyed ||
      Math.abs(cur.rect.left - probed.rect.left) > 1 || Math.abs(cur.rect.top - probed.rect.top) > 1 ||
      Math.abs(cur.rect.right - probed.rect.right) > 1 || Math.abs(cur.rect.bottom - probed.rect.bottom) > 1 ||
      secondaryMoved;
    if (moved) requestRender();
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
    closeHouse(true);
    if (developmentToolsEnabled && (estateDevelopmentPanel?.testingSignal || estateDevelopmentPanel?.testingInspection)) {
      closeEstateDevelopmentPanel();
    }
    lineObservers.length = 0;
    for (const key of liveLinePreviews.keys()) releaseLinePreview(key);
    const previous = retainedEstate;
    retainedEstate = undefined;
    estateMap = undefined;
    if (!previous) return;
    previous.body.mask = null;
    previous.body.destroy({ children: true });
    previous.mask.destroy();
  }

  // A line opened from the map shows a move button under its 3D view, so moving it does not depend
  // on knowing the long press. The line's top-level dialogs carry it; dialogs opened over them do not.
  function mappedLineDialog(kind, index) {
    const move = { kind, index, icon: 'harbor-build', label: t('harbor.move'),
      run: () => replaceWithMapAction(() => { estateMap?.launch(kind, index); requestRender(); }) };
    let first = true;
    return (title, draw, options: any = false) => {
      const topLevel = first || !modal;
      first = false;
      if (!topLevel) return setDialog(title, draw, options);
      const base = typeof options === 'object' && options ? options : { center: options };
      return setDialog(title, draw, { ...base, lineMove: move });
    };
  }

  function openBuildMenu(plot?, returnKind?) {
    setDialog(() => t('harbor.build'), dlg => drawPlotChoices(dlg, plot, returnKind),
      { flow: 'build', buildMenu: true, center: true, minHeight: 350, maxHeight: 510 });
  }

  // 「全部产线」 (docs/tasks/2026-12-28-line-overview-upgrade.md): all six line kinds in one dialog over
  // the map. `lineOverview` lets a page opened from it show the house instead of ‹ (topBar); `lineBanner`
  // names the manager banner of this dialog and of the two opened from it (renderLineOverviewBanner).
  function openLineOverview() {
    setDialog(() => t('production.overview.title'), renderLineOverview, { flow: 'line-overview', lineOverview: true, lineBanner: 'overview' });
  }

  // Shops, entertainment buildings and houses start placement straight from their management pages.
  function isMapBuildEligible(kind) {
    if (!kind || !world || !(isShopKind(kind) || isEntertainmentKind(kind) || isHouseKind(kind))) return false;
    const counts = countDecorations(world.decorations);
    return decorationUnlocked(kind, world.unlocked) && !decorationAtLimit(kind, counts);
  }

  function mapBuildShortfall(kind): bigint {
    if (!isMapBuildEligible(kind)) return 0n;
    const counts = countDecorations(world.decorations);
    const { cost } = decorationQuote(world, kind, null, counts);
    const shells: bigint = world.decorationShells ?? 0n;
    return cost > shells ? cost - shells : 0n;
  }

  function canLaunchMapBuild(kind) {
    if (!isMapBuildEligible(kind)) return false;
    const counts = countDecorations(world.decorations);
    return (world.decorationShells ?? 0n) >= decorationQuote(world, kind, null, counts).cost;
  }

  function consumePendingPlacement() {
    if (!pendingPlacement || !bareEstatePage() || intro || !estateMap) return;
    const { kind, cost, plot, index } = pendingPlacement;
    pendingPlacement = undefined;
    estateMap.launch(kind, index, plot, cost);
    if (building) requestRender();
    else redraw();
  }

  // 「前往建造」 and 「去摆放」: closes the page and starts placing `kind`, free while one is in storage. A kind
  // that cannot be placed now opens the build menu on its tab.
  function openBuildOnMap(kind?) {
    if (waiting || navigation?.returning) return;
    if (!canLaunchMapBuild(kind)) {
      const missing = mapBuildShortfall(kind);
      if (missing > 0n) {
        float(t('commerce.reason.shellShort', { amount: compact(missing) }), { tone: 'danger' });
        return;
      }
      void replaceWithMapAction(() => openBuildMenu(null, kind ?? 'commerceTab'));
      return;
    }
    const guided = Boolean(taskGuide?.chain.some((step) => step?.mark === 'map.confirmPlace'));
    const activeGuide = guided ? taskGuide : undefined;
    // A chain that goes on to the placement panel's 「确认放置」 follows 「前往建造」 onto the map
    // (guided play §5.3: not a page change); any other guide ends once placement launches.
    if (activeGuide) {
      activeGuide.page = homePage;
      activeGuide.placing = true;
      activeGuide.placingSince = performance.now();
    }
    void replaceWithMapAction(() => {
      if (!canLaunchMapBuild(kind)) {
        if (activeGuide && taskGuide === activeGuide) endTaskGuide();
        const missing = mapBuildShortfall(kind);
        if (missing > 0n) {
          float(t('commerce.reason.shellShort', { amount: compact(missing) }), { tone: 'danger' });
          return;
        }
        openBuildMenu(null, kind ?? 'commerceTab');
        return;
      }
      const { cost } = decorationQuote(world, kind, null, countDecorations(world.decorations));
      if (!activeGuide) endTaskGuide();
      pendingPlacement = { kind, cost, plot: null, index: -1 };
      consumePendingPlacement();
    });
  }

  // A placed house or entertainment building by its instance.
  function placedBuilding(instanceId) {
    return world?.decorations?.find((d) => d.instanceId === instanceId &&
      (isHouseKind(d.kind) || isEntertainmentKind(d.kind)));
  }

  function openBuilding(ornament) {
    if (isHouseKind(ornament.kind)) void openHouse(ornament);
    else void entertainmentPages.find((page) => page.kind === ornament.kind)?.open(ornament);
  }

  // 「进入」 of a management page: closes the page like a map tap does, then goes inside. Leaving returns to the map.
  function enterBuilding(instanceId) {
    if (waiting || navigation?.returning || !placedBuilding(instanceId)) return;
    void replaceWithMapAction(() => {
      const target = placedBuilding(instanceId);
      if (target) openBuilding(target);
    });
  }

  // 「查看」: closes the page, slides the camera to the building and opens its action bubble there.
  function showBuildingOnMap(instanceId) {
    if (waiting || navigation?.returning || !placedBuilding(instanceId)) return;
    void replaceWithMapAction(() => {
      endTaskGuide();
      pendingBuildingView = instanceId;
      consumePendingBuildingView();
    });
  }

  // Waits for the map when it is still loading; estateArea calls this again once it is mounted.
  function consumePendingBuildingView() {
    if (pendingBuildingView === undefined || !bareEstatePage() || intro || !estateMap) return;
    const instanceId = pendingBuildingView;
    pendingBuildingView = undefined;
    if (placedBuilding(instanceId)) estateMap.openHouseActionsById?.(instanceId, true);
  }

  function consumePendingDecorationEdit() {
    if (!pendingDecorationEdit || !bareEstatePage() || intro || !estateMap) return;
    const targetKind = pendingDecorationEdit;
    pendingDecorationEdit = undefined;
    const target = world?.decorations?.find((d) => d.kind === targetKind);
    if (!target) return;
    estateMap.editDecoration?.(target);
    if (building) requestRender();
    else redraw();
  }

  function editShopOnMap(shopKind) {
    if (waiting || navigation?.returning) return;
    if (!world?.decorations?.some((d) => d.kind === shopKind)) return;
    pendingDecorationEdit = shopKind;
    void replaceWithMapAction(() => consumePendingDecorationEdit());
  }

  function openVarietyMenu() {
    const edit = estateMap?.edit;
    const category = edit?.decor && farmDecorKind(edit.kind);
    if (!category || estateMap?.committing) return;
    // Keep the immutable draft across orientation changes, but use the newly mounted map.
    setDialog(() => t('harbor.chooseVariety'), dlg => drawVarietyChoices(dlg, edit, category, choice => {
      if (dlg.isActive() && !navigation?.returning && estateMap?.chooseVariety(edit, choice)) dismissDialog();
    }), { flow: 'build', available: () => estateMap?.edit === edit });
  }

  // Cards and placement use the same price row. A low shell balance changes only the amount's color.
  function drawBuildPrice(layer, price, left, cy, width, { disabled, title }: any) {
    const icon = price.shells != null ? 'decoration-shell' : price.coins != null ? 'coin' : undefined;
    const iconSize = title ? 20 : 15;
    const offset = icon ? iconSize + 3 : 0;
    const short = price.shells != null && price.shells > world.decorationShells;
    const amount = textNode(layer, icon ? compact(price.shells ?? price.coins) : price.text,
      0, 0, (title ? width / 2 : width) - offset, {
        wrap: false, weight: '800', size: title ? 16 : 13,
        color: short ? palette.red : disabled ? palette.muted : palette.green,
      });
    const room = width - amount.width - offset;
    const name = title && textNode(layer, title, 0, 0, room - 10, { size: 16, weight: '750', wrap: false });
    const start = left + (room - (name ? name.width + 10 : 0)) / 2;
    if (name) name.position.set(start, cy - name.height / 2);
    const priceX = start + (name ? name.width + 10 : 0);
    if (icon) drawImage(layer, icon, priceX, cy - iconSize / 2, iconSize, iconSize, false, false);
    amount.position.set(priceX + offset, cy - amount.height / 2);
  }

  function placementName(kind) {
    return t((kind === 'I' || kind === 'P' ? 'production.stationName.' : 'production.facility.') + kind);
  }

  function confirmGhost(ghost, edit) {
    if (!bareEstatePage() || navigation?.returning || estateMap?.edit !== edit || waiting || openingBlocked()) return;
    centerConfirm.show({
      title: () => t('harbor.ghostTitle'),
      body: () => t('harbor.ghostQuestion', { place: placementName(ghost.kind) }),
      cancel: () => t('common.cancel'), confirm: () => t('harbor.ghostConfirm'), tone: 'danger',
      // Resolve the current map at submission: rotation may have replaced the original renderer.
      async onConfirm() { await estateMap?.confirm(ghost, edit); },
    });
  }

  function confirmRetrieveHouse(origin, doRetrieve) {
    if (!bareEstatePage() || navigation?.returning || !estateMap?.edit?.decor ||
        estateMap.edit.origin !== origin || waiting || openingBlocked() || activeHouse) return;
    centerConfirm.show({
      title: () => t('harbor.houseRetrieveTitle'),
      body: () => t('harbor.houseRetrieveBody'),
      cancel: () => t('common.cancel'),
      confirm: () => t('harbor.houseRetrieveConfirm'),
      tone: 'danger',
      async onConfirm() { await doRetrieve(); },
    });
  }

  function openHouseNameDialog(house, { cancellable }: { cancellable: boolean }) {
    if (!world || status?.busy || !house || !isHouseKind(house.kind) ||
        !Number.isSafeInteger(house.instanceId) || openingBlocked() || activeHouse) return;
    if (centerConfirm.active && !centerInput.active && !cancellable) {
      pendingHouseName = { house, cancellable };
      return;
    }
    if (centerModalActive()) return;
    const defaultValue = cancellable ? houseDisplayName(world, house) : t('harbor.' + house.kind);
    centerInput.show({
      title: () => t(cancellable ? 'house.renameTitle' : 'house.nameConfirmTitle'),
      placeholder: () => t('house.namePlaceholder'),
      defaultValue,
      maxWeight: HOUSE_NAME_MAX_WEIGHT,
      measureWeight: houseNameWeight,
      truncate: (v) => truncateByWeight(v, HOUSE_NAME_MAX_WEIGHT),
      cancellable,
      cancel: () => t('common.cancel'),
      confirm: () => t('common.confirm'),
      tone: 'green',
      validate: (v) => normalizeHouseName(v) === null ? t('house.nameEmpty') : null,
      async onConfirm(rawValue) {
        const normalized = normalizeHouseName(rawValue);
        if (normalized === null) return 'retry';
        const liveInterior = getHouseInterior(world, house.instanceId);
        if (!liveInterior) return;
        if (liveInterior.name === normalized) return;
        const ok = await action('renameHouse', house.instanceId, normalized);
        if (!ok) return getHouseInterior(world, house.instanceId) ? 'retry' : undefined;
        if (cancellable) toast(t('house.renamed'));
        return;
      },
      onDismiss: !cancellable ? () => {
        if (world && !houseCourseAborted && houseCourseNeedsLock(world)) {
          houseCoursePendingSpeech = 'chapterEnter';
          requestRender();
        }
      } : undefined,
    });
  }

  function openHouseRoofColor(house) {
    if (!world || status?.busy || !house || !isHouseKind(house.kind) ||
        !Number.isSafeInteger(house.instanceId) || openingBlocked() || activeHouse ||
        centerModalActive() || estateMap?.edit || modal || pendingModal || navigationMenu ||
        houseRoofColorDraft?.submitting) return;
    const interior = getHouseInterior(world, house.instanceId);
    if (!interior) return;
    const initialColor = resolveHouseRoofColor(house.kind, interior.roofColor);
    houseRoofColorDraft = {
      instanceId: house.instanceId,
      kind: house.kind,
      x: house.x,
      z: house.z,
      initialColor,
      selectedColor: initialColor,
      submitting: false,
    };
    estateMap?.setHouseRoofPreview(house.instanceId, initialColor);
    estateMap?.revealHouseForBottomPanel(house.x, house.z, estateBottom() - HOUSE_ROOF_COLOR_PANEL_HEIGHT);
    requestRender();
  }

  function closeHouseRoofColor(rerender = true) {
    if (!houseRoofColorDraft) return false;
    houseRoofColorDraft = undefined;
    estateMap?.setHouseRoofPreview(null);
    if (rerender) requestRender();
    return true;
  }

  function selectHouseRoofColor(colorId: HouseRoofColorId) {
    if (!houseRoofColorDraft || houseRoofColorDraft.submitting ||
        houseRoofColorDraft.selectedColor === colorId) return;
    houseRoofColorDraft.selectedColor = colorId;
    estateMap?.setHouseRoofPreview(houseRoofColorDraft.instanceId, colorId);
    requestRender();
  }

  async function confirmHouseRoofColor() {
    const draft = houseRoofColorDraft;
    if (!draft || draft.submitting) return;
    if (draft.selectedColor === draft.initialColor) {
      closeHouseRoofColor();
      return;
    }
    draft.submitting = true;
    redraw();
    const ok = await action('setHouseRoofColor', draft.instanceId, draft.selectedColor);
    if (houseRoofColorDraft !== draft) return;
    if (ok === true) {
      const at = estateMap?.projectDecorationCenter?.(draft.kind, draft.x, draft.z);
      closeHouseRoofColor();
      sceneFloat(t('house.roofColorSaved'), at);
      return;
    }
    if (world && getHouseInterior(world, draft.instanceId)) {
      draft.submitting = false;
      redraw();
    } else {
      closeHouseRoofColor();
    }
  }

  function beginHarborReturn(map) {
    if (harborReturn || (!backgroundedInHouse && !map.needsRendererRestore)) return;
    backgroundedInHouse = false;
    harborReturn = 'cover';
    // A browser Back can leave the house while settlement is already
    // covering it. Keep that screen up through the first map frame.
    if (openingScreen.complete && !offlineOpening) beginHarborOpening();
    syncHarborOpeningState();
    markDirty();
  }

  function resetHarborReturn() {
    if (harborReturn) {
      cancelOfflineOpening(true);
      cancelHarborOpening(true);
    }
    harborReturn = undefined;
    backgroundedInHouse = false;
  }

  function closeHouse(skipResume = false) {
    houseOpenRequest += 1;
    houseOpeningTarget = undefined;
    if (!activeHouse) return;
    const closing = activeHouse;
    activeHouse = undefined;
    backgroundedInHouse ||= document.hidden;
    closing.controller.setRobotTalking(false);
    if (taskTalk?.houseRobot || (taskTalk?.houseCourse && !taskTalk.houseCoursePraise)) taskTalk = undefined;
    if (modal?.flow === 'house-decorate') activateDialog(undefined);
    if (pendingModal?.flow === 'house-decorate') pendingModal = undefined;
    closing.controller.dispose();
    closing.layer.removeFromParent();
    if (!closing.layer.destroyed) closing.layer.destroy({ children: true });
    if (!skipResume) {
      if (estateMap) {
        beginHarborReturn(estateMap);
        if (!harborReturn && sceneReady()) estateMap.resumeFromInterior();
      } else {
        backgroundedInHouse = false;
        requestHarborLoad();
      }
      requestRender();
    }
  }

  function exitHouse() {
    if (!activeHouse || waiting || openingBlocked() || navigation?.returning) return;
    coast = null;
    pendingHouseRoute = undefined;
    pendingModal = undefined;
    if (modal) activateDialog(undefined);
    closeHouse(false);
    focusIndex = -1;
    returnToRecordedParent();
  }

  // Downloads what a building's inside needs. The first visit may wait for the network with nothing on
  // screen, so after 0.3 s a tip says so until the download ends; a failed download gets its own tip.
  // Both appear only on the bare map: elsewhere the building will not open. A tip the player closed stays
  // closed, and another message is never replaced. A direct link waits behind the opening screen instead.
  async function loadInterior<T>(load: () => Promise<T>,
    { fromRoute, isCurrent }: { fromRoute: boolean, isCurrent: () => boolean }): Promise<T> {
    if (fromRoute) return load();
    const id = ++interiorLoads;
    const onMap = () => !root.destroyed && isCurrent() && bareEstatePage() && !centerModalActive();
    const hide = () => {
      if (interiorNotice && notices === interiorNotice && !root.destroyed) {
        notices = undefined;
        drawFeedback();
      }
      interiorNotice = undefined;
    };
    let timer;
    const tick = () => {
      // A newer download owns the tip.
      if (id !== interiorLoads) return;
      if (!onMap()) hide();
      else if (interiorNotice && !notices) {
        interiorNotice = undefined;
        return;
      }
      else if (interiorNotice && notices === interiorNotice) interiorNotice.expires = performance.now() + 2500;
      else if (notices) interiorNotice = undefined;
      else {
        toast(t('boot.toast.entering'));
        interiorNotice = notices;
      }
      timer = setTimeout(tick, 500);
    };
    timer = setTimeout(tick, 300);
    const finish = () => {
      clearTimeout(timer);
      if (id === interiorLoads) hide();
    };
    try {
      const loaded = await load();
      finish();
      return loaded;
    } catch (error) {
      finish();
      if (onMap()) toast(t('boot.toast.enterFailed'));
      throw error;
    }
  }

  // A full-screen entertainment building (mahjong parlor, board game club) opened over the map:
  // its open/close flow, direct link and image requests.
  type EntertainmentPageController = Omit<MahjongParlorController, 'onIconsLoaded'> & { onIconsLoaded?(): void };
  type EntertainmentPageMount = (parent: Container, options: any) => EntertainmentPageController;
  function createEntertainmentPage(spec: {
    kind: EntertainmentKind;
    routeKey: 'mahjong' | 'boardGame';
    label: string;
    load: () => Promise<EntertainmentPageMount>;
    playSfx: (kind: any) => void;
  }) {
    let openRequest = 0;
    const page = {
      kind: spec.kind,
      routeKey: spec.routeKey,
      active: undefined as { instanceId?: number; layer: Container; controller: EntertainmentPageController } | undefined,
      opening: false,
      pendingRoute: false,
      // Prewarmed opponent portraits of the current match: kept until the next match or leaving the page.
      portraits: new Set<string>(),
      routePending,
      cancelRoute,
      routed,
      directTarget,
      consumePendingRoute,
      open,
      close,
      exit,
    };

    function placedIn(w): any {
      return w.decorations?.find((d) => d.kind === spec.kind);
    }

    function routePending(): boolean {
      return page.pendingRoute || page.opening;
    }

    function cancelRoute(): void {
      page.pendingRoute = false;
      page.opening = false;
    }

    function close(skipResume = false, flush = true): void {
      openRequest += 1;
      page.opening = false;
      const closing = page.active;
      if (!closing) return;
      page.active = undefined;
      if (!centerModalActive() && confirmEntry) {
        if (!applyingRoute && navigation?.active === confirmEntry) releaseConfirmEntry();
        else confirmEntry = undefined;
      }
      if (flush) closing.controller.flushBeforeExit?.();
      backgroundedInHouse ||= document.hidden;
      closing.controller.dispose();
      page.portraits.clear();
      closing.layer.removeFromParent();
      if (!closing.layer.destroyed) closing.layer.destroy({ children: true });
      if (!skipResume) {
        if (estateMap) {
          beginHarborReturn(estateMap);
          if (!harborReturn && sceneReady()) estateMap.resumeFromInterior();
        } else {
          backgroundedInHouse = false;
          requestHarborLoad();
        }
        requestRender();
      }
    }

    function exit(): void {
      if (!page.active || (waiting && !quietWaiting) || openingBlocked() || navigation?.returning) return;
      coast = null;
      page.pendingRoute = false;
      pendingModal = undefined;
      if (modal) activateDialog(undefined);
      close(false, true);
      focusIndex = -1;
      returnToRecordedParent();
    }

    // The placed building a direct link opens in `w`, which may not be committed yet.
    function routed(w): any {
      if (!page.pendingRoute || !w || w.manorProfile?.completed !== true || w.introPending === true || intro ||
          current !== homePage || modal || pendingModal || navigationMenu || centerModalActive()) return null;
      return placedIn(w) ?? null;
    }

    function directTarget(w): any {
      return status?.busy ? null : routed(w);
    }

    function consumePendingRoute(): void {
      if (!page.pendingRoute || page.opening || building || applyingRoute || harborReturn || !world || status?.busy ||
          needsProfileSetup() || world.introPending === true || intro || offlineOpening || harborOpening || waiting ||
          centerModalActive() || estateMap?.edit || navigation?.returning || !bareEstatePage()) return;
      page.pendingRoute = false;
      const found = placedIn(world);
      if (found) {
        void open(found, { fromRoute: true });
      } else {
        recordRoute(true);
        requestRender();
      }
    }

    async function open(ornament, { fromRoute = false } = {}): Promise<void> {
      // Leaves the address as it is now, or the history step of the dialog the building was opened from.
      const abortOpen = (restoreRoute = fromRoute) => {
        if (restoreRoute) {
          recordRoute(true);
          requestRender();
        } else if (!fromRoute && !centerModalActive() && confirmEntry && navigation?.active === confirmEntry) {
          releaseConfirmEntry();
        }
      };
      if (!world || status?.busy || !ornament || ornament.kind !== spec.kind ||
          (!fromRoute && (navigation?.returning || page.opening)) || !placedIn(world)) {
        abortOpen();
        return;
      }
      const map = estateMap;
      const request = ++openRequest;
      page.opening = true;
      let mount: EntertainmentPageMount;
      try {
        mount = await loadInterior(spec.load, { fromRoute, isCurrent: () => request === openRequest && page.opening });
      } catch (error) {
        console.error(`[${spec.label}] load failed:`, error);
        if (request === openRequest) {
          page.opening = false;
          if (fromRoute && !page.active && !root.destroyed) {
            page.pendingRoute = false;
            recordRoute(true);
            requestHarborLoad();
            requestRender();
          } else {
            abortOpen(false);
          }
        }
        return;
      }
      const blockedByOverlay = fromRoute ? Boolean(offlineOpening || harborOpening) : openingBlocked();
      const placed = world ? placedIn(world) : undefined;
      if (request !== openRequest || root.destroyed || !layout || !world || status?.busy ||
          needsProfileSetup() || world.introPending === true || intro || (map && estateMap !== map) || !bareEstatePage() ||
          waiting || blockedByOverlay || centerModalActive() || estateMap?.edit ||
          (!fromRoute && navigation?.returning) || !placed) {
        if (request === openRequest) {
          page.opening = false;
          abortOpen(fromRoute && !page.active && !root.destroyed);
        }
        return;
      }
      if (developmentToolsEnabled) closeEstateDevelopmentPanel();
      closeHouseRoofColor(false);
      if (activeHouse) closeHouse(true);
      for (const other of entertainmentPages) if (other.active) other.close(true, false);
      cancelRoute();
      estateMap?.suspendForInterior();
      const layer = new Container({ label: spec.label });
      let controllerRef: EntertainmentPageController | undefined;
      const pendingAssets = new Set<string>();
      const isCurrent = () => page.active?.controller === controllerRef && !root.destroyed;
      // The loaded image, or undefined after requesting it once; the page is told when it arrives.
      const requestTexture = (path: string, notifyFailure = false) => {
        const url = assetUrl(path);
        const tex = textures.get(url);
        if (tex && !tex.destroyed) { touchImage(url, 'icon'); return tex; }
        if (!failedImages.has(url)) {
          touchImage(url, 'icon');
          if (!pendingAssets.has(url)) {
            pendingAssets.add(url);
            void loadImage(url, false).then((asset) => {
              pendingAssets.delete(url);
              if ((asset || notifyFailure) && isCurrent()) controllerRef?.onIconsLoaded?.();
            });
          }
        }
        return undefined;
      };
      const uiIcon = (id: string) => {
        const path = imageAssetPath(id);
        return path ? requestTexture(path) : undefined;
      };
      const portraitTexture = (role: string, gender: string, expression: string) =>
        requestTexture(managerPortraitPath(role, gender, expression));
      // Also notifies a failure (never requested again), so the blank space gets its avatar.
      const fullPortraitTexture = (role: string, gender: string) =>
        requestTexture(mahjongFullPortraitPath(role, gender), true);
      const fullPortraitFailed = (role: string, gender: string) =>
        failedImages.has(assetUrl(mahjongFullPortraitPath(role, gender)));
      // Loads a match's opponent portraits ahead of the result screens, without rebuilding the page.
      const prewarmPortraits = (opponents: readonly { role: string; gender: string }[]) => {
        page.portraits.clear();
        const paths = [
          ...opponents.map(({ role, gender }) => managerPortraitPath(role, gender, 'smile')),
          ...opponents.map(({ role, gender }) => mahjongFullPortraitPath(role, gender)),
          ...opponents.flatMap(({ role, gender }) =>
            ['happy', 'sad', 'angry'].map((expression) => managerPortraitPath(role, gender, expression))),
        ];
        for (const path of paths) {
          const url = assetUrl(path);
          page.portraits.add(url);
          touchImage(url, 'icon');
          void loadImage(url, false);
        }
      };
      const controller = mount(layer, {
        host: ensureSharedHost(),
        uiCanvas: app.canvas,
        getWorld: () => world,
        dispatchAction: (name, ...args) => quietAction(name, ...args),
        markDirty,
        onExit: exit,
        onOverlayChange: (open: boolean) => {
          if (!controllerRef || !isCurrent()) return;
          if (open) ensureConfirmEntry();
          else if (!centerModalActive()) releaseConfirmEntry();
        },
        playSfx: spec.playSfx,
        uiIcon,
        cachedTexture: (path) => {
          const url = assetUrl(path);
          const tex = textures.get(url);
          return tex && !tex.destroyed ? tex : undefined;
        },
        loadTexture: (path) => {
          const url = assetUrl(path);
          smoothImages.add(url);
          return loadImage(url, false);
        },
        portraitTexture,
        fullPortraitTexture,
        fullPortraitFailed,
        prewarmPortraits,
        initialViewport: { width: frame.width, height: frame.height, inset: layout.inset },
      });
      controllerRef = controller;
      page.active = { instanceId: placed.instanceId, layer, controller };
      controller.resize({ width: frame.width, height: frame.height, inset: layout.inset });
      if (!fromRoute) recordRoute();
      else rememberContext();
      requestRender();
    }

    return page;
  }

  function openHouseDecorate() {
    if (!activeHouse || modal || pendingModal || waiting || navigation?.returning ||
        centerModalActive() || openingBlocked()) return;
    const ownerHouse = activeHouse;
    setDialog(
      () => t('house.decorate'),
      (dlg) => {
        if (activeHouse === ownerHouse) ownerHouse.controller.drawDecorateDialog(dlg);
      },
      {
        flow: 'house-decorate',
        available: () => activeHouse === ownerHouse,
      },
    );
  }

  // The placed house a direct link opens in `w`, which may not be committed yet.
  function routedHouse(w) {
    if (pendingHouseRoute == null || !w || w.manorProfile?.completed !== true || w.introPending === true || intro ||
        current !== homePage || modal || pendingModal || navigationMenu || centerModalActive()) return null;
    return w.decorations?.find((d) => d.instanceId === pendingHouseRoute && isHouseKind(d.kind)) ?? null;
  }

  const directHouseTarget = (w) => (status?.busy ? null : routedHouse(w));

  function consumePendingHouseRoute() {
    if (pendingHouseRoute == null || building || applyingRoute || harborReturn || !world || status?.busy ||
        needsProfileSetup() || world.introPending === true || intro || offlineOpening || harborOpening || waiting ||
        centerModalActive() || estateMap?.edit || navigation?.returning || !bareEstatePage()) return;
    const targetId = pendingHouseRoute;
    pendingHouseRoute = undefined;
    const found = world.decorations?.find((d) => d.instanceId === targetId && isHouseKind(d.kind));
    if (found) {
      void openHouse(found, { fromRoute: true, suppressLoadingOverlay: !openingScreen.complete });
    } else {
      recordRoute(true);
      requestRender();
    }
  }

  async function openHouse(ornament, { fromRoute = false, suppressLoadingOverlay = false } = {}) {
    const kind = ornament?.kind;
    if (!world || status?.busy || !ornament || !isHouseKind(kind) ||
        !Number.isSafeInteger(ornament.instanceId) || (!fromRoute && navigation?.returning)) {
      if (fromRoute) {
        recordRoute(true);
        requestRender();
      }
      return;
    }
    const initialHouse = world.decorations?.find((d) => d.instanceId === ornament.instanceId && d.kind === kind);
    if (!initialHouse) {
      if (fromRoute) {
        recordRoute(true);
        requestRender();
      }
      return;
    }
    const map = estateMap;
    const request = ++houseOpenRequest;
    houseOpeningTarget = ornament.instanceId;
    let mountHouseInterior;
    try {
      ({ mountHouseInterior, releaseIdleHousePreviews } = await loadInterior(() => import('./house-interior-ui.ts'),
        { fromRoute, isCurrent: () => request === houseOpenRequest }));
    } catch (error) {
      console.error('[house-interior] load failed:', error);
      if (request === houseOpenRequest) {
        houseOpeningTarget = undefined;
        if (fromRoute && !activeHouse && !root.destroyed) {
          pendingHouseRoute = undefined;
          recordRoute(true);
          requestHarborLoad();
          requestRender();
        }
      }
      return;
    }
    const blockedByOverlay = fromRoute ? Boolean(offlineOpening || harborOpening) : openingBlocked();
    if (request !== houseOpenRequest || root.destroyed || !layout || !world || status?.busy ||
        needsProfileSetup() || world.introPending === true || intro || (map && estateMap !== map) || !bareEstatePage() ||
        waiting || blockedByOverlay || centerModalActive() || estateMap?.edit ||
        (!fromRoute && navigation?.returning)) {
      if (request === houseOpenRequest) {
        houseOpeningTarget = undefined;
        if (fromRoute && !activeHouse && !root.destroyed) {
          recordRoute(true);
          requestRender();
        }
      }
      return;
    }
    const placedHouse = world.decorations?.find((d) => d.instanceId === ornament.instanceId && d.kind === kind);
    if (!placedHouse) {
      if (request === houseOpenRequest) {
        houseOpeningTarget = undefined;
        if (fromRoute && !activeHouse) {
          recordRoute(true);
          requestRender();
        }
      }
      return;
    }
    if (developmentToolsEnabled) closeEstateDevelopmentPanel();
    closeHouseRoofColor(false);
    if (activeHouse) closeHouse(true);
    for (const page of entertainmentPages) if (page.active) page.close(true, false);
    houseOpeningTarget = undefined;
    pendingHouseRoute = undefined;
    estateMap?.suspendForInterior();
    const host = ensureSharedHost();
    host.mountCanvas(app.canvas);
    if (layout) host.placeCanvas(layout);
    const layer = new Container({ label: 'house-interior' });
    let controllerRef;
    const pendingHouseIcons = new Set();
    const uiIcon = (id) => {
      const path = imageAssetPath(id);
      if (!path) return undefined;
      const url = assetUrl(path);
      const tex = textures.get(url);
      if (tex && !tex.destroyed) { touchImage(url, 'icon'); return tex; }
      if (!failedImages.has(url)) {
        touchImage(url, 'icon');
        if (!pendingHouseIcons.has(url)) {
          pendingHouseIcons.add(url);
          void loadImage(url, false).then((asset) => {
            pendingHouseIcons.delete(url);
            if (asset && activeHouse?.controller === controllerRef && !root.destroyed) {
              controllerRef?.onIconsLoaded?.();
            }
          });
        }
      }
      return undefined;
    };
    const controller = mountHouseInterior(layer, {
      host,
      suppressLoadingOverlay: suppressLoadingOverlay && !openingScreen.complete,
      onFirstFrameReady: () => markDirty(),
      instanceId: ornament.instanceId,
      kind,
      houseTurn: placedHouse.turn ?? ornament.turn,
      getWorld: () => world,
      action,
      toast,
      float,
      sceneFloat,
      markDirty,
      onExit: exitHouse,
      onOpenDecorate: openHouseDecorate,
      onCloseDecorate: () => { if (modal?.flow === 'house-decorate') dismissDialog(); },
      isDialogOpen: () => Boolean(modal || pendingModal || centerModalActive() || rewardNotice.active || taskTalk || (onboardingShown() && !isHouseCourseLockedNow())),
      isHouseCourseLocked: () => isHouseCourseLockedNow(),
      getHouseCourseStep: () => activeHouseCourseStep(),
      onHouseCourseAction: (actionKind, stepId) => handleHouseCourseAction(actionKind, stepId),
      onRobotTap: (context) => startMapChat({ ...context, houseChat: true }),
      onExplainMoveIn: ({ gender, qualification }) => explainHouseMoveIn(gender, qualification),
      onExplainFurnishing: ({ gender, bareRoomIds }) => explainHouseFurnishing(gender, bareRoomIds),
      getRobotWishes: () => managerWishes('robot'),
      getItemIcon: managerWish.getIcon,
      loadItemIcon: managerWish.loadIcon,
      estateClock: developmentToolsEnabled ? { sample: () => estateClock.sample() } : estateClock,
      weatherSession: estateWeatherSession,
      uiIcon,
      shellIcon: () => uiIcon('decoration-shell'),
      initialViewport: { width: frame.width, height: frame.height, inset: layout.inset },
      cachedTexture: (path) => {
        const url = assetUrl(path);
        const tex = textures.get(url);
        return tex && !tex.destroyed ? tex : undefined;
      },
      loadTexture: (path) => {
        const url = assetUrl(path);
        smoothImages.add(url);
        return loadImage(url, false);
      },
    });
    controllerRef = controller;
    activeHouse = { instanceId: ornament.instanceId, kind, layer, controller };
    if (houseCoursePendingSpeech === 'chapterEnter') houseCoursePendingSpeech = null;
    controller.resize({ width: frame.width, height: frame.height, inset: layout.inset });
    if (!fromRoute) recordRoute();
    else rememberContext();
    requestRender();
  }

  function estateBottom() {
    return frame.height - layout.inset.bottom - 5;
  }

  function placementPanelLayout(canChoose) {
    const buttonHeight = canChoose ? 48 : 43;
    return { buttonHeight, y: estateBottom() - buttonHeight - 42 };
  }

  // Placing or moving a line or a decoration: one panel at the bottom, at most 512px wide and
  // centered, with the item's name and icon buttons.
  function drawPlacementPanel(map, left, width) {
    const {kind,index,cost,pending,cover,decor,ghostSelection}=map.edit;
    const canChoose=decor&&farmDecorKind(kind);
    const {buttonHeight,y:panelTop}=placementPanelLayout(canChoose);
    const panelHeight=buttonHeight+38;
    // The title, gaps and inactive controls must not select a plot behind the panel.
    const {px,py:y,pw}=mountMapBottomPanel({
      root, panel, palette, left, width, bottom: panelTop + panelHeight, height: panelHeight,
    });
    occupiedRects.push({ x: px, y, width: pw, height: panelHeight });
    const name = decor ? t('harbor.' + kind) : placementName(kind);
    const details = [ghostSelection ? t('harbor.ghostLabel', { place: name }) : name];
    const activeLine = !decor && !ghostSelection && !pending;
    if (activeLine && index >= 0) details.push(t('harbor.move'));
    if (!decor && cover) details.push(t('harbor.cover'));
    const title = details.join('   ');
    if (cost > 0n && (decor || (activeLine && index < 0))) {
      drawBuildPrice(root, decor ? { shells: cost } : { coins: cost }, px + 6, y + 16, pw - 12, { title });
    } else {
      const label = textNode(root, title, px + 6, y, pw - 12, { size: 16, weight: '750', wrap: false, align: 'center' });
      label.y = y + 16 - label.height / 2;
    }
    const cancelPlacement = () => {
      if (taskGuide?.placing) endTaskGuide();
      map.cancel();
    };
    const actions=ghostSelection?[
      [t('common.cancel'),cancelPlacement,'harbor-cancel'],
      [t('harbor.ghostDelete'),map.removeGhost,'harbor-delete','danger'],
    ]:[
      [t('common.cancel'),cancelPlacement,'harbor-cancel'],
      ...(decor?[[t('harbor.retrieve'),map.retrieve,'harbor-retrieve']]:[]),
      ...(canChoose?[[t('harbor.chooseVariety'),openVarietyMenu,'harbor-variety']]:[]),
      [t('harbor.rotate'),map.rotatable?map.rotate:undefined,'harbor-rotate'],
      // A line's, shop's or house's 「确认放置」 carries the guide mark of the purchase/build chain (guided play §5.3).
      [decor?t('common.confirm'):t('harbor.place'),()=>map.confirm(),'harbor-confirm','gold',!decor||isShopKind(kind)||isHouseKind(kind)?'map.confirmPlace':undefined],
    ];
    const gap=6, bw=(pw-gap*(actions.length+1))/actions.length;
    actions.forEach(([label,run,iconOnly,tone,guide],i)=>{
      const fixedEntrance=isRoadside(kind)&&iconOnly==='harbor-rotate'&&!run;
      buttonAt(root,px+gap+(bw+gap)*i,y+31,bw,buttonHeight,label,run,{
        iconOnly,iconOnlySize:34,tone,...(guide&&{guide}),
        ...(fixedEntrance&&{grayscaleIcon:true,reason:t('harbor.'+kind+'Facing')}),
      });
    });
  }

  function drawHouseRoofColorPanel(left, width) {
    const draft = houseRoofColorDraft;
    if (!draft) return;
    const { px, py, pw, height } = mountMapBottomPanel({
      root,
      panel,
      palette,
      left,
      width,
      bottom: estateBottom(),
      height: HOUSE_ROOF_COLOR_PANEL_HEIGHT,
    });
    occupiedRects.push({ x: px, y: py, width: pw, height });
    const isDefault = draft.selectedColor === defaultHouseRoofColor[draft.kind];
    const colorName = t('house.roofColors.' + draft.selectedColor);
    const title = isDefault
      ? `${t('house.roofColorTitle')} · ${colorName} · ${t('house.roofColorDefaultTag')}`
      : `${t('house.roofColorTitle')} · ${colorName}`;
    const label = textNode(root, title, px + 8, py, pw - 16, {
      size: 16, weight: '750', wrap: false, align: 'center',
    });
    label.y = py + 16 - label.height / 2;
    drawHouseRoofColorSwatches({
      root,
      px,
      py,
      pw,
      kind: draft.kind,
      selectedColor: draft.selectedColor,
      submitting: draft.submitting,
      palette,
      isFocused: () => !waiting && controls.length === focusIndex,
      bind: (hit, sx, sy, sw, sh, fn) => hitAt(hit, root, sx, sy, sw, sh, fn),
      onSelect: selectHouseRoofColor,
      colorLabel: (id) => t('house.roofColors.' + id),
    });
    const gap = 8;
    const btnH = 43;
    const btnY = py + height - btnH - 8;
    const btnW = (pw - gap * 3) / 2;
    buttonAt(root, px + gap, btnY, btnW, btnH, t('common.cancel'),
      draft.submitting ? undefined : () => closeHouseRoofColor(), {});
    buttonAt(root, px + gap * 2 + btnW, btnY, btnW, btnH, t('common.confirm'),
      draft.submitting ? undefined : () => void confirmHouseRoofColor(), { tone: 'gold' });
  }

  function estateArea(parent, geometry, researchReady, hasClaimableReturn) {
    const { width, height } = geometry;
    const managerGenders = estateManagerGenders(world);
    const warningIcon = assetUrl(imageAssetPath('needs-parking'));
    if (textures.has(warningIcon)) touchImage(warningIcon, 'icon');
    for (const id of ['harbor-house-edit', 'harbor-house-roof-color', 'harbor-house-rename', 'harbor-house-enter']) {
      const url = assetUrl(imageAssetPath(id));
      if (textures.has(url)) touchImage(url, 'icon');
    }
    // Wish bubble icons stay in use while the map can show them, so the icon cache keeps them.
    for (const role of mapManagerIds) {
      for (const id of managerWishes(role) ?? []) {
        const url = wishIconUrl(id);
        if (textures.has(url)) touchImage(url, 'icon');
      }
    }
    const firstControl = controls.length;
    const signalSites = new Set<TownSite | 'commerce'>();
    if (hasClaimableReturn) signalSites.add('operations');
    if (researchReady) signalSites.add('research');
    if (hasDeliverableOrder(world)) signalSites.add('orders');
    if (merchantEntryIndicator(world)) signalSites.add('merchant');
    if (hasCommerceRestockAlert(world)) signalSites.add('commerce');
    if (world.pendingLines?.length) signalSites.add('construction');
    const presentation = {
      signalSites,
      merchantGuide: merchantCartWaiting(world) ? t('estate.merchantCart') : undefined,
      focusedIndex: bareEstatePage() ? focusIndex - firstControl : -1,
    };
    const previous = retainedEstate;
    const locale = getLocale();
    // Signs and status texts are drawn in the language the map was mounted with.
    if (previous && sameState(previous.geometry, geometry) &&
        sameState(previous.managerGenders, managerGenders) && previous.locale === locale) {
      parent.addChild(previous.body, previous.mask);
      controls.push(...previous.controls);
      previous.map.setPresentation(presentation);
    } else {
      // Preserve a placement preview across orientation and locale changes.
      const resumeEdit = previous?.map?.edit;
      destroyEstateArea();
      // Direct-linked pages share the same full-viewport map as the home route.
      const body = new Container({ label: 'estate-map' });
      const mask = inkGraphics().rect(0, 0, width, height).fill(0xffffff);
      retainedEstate = { body, mask, geometry, managerGenders, locale };
      parent.addChild(body, mask);
      body.mask = mask;
      retainedEstate.map = harborMountFn(body, {
        getWorld: () => world, action, toast, sceneFloat, refresh: requestRender, clock: progressClock,
        resumeEdit, currentMap: () => estateMap, confirmGhost, confirmRetrieveHouse, openHouse,
        openEntertainment: (ornament) => {
          if (!ornament || !isEntertainmentKind(ornament.kind)) return;
          openBuilding(ornament);
        },
        openShop: (ornament) => {
          if (!ornament || !isShopKind(ornament.kind)) return;
          openShopDetail({
            w: world,
            local: locals[homePage],
            dialog: setDialog,
            action,
            quietAction,
            refresh,
            float,
            toast,
            editShopOnMap,
            openBuildOnMap,
            currentWorld: () => world,
          }, ornament.kind);
        },
        openHouseRoofColor,
        cancelHouseRoofColor: () => closeHouseRoofColor(true),
        onHouseCreated: (house) => openHouseNameDialog(house, { cancellable: false }),
        onShopCreated: (shopKind) => {
          if (taskGuide?.chain.some((step) => step?.mark === 'commerce:restock:' + shopKind)) {
            taskGuide.page = '商业';
            taskGuide.placing = false;
            taskGuide.tapped = undefined;
            sceneVisit = { key: '商业', page: '商业', started: true, entryChecked: true, settledAt: undefined };
            go('商业');
          }
        },
        renameHouse: (house) => openHouseNameDialog(house, { cancellable: true }),
        placementBottom: kind => placementPanelLayout(farmDecorKind(kind)).y,
        inIntro: () => Boolean(intro && current === homePage),
        // A guide running its lit control (the placement panel's 「确认放置」) passes its own overlay.
        blocked: () => !!(blockTap || waiting || centerModalActive() || openingBlocked() || !world || status?.busy ||
          navigationMenu || intro || taskTalk || (onboardingShown() && !guideRunning)),
        // A page or dialog is open: the map still pans, zooms and takes taps outside it, but
        // its keys stay with the drawer and anything a tap opens replaces the open drawer.
        covered: () => Boolean(current !== homePage || modal || pendingModal || rewardNotice.active),
        takeOver: replaceWithMapAction,
        openPlot: openBuildMenu,
        openLine: (kind,index) => openMappedLine({w:world, local:locals[homePage], dialog:mappedLineDialog(kind,index),
          currentWorld:()=>world, action, quietAction, refresh, float, toast},kind,index),
        ...geometry,
        ...presentation,
        onOpen: openEstateSite,
        onManagerTap: startMapChat,
        onParkingWarning: explainTavernParking,
        parkingWarningIcon() {
          const texture = textures.get(warningIcon);
          if (texture && !texture.destroyed) return texture;
          if (!loadingImages.has(warningIcon) && !failedImages.has(warningIcon)) {
            touchImage(warningIcon, 'icon');
            void loadImage(warningIcon, false);
          }
        },
        houseActionIcon(id) {
          const path = imageAssetPath(id);
          if (!path) return undefined;
          const url = assetUrl(path);
          const texture = textures.get(url);
          if (texture && !texture.destroyed) {
            touchImage(url, 'icon');
            return texture;
          }
          if (!loadingImages.has(url) && !failedImages.has(url)) {
            touchImage(url, 'icon');
            void loadImage(url, false);
          }
        },
        managerWish,
        estateSurprise: {
          state: estateSurpriseState,
          canSpawn: () => Boolean(world && !status?.busy && canSpawnEstateSurprise({
            estateSurprise: world.estateSurprise, introPending: world.introPending,
            wallAnchorMs: Math.max(world.wallAnchorMs, Date.now()),
          })),
          isBlocked: () => blockTap || waiting || centerModalActive() || openingBlocked() || navigationMenu ||
            onboardingShown() || document.hidden || status?.busy,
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
        markDirty: () => { if (world && !status?.busy) markDirty(); },
        managerGenders,
        estateClock: developmentToolsEnabled ? { sample: () => estateClock.sample() } : estateClock,
        sessionSeed: estateSessionSeed,
        renderer: app.renderer,
        weatherSession: estateWeatherSession,
      });
      retainedEstate.controls = controls.slice(firstControl);
      if (houseRoofColorDraft) {
        if (getHouseInterior(world, houseRoofColorDraft.instanceId)) {
          retainedEstate.map.setHouseRoofPreview(houseRoofColorDraft.instanceId, houseRoofColorDraft.selectedColor);
        } else {
          houseRoofColorDraft = undefined;
        }
      }
    }
    const { body, map } = retainedEstate;
    const resuming = !estateMap;
    estateMap = map;
    // The factory keeps the scene across UI remounts. Resume the current
    // owner, even if the previous owner went away through closeHouse(true).
    if (map.suspendedForInterior && sceneReady()) map.resumeFromInterior();
    map.placeCanvas(layout);
    const interactive = bareEstatePage();
    // Open pages and dialogs neither pause the map nor take its input outside their own area.
    body.eventMode = navigationMenu ? 'none' : 'passive';
    locals[homePage].scroll=0;
    if (pendingPlacement && interactive && !intro) {
      const {kind,cost,plot,index}=pendingPlacement;
      pendingPlacement=undefined;
      map.launch(kind,index,plot,cost);
    }
    if (pendingDecorationEdit && interactive && !intro) {
      const targetKind = pendingDecorationEdit;
      pendingDecorationEdit = undefined;
      const target = world?.decorations?.find((d) => d.kind === targetKind);
      if (target) map.editDecoration?.(target);
    }
    if (interactive) consumePendingBuildingView();
    // Configure time-dependent poses before the first composite after remounting.
    const now = performance.now();
    if (resuming) {
      // Even an inactive update can draw the very first map frame.
      if (sceneReady()) map.update(now, openingScreen.complete && !offlineOpening && !harborOpening, true);
    } else map.prepareBuildings(now, sceneReady());
  }

  function changeScroll(value, active = true) {
    if (!scrollTarget) return;
    const { max, body, state, y, thumb, thumbRange, pins, scrollObservers } = scrollTarget;
    // Scrolling the content under an open drop-down closes it.
    if (selectPopup?.owner === state && clamp(value, 0, max) !== state.scroll) closeSelectPopup(true);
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
    return current === homePage && estateMap && !activeHouse && !activeEntertainment() && world && !status?.busy && !waiting &&
      !openingBlocked() && !onboardingShown() && !centerModalActive() && !intro && !modal && !pendingModal && !navigationMenu;
  }

  function closeEstateDevelopmentPanel() {
    developmentPanelRequest = undefined;
    if (estateDevelopmentPanel?.isOpen) estateDevelopmentPanel.close();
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
      if (closeHouseRoofColor(false)) requestRender();
      const request = {};
      developmentPanelRequest = request;
      coast = null;
      try {
        if (!estateDevelopmentPanel) {
          const { mountEstateDevelopmentPanel } = await import('./estate-development-panel.ts');
          if (developmentPanelRequest !== request || !canUseEstateDevelopmentPanel()) return;
          estateDevelopmentPanel = mountEstateDevelopmentPanel({
            document: app.canvas.ownerDocument,
            grantTools: () => canUseEstateDevelopmentPanel() && action('grantDevelopmentTools'),
            resetAllWishes: () => canUseEstateDevelopmentPanel() && action('resetAllWishes'),
            togglePreview: toggleEstateDevelopmentPreview,
            previewEnabled: () => estateDayPreview,
            exportCrashLog: async () => (await import('../platform/crash-log.ts')).downloadCrashLog(),
            copyCrashLog: async () => (await import('../platform/crash-log.ts')).copyCrashLog(),
            setRoofSignalPreview: (site, raised) => {
              if (site !== null && !canUseEstateDevelopmentPanel()) return false;
              estateMap?.setRoofSignalPreview(site, raised);
              if (site === null) app.canvas.focus({ preventScroll: true });
              markDirty();
              return true;
            },
            setInspectionPreview: (site) => {
              if (site !== null && !canUseEstateDevelopmentPanel()) return 'unavailable';
              const result = estateMap?.setInspectionPreview(site);
              if (site === null) app.canvas.focus({ preventScroll: true });
              markDirty();
              return result ?? 'unavailable';
            },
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
    drawImage(parent, 'harbor-test', left + 3, top + 3, 30, 30, false, false, { smooth: true });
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
    setDialog(() => t('management.settings.saves'), renderSaveActions, { center: true, saveBanner: true });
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
    if (cloudSaveAlert(saveManagement.cloud)) drawAlertMark(layer, right - 4, top + 4);
    const control = waiting ? undefined : hitAt(button, layer, left - 6, top - 6, size + 12, size + 12, () => {
      if (navigationMenu) { closeNavigationMenu(); return; }
      if (developmentToolsEnabled) closeEstateDevelopmentPanel();
      closeHouseRoofColor(false);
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

    const width = Math.min(357, Math.max(1, right - layout.inset.left - 8));
    const x = right - width;
    const columns = 5;
    const padding = 6;
    const rowHeight = 64;
    const entries: any[] = [
      ...menuPages.filter((page) => page !== '设置').map((page) => ({ page, icon: menuIcons[page] })),
      { icon: 'menu-language', labelKey: 'language.menu', open: openLanguageDialog },
      { icon: 'menu-save', labelKey: 'management.settings.saves', open: openSaveDialog },
      { page: '设置', icon: menuIcons.设置 },
    ];
    const gridRows = Math.ceil(entries.length / columns);
    const contentHeight = gridRows * rowHeight + padding * 2;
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
    const tileWidth = Math.max(1, (width - padding * 2 - (height < contentHeight ? 6 : 0)) / columns);
    const iconSize = Math.min(32, Math.max(1, tileWidth - 8));
    const labelSize = Math.min(14, Math.max(6, (tileWidth - 8) / 4));
    for (const [index, { page, icon, labelKey, open }] of entries.entries()) {
      const tile = new Container();
      tile.label = icon;
      tile.position.set(x + padding + (index % columns) * tileWidth,
        padding + Math.floor(index / columns) * rowHeight);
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
          page === '行脚商' && merchantEntryIndicator(world) ||
          page === '商业' && hasCommerceRestockAlert(world)) drawIndicator(tile, tileWidth - 2, 2);
      if (page === '设置' && cloudSaveAlert(saveManagement.cloud)) drawAlertMark(tile, tileWidth - 12, 12);
      hitAt(surface, tile, 0, 0, tileWidth, rowHeight, open ?? (() => go(page, {
        menu: true, tab: page === '行脚商' && expeditionRewardReady(world) ? '远征' : undefined,
      })));
    }
    setupScrollTarget(layer, body, navigationMenu, x, right, y, height, contentHeight, undefined, []);
    layer.addChild(trigger);
  }

  function homeHud(parent, { top, right }) {
    const menuRight = frame.width - right - 8;
    const balanceTop = top + 12;
    const showDevelopment = developmentToolsEnabled && current === homePage && !modal && !pendingModal;
    if (developmentToolsEnabled && showDevelopment) estateDevelopmentButton(parent, menuRight - 85, balanceTop);
    const menu = navigationMenuButton(parent, menuRight, balanceTop);
    return { ...menu, balanceTop, showDevelopment };
  }

  const manorHudSkyFallbackColors: Record<string, number> = {
    day: 0x8ecdf2,
    dawn: 0xf4c7b8,
    sunset: 0xe69f78,
    night: 0x263566,
    'rain-day': 0x9ab5cc,
    'rain-night': 0x2b3957,
  };

  function drawManorInfoBlock(parent, content, coinX, insetTop, { right: menuRight, showDevelopment }, interactive = true) {
    const isPortrait = frame.width <= frame.height;
    const hudScale = !isPortrait && frame.width > 1200 ? 1.5 : 1;
    const x = coinX;
    const y = insetTop + 4;

    const drawCurrencyPill = (px: number, py: number, pw: number, ph: number, icon: string, value: bigint, iconScale: number, fontSize: number) => {
      parent.addChild(
        inkGraphics()
          .roundRect(px, py, pw, ph, Math.round(ph * 0.42))
          .fill(0xf9e8c2)
          .stroke({ color: 0xdec08a, width: 1.0 * hudScale }),
      );
      const baseIconSize = Math.max(Math.round(11 * hudScale), Math.round(ph * 0.66));
      const pillPadX = (ph <= 19 * hudScale ? 2.5 : 3.5) * hudScale;
      const pillGap = (ph <= 19 * hudScale ? 2 : 2.5) * hudScale;
      const visIconW = Math.round(baseIconSize);
      const drawIconSize = Math.round(baseIconSize * iconScale);
      const maxTextW = Math.max(Math.round(14 * hudScale), pw - pillPadX * 2 - visIconW - pillGap);
      const label = compactLabel(parent, value, px + pillPadX + visIconW + pillGap, py, maxTextW, {
        size: fontSize, weight: '850', color: 0x4a2f1b, strictFit: true,
      });
      const actualFontSize = Number(label.style.fontSize) || fontSize;
      const groupW = visIconW + pillGap + label.width;
      const startX = px + Math.max(pillPadX, (pw - groupW) / 2);
      const iconCenterX = startX + visIconW / 2;
      const pillCenterY = py + ph / 2;
      drawImage(parent, icon, iconCenterX - drawIconSize / 2, pillCenterY - drawIconSize / 2, drawIconSize, drawIconSize);
      label.x = startX + visIconW + pillGap;
      label.y = pillCenterY - label.height / 2 - Math.max(0.7 * hudScale, actualFontSize * 0.09);
    };

    const drawRivet = (cx: number, cy: number, r: number) => {
      parent.addChild(
        inkGraphics()
          .circle(cx, cy + 0.5 * hudScale, r + 0.5 * hudScale)
          .fill({ color: 0x5c3a14, alpha: 0.45 })
          .circle(cx, cy, r)
          .fill(0xd9a23b)
          .stroke({ color: 0x7c4e18, width: 0.75 * hudScale })
          .circle(cx - r * 0.3, cy - r * 0.3, Math.max(0.5 * hudScale, r * 0.34))
          .fill({ color: 0xfff3c4, alpha: 0.9 }),
      );
    };

    const drawMedallion = (medW: number, medH: number) => {
      const holeCx = x + medW * 0.5026;
      const holeCy = y + medH * 0.5083;
      const holeR = medW * 0.382;
      const diameter = holeR * 2.04;
      const skyFallback = inkGraphics()
        .circle(holeCx, holeCy, holeR)
        .fill(manorHudSkyFallbackColors[sceneVariant] ?? manorHudSkyFallbackColors.day);
      parent.addChild(skyFallback);

      const medallionWrap = new Container({ label: 'manor-hud-medallion' });
      medallionWrap.eventMode = 'none';
      const medallionMask = inkGraphics().circle(holeCx, holeCy, holeR).fill(0xffffff);
      parent.addChild(medallionWrap, medallionMask);
      medallionWrap.mask = medallionMask;

      const skySprite = medallionWrap.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: false, label: 'manor-hud-sky' }));
      skySprite.eventMode = 'none';
      skySprite.visible = false;
      let requestedSkyVariant: string | undefined;
      const applyHudSky = (tex: Texture | undefined) => {
        if (!tex || tex.destroyed || skySprite.destroyed) return;
        const tw = Math.max(1, tex.width);
        const th = Math.max(1, tex.height);
        const factor = Math.max(diameter / tw, diameter / th);
        skySprite.texture = tex;
        skySprite.scale.set(factor);
        skySprite.position.set(holeCx - (tw * factor) / 2, holeCy - (th * factor) / 2);
        skySprite.visible = true;
      };
      const updateHudSky = () => {
        if (skySprite.destroyed) {
          visibleWeatherImages.delete(updateHudSky);
          return;
        }
        if (requestedSkyVariant === sceneVariant) return;
        const variant = requestedSkyVariant = sceneVariant;
        const url = assetUrl(sceneVariantPath('art/manor-hud-sky.webp', variant));
        touchImage(url, 'scene');
        const cached = textures.get(url);
        if (cached && !cached.destroyed) {
          applyHudSky(cached);
          markDirty();
          return;
        }
        if (!skySprite.visible && !skyFallback.destroyed) {
          skyFallback.clear()
            .circle(holeCx, holeCy, holeR)
            .fill(manorHudSkyFallbackColors[variant] ?? manorHudSkyFallbackColors.day);
          markDirty();
        }
        void loadImage(url).then((tex) => {
          if (!tex || tex.destroyed || skySprite.destroyed || variant !== requestedSkyVariant) return;
          touchImage(url, 'scene');
          applyHudSky(tex);
          markDirty();
        });
      };
      visibleWeatherImages.add(updateHudSky);
      updateHudSky();

      const avatarZoom = 1.16;
      const avatarTex = ensureManorAvatarTexture(
        content.manorProfile?.appearance ?? defaultManorAppearance(),
        diameter * avatarZoom,
      );
      if (avatarTex && !avatarTex.destroyed) {
        const sprite = new Sprite({ texture: avatarTex, roundPixels: false });
        sprite.eventMode = 'none';
        const avatarOffsetY = -holeR * 0.06;
        const factor = Math.max(diameter / Math.max(1, avatarTex.width), diameter / Math.max(1, avatarTex.height)) * avatarZoom;
        sprite.scale.set(factor);
        sprite.position.set(
          holeCx - (avatarTex.width * factor) / 2,
          holeCy - (avatarTex.height * factor) / 2 + avatarOffsetY,
        );
        medallionWrap.addChild(sprite);
      }

      drawImage(parent, 'hud-medallion', x, y, medW, medH);
    };

    let totalW: number;
    let totalH: number;
    let hitSurface: Graphics | undefined;

    if (isPortrait) {
      const room = Math.max(150, menuRight - coinX - 46 - (showDevelopment ? 49 : 0));
      const w = Math.max(162, Math.min(200, room - 4));
      const medW = 58;
      const medH = Math.round(medW * 260 / 256);
      const plaqueX = x + Math.round(medW * 0.56);
      const plaqueH = 50;
      const plaqueY = y + Math.round((medH - plaqueH) / 2);
      const plaqueW = Math.max(96, w - (plaqueX - x));
      totalW = Math.max(w, (plaqueX - x) + plaqueW);
      totalH = medH;

      hitSurface = interactive
        ? inkGraphics().roundRect(x, y, totalW, totalH, 14).fill({ color: 0x000000, alpha: 0.001 })
        : undefined;
      if (hitSurface) {
        hitSurface.label = 'estate-manor-info';
        parent.addChild(hitSurface);
      }

      drawNineSlice(parent, 'hud-plaque', plaqueX, plaqueY, plaqueW, plaqueH, 28, 9);

      const innerX = x + medW + 2;
      const innerRight = plaqueX + plaqueW - 8;
      const innerW = Math.max(76, innerRight - innerX);
      const innerY = plaqueY + 6;
      const innerH = plaqueH - 12;
      const rowGap = 2;
      const rowH = Math.floor((innerH - rowGap) / 2);

      drawCurrencyPill(innerX, innerY, innerW - 3, rowH, 'coin', content.coins, 1.0, 11.5);

      const row2W = Math.max(66, innerW - 7);
      const colGap = 3;
      const capW = Math.floor((row2W - colGap) / 2);
      const shellW = row2W - colGap - capW;
      const row2Y = innerY + rowH + rowGap;
      drawCurrencyPill(innerX, row2Y, capW, rowH, 'time-capsule', content.capsules ?? 0n, 1.20, 11);
      drawCurrencyPill(innerX + capW + colGap, row2Y, shellW, rowH, 'decoration-shell', content.decorationShells ?? 0n, 1.0, 11);

      drawRivet(plaqueX + plaqueW - 8.5, plaqueY + 8.5, 1.6);

      drawMedallion(medW, medH);

      const fw = 15;
      const fh = Math.round(fw * 147 / 128);
      drawImage(parent, 'hud-flourish', plaqueX + plaqueW - fw - 3, plaqueY + plaqueH - fh - 3, fw, fh);
    } else {
      const s = hudScale;
      const room = Math.max(Math.round(196 * s), menuRight - coinX - 46 - (showDevelopment ? 49 : 0));
      const w = Math.max(Math.round(210 * s), Math.min(Math.round(244 * s), room - Math.round(4 * s)));
      const medW = Math.round(64 * s);
      const medH = Math.round(medW * 260 / 256);
      const upperPlaqueX = x + Math.round(medW * 0.52);
      const upperPlaqueY = y + Math.round(5 * s);
      const upperPlaqueH = Math.round(58 * s);
      const upperPlaqueW = Math.max(Math.round(118 * s), w - (upperPlaqueX - x));
      const lowerPlaqueX = x + Math.round(3 * s);
      const lowerPlaqueY = upperPlaqueY + upperPlaqueH - Math.round(4 * s);
      const lowerPlaqueW = w - Math.round(3 * s);
      const lowerPlaqueH = Math.round(36 * s);
      totalW = Math.max(w, (upperPlaqueX - x) + upperPlaqueW, (lowerPlaqueX - x) + lowerPlaqueW);
      totalH = (lowerPlaqueY - y) + lowerPlaqueH;

      hitSurface = interactive
        ? inkGraphics().roundRect(x, y, totalW, totalH, Math.round(14 * s)).fill({ color: 0x000000, alpha: 0.001 })
        : undefined;
      if (hitSurface) {
        hitSurface.label = 'estate-manor-info';
        parent.addChild(hitSurface);
      }

      drawNineSlice(parent, 'hud-plaque', lowerPlaqueX, lowerPlaqueY, lowerPlaqueW, lowerPlaqueH, 28, Math.round(9 * s));
      drawNineSlice(parent, 'hud-plaque', upperPlaqueX, upperPlaqueY, upperPlaqueW, upperPlaqueH, 28, Math.round(10 * s));

      const idX = x + medW + Math.round(4 * s);
      const idW = Math.max(Math.round(66 * s), upperPlaqueX + upperPlaqueW - idX - Math.round(10 * s));
      const estateRowY = upperPlaqueY + Math.round(10 * s);
      const estateRowH = Math.round(19 * s);
      const estateIconSize = Math.round(16 * s);
      const idTextX = idX + estateIconSize + Math.round(4 * s);
      const idTextW = Math.max(Math.round(32 * s), idW - estateIconSize - Math.round(4 * s));
      const estateName = content.manorProfile?.estateName || t('manorProfile.defaultEstateName');
      drawImage(parent, 'owner-estate', idX, estateRowY + (estateRowH - estateIconSize) / 2 - 0.5 * s, estateIconSize, estateIconSize);
      const estateNode = textNode(parent, estateName, idTextX, estateRowY, idTextW, {
        size: 13.5 * s, weight: '850', color: 0x3a2410, wrap: false,
      });
      estateNode.y = estateRowY + (estateRowH - estateNode.height) / 2 - 0.5 * s;

      const ownerRowY = upperPlaqueY + Math.round(31 * s);
      const ownerRowH = Math.round(18 * s);
      const ownerIconSize = Math.round(15 * s);
      const ownerName = content.manorProfile?.ownerName || t('manorProfile.defaultOwnerName');
      drawImage(parent, 'owner-person', idX + (estateIconSize - ownerIconSize) / 2, ownerRowY + (ownerRowH - ownerIconSize) / 2, ownerIconSize, ownerIconSize);
      const ownerNode = textNode(parent, ownerName, idTextX, ownerRowY, idTextW, {
        size: 12 * s, weight: '750', color: 0x6f5338, wrap: false,
      });
      ownerNode.y = ownerRowY + (ownerRowH - ownerNode.height) / 2 - 0.5 * s;

      drawRivet(upperPlaqueX + upperPlaqueW - 10 * s, upperPlaqueY + 10 * s, 2.0 * s);

      const trayX = lowerPlaqueX + Math.round(8 * s);
      const trayW = lowerPlaqueW - Math.round(26 * s);
      const trayY = lowerPlaqueY + Math.round(7 * s);
      const trayH = lowerPlaqueH - Math.round(13 * s);
      const gap = Math.round(3 * s);
      const availPillW = trayW - gap * 2;
      const coinPillW = Math.round(availPillW * 0.38);
      const capPillW = Math.round(availPillW * 0.31);
      const shellPillW = Math.max(Math.round(30 * s), availPillW - coinPillW - capPillW);
      drawCurrencyPill(trayX, trayY, coinPillW, trayH, 'coin', content.coins, 1.0, 12.5 * s);
      drawCurrencyPill(trayX + coinPillW + gap, trayY, capPillW, trayH, 'time-capsule', content.capsules ?? 0n, 1.20, 12.5 * s);
      drawCurrencyPill(trayX + coinPillW + gap + capPillW + gap, trayY, shellPillW, trayH, 'decoration-shell', content.decorationShells ?? 0n, 1.0, 12.5 * s);

      drawMedallion(medW, medH);

      const fw = Math.round(19 * s);
      const fh = Math.round(fw * 147 / 128);
      drawImage(parent, 'hud-flourish', lowerPlaqueX + lowerPlaqueW - fw - 3.5 * s, lowerPlaqueY + lowerPlaqueH - fh - 3.5 * s, fw, fh);
    }

    if (interactive && hitSurface && !waiting && !intro && !navigationMenu && !isHouseCourseLockedNow()) {
      hitAt(hitSurface, parent, x, y, totalW, totalH, () => {
        if (intro || navigationMenu || waiting || openingBlocked() || centerModalActive() || isHouseCourseLockedNow()) return;
        openManorProfileModal(false);
      });
    }
  }

  function balancesShowShells() {
    const dialog = pendingModal ?? modal;
    const buildingOnMap = current === homePage && (dialog
      ? dialog.flow === 'build' || managerBannerDialog(dialog)?.buildMenu
      : estateMap?.edit && !estateMap.edit.ghostSelection);
    return Boolean(buildingOnMap || current === '商业' || current === '娱乐' || current === '房屋' || dialog?.shopKind || managerBannerDialog(dialog)?.shopKind);
  }

  // The menu keeps its keyboard position before the map. Read balances after the map has
  // launched (or rejected) any pending placement and restored any draft on a resized viewport.
  function homeBalances(parent, content, coinX, { right: menuRight, balanceTop, showDevelopment }, forceShowShells?: boolean) {
    const balanceHeight = 36;
    const room = menuRight - coinX - 43 - (showDevelopment ? 49 : 0);
    const gap = 6;
    const resourceWidth = Math.min(100, Math.floor((room - gap) * 0.42));
    const coinWidth = Math.min(128, room - gap - resourceWidth);
    const balance = (x, w, icon, value, label) => {
      const surface = panel(parent, x, balanceTop, w, balanceHeight, palette.pale, palette.line, 18);
      surface.label = label;
      drawImage(parent, icon, x + 7, balanceTop + 5, 25, 25);
      const amount = compactLabel(parent, value, x + 36, balanceTop, w - 42, { size: 22, weight: '800' });
      amount.y = balanceTop + (balanceHeight - amount.height) / 2;
    };
    if (coinWidth >= 48) balance(coinX, coinWidth, 'coin', content.coins, 'estate-coin-balance');
    if (coinWidth >= 48 && resourceWidth >= 48) {
      const showShells = forceShowShells ?? balancesShowShells();
      const x = coinX + coinWidth + gap;
      if (showShells) balance(x, resourceWidth, 'decoration-shell', content.decorationShells, 'estate-shell-balance');
      else balance(x, resourceWidth, 'time-capsule', content.capsules ?? 0n, 'estate-capsule-balance');
    }
  }

  function resetHudSwap() {
    hudDisplayMode = undefined;
    hudBalancesShowShells = false;
    hudSwap = undefined;
    hudSwapNodes = undefined;
  }

  function hudSwapEaseOut(u: number) {
    return 1 - (1 - u) ** 3;
  }

  function applyHudSwapFrame(now: number) {
    if (!hudSwap || !hudSwapNodes) return;
    const { outWrap, inWrap, from, slidePx } = hudSwapNodes;
    if (outWrap.destroyed || inWrap.destroyed) {
      hudSwap = undefined;
      hudSwapNodes = undefined;
      return;
    }
    const t = clamp(Math.max(0, now - hudSwap.startedAt) / HUD_SWAP_MS, 0, 1);
    if (t >= 1) {
      inWrap.alpha = 1;
      inWrap.x = 0;
      outWrap.destroy({ children: true });
      hudSwap = undefined;
      hudSwapNodes = undefined;
      markDirty();
      return;
    }
    const outU = clamp(t / 0.72, 0, 1);
    const outE = hudSwapEaseOut(outU);
    const inU = clamp((t - 0.14) / 0.86, 0, 1);
    const inE = hudSwapEaseOut(inU);
    outWrap.visible = outE < 1;
    if (from === 'manor') {
      outWrap.x = -slidePx * outE;
      outWrap.alpha = 1 - outE;
      inWrap.x = slidePx * (1 - inE);
      inWrap.alpha = inE;
    } else {
      outWrap.x = slidePx * outE;
      outWrap.alpha = 1 - outE;
      inWrap.x = -slidePx * (1 - inE);
      inWrap.alpha = inE;
    }
    markDirty();
  }

  function updateHudSwap(now: number) {
    if (!hudSwap || !hudSwapNodes) return;
    applyHudSwapFrame(now);
  }

  // Whether `target` is one of the dialogs under `dialog`: a completed gift closes two at once.
  function openedOver(dialog, target) {
    for (let under = dialog?.parentDialog; under; under = under.parentDialog) if (under === target) return true;
    return false;
  }

  function createDrawer(previous, key, top, dialog = false) {
    const { left, right, bottom } = layout.inset;
    const available = frame.width - left - right;
    // Page drawers and dialogs are at most 512px wide. Landscape docks them on the left and slides
    // them in from the left edge; portrait centers them and slides them up from the bottom.
    const side = frame.width > frame.height;
    const margin = side ? 0 : Math.max(0, Math.round((available - 560) * 0.12), Math.ceil((available - 512) / 2));
    const x = left + margin;
    const width = side ? Math.min(512, available) : available - 2 * margin;
    const distance = side ? x + width : frame.height - top;
    // Docked on the left, the panel runs past the screen edge: its left corners stay off screen.
    const edge = side ? -12 : x;
    // The drawer's own area takes the taps there; outside it the map stays usable. The guard sits
    // at the final position, so a tap in the drawer's area never reaches the map while it slides.
    const guard = root.addChild(new Container({ label: dialog ? 'dialog-drawer-guard' : 'page-drawer-guard' }));
    guard.eventMode = 'static';
    guard.hitArea = new Rectangle(Math.max(0, edge), top, x + width - Math.max(0, edge), frame.height - top);
    const layer = root.addChild(new Container({ label: dialog ? 'dialog-drawer' : 'page-drawer' }));
    const fill = dialog ? palette.card : palette.paper;
    panel(layer, edge, top, x + width - edge, frame.height - top + 12, fill, palette.border, 12);
    const header = 58;
    // The ×, also kept covered while the last drawer slides out (mountLeavingDrawers).
    const close = new Rectangle(x + width - 54, top + (header - 48) / 2, 48, 48);
    const bodyTop = top + header;
    const bodyHeight = Math.max(1, frame.height - bottom - bodyTop - 6);
    const same = previous?.key === key;
    const returning = dialog && openedOver(previous?.key, key);
    // A page opened from, or returned to from, another page replaces the open drawer in place.
    const kept = same || (!dialog && Boolean(previous));
    return { key, guard, layer, x, edge, top, width, distance, side, header, close, bodyTop, bodyHeight, dialog,
      started: kept ? previous.started : undefined, settled: kept ? previous.settled : returning,
      offset: kept ? previous.offset : returning ? 0 : distance };
  }

  function drawerMoving() {
    return Boolean((dialogDrawer && !dialogDrawer.settled) || (pageDrawer && !pageDrawer.settled));
  }

  // Takes a drawer's layer out of the coming rebuild, inert and at its current offset.
  function detachDrawer(drawer) {
    drawer.layer.removeFromParent();
    drawer.layer.eventMode = 'none';
    drawer.layer.interactiveChildren = false;
  }

  // A drawer that closes slides back out the way it came. Its layer survives the rebuild that
  // dropped it, inert, until it is off screen.
  function retireDrawer(drawer, stays) {
    if (!drawer || stays || drawer.layer.destroyed) return;
    detachDrawer(drawer);
    // A closing dialog slides out over whatever it leaves behind; a closing page under a dialog
    // that opens at the same time stays below that dialog.
    leavingDrawers.push({ layer: drawer.layer, side: drawer.side, distance: drawer.distance,
      from: drawer.settled ? 0 : drawer.offset ?? drawer.distance, started: undefined, above: drawer.dialog,
      close: drawer.close, closeGuard: undefined });
  }

  // A dialog opened over the shown one slides in above it: the shown one keeps its drawn layer,
  // through rebuilds too, until the new one has settled. Any other change of dialog drops it.
  function keepCoveredDrawer(hasWorld) {
    const opening = Boolean(hasWorld && modal && dialogDrawer && modal.parentDialog === dialogDrawer.key);
    if (opening || !hasWorld || coveredDrawer?.over !== modal) dropCoveredDrawer();
    if (opening && !dialogDrawer.layer.destroyed) {
      detachDrawer(dialogDrawer);
      coveredDrawer = { layer: dialogDrawer.layer, over: modal };
    } else coveredDrawer?.layer.removeFromParent();
  }

  function mountCoveredDrawer() {
    if (!coveredDrawer) return;
    if (dialogDrawer?.key !== coveredDrawer.over || dialogDrawer.settled) dropCoveredDrawer();
    else root.addChildAt(coveredDrawer.layer, root.getChildIndex(dialogDrawer.guard));
  }

  function dropCoveredDrawer() {
    const layer = coveredDrawer?.layer;
    coveredDrawer = undefined;
    if (!layer || layer.destroyed) return;
    layer.destroy({ children: true });
    markDirty();
  }

  function mountLeavingDrawers() {
    for (const leaving of leavingDrawers) {
      if (leaving.above) { root.addChild(leaving.layer); continue; }
      const anchor = [coveredDrawer?.layer, dialogDrawer?.guard, dialogDrawer?.layer].find((node) => node?.parent === root);
      if (anchor) root.addChildAt(leaving.layer, root.getChildIndex(anchor));
      else root.addChild(leaving.layer);
    }
    // Back on the bare map or room, the place of the × still takes taps until its drawer is off screen,
    // so a repeated tap on it reaches neither the scene nor its buttons.
    if (pageDrawer || dialogDrawer || activeEntertainment()) return;
    for (const leaving of leavingDrawers) {
      const guard = root.addChild(new Container({ label: 'drawer-close-guard' }));
      guard.eventMode = 'static';
      guard.hitArea = leaving.close;
      leaving.closeGuard = guard;
    }
  }

  function destroyLeavingDrawer({ layer, closeGuard }) {
    if (!layer.destroyed) layer.destroy({ children: true });
    if (closeGuard && !closeGuard.destroyed) closeGuard.destroy();
  }

  function positionLeavingDrawers(now, visible) {
    if (!leavingDrawers.length) return;
    for (const leaving of leavingDrawers.slice()) {
      if (visible) leaving.started ??= now;
      const progress = !visible ? 1 : clamp((now - leaving.started) / 200, 0, 1);
      const offset = Math.round(leaving.from + (leaving.distance - leaving.from) * progress ** 3);
      if (leaving.side) leaving.layer.x = -offset;
      else leaving.layer.y = offset;
      if (progress < 1) continue;
      leavingDrawers.splice(leavingDrawers.indexOf(leaving), 1);
      destroyLeavingDrawer(leaving);
    }
    markDirty();
  }

  // Inside a layer kept from an earlier build: a drawer sliding out, or the dialog under one sliding in.
  function insideKeptDrawer(node) {
    if (!node || node.destroyed) return false;
    for (let parent = node.parent; parent; parent = parent.parent) {
      if (parent === coveredDrawer?.layer || leavingDrawers.some((leaving) => leaving.layer === parent)) return true;
    }
    return false;
  }

  function dropLeavingDrawers() {
    for (const leaving of leavingDrawers.splice(0)) destroyLeavingDrawer(leaving);
  }

  // All measurements, scroll bounds and guide targets use the final position. Only the outer
  // container moves. Keep it inert until its contents and the frame-space hit tests coincide.
  function positionDrawer(drawer, now, visible) {
    if (!drawer || drawer.settled) return;
    if (visible) drawer.started ??= now;
    const progress = drawer.started === undefined ? 0 : clamp((now - drawer.started) / 240, 0, 1);
    const offset = Math.round(drawer.distance * (1 - progress) ** 3);
    if (drawer.side) drawer.layer.x = -offset;
    else drawer.layer.y = offset;
    drawer.offset = offset;
    drawer.settled = progress === 1;
    drawer.layer.eventMode = drawer.settled && (drawer !== pageDrawer || !modal) ? 'passive' : 'none';
    if (visible) markDirty();
  }

  function positionDrawers(now, visible) {
    if (!drawerMoving()) return;
    positionDrawer(pageDrawer, now, visible);
    positionDrawer(dialogDrawer, now, visible);
    // The opened dialog now hides the one under it completely.
    if (dialogDrawer?.settled) dropCoveredDrawer();
    const moving = drawerMoving();
    if (onboardingMount && !onboardingUnderModal) onboardingMount.layer.visible = !moving;
    if (!moving) {
      if (dialogDrawer) syncLinePreviews();
      if ((taskGuide && !taskGuideSpot) || (isHouseCourseLockedNow() && !houseCourseSpot)) requestRender();
    }
  }

  function topBar({ layer: parent, x, edge, top: y, width: w, header: height, close }, dialog?) {
    // Pages and dialogs share one header: green band, white title.
    const fill = palette.green;
    // The header band starts at the panel's own left edge (off screen when docked on the left).
    const bandX = edge + 1;
    const bandWidth = x + w - 1 - bandX;
    panel(parent, bandX, y + 1, bandWidth, height - 1, fill, null, 11);
    panel(parent, bandX, y + height - 12, bandWidth, 12, fill, null, 0);
    parent.addChild(inkGraphics().rect(bandX, y + height - 1, bandWidth, 1).fill(palette.line));
    const titleRoom = Math.max(1, w - 112);
    const titleX = x + (w - titleRoom) / 2;
    const name = dialog ? (typeof dialog.title === 'function' ? dialog.title() : dialog.title) : pageLabel(current);
    // One line; a name wider than the room shrinks (single-line rule).
    const title = textNode(parent, name, titleX, y, titleRoom, {
      size: Math.min(30, 25 * scale()), align: 'center', weight: '850', wrap: false,
      color: palette.cream,
    });
    title.y = y + (height - title.height) / 2;
    // × closes this page or dialog onto what lies under it. ‹ shows only for earlier steps inside it
    // (the catalog's item trail, a dialog's canStepBack) and goes back one step.
    // A production page entered from the map or 「全部产线」 has the house at the left: it returns to
    // that dialog, or closes the page and opens the dialog over the map.
    // A dialog's `closeGuide` (ui.dialog option) marks its ×.
    const closeGuide = dialog?.closeGuide;
    if (!dialog && lineHomeShown()) {
      buttonAt(parent, x + 6, y + (height - 48) / 2, 48, 48, t('production.overview.title'),
        hasParentDrawer() ? backToParentDrawer : () => { void replaceWithMapAction(openLineOverview); }, { iconOnly: 'line-home' });
    } else if (dialog ? dialog.canStepBack?.() : canStepBack()) {
      buttonAt(parent, x + 6, y + (height - 48) / 2, 48, 48, t('common.back'),
        dialog ? closeDialog : backToParentDrawer, { iconOnly: 'chevron-left' });
    }
    buttonAt(parent, close.x, close.y, close.width, close.height, t('common.close'),
      dialog ? closeDialogDrawer : closePageDrawer, { iconOnly: 'close', ...(closeGuide && { guide: closeGuide }) });
    if (developmentToolsEnabled && current === '设置' && world && !waiting && !status?.busy && !modal && !pendingModal) {
      const titleHit = inkGraphics();
      parent.addChild(titleHit);
      titleHit.label = 'development-settings-title';
      const hitWidth = Math.max(48, title.width + 8);
      titleHit.eventMode = 'static';
      titleHit.hitArea = new Rectangle(title.x + (title.width - hitWidth) / 2, y + 5, hitWidth, 49);
      titleHit.on('pointertap', handleDevelopmentTitleTap);
      developmentTitleTarget = titleHit;
    }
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
        const drawer = dialogDrawer ?? pageDrawer;
        const width = (drawer?.width ?? frame.width) - 28;
        const top = drawer?.bodyTop ?? layout.inset.top + 69;
        layer.x = drawer?.x ?? 0;
        const size = 15 * Math.min(1.45, scale());
        const bubble = textNode(layer, source.message, 23, top, width - 66,
          { size, color: palette.cream, align: 'center' });
        const contentHeight = bubble.height;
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
    // Centered floats hold fully opaque for 1000 ms, then fade over 500 ms. In-scene spot floats
    // and floats above the press fade while rising immediately; touch ones stay a bit longer than
    // mouse ones. Placement is fixed on the first frame, before which the float has not ended.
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
    if (floating.placement === 'spot') {
      const safeLeft = (layout?.inset.left ?? 0) + 12;
      const safeRight = Math.max(safeLeft + 1, frame.width - (layout?.inset.right ?? 0) - 12);
      const safeTop = (layout?.inset.top ?? 0) + 60;
      const safeBottom = Math.max(safeTop + 1, frame.height - (layout?.inset.bottom ?? 0) - 20);
      const inSafe = Boolean(floating.at && floating.at.x >= safeLeft && floating.at.x <= safeRight &&
        floating.at.y >= safeTop && floating.at.y <= safeBottom);
      const anchor = inSafe ? floating.at : { x: (safeLeft + safeRight) / 2, y: (safeTop + safeBottom) / 2 };
      const elapsed = Math.min(1, age / floatDuration(floating));
      const minStartY = Math.min(safeTop + rise, Math.max(safeTop, safeBottom - floatNode.textHeight));
      const maxStartY = Math.max(minStartY, safeBottom - floatNode.textHeight);
      const startY = clamp(anchor.y - floatNode.textHeight / 2, minStartY, maxStartY);
      const y = Math.max(safeTop - 8, startY - elapsed * rise);
      const x = clamp(anchor.x - w / 2, 10, Math.max(10, frame.width - w - 10));
      floatNode.layer.position.set(x + floatNode.shift, y);
      floatNode.layer.alpha = 1 - elapsed;
    } else if (floating.placement === 'press') {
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
    if (!layout || building || coveringHarbor()) return;
    // Returning from a confirmation keeps the same page. Its placement may already
    // have ended, so draw that change without waiting for a route restoration.
    if (bareEstatePage() && navigation?.returning && !confirmEntry) return;
    if (treeGesture || (pressedPointer !== null && !sliderDrag)) {
      needsRender = true;
      markDirty();
      syncLinePreviews();
      return;
    }
    needsRender = false;
    // An open confirmation reads prices, balances and vanished orders again with every rebuild.
    centerConfirm.sync();
    building = true;
    markDirty();
    // A throwing page must not leave `building` set, or every later redraw would be skipped.
    try {
      frameWork('ui-redraw', build);
      syncLinePreviews();
      for (const [key, view] of liveLinePreviews) {
        if (view.slot) continue;
        // A closing drawer, or a dialog another one slides in over, keeps its 3D previews in place.
        // Destroying its layer at the end of the slide destroys the slot's art, which releases the preview.
        if (insideKeptDrawer(view.last?.art)) {
          view.slot = view.last;
          view.slot.art.addChild(view.holder);
        } else releaseLinePreview(key);
      }
    }
    catch (error) { destroyEstateArea(); throw error; }
    finally { building = false; }
    drawn = { layout, world, status, epoch: progressTiming?.epoch,
      viewKey: world && !status?.busy ? drawnViewKey(world) : undefined };
    if (pendingModal) {
      const next = pendingModal;
      pendingModal = undefined;
      activateDialog(next);
      recordRoute();
      requestRender();
    } else rememberContext();
    // A drawer kept during a slide still shows its images; trim on a later rebuild.
    if (!leavingDrawers.length && !coveredDrawer) trimImages();
    flushDeferredOffline();
    consumePendingHouseRoute();
    for (const page of entertainmentPages) page.consumePendingRoute();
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
    return Object.fromEntries(mapManagerIds.map((role) => [role, managerStatus(world, role)?.gender]));
  }

  // Every value the estate map and its HUD read from `world` (build's home branch). Production
  // completions change inventory and statistics but none of these, so they keep the drawn map.
  function homeViewKey(world) {
    return {
      activeHouseId: activeHouse?.instanceId ?? null,
      activeMahjong: Boolean(mahjongPage.active),
      activeBoardGame: Boolean(boardGamePage.active),
      activeGamesKey: collectActiveGames(world).map((g) => g.kind).join(','),
      estateMounted: Boolean(estateMap),
      pendingLines: world.pendingLines?.length ?? 0,
      waiting: Boolean(waiting),
      coins: world.coins,
      capsules: world.capsules ?? 0n,
      decorationShells: world.decorationShells,
      researchReady: !waiting && cachedResearchReadyTabs(world).size > 0,
      claims: Object.keys(managerPages).filter((page) => pageHasManagerReturn(world, page)),
      // The build menu is a dialog, so its manager contributes to the operations indicator outside managerPages.
      constructionClaim: Boolean(managerStatus(world, 'construction')?.claim),
      ordersReady: hasDeliverableOrder(world),
      merchantReady: merchantEntryIndicator(world),
      merchantCart: merchantCartWaiting(world),
      commerceAlert: hasCommerceRestockAlert(world),
      locale: getLocale(),
      managerGenders: estateManagerGenders(world),
      roofColorOpen: Boolean(houseRoofColorDraft),
      roofColorValid: houseRoofColorDraft ? Boolean(getHouseInterior(world, houseRoofColorDraft.instanceId)) : false,
      houseCourseLock: isHouseCourseLockedNow(),
      houseCourseStep: activeHouseCourseStep(world)?.id ?? null,
      manorProfileKey: `${world.manorProfile?.completed ? 1 : 0}:${world.manorProfile?.ownerName ?? ''}:${world.manorProfile?.estateName ?? ''}:${world.manorProfile?.appearance ? manorAppearanceKey(world.manorProfile.appearance) : ''}`,
    };
  }

  // Pages whose body reads few world values: all of them, by page.
  const pageBodyReads = {
    图鉴: (world) => world.unlocked,
    成就: (world) => achievementsViewKey(world, locals['成就']),
    设置: (world) => world.settings,
  };

  // Every value the shown page reads from `world`, for the bare map and the pages of `pageBodyReads`: the
  // map and HUD behind the drawer, the manager banner (manager-page.ts renderManager) and the page body.
  function drawnViewKey(world) {
    if (current === homePage) return homeViewKey(world);
    if (!Object.hasOwn(pageBodyReads, current)) return undefined;
    const role = onDutyRole(managerPages[current]);
    const { gender, claim } = managerStatus(world, role);
    return {
      map: homeViewKey(world), role, gender, claim,
      tutorial: managerTutorial(world, current, { role, gender }),
      body: pageBodyReads[current](world),
    };
  }

  // Whether nothing shown reads more of `world` than drawnViewKey: dialogs and the menu do, and on a page
  // so do guides, tellings and a running action.
  function onlyViewKeyRead() {
    if (modal || pendingModal || navigationMenu) return false;
    return current === homePage || !(waiting || intro || taskTalk || taskGuide || lesson || guideClosing ||
      pendingHelp || pendingPageGuide || houseCoursePraisePending || isHouseCourseLockedNow() || onboardingShown());
  }

  // What the shown page and dialog draw once from the clock instead of following it frame by frame: they
  // are built again when it changes. A new text or button state of this kind is added here in the same change.
  function clockDrawnKey(world) {
    const { orders } = world;
    const showsRush = Boolean(modal) || current === '订单中心' || current === '行脚商';
    const workshop = current === '料坊' ? 'I' : current === '工房' ? 'P' : undefined;
    return {
      // Rush prices, and the task line telling the minutes until the next order (manager-help.ts orderWaiting).
      nextOrder: showsRush || !orders.active.length ? minutesUntil(world, orders.nextAttemptMs) : null,
      challengeHold: showsRush ? minutesUntil(world, orders.challengeHoldUntilMs) : null,
      caravan: showsRush ? minutesUntil(world, world.expedition?.active?.endMs) : null,
      shops: current === '商业' ? shopRemainingTexts(world, shopKinds) : null,
      dialogShop: modal?.shopKind ? shopRemainingTexts(world, [modal.shopKind]) : null,
      capsuleUsable: workshop ? workshopCapsuleUsable(world, workshop) : null,
      // Compact order cards have no buttons; an order's detail dialog does.
      orderPlans: current === '订单中心' && (modal || world.settings?.cardZoom?.orders !== 1) ? orderPlanBlocks(world) : null,
    };
  }

  function releasePerformanceHud() {
    performanceHud?.destroy();
    performanceHud = undefined;
  }

  function syncPerformanceHud(menu, left, bottomInset) {
    if (!performanceMonitorEnabled()) {
      releasePerformanceHud();
      return;
    }
    if (!menu || !estateMap) return;
    const hud = performanceHud ??= harborMountFn.createPerformanceHud({ app, panel, textNode, markDirty });
    hud.layout(menu.right, menu.y, Math.max(1, menu.right - left),
      Math.max(1, frame.height - bottomInset - 8 - menu.y));
    return hud.layer;
  }

  function build() {
    const { x, y, width, height, scale: zoom, inset } = layout;
    frame.width = width / zoom;
    frame.height = height / zoom;
    root.position.set(x, y);
    root.scale.set(zoom);
    for (const top of [onboardingTopLayer, confirmGuideLayer]) {
      top.position.set(x, y);
      top.scale.set(zoom);
    }
    root.eventMode = offlineOpening || harborOpening || centerModalActive() ? 'none' : 'static';
    root.hitArea = new Rectangle(0, 0, frame.width, frame.height);
    // An open drop-down belongs to the page or dialog it opened on: a page change, a dialog, the
    // menu or a telling closes it.
    if (selectPopup && (selectPopup.owner !== (modal ?? locals[current]) || pendingModal || navigationMenu ||
        taskTalk || intro || !world || status?.busy)) selectPopup = undefined;
    clip.clear().rect(x, y, width, height).fill(0xffffff);
    capsuleOfferDrawn = false;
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
    lineObservers.length = 0;
    occupiedRects.length = 0;
    for (const view of liveLinePreviews.values()) {
      view.last = view.slot;
      view.slot = undefined;
      view.holder.removeFromParent();
    }
    modalCover = undefined;
    imagesInUse = new Set();
    const isHome = current === homePage;
    const hasWorld = world && (!status?.busy || Boolean(offlineOpening));
    const estateGeometry = { width: frame.width, height: frame.height, insetTop: inset.top, renderScale: zoom };
    if (!world || (!hasWorld && retainedEstate && !sameState(retainedEstate.geometry, estateGeometry))) {
      destroyEstateArea();
    } else if (retainedEstate) {
      // Keep the retained body and its mask out of the page's normal teardown.
      retainedEstate.body.removeFromParent();
      retainedEstate.mask.removeFromParent();
      if (!hasWorld) {
        closeHouse(true);
        estateMap?.suspend();
        estateMap = undefined;
      }
    }
    if (!hasWorld) {
      closeHouseRoofColor(false);
      closeHouse(true);
      for (const page of entertainmentPages) page.close(true, false);
      sharedHost?.hideCanvas();
    }
    if (activeHouse) activeHouse.layer.removeFromParent();
    activeEntertainment()?.layer.removeFromParent();
    // A page drawer stays while a page is shown; a dialog stays unless it closes or returns to one under it.
    retireDrawer(pageDrawer, Boolean(hasWorld && !isHome && !activeHouse && !activeEntertainment()));
    retireDrawer(dialogDrawer, Boolean(modal && hasWorld && !openedOver(dialogDrawer?.key, modal)));
    keepCoveredDrawer(hasWorld);
    for (const leaving of leavingDrawers) leaving.layer.removeFromParent();
    rewardNotice.layer.removeFromParent();
    performanceHud?.layer.removeFromParent();
    for (const child of root.removeChildren()) child.destroy({ children: true });
    clearOnboardingTopLayer();
    hudSwapNodes = undefined;
    controls = [];
    houseCourseControls = undefined;
    guideTrees = [];
    scrollTarget = undefined;
    if (developmentToolsEnabled) developmentTitleTarget = undefined;
    let placedHouse;
    if (activeHouse) {
      placedHouse = hasWorld
        ? world.decorations?.find((d) => d.instanceId === activeHouse.instanceId && d.kind === activeHouse.kind)
        : null;
      if (!placedHouse) {
        closeHouse(!hasWorld);
        if (hasWorld) recordRoute(true);
      }
    }
    for (const page of entertainmentPages) {
      if (!page.active || (hasWorld && world.decorations?.some((d) => d.kind === page.kind))) continue;
      page.close(!hasWorld, false);
      if (hasWorld) recordRoute(true);
    }
    if (!hasWorld) drawStatusBackdrop();
    const left = inset.left + 8;
    const w = Math.max(80, frame.width - left - inset.right - 8);
    if (!hasWorld) resetManagerSpeech();
    if (navigationMenu && (!hasWorld || waiting)) {
      navigationMenu = undefined;
      focusIndex = -1;
    }
    const hasClaimableReturn = Boolean(hasWorld &&
      managerIds.some((role) => managerStatus(world, role)?.claim));
    let menu;
    const readyTabs = hasWorld && !waiting ? cachedResearchReadyTabs(world) : noResearchReadyTabs;
    const bottom = estateBottom();
    const pendingHouseExists = pendingHouseRoute != null && hasWorld && !status?.busy &&
      !needsProfileSetup() && world.introPending !== true && !intro &&
      Boolean(world.decorations?.some((d) => d.instanceId === pendingHouseRoute && isHouseKind(d.kind)));
    if (pendingHouseRoute != null && hasWorld && !status?.busy && !needsProfileSetup() && world.introPending !== true &&
        !intro && current === homePage && !activeHouse && !pendingHouseExists) {
      pendingHouseRoute = undefined;
      recordRoute(true);
    }
    for (const page of entertainmentPages) {
      if (page.pendingRoute && hasWorld && !status?.busy && !needsProfileSetup() && world.introPending !== true &&
          !intro && current === homePage && !page.active && !world.decorations?.some((d) => d.kind === page.kind)) {
        page.pendingRoute = false;
        recordRoute(true);
      }
    }
    const directHouse = hasWorld && !activeHouse ? directHouseTarget(world) : null;
    // House routes received during an opening are consumed after it closes.
    const settlingHouseRoute = status?.busy && pendingHouseRoute != null && estateMap?.suspendedForInterior;
    const stayInHouse = Boolean(activeHouse || (!harborReturn &&
      (directHouse || settlingHouseRoute || houseOpeningTarget != null)));
    const stayInEntertainment = entertainmentPages.some((page) => page.active || (!harborReturn &&
      ((hasWorld && page.directTarget(world)) ||
        (status?.busy && page.pendingRoute && estateMap?.suspendedForInterior) || page.opening)));
    const entertainment = activeEntertainment();
    if (hasWorld && entertainment) {
      resetHudSwap();
      root.addChild(entertainment.layer);
      entertainment.controller.resize({ width: frame.width, height: frame.height, inset });
      entertainment.controller.sync(world);
    } else if (hasWorld && activeHouse) {
      resetHudSwap();
      for (const id of managerWishes('robot') ?? []) {
        const url = wishIconUrl(id);
        if (textures.has(url)) touchImage(url, 'icon');
      }
      const host = ensureSharedHost();
      host.mountCanvas(app.canvas);
      host.placeCanvas(layout);
      root.addChild(activeHouse.layer);
      activeHouse.controller.resize({ width: frame.width, height: frame.height, inset });
      activeHouse.controller.sync(world, placedHouse.turn);
    } else if (hasWorld) {
      if (stayInEntertainment) {
        resetHudSwap();
        sharedHost?.hideCanvas();
        panel(root, 0, 0, frame.width, frame.height, 0x160f09, null, 0);
      } else if (stayInHouse) {
        resetHudSwap();
        const host = ensureSharedHost();
        host.mountCanvas(app.canvas);
        host.placeCanvas(layout);
      } else {
        const suspended = estateMap ?? retainedEstate?.map;
        if (suspended?.suspendedForInterior) beginHarborReturn(suspended);
        else backgroundedInHouse = false;
        if (coveringHarbor()) {
          resetHudSwap();
          return;
        }
        const hud = new Container();
        menu = homeHud(hud, inset);
        if (harborMountFn) {
          estateArea(root, estateGeometry, readyTabs.size > 0, hasClaimableReturn);
        } else {
          panel(root, 0, 0, frame.width, frame.height, palette.paper, null, 0);
          requestHarborLoad();
        }
        const hasManorProfile = world.manorProfile?.completed === true;
        const showManorHud = hasManorProfile && isHome && !modal && !pendingModal && !estateMap?.edit && !activeHouse && !activeEntertainment();
        const targetMode: 'manor' | 'balances' = showManorHud ? 'manor' : 'balances';
        const swapNow = performance.now();
        if (hudDisplayMode === undefined) {
          hudDisplayMode = targetMode;
          hudSwap = undefined;
        } else if (hudDisplayMode !== targetMode) {
          if (hudSwap && hudSwap.from === targetMode) {
            const prevT = clamp(Math.max(0, swapNow - hudSwap.startedAt) / HUD_SWAP_MS, 0, 1);
            const startedAt = swapNow - (1 - prevT) * HUD_SWAP_MS;
            hudSwap = swapNow - startedAt < HUD_SWAP_MS
              ? { from: hudDisplayMode, to: targetMode, startedAt }
              : undefined;
          } else {
            hudSwap = { from: hudDisplayMode, to: targetMode, startedAt: swapNow };
          }
          hudDisplayMode = targetMode;
        } else if (hudSwap && swapNow - hudSwap.startedAt >= HUD_SWAP_MS) {
          hudSwap = undefined;
        }
        if (targetMode === 'balances') hudBalancesShowShells = balancesShowShells();

        if (hudSwap) {
          const slidePx = Math.min(20, Math.max(12, Math.round(frame.width * 0.05)));
          const outWrap = new Container({ label: 'hud-swap-out' });
          outWrap.eventMode = 'none';
          outWrap.interactiveChildren = false;
          const inWrap = new Container({ label: 'hud-swap-in' });
          hud.addChild(outWrap, inWrap);
          if (hudSwap.from === 'manor') drawManorInfoBlock(outWrap, world, left, inset.top, menu, false);
          else homeBalances(outWrap, world, left, menu, hudBalancesShowShells);
          if (hudSwap.to === 'manor') drawManorInfoBlock(inWrap, world, left, inset.top, menu, true);
          else homeBalances(inWrap, world, left, menu);
          hudSwapNodes = { outWrap, inWrap, from: hudSwap.from, slidePx };
          applyHudSwapFrame(swapNow);
        } else if (showManorHud) {
          drawManorInfoBlock(hud, world, left, inset.top, menu);
        } else {
          homeBalances(hud, world, left, menu);
        }
        root.addChild(hud);
        occupiedRects.push({ x: left, y: inset.top, width: w, height: 48 });
        if (!isHome || modal) controls = menu.control ? [menu.control] : [];
      }
    } else {
      resetHudSwap();
    }
    const performanceLayer = syncPerformanceHud(menu, left, inset.bottom);
    // Keep the settings switch readable even when the drawer uses the full width.
    if (performanceLayer && current === '设置') root.addChild(performanceLayer);
    if (hasWorld && isHome && !activeHouse && !activeEntertainment() && estateMap) {
      if (houseRoofColorDraft && !getHouseInterior(world, houseRoofColorDraft.instanceId)) {
        closeHouseRoofColor(false);
      }
      const roofColorOpen = Boolean(houseRoofColorDraft && !estateMap.edit && !intro && !taskTalk &&
        !lesson && !onboardingShown() && !modal && !pendingModal && !navigationMenu);
      const mapGuideNeedsBuild = Boolean(taskGuide && taskGuide.page === homePage && !taskGuide.placing);
      if (!estateMap.edit && !roofColorOpen && !intro && !taskTalk && !lesson && (!onboardingShown() || mapGuideNeedsBuild) && !modal && !pendingModal && !navigationMenu) {
        const bw = Math.min(132, w);
        const activeGames = collectActiveGames(world);
        const buttonsTop = bottom - (activeGames.length ? 165 : 110);
        occupiedRects.push({ x: left + w - bw, y: buttonsTop, width: bw, height: bottom - 7 - buttonsTop });
        if (activeGames.length === 1) {
          const only = activeGames[0];
          buttonAt(root, left + w - bw, bottom - 165, bw, 48, only.shortLabel, () => {
            only.open();
          }, { icon: only.icon, leadingIconSize: 34, tone: 'gold', compactLabel: true, labelSize: 17 });
        } else if (activeGames.length >= 2) {
          buttonAt(root, left + w - bw, bottom - 165, bw, 48, t('harbor.activeGamesEntry'), () => {
            activeGamesModal.show(collectActiveGames(world));
          }, { icon: 'entertainment-hub', leadingIconSize: 34, tone: 'gold', compactLabel: true, labelSize: 17 });
        }
        // 「产线」 above 「建造」 (same size, tone and gap as the build button's to the bottom edge):
        // opens 「全部产线」 over the map.
        buttonAt(root, left + w - bw, bottom - 110, bw, 48, t('harbor.linesEntry'), () => openLineOverview(),
          { icon: 'harbor-lines', leadingIconSize: 34, tone: 'gold', compactLabel: true, labelSize: 17 });
        buttonAt(root, left + w - bw, bottom - 55, bw, 48, t('harbor.build'), () => openBuildMenu(),
          { icon: 'harbor-build', leadingIconSize: 34, tone: 'gold', compactLabel: true, labelSize: 17, indicator: !!world.pendingLines?.length, guide: 'map.build' });
      }
      if (estateMap.edit && !modal && !pendingModal && !navigationMenu) drawPlacementPanel(estateMap, left, w);
      else if (roofColorOpen) drawHouseRoofColorPanel(left, w);
    }
    if (hasWorld && !isHome && !activeHouse && !activeEntertainment()) {
      pageDrawer = createDrawer(pageDrawer, current, menu.y);
      if (modal) pageDrawer.layer.eventMode = 'none';
      topBar(pageDrawer);
      const drawPage = current === '研究' ? (ui) => renderResearch(ui, readyTabs) : pages[current];
      const manager = managerPages[current];
      const draw = manager ? (ui) => {
        renderManager(ui, manager, readyTabs.has('品质'), current);
        drawPage(ui);
      } : drawPage;
      const { layer, x, width, bodyTop, bodyHeight } = pageDrawer;
      scrollArea(layer, x + 8, bodyTop, width - 16, bodyHeight, locals[current], draw, 8);
    } else pageDrawer = undefined;
    if (!hasWorld) drawStatusPage();

    // A map wish talk (or house robot wish talk) stays shown under the gift dialog it opened:
    // drawn before the dialog; the talk takes no taps and the scene stays blocked while it is
    // shown, so the dialog's controls replace the talk's.
    onboardingUnderModal = Boolean(modal && hasWorld && isHome && (!activeHouse || taskTalk?.houseRobot) && taskTalk?.wish && taskTalk.page === homePage);
    if (onboardingUnderModal) {
      onboardingMount = undefined;
      drawOnboarding();
      onboardingUnderModal = Boolean(onboardingMount);
      if (onboardingUnderModal) onboardingMount.layer.eventMode = 'none';
    }
    if (modal && hasWorld) {
      controls = menu?.control ? [menu.control] : [];
      guideTrees = [];
      const dialogTop = activeHouse ? inset.top + 54 : (menu?.y ?? inset.top + 54);
      // No shade: outside the dialog the map or house interior stays usable (its own guard takes the taps inside).
      dialogDrawer = createDrawer(dialogDrawer, modal, dialogTop, true);
      topBar(dialogDrawer, modal);
      const { layer, x, width, bodyTop, bodyHeight } = dialogDrawer;
      modalCover = { left: x, top: dialogTop, right: x + width, bottom: frame.height };
      const bannerDialog = managerBannerDialog();
      const showBanner = bannerDialog === modal;
      const renderDialogBanner = (ui) => {
        if (bannerDialog.shopKind) {
          renderShopManager(ui, bannerDialog.shopKind);
          return;
        }
        if (bannerDialog.lineBanner) {
          renderLineOverviewBanner(ui, bannerDialog.lineBanner);
          return;
        }
        if (bannerDialog.saveBanner) {
          renderSaveManager(ui, cloudView);
          return;
        }
        const page = productionPages[bannerDialog.lineDetailKind];
        renderManager(ui, managerPages[page], readyTabs.has('品质'), page, bannerDialog.lineDetailIndex);
      };
      // The page under the dialog has drawn its own banner by now; its queue holds still while the dialog speaks.
      const pageSpeech = managerSpeech;
      const holdPageSpeech = () => { if (pageSpeech && pageSpeech !== managerSpeech) pageSpeech.pause(); };
      if (bannerDialog && !showBanner) {
        // Only the top dialog is laid out. Keep the owner's speech and profile expressions
        // advancing without building hidden controls or another drawer.
        const hidden = {
          w: world, local: bannerDialog, nightShift,
          managerBanner(config) {
            const speech = bannerSpeech(bannerDialog, config);
            managerSpeech = speech;
            managerSpeechMount = {
              inCard: false, visible: () => bannerDialog.managerBubbleVisible,
              startLine: () => updateManagerPortraits(speech), reveal() {},
            };
          },
        };
        if (bannerDialog.buildMenu) renderBuildManager(hidden);
        else renderDialogBanner(hidden);
        holdPageSpeech();
      }
      // The build menu resolves the active tab before drawing its own banner.
      const draw = showBanner && !bannerDialog.buildMenu ? (ui) => {
        renderDialogBanner(ui);
        holdPageSpeech();
        modal.draw(ui);
      } : modal.draw;
      const topPadding = showBanner ? 0 : 8;
      scrollArea(layer, x + 12, bodyTop + topPadding, width - 24, Math.max(1, bodyHeight - topPadding - 4), modal, draw,
        showBanner ? 12 : 10, { captureFooter: true, backdrop: palette.card });
    } else dialogDrawer = undefined;
    mountCoveredDrawer();
    mountLeavingDrawers();
    if (!onboardingUnderModal) {
      onboardingMount = undefined;
      if (hasWorld && !activeEntertainment() && (!activeHouse || taskTalk?.houseRobot || taskTalk?.houseCourse || isHouseCourseLockedNow() || houseCoursePraisePending)) drawOnboarding();
    }
    positionDrawers(performance.now(), false);
    positionLeavingDrawers(performance.now(), Boolean(hasWorld && !document.hidden));
    if (performanceLayer && current !== '设置') root.addChild(performanceLayer);
    feedbackLayer = new Container();
    feedbackLayer.eventMode = 'passive';
    root.addChild(feedbackLayer);
    rewardNotice.resize(frame, inset);
    for (const { icon } of rewardNotice.items) {
      if (!drawnIcons[icon]) touchImage(assetUrl(imageAssetPath(icon)), 'icon');
    }
    const confirmIcon = centerConfirm.icon && imageAssetPath(centerConfirm.icon);
    if (confirmIcon) touchImage(assetUrl(confirmIcon), 'icon');
    drawFeedback();
    if (navigationMenu && menu && !activeHouse && !activeEntertainment()) drawNavigationMenu(root, menu, hasClaimableReturn);
    root.addChild(rewardNotice.layer);
  }

  // Scroll position and pressed button of the page drawn for one `status` object.
  let statusPage: { status: any; scroll: number; pressed?: boolean } | undefined;
  function statusPageState() {
    // Marking a choice as running keeps its place on the page.
    if (statusPage?.status !== status) {
      const scroll = statusPage?.status?.cloudChoice && status?.cloudChoice ? statusPage.scroll : 0;
      statusPage = { status, scroll };
    }
    return statusPage;
  }

  // The waiting picture of the opening screen, behind every status page.
  function drawStatusBackdrop() {
    panel(root, 0, 0, frame.width, frame.height, palette.dark, null, 0);
    const url = assetUrl(coverArt[orientationOf(frame)].path);
    touchImage(url, undefined);
    const texture = textures.get(url);
    if (texture && !texture.destroyed) mountImage(root, texture, 0, 0, frame.width, frame.height, true, false);
    else void loadOpeningImage(url, 'linear', false).then((loaded) => { if (loaded && !root.destroyed) requestRender(); });
  }

  // Every state without a running game: one centered card, shrunk when it is taller than the screen.
  // The two saves to choose from scroll instead, so their rows keep a readable size.
  function drawStatusPage() {
    const { inset } = layout;
    const margin = 12;
    const area = {
      left: inset.left + margin, top: inset.top + margin,
      width: Math.max(80, frame.width - inset.left - inset.right - margin * 2),
      height: Math.max(80, frame.height - inset.top - inset.bottom - margin * 2),
    };
    const title = status?.title ?? t('hud.recovery.preparing');
    const dialog = createCenterDialogFrame({
      parent: root, width: frame.width, height: frame.height, panel, textNode, palette, cardLabel: 'status-page',
    });
    const { card } = dialog;
    const choice = status?.cloudChoice;
    const hasBody = Boolean(choice || status?.message || status?.recoverable || status?.resume || status?.retry ||
      status?.replaceable || status?.unsupportedSave);
    if (!hasBody) {
      const label = textNode(card, title, 0, 0, Math.min(360, area.width) - 56, { size: 20, weight: '800', align: 'center' });
      const w = label.width + 56;
      const h = label.height + 36;
      label.position.set(28, 18);
      card.setChildIndex(panel(card, 0, 0, w, h, palette.card, palette.border, 14), 0);
      card.position.set(area.left + (area.width - w) / 2, area.top + (area.height - h) / 2);
      return;
    }
    const sideBySide = Boolean(choice) && area.width >= 560;
    const w = Math.min(sideBySide ? 760 : 420, area.width);
    const headerH = dialog.measureHeader(w, title);
    if (!choice) {
      const ui = layoutUI(card, 16, headerH + 16, w - 32, {}, area.height);
      renderStatusBody(ui);
      dialog.mount({ w, h: ui.bottom + 9, area, title, headerH });
      return;
    }
    const page = statusPageState();
    const body = root.addChild(new Container({ label: 'cloud-choice' }));
    const ui = layoutUI(body, 16, 14, w - 32, page, area.height);
    renderCloudChoice(ui, {
      choice, sideBySide,
      disabled: Boolean(choice.busy || page.pressed),
      pick: (side) => runStatusAction(page, () => choice.pick(side)),
    });
    const contentHeight = ui.bottom + 7;
    // The strip below the body keeps the rounded corners of the card free of content.
    const footH = 8;
    const viewHeight = Math.min(contentHeight, area.height - headerH - footH);
    dialog.mount({ w, h: headerH + viewHeight + footH, area, title, headerH });
    const top = card.y + headerH;
    body.x = card.x;
    body.mask = root.addChild(inkGraphics().rect(card.x, top, w, viewHeight).fill(0xffffff));
    setupScrollTarget(root, body, page, card.x, card.x + w - 4, top, viewHeight, contentHeight, undefined, []);
  }

  function renderStatusBody(ui) {
    const paragraph = (text) => {
      ui.text(text, { fontSize: 16, align: 'center' });
      ui.space(7);
    };
    if (status.message) paragraph(status.message);
    if (status.recoverable) {
      if (status.confirmRestore) {
        if (status.recovery) {
          const time = new Intl.DateTimeFormat(getLocale(), { dateStyle: 'medium', timeStyle: 'medium' })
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
    if (status.resume) {
      const page = statusPageState();
      const { resume } = status;
      ui.button(t('cloudSave.takenOver.resume'), () => runStatusAction(page, resume),
        { tone: 'gold', disabled: Boolean(page.pressed) });
    }
    if (status.retry) ui.button(t('hud.recovery.retry'), status.retry, { tone: 'gold' });
    const removing = Boolean(status.unsupportedSave);
    if (status.replaceable || removing) {
      if (status.confirmReplace) {
        ui.space(4);
        paragraph(removing ? t('hud.recovery.deleteWarning') : t('hud.recovery.replaceWarning'));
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

  // Runs a status page button once. It stays disabled until the page is replaced, or until the
  // returned promise settles without replacing it.
  function runStatusAction(page, run) {
    if (page.pressed) return;
    page.pressed = true;
    const release = () => {
      page.pressed = false;
      if (statusPage === page && !world) redraw();
    };
    try {
      const result = run();
      if (typeof result?.then === 'function') result.then(release, release);
    } catch (error) { release(); throw error; }
    redraw();
  }

  function beginDrag(event, thumb = false) {
    if (openingBlocked() || onboardingShown() || (drawerMoving() && !navigationMenu) ||
        !scrollTarget?.max || !event.isPrimary || event.button !== 0) return;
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
    if (offlineOpening || harborOpening || centerModalActive() || rewardNotice.active) return;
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
    if (openingBlocked() || centerModalActive() || rewardNotice.active) return;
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
  window.addEventListener('pointercancel', () => centerConfirm.releasePress());
  window.addEventListener('blur', () => {
    pressedPointer = null;
    treeGesture = false;
    coast = null;
    centerConfirm.releasePress();
    endPointer(undefined, true);
    if (needsRender) requestRender();
  });
  let scrollWheelEvent;
  root.on('wheel', (event) => {
    if (openingBlocked() || rewardNotice.active) return;
    if (onboardingShown() || (drawerMoving() && !navigationMenu)) {
      scrollWheelEvent = event.nativeEvent;
      return;
    }
    if (!scrollTarget) return;
    if (navigationMenu || pageDrawer || dialogDrawer) scrollWheelEvent = event.nativeEvent;
    const p = root.toLocal(event.global);
    if (p.x < scrollTarget.x || p.x > scrollTarget.right ||
        p.y < scrollTarget.y || p.y > scrollTarget.y + scrollTarget.height) return;
    coast = null;
    const unit = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? scrollTarget.height : 1;
    changeScroll(scrollTarget.state.scroll + event.deltaY * unit / layout.scale);
    scrollWheelEvent = event.nativeEvent;
  });
  // The gl-ui EventSystem handles wheel in a passive capture listener; cancel only the event it consumed.
  function preventScrollWheel(event) {
    if (event !== scrollWheelEvent && !centerModalActive() && !rewardNotice.active && !activeEntertainment()) return;
    scrollWheelEvent = undefined;
    event.preventDefault();
  }
  const wheelCanvas = app.canvas;
  const interruptHarborCover = () => {
    performanceHud?.reset();
    if (harborReturn) harborReturn = 'cover';
  };
  const restoreEstateOutput = () => {
    performanceHud?.reset();
    retainedEstate?.map?.invalidateLiveScenes();
  };
  wheelCanvas.addEventListener('webglcontextlost', interruptHarborCover);
  wheelCanvas.addEventListener('webglcontextrestored', restoreEstateOutput);
  wheelCanvas.addEventListener('wheel', preventScrollWheel, { passive: false });
  root.on('destroyed', () => {
    stopAssetRetry();
    stopCanvasReveal();
    resetHudSwap();
    rewardNotice.reset();
    stopCloudState?.();
    stopCloudIndicator?.();
    cloudIndicator?.dispose();
    centerInput.dispose();
    manorProfileModal.dispose();
    activeGamesModal.dispose();
    clearOnboardingTopLayer();
    for (const top of [onboardingTopLayer, confirmGuideLayer]) if (!top.destroyed) top.destroy({ children: true });
    clearManorAvatarCache();
    if (developmentToolsEnabled) {
      developmentPanelRequest = undefined;
      estateDevelopmentPanel?.destroy();
      estateDevelopmentPanel = undefined;
    }
    releasePerformanceHud();
    cancelHarborOpening(true);
    closeHouseRoofColor(false);
    closeHouse(true);
    for (const page of entertainmentPages) page.close(true, false);
    destroyEstateArea();
    resetHarborReturn();
    sharedHost?.hideCanvas();
    wheelCanvas.removeEventListener('webglcontextlost', interruptHarborCover);
    wheelCanvas.removeEventListener('wheel', preventScrollWheel);
    wheelCanvas.removeEventListener('webglcontextrestored', restoreEstateOutput);
    scrollWheelEvent = undefined;
  });

  // Window capture runs before the gl-ui EventSystem's canvas/document listeners and the canvas keydown handler.
  // Only activation-triggering input counts: mouse pointerdown, other pointerup, non-Escape keydown.
  function addPendingDirectLinkParents(event) {
    if (developmentToolsEnabled && estateDevelopmentPanel?.isOpen) return;
    if (offlineOpening || harborOpening || centerModalActive() || rewardNotice.active ||
        !directLinkParentsPending || event.target !== app.canvas) return;
    if (event.type === 'keydown' ? event.key === 'Escape'
      : (event.pointerType === 'mouse') !== (event.type === 'pointerdown')) return;
    const pending = directLinkParentsPending;
    directLinkParentsPending = undefined;
    if (navigation?.active === pending && !navigation.returning && pageParent) addDirectLinkParents();
  }
  for (const type of ['pointerdown', 'pointerup', 'keydown']) {
    window.addEventListener(type, addPendingDirectLinkParents, { capture: true });
  }

  // Consume the dismiss key before the map's window-capture shortcuts. Holding it
  // down must not close the next group or activate the control underneath.
  let rewardDismissKey;
  window.addEventListener('keydown', (event) => {
    if (!event.repeat) rewardDismissKey = undefined;
    if (centerInput.active) {
      event.stopImmediatePropagation();
      if (event.target === centerInput.inputElement) {
        centerInput.key(event);
      } else if (!event.altKey && !event.ctrlKey && !event.metaKey) {
        if (['Escape', 'Tab', 'Enter', ' '].includes(event.key)) event.preventDefault();
        centerInput.key(event);
      }
      return;
    }
    if (centerConfirm.active) {
      event.stopImmediatePropagation();
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (['Escape', 'Tab', 'Enter', ' '].includes(event.key)) event.preventDefault();
      // As on a page, a guide leaves its lit button to the pointer.
      if (guidedConfirm() && event.key !== 'Escape') return;
      centerConfirm.key(event);
      return;
    }
    if (manorProfileModal.active) {
      event.stopImmediatePropagation();
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (['Escape', 'Tab', 'Enter', ' '].includes(event.key)) event.preventDefault();
      if (intro?.stage === 'profileWelcome' && onboardingShown() && !openingBlocked()) {
        if (!event.repeat && (event.key === 'Enter' || event.key === ' ')) onboardingTap();
        return;
      }
      manorProfileModal.key(event);
      return;
    }
    if (activeGamesModal.active) {
      event.stopImmediatePropagation();
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (['Escape', 'Tab', 'Enter', ' ', 'ArrowUp', 'ArrowDown'].includes(event.key)) event.preventDefault();
      activeGamesModal.key(event);
      return;
    }
    if (!rewardNotice.active && !openingBlocked() && onboardingShown() &&
        (houseCourseSpot || taskTalk?.houseCourse || isHouseCourseLockedNow())) {
      event.stopImmediatePropagation();
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (['Escape', 'Tab', 'Enter', ' '].includes(event.key)) event.preventDefault();
      if (!event.repeat && (event.key === 'Enter' || event.key === ' ')) onboardingTap();
      return;
    }
    if (event.target !== app.canvas || openingBlocked() ||
        (!rewardNotice.active && event.key !== rewardDismissKey)) return;
    event.stopImmediatePropagation();
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (['Escape', 'Tab', 'Enter', ' '].includes(event.key)) event.preventDefault();
    if (!event.repeat && ['Enter', ' ', 'Escape'].includes(event.key)) {
      rewardDismissKey = event.key;
      rewardNotice.dismiss();
    }
  }, { capture: true });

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
    if (harborOpening) {
      event.preventDefault();
      if (event.key === 'Enter' || event.key === ' ') harborOpening.retryFailed();
      return;
    }
    if (openingScreen?.blocking) {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openingScreen.retryFailed(); }
      return;
    }
    if (drawerMoving() && !navigationMenu) {
      event.preventDefault();
      if (event.key === 'Escape' && !onboardingShown()) back();
      return;
    }
    if (onboardingShown()) {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onboardingTap(); }
      else if (event.key === 'Tab' || event.key === 'Escape') event.preventDefault();
      return;
    }
    // Escape first closes an open drop-down list, nothing else.
    if (event.key === 'Escape' && !navigationMenu && closeSelectPopup()) { event.preventDefault(); return; }
    if (!navigationMenu && modal?.onKeyDown?.(event)) { event.preventDefault(); return; }
    if (event.key === 'Escape' && !navigationMenu && !modal && !pendingModal && !estateMap?.edit &&
        houseRoofColorDraft) {
      event.preventDefault();
      if (!houseRoofColorDraft.submitting) closeHouseRoofColor();
      return;
    }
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
          changeScroll(y - Math.max(12, scrollTarget.height / 3, pinnedHeightAbove(scrollTarget, y)));
        }
      }
      redraw();
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      controls[activeFocus]?.run();
    } else if (controls[activeFocus]?.key?.(event.key)) event.preventDefault();
  });
  app.canvas.addEventListener('paste', (event) => {
    if (centerModalActive()) { event.preventDefault(); return; }
    if (openingBlocked()) return;
    // A telling over a dialog owns input like its keys: the dialog's entry stays as it was.
    if (onboardingShown() || navigationMenu || drawerMoving()) { event.preventDefault(); return; }
    if (modal?.onPaste?.(event)) { event.preventDefault(); return; }
    if (!modal?.onImportText || waiting) return;
    event.preventDefault();
    const text = event.clipboardData?.getData('text/plain');
    if (text) Promise.resolve(modal.onImportText(text)).catch(() => toast(t('hud.import.unreadableText')));
  });
  app.canvas.addEventListener('dragover', (event) => {
    if (centerModalActive() || offlineOpening || harborOpening || modal?.onImportText || modal?.onImportFile) event.preventDefault();
  });
  app.canvas.addEventListener('drop', async (event) => {
    if (centerModalActive() || offlineOpening || harborOpening || navigationMenu || drawerMoving() || onboardingShown()) { event.preventDefault(); return; }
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
  if (document.hidden) app.stop?.();
  function pauseHouseReturn() {
    if (activeHouse || activeEntertainment() || (!harborReturn && estateMap?.suspendedForInterior)) backgroundedInHouse = true;
    interruptHarborCover();
  }
  let releaseFlushTimer;
  function releaseHiddenResources() {
    mark('release-hidden-start');
    activeHouse?.controller.releaseBackgroundResources();
    activeEntertainment()?.controller.releaseBackgroundResources?.();
    harborMountFn?.releaseBackgroundResources?.();
    releaseIdleHousePreviews?.();
    app.renderer?.releaseIdleTextures?.();
    mark('release-hidden-end');
  }
  document.addEventListener?.('visibilitychange', () => {
    clearTimeout(releaseFlushTimer);
    markDirty();
    rewardNotice.pause();
    cloudIndicator?.pause();
    pauseManagerSpeech();
    onboardingMount?.pause();
    syncLinePreviews();
    // Browsers may suspend the ticker while hidden, so reset at the visibility
    // event as well as inactive ticks instead of counting any background gap.
    estateMap?.pauseAnimations();
    estateWeatherSession.pause();
    if (document.hidden) {
      // The background gap is no slow frame, and the page may not come back to write the log.
      endFrameWatch();
      pauseHouseReturn();
      app.stop?.();
      // A locked phone may freeze or kill the page within seconds, so nothing waits for 'freeze'.
      releaseHiddenResources();
      // The driver frees deleted memory at a later submission, and no frame provides one while hidden.
      releaseFlushTimer = setTimeout(releaseHiddenResources, 1000);
    } else {
      app.start?.();
      // A replacement world may have mounted a still-suspended scene while
      // hidden, without a freeze event (and thus without a resumeScene gate).
      if (sceneReady() && !activeHouse && !activeEntertainment() && !harborReturn && estateMap?.suspendedForInterior) requestRender();
    }
  });
  document.addEventListener?.('freeze', () => {
    pauseHouseReturn();
    if (!document.hidden) return;
    // A browser resume can leave the document hidden. Only the next visible
    // settlement may let the current scene rebuild its render targets.
    mark('scene-paused-by-freeze');
    sceneResumePending = true;
    releaseHiddenResources();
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
    releasePerformanceHud();
    centerConfirm.refresh();
    centerInput.refresh();
    manorProfileModal.refresh();
    activeGamesModal.refresh();
    cloudIndicator?.refresh();
    houseCourseTip = undefined;
    // A map chat line was picked in the old language; it closes instead of showing it.
    if (taskTalk?.mapChat) {
      taskTalk = undefined;
      if (activeHouse) {
        activeHouse.controller.setRobotTalking(false);
        activeHouse.controller.onDialogStateChange();
      }
    }
    redraw();
  });
  // The gl-ui EventSystem tracks drags that leave the canvas through document-level pointer moves.
  document.addEventListener?.('pointermove', markDirty, { passive: true, capture: true });
  app.ticker.add(() => {
    if (document.hidden) return;
    frameTick(performance.now());
    if (releaseHarborBuild && openingArtSettled()) releaseHarborBuild();
    if (notices || floating) drawFeedback();
    const now = performance.now();
    if (harborReturn === 'presented' && sceneReady() && world && !status?.busy &&
        !sharedHost?.contextLost && !navigation?.returning) {
      harborReturn = 'restoring';
      // Resolve geometry, language and map ownership now, never through a
      // callback capturing the map that was suspended before the resize.
      redraw();
    }
    if (harborReturn) syncHarborOpeningState();
    if (!openingScreen.complete) {
      // The first viewport's models finish loading first; a failed one is a failed opening
      // task, which keeps the screen up with its retry button.
      const expectingDirectHouse = Boolean(
        world && !status?.busy && !harborReturn && (activeHouse || houseOpeningTarget != null || directHouseTarget(world)),
      );
      const expectingEntertainment = world && !status?.busy && !harborReturn
        ? entertainmentPages.find((page) => page.active || page.opening || page.directTarget(world))
        : undefined;
      const sceneSettled = !world || status?.busy
        ? true
        : expectingEntertainment
          ? Boolean(expectingEntertainment.active)
          : expectingDirectHouse
            ? Boolean(activeHouse?.controller.openingReady)
            : !harborLoader && !harborMountFn
              ? true
              : Boolean(estateMap?.openingReady);
      openingScreen.update(now, sceneSettled && !needsRender && !pendingRender && !building);
    }
    offlineOpening?.update(now, !needsRender && !pendingRender && !building);
    harborOpening?.update(now, Boolean(estateMap && estateMap.openingReady && !needsRender && !pendingRender && !building));
    centerConfirm.update(now);
    runConfirmFollowUp();
    centerInput.update(now);
    activeGamesModal.update(now);
    const gameShown = openingScreen.complete && !offlineOpening && !harborOpening;
    if ((intro?.stage === 'profileWelcome' || intro?.stage === 'profileSetup') &&
        !manorProfileModal.active && gameShown && !openingBlocked() &&
        world && !status?.busy && !centerConfirm.active && !centerInput.active && !activeGamesModal.active && !rewardNotice.active) {
      openManorProfileModal(true);
      if (intro?.stage === 'profileWelcome' && (!onboardingMount || onboardingMount.layer.destroyed)) {
        redraw();
      }
    }
    // Let the gesture that triggered a reward finish before the full-screen hit area takes over.
    rewardNotice.update(now, Boolean(gameShown && !openingBlocked() && world && !status?.busy &&
      !document.hidden && !centerModalActive() && floating?.placement !== 'middle' &&
      pressedPointer === null && !drag && !sliderDrag && !treeGesture));
    if (rewardNotice.active) coast = null;
    positionDrawers(now, gameShown && !document.hidden && !status?.busy);
    positionLeavingDrawers(now, gameShown && !document.hidden && !status?.busy);
    updateHudSwap(now);
    estateWeatherSession.update(now, !document.hidden && gameShown);
    if (!document.hidden && world && !status?.busy) {
      syncSceneTime(now);
      for (const update of visibleWeatherImages) update(now);
    }
    manorProfileModal.update(now);
    audio.setRain?.(world && !status?.busy && gameShown && !document.hidden
      ? estateWeatherSession.rain : 0);
    if (onboardingMount) {
      // An explanation's manager visible in the page's banner starts rising only after sinking there;
      // until then its telling stays in the not-yet-risen 'enter' state, where taps are ignored.
      const bannerSinking = taskTalk && current === taskTalk.page && bannerFade < bannerFadeTarget;
      const waitingProfileModal = intro?.stage === 'profileWelcome' && !manorProfileModal.active;
      const mayPresent = gameShown && !document.hidden && !status?.busy && !drawerMoving() && !waitingProfileModal;
      if (intro?.afterRewards || taskTalk?.afterRewards || waitingProfileModal) {
        onboardingMount.layer.visible = false;
        onboardingMount.pause();
      } else if (!mayPresent) {
        onboardingMount.pause();
      } else {
        onboardingMount.layer.visible = true;
        // The banner sinking is already part of the presentation. A later reward
        // must not rewind a telling that has started on screen.
        presentedSession = overlaySession();
        if (bannerSinking) onboardingMount.pause();
        else {
          const onboardingUpdate = onboardingMount.update(now);
          if (onboardingUpdate?.audible) audio.typeDialogue?.();
          if (onboardingUpdate?.finished) onboardingFinished();
        }
      }
    }
    // A question shows its two buttons once typed in full; a rebuild draws them.
    if (lesson?.stage === 'ask' && !lesson.buttonsShown && taskTalk?.lesson === lesson && taskTalk.session.told) requestRender();
    if (intro?.stage === 'inherit' && !intro.buttonsShown && intro.session.told) requestRender();
    // 「研究一次」 whose draw opened no dialog within 1 second (§6.5): its closing line follows the usual
    // conditions from the next build on (drawOnboarding runs only on rebuilds).
    if (guideClosing && !guideClosing.sawDialog && now - guideClosing.since > 1000) {
      guideClosing.sawDialog = true;
      requestRender();
    }
    // A tapped final closing step with no action started within 1.5 seconds is judged on a rebuild (§6.5).
    const tappedClosing = taskGuide?.done;
    if (tappedClosing?.final && tappedClosing.ok === undefined && !tappedClosing.expired &&
        actionStarted === tappedClosing.action && now - tappedClosing.at >= guideActionWaitMs) {
      tappedClosing.expired = true;
      requestRender();
    }
    // A guide held for the trip to the placement panel never stays dim when the placement does not
    // begin (the map could not be reached): it ends like a chain with no step on screen.
    if (taskGuide?.placing && (pendingPlacement || mapActionAfterReturn) && now - (taskGuide.placingSince ?? now) > 3000) {
      if (taskGuide.lessonId) failedLessons.add(taskGuide.lessonId);
      endTaskGuide();
    }
    // House purchase & decoration course lock sync & completion praise.
    if (gameShown && !document.hidden) syncHouseCourse(now);
    // Guided play's trigger checkpoints (§4.2).
    if (gameShown && !document.hidden) syncLessonVisit(now);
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
      if (bannerPage !== undefined && bannerFade === 0 && !taskTalk && intro?.stage !== 'taskPage') {
        bannerPage = undefined;
        bannerSpeaker = undefined;
      }
    }
    // An explanation, or the introduction's task-page telling, pauses the task banner's typing;
    // it continues from there afterwards.
    const speechVisible = !openingBlocked() && managerSpeechMount?.visible() && !document.hidden && !status?.busy &&
      !navigationMenu && (!taskTalk || taskTalk.afterRewards) &&
      !(intro?.stage === 'taskPage' && current === '任务' && !intro.afterRewards);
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
    if (sceneReady()) {
      const entertainment = activeEntertainment();
      if (entertainment) {
        if (entertainment.controller.update(now, !status?.busy && !offlineOpening && !harborOpening)) markDirty();
      } else if (activeHouse) {
        if (activeHouse.controller.update(now, !status?.busy && !offlineOpening && !harborOpening)) markDirty();
      } else if (estateMap && !coveringHarbor() && !estateMap.suspendedForInterior) {
        // Keep the map running behind open pages and dialogs.
        if (estateMap.update(now, gameShown && !status?.busy, true)) markDirty();
      }
    }
    if (coast) markDirty();
    updateScrollThumb(now);
    // Last, so its corner is chosen among the controls this frame draws.
    cloudIndicator?.update(now);
  });
  // The stage renders only on dirty frames (R6): the Application's per-tick render is replaced by this
  // LOW-priority listener, which runs after every NORMAL update in the same tick (including
  // the game's own paint), so a change made in a frame is rendered in that frame. The frame
  // rate itself is unchanged while anything moves; idle frames render at most once a second.
  if (typeof app.render === 'function' && typeof app.ticker.remove === 'function') {
    app.ticker.remove(app.render, app);
    app.ticker.add(() => {
      if (document.hidden) return;
      const now = performance.now();
      const hud = performanceHud?.layer.parent && !openingBlocked() &&
        app.stage.visible && !app.renderer?.gl?.isContextLost() ? performanceHud : undefined;
      if (hud) hud.tick(now);
      else performanceHud?.reset();
      if (!frameDirty && now - lastRenderAt < idleRenderMs) return;
      frameDirty = false;
      lastRenderAt = now;
      const started = hud ? performance.now() : 0;
      frameWork('ui-render', () => traceFrame('ui-frame', () => app.render()));
      if (hud) hud.uiRendered(performance.now() - started);
      const startupPresented = openingScreen.afterRender();
      const offlinePresented = offlineOpening?.afterRender();
      const harborPresented = harborOpening?.afterRender();
      if (harborReturn === 'cover' && (harborPresented ?? offlinePresented ?? startupPresented) &&
          !app.renderer?.gl?.isContextLost()) {
        harborReturn = 'presented';
      }
    }, undefined, UPDATE_PRIORITY.LOW);
  }

  if (navigation) {
    restoreRoute(true);
    const syncRoute = () => {
      const changed = navigation.active?.hash !== browser.location.hash ||
        browser.history.state?.farmNavigation?.key !== navigation.active?.key;
      if (changed && confirmEntry && navigation.active === confirmEntry) {
        // Consume only the confirmation's Back step. A pending commit must keep a
        // fresh step, so a second Back cannot escape the submission either.
        const programmatic = navigation.returning;
        const prior = confirmEntry.previous;
        confirmEntry = undefined;
        const entry = navigation.read();
        if (entry.key !== prior) navigation.write(routeSnapshot(), modal, true, locals[current].scroll, captureContext());
        else rememberContext();
        if (centerInput.active) {
          if (centerInput.busy || !centerInput.cancellable) reserveConfirmEntry();
          else {
            centerInput.cancel();
            if (centerConfirm.active || manorProfileModal.active || activeGamesModal.active) reserveConfirmEntry();
          }
        } else if (centerConfirm.active) {
          if (centerConfirm.busy) reserveConfirmEntry();
          else {
            centerConfirm.cancel();
            if (manorProfileModal.active || activeGamesModal.active) reserveConfirmEntry();
          }
        } else if (manorProfileModal.active) {
          if (manorProfileModal.firstTime || manorProfileModal.busy) reserveConfirmEntry();
          else if (manorProfileModal.mode === 'edit') {
            manorProfileModal.key(new KeyboardEvent('keydown', { key: 'Escape' }));
            reserveConfirmEntry();
          } else {
            manorProfileModal.close();
            if (activeGamesModal.active) reserveConfirmEntry();
          }
        } else if (activeGamesModal.active) {
          activeGamesModal.cancel();
        } else {
          const entertainment = entertainmentPages.find((page) => page.active?.controller.hasOverlay?.())?.active;
          if (entertainment) {
            if (programmatic || entertainment.controller.isOverlayBusy?.()) {
              reserveConfirmEntry();
            } else {
              entertainment.controller.closeOverlayFromBack?.();
            }
          }
        }
        if (!world || status?.retry) requestRender();
        flushDeferredOffline();
        return;
      }
      if (changed) restoreRoute();
      if (!navigation.returning) flushMapAction();
    };
    browser.addEventListener('popstate', syncRoute);
    browser.addEventListener('hashchange', syncRoute);
  }

  function resize(nextLayout) {
    const resized = !layout || layout.width !== nextLayout.width || layout.height !== nextLayout.height;
    if (resized && harborReturn === 'presented') harborReturn = 'cover';
    layout = nextLayout;
    centerConfirm.resize(nextLayout);
    centerInput.resize(nextLayout);
    manorProfileModal.resize(nextLayout);
    activeGamesModal.resize(nextLayout);
    cloudIndicator?.resize(nextLayout);
    openingScreen.resize(nextLayout);
    offlineOpening?.resize(nextLayout);
    harborOpening?.resize(nextLayout);
    if (world && !status?.busy && !activeEntertainment() && !entertainmentRoutePending() &&
        (activeHouse || estateMap || harborOpening || houseOpeningTarget != null)) {
      sharedHost?.placeCanvas(nextLayout);
    }
    markDirty();
    if (resized) { pressedPointer = null; treeGesture = false; coast = null; endPointer(undefined, true); floating = undefined; }
    // Keep captured pointer targets intact until a drag finishes.
    if (!drag && !sliderDrag) redraw();
  }

  function resetSession() {
    if (developmentToolsEnabled) closeEstateDevelopmentPanel();
    deferredOffline = undefined;
    pendingHouseName = undefined;
    closeHouseRoofColor(false);
    confirmEntry = undefined;
    centerConfirm.reset();
    dropConfirmFollowUps();
    centerInput.reset();
    manorProfileModal.close();
    activeGamesModal.reset();
    clearOnboardingTopLayer();
    onboardingMount = undefined;
    clearManorAvatarCache();
    navigationEpoch += 1;
    clearEstateSurprise();
    pendingPlacement=undefined;
    pendingDecorationEdit = undefined;
    pendingBuildingView = undefined;
    pendingHouseRoute = undefined;
    houseOpeningTarget = undefined;
    for (const page of entertainmentPages) page.cancelRoute();
    // The cover of an inherited save stays until its map is ready.
    if (!saveCover) cancelHarborOpening(true);
    closeHouse(true);
    for (const page of entertainmentPages) page.close(true, false);
    destroyEstateArea();
    resetHarborReturn();
    pageDrawer = undefined;
    dialogDrawer = undefined;
    dropCoveredDrawer();
    dropLeavingDrawers();
    resetHudSwap();
    mapActionAfterReturn = undefined;
    drawn = undefined;
    navigationMenu = undefined;
    pendingModal = undefined;
    activateDialog(undefined);
    pageParent = undefined;
    linkedEntryParent = undefined;
    current = homePage;
    lastResearchReady = undefined;
    for (const page of Object.keys(pages)) locals[page] = { scroll: 0 };
    progressTiming = undefined;
    progressEpoch = undefined;
    lastProgressClock = undefined;
    resetManagerSpeech();
    if (intro) estateWeatherSession.setSunnyLock(false);
    intro = undefined;
    introChecked = false;
    taskTalk = undefined;
    presentedSession = undefined;
    pendingHelp = undefined;
    spotlightRect = undefined;
    bannerFade = bannerFadeTarget = 0;
    bannerPage = undefined;
    bannerSpeaker = undefined;
    pendingPageGuide = undefined;
    taskGuide = undefined;
    taskGuideSpot = undefined;
    // A replaced world (load, import, rebuild, farm sale) starts guided play afresh: a new visit
    // of the map and no lesson carried over.
    lesson = undefined;
    sceneVisit = undefined;
    checkedRevision = undefined;
    checkedWorld = undefined;
    worldCheckpoint = false;
    // A closing line waiting or said is not carried into the replaced world (§6.5).
    guideClosing = undefined;
    guideRunning = false;
    failedLessons.clear();
    houseCourseAborted = false;
    houseCourseMissingSince = null;
    houseCourseSpokenChapters.clear();
    houseCoursePendingSpeech = null;
    houseCoursePraisePending = false;
    houseCourseSpeaker = undefined;
    houseCourseSpot = undefined;
    houseCourseTip = undefined;
    houseCourseControls = undefined;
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
    rewardDismissKey = undefined;
    rewardNotice.reset();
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
    beginOfflineOpening, cancelOfflineOpening, prepareOpening, coverSaveChange,
    get loading() { return openingBlocked(); },
    // Once the course is released because its target was not found, action checks release with it.
    get houseCourseReleased() { return houseCourseAborted; },
    resumeScene() {
      if (!sceneResumePending || document.hidden) return;
      mark('scene-resume');
      sceneResumePending = false;
      if (!activeHouse && !activeEntertainment() && !harborReturn && estateMap?.suspendedForInterior) requestRender();
      syncLinePreviews();
      markDirty();
    },
    pauseProgress() {
      // Visibility changes: whatever finishes while hidden or catching up is not replayed.
      yieldBase = false;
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
      // Rebuild only when something a page draws statically may differ. When just the clock
      // moved, countdowns, progress bars and animations follow `world` frame by frame. A new
      // commit (such as the 5-second autosave) whose data equal the drawn world, apart from
      // the clock fields and save revision, needs no rebuild either (S1). Texts and button states
      // drawn once from the clock are compared as drawn (clockDrawnKey).
      let structural = !drawn || nextLayout !== layout || drawn.layout !== nextLayout ||
        nextStatus !== drawn.status ||
        nextProgressTiming?.epoch !== drawn.epoch ||
        !(capsuleOfferDrawn ? sameState(nextWorld, drawn.world, clockOnlyFields) : sameWorld(nextWorld, drawn.world)) ||
        challengeCooldownActive(nextWorld) !== challengeCooldownActive(drawn.world) ||
        expeditionRewardReady(nextWorld) !== expeditionRewardReady(drawn.world) ||
        // On the order page a falling rush price may make a disabled rush button affordable: rebuild once then.
        (current === '订单中心' && orderRushAffordability(nextWorld) !== orderRushAffordability(drawn.world)) ||
        // A falling caravan rush price may make its disabled button affordable: rebuild once then.
        (current === '行脚商' && expeditionRushAffordability(nextWorld) !== expeditionRushAffordability(drawn.world)) ||
        (nextWorld && !sameState(clockDrawnKey(nextWorld), clockDrawnKey(drawn.world)));
      // The bare estate map and the pages of `pageBodyReads` draw only `drawnViewKey`.
      if (structural && drawn?.viewKey && nextWorld && !nextStatus?.busy &&
          onlyViewKeyRead() && nextLayout === layout && drawn.layout === nextLayout &&
          nextStatus === drawn.status && nextProgressTiming?.epoch === drawn.epoch &&
          sameState(drawnViewKey(nextWorld), drawn.viewKey)) {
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
      if (continuous && nextWorld !== world) detectYields(world, nextWorld);
      yieldBase = yieldLive;
      yieldEpoch = nextProgressTiming?.epoch;
      yieldCheckedAt = yieldNow;
      world = nextWorld;
      status = nextStatus;
      // A cloud operation may hand over to a status page before it settles; its buttons must work.
      if (!world && status && !status.busy) releaseCloudLock();
      if (harborReturn && (!world || status?.retry)) {
        resetHarborReturn();
        structural = true;
      }
      // Guided play checks its scene again whenever the drawn world changes (§4.2 checkpoint 2): a
      // new save revision (a committed save), or projected data that differ outside the clock fields
      // (a completion, a new order, a new day) before any save. It compares against the world it
      // checked last, independent of the rebuild test above (drawnViewKey may skip that),
      // and only while a checkpoint can follow; projections share their unchanged parts by reference.
      if (world && !status?.busy) {
        if (world.revision !== checkedRevision) {
          if (checkedRevision !== undefined) worldCheckpoint = true;
          checkedRevision = world.revision;
        } else if (checkedWorld && checkedWorld !== world && lessonWatching() &&
            !sameWorld(world, checkedWorld)) {
          worldCheckpoint = true;
        }
        checkedWorld = world;
      }
      if (deferredOffline && (!world || !deferredOffline.options.available(world))) deferredOffline = undefined;
      // A lost save or a failed settlement must expose the recovery controls, even
      // when the failing transaction was the confirmation's own submission.
      if (!world || status?.retry) {
        pendingHouseName = undefined;
        closeHouseRoofColor(false);
        dropConfirmFollowUps();
      }
      if (centerModalActive() && (!world || status?.retry)) {
        releaseConfirmEntry();
        centerConfirm.reset();
        centerInput.reset();
        manorProfileModal.close();
        activeGamesModal.reset();
      }
      // These openings wait for a world, which now waits for the player's choice on the status page.
      if (!world && (status?.cloudChoice || status?.resume)) {
        cancelOfflineOpening(true);
        cancelHarborOpening(true);
      }
      if (!world) {
        if (saveCover === 'old') saveCover = 'new';
        // The inherited save could not be entered: its status page must show.
        if (status && !status.busy) {
          inheriting = false;
          if (saveCover) cancelHarborOpening(true);
        }
      }
      progressTiming = nextProgressTiming;
      // A cleared or replaced save can bring in the first world without prepareOpening().
      // Decide before the map is mounted, and before the introduction may lock the clear sky.
      if (world && !status?.busy) estateWeatherSession.prepare();
      if (!introChecked && world && !status?.busy) {
        syncSceneTime(performance.now());
        syncIntro();
        if (intro) structural = true;
      }
      if (world && !status?.busy) {
        openingScreen.setWorld(world, directHouseTarget(world));
        harborOpening?.setWorld(world);
      }
      if (activeHouse && world && !status?.busy) {
        const placedHouse = world.decorations?.find((d) => d.instanceId === activeHouse.instanceId && d.kind === activeHouse.kind);
        if (placedHouse) activeHouse.controller.sync(world, placedHouse.turn);
        else {
          closeHouse();
          recordRoute(true);
        }
      }
      for (const page of entertainmentPages) {
        if (!page.active || !world || status?.busy) continue;
        if (world.decorations?.some((d) => d.kind === page.kind)) page.active.controller.sync(world);
        else {
          page.close(false, false);
          recordRoute(true);
        }
      }
      if (activeGamesModal.active && world && !status?.busy) {
        activeGamesModal.syncWorld(world);
      }
      if (manorProfileModal.active && world && !status?.busy) {
        manorProfileModal.refreshWorld(world);
      }
      openingScreen.pageState(Boolean(world && !status?.busy), !world && status && !status.busy ? status : undefined);
      offlineOpening?.pageState(Boolean(world && !status?.busy));
      syncHarborOpeningState();
      // The restored page stays mounted during settlement; rebuild for viewport changes or the committed result.
      if (structural && (!offlineOpening || !status?.busy || nextLayout !== drawn?.layout)) resize(nextLayout);
      if (pendingHouseRoute != null) consumePendingHouseRoute();
      for (const page of entertainmentPages) page.consumePendingRoute();
      if (world && !status?.busy && !document.hidden) updateBatchDisplays(performance.now());
    },
  };
}
