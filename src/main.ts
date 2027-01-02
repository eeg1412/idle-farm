import { placeBrick, placeDecoration, removeLineGhost } from './game/harbor.ts';
import { saveProgress } from './game/save-comparison.ts';
import { placeHouseFurniture, removeHouseFurniture, applyHouseSurface, renameHouse, setHouseRoofColor } from './game/house-interior.ts';
import { isActionAllowedDuringHouseCourseLock } from './game/house-course.ts';
import { AccessibilitySystem, Application, extensions, UPDATE_PRIORITY } from './gl-ui/index.ts';
import {
  advanceWorld, newWorld, settleProduction,
  buyFacility, upgradeFacility, assignFacility, clearFacility, buyStation, upgradeStation, arrangeStation, clearStation,
  assignProductionBatch, clearProductionBatch, upgradeProductionBatch, upgradeLines, validLineUpgradeKinds,
  setStationPriority, reserve, sell, sellBatch, sellFarm, synchronizeWorldCalendar, recordOrderCapacity, completeIntro,
  updateManorProfile, deliverLockedOrder, abandonLockedOrder,
} from './game/world.ts';
import { upgradeTech } from './game/advancement.ts';
import { trackProduction } from './game/production-notices.ts';
import { localCalendarDay, resetMarket } from './game/market.ts';
import { buyMerchant, reserveMerchantSale, restockMerchant, sellMerchant, visitMerchant } from './game/merchant.ts';
import { claimExpedition, loadExpeditionCargo, rushExpedition, startExpedition } from './game/expedition.ts';
import { acceptOrder, deliverOfferedOrder, replaceOrder, rushOrder, rushChallengeCooldown } from './game/orders.ts';
import {
  depositToShop, withdrawFromShop, restockShop, restockAllShops,
  setShopRestockStrategy, upgradeShopStorage, upgradeShopMarketing,
} from './game/commerce.ts';
import {
  startMahjongMatch, saveMahjongMatch, completeMahjongMatch, abandonMahjongMatch,
} from './game/mahjong/save.ts';
import {
  startBoardGameMatch, saveBoardGameMatch, completeBoardGameMatch, abandonBoardGameMatch,
} from './game/boardgame/save.ts';
import { applyOrderLines } from './game/order-plan.ts';
import { applyAutoLines, validAutoPlanSettings } from './game/auto-plan.ts';
import {
  claimAllManagerGifts, claimManagerGift, giftAllManagers, giftManager, switchManagerAppearance,
} from './game/managers.ts';
import { drawQuality } from './game/quality.ts';
import { activeGuideTask, claimTaskCapsules, hasUnsettledTaskRewards, settleTaskRewards } from './game/objectives.ts';
import { acceptPlayGuide, declinePlayGuide, finishPlayGuide } from './game/play-guides.ts';
import { hasUnsettledDailyTasks, settleDailyTasks, synchronizeDailyTasks } from './game/daily-tasks.ts';
import { accelerateOrder, useCapsules } from './game/capsules.ts';
import { claimEstateSurprise, clampEstateSurpriseReady, syncEstateSurpriseDay } from './game/estate-surprise.ts';
import { viewportLayout } from './platform/layout.ts';
import { graphicsProfile, onGraphicsChange } from './platform/graphics.ts';
import { armFrameTrace, mark } from './platform/diagnostics.ts';
import {
  openWorldSave, readWorldSave, writeWorldSave, restoreWorldSave, settleOfflineWorld, acknowledgeOffline,
  readUnsupportedWorldSave, resetUnsupportedWorldSave, replaceWorldSave, initializeAccountSeed,
} from './platform/world-save.ts';
import { createSaveQueue } from './platform/save-queue.ts';
import { startPwaUpdates } from './platform/pwa-update.ts';
import { createSaveTransfer, saveFormatMessage, saveTransferError } from './platform/save-transfer.ts';
import { compact } from './view/numbers.ts';
import { createGameView } from './view/canvas-ui.ts';
import { expeditionRewards, orderRewards, settlementRewards } from './view/reward-sources.ts';
import type { RewardBatch } from './view/reward-notice.ts';
import { capsuleDuration } from './view/production-pages.ts';
import { onAssetLoadFailure } from './view/asset-url.ts';
import { createFarmAudio } from './platform/farm-audio.ts';
import { productionAmbienceFor } from './platform/production-ambience-state.ts';
import type { Arrival, CloudOperation, LoadedArrival } from './platform/cloud-save.ts';
import { t } from './i18n/index.ts';
import { itemName } from './i18n/game-text.ts';

declare const __DEV_TEST_MODE__: boolean;
declare const __CLOUD_SAVE__: boolean;

extensions.remove(AccessibilitySystem);
const app = new Application();
const canvas = document.querySelector<HTMLCanvasElement>('#game');
// The UI canvas keeps at most about 8.3 million pixels (4K). Smaller screens keep the
// startup density, at most 2. The map canvas has its own budget per graphics tier.
const uiDensity = Math.min(devicePixelRatio, 2);
const uiPixelBudget = 8_294_400;
const uiResolution = (width, height) => Math.min(uiDensity, Math.sqrt(uiPixelBudget / (Math.max(1, width) * Math.max(1, height))));
await app.init({
  canvas, preference: 'webgl', background: 0x000000, backgroundAlpha: 0, antialias: true,
  autoDensity: true,
  eventFeatures: { cancel: true },
  resolution: uiResolution(document.documentElement.clientWidth, window.visualViewport?.height ?? window.innerHeight),
});
// Low tier and power saving cap both canvases: the map renders from this ticker too. 0 = unlimited.
app.ticker.maxFPS = graphicsProfile().maxFps;
onGraphicsChange(() => { app.ticker.maxFPS = graphicsProfile().maxFps; });
let world = null;
let worldEpoch = 0;
let estateSurpriseDaySeen;
let db;
let status;
let layout;
let viewportResizePending = false;
let frontAnchor;
let nextDisplayAt = 0;
let visible = !document.hidden;
let visibleSince = visible ? performance.now() : Infinity;
let visibilityRevision = 0;
let hiddenAt = visible ? undefined : Date.now();
let offlineDialogId;
let currentPage = '庄园';
let pendingMerchantReleases = 0;
let deferredMerchantRelease;
let uncommittedProgress;
let updatePromptOpen = false;
let deferredUpdateMerchantNotice = false;
let productionViewReady = false;
let productionDisplay = null;
let productionDisplaySource = null;
// A status page replaced the running game; the next settled world starts a new view session.
let reentering = false;
// Checks for a new build through the service worker; undefined without one.
let checkForUpdate: (() => Promise<void>) | undefined;
// Instant reward settlement (docs/tasks/2026-12-17-guided-play.md §10.3).
// settleWatch: the earliest boundary and calendar day seen by the last live paint of this epoch.
let settleWatch: { epoch: number, dueMs: number, day: string } | undefined;
// A boundary found unsettled rewards while a save could not be queued; later paints retry.
let settlePending = false;
// The epoch and revision an instant save was already queued for: at most one per revision.
let settleSavedFor: { epoch: number, revision: unknown, pending: boolean } | undefined;
const audio = createFarmAudio();
const saveQueue = createSaveQueue();
const { enqueue } = saveQueue;
const transfer = createSaveTransfer({ development: __DEV_TEST_MODE__ });
const enqueueCurrent = (work) => {
  const epoch = worldEpoch;
  return enqueue(() => epoch === worldEpoch ? work() : undefined);
};
const dailyTasksToast = 'boot.toast.dailyTasks';
const offlineWorkerThresholdMs = 15 * 60 * 1000;
const displayRefreshMs = 1000;

const cardZoomLimits = { C: 2, L: 2, F: 2, M: 2, I: 2, P: 2, warehouse: 1, orders: 1 };
const defaultCardZoom = { C: 0, L: 0, F: 0, M: 0, I: 0, P: 0, warehouse: 0, orders: 0 };

function validCardZoomPartial(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  return Object.entries(value).every(([key, level]: [string, any]) =>
    Object.hasOwn(cardZoomLimits, key) && Number.isInteger(level) && level >= 0 && level <= cardZoomLimits[key]);
}

function updateSettings(draft, partial) {
  if (!partial || typeof partial !== 'object' || Array.isArray(partial)) return false;
  for (const [key, value] of Object.entries(partial) as [string, any][]) {
    const valid = ['pickerIconsOnly', 'giftAllEven', 'batchUpgradeEven'].includes(key) ? typeof value === 'boolean' :
      key === 'giftAllMode' ? value === 'cap' || value === 'all' :
      key === 'cardZoom' ? validCardZoomPartial(value) :
      key === 'autoPlan' ? validAutoPlanSettings(value) :
      key === 'lineUpgradeKinds' ? validLineUpgradeKinds(value) :
      ['music', 'sound'].includes(key) && Number.isInteger(value) && value >= 0 && value <= 100;
    if (!valid) return false;
  }
  const { cardZoom, autoPlan, lineUpgradeKinds, ...rest } = partial;
  Object.assign(draft.settings, rest);
  if (cardZoom) draft.settings.cardZoom = { ...defaultCardZoom, ...draft.settings.cardZoom, ...cardZoom };
  // The plan items are always written (ruling 46): a setting saved without them reads as 'produced'.
  if (autoPlan) draft.settings.autoPlan = { price: autoPlan.price, kinds: [...autoPlan.kinds], items: autoPlan.items ?? 'produced' };
  if (lineUpgradeKinds) draft.settings.lineUpgradeKinds = [...lineUpgradeKinds];
  return true;
}

const productionBatchActions = { assignProductionBatch, clearProductionBatch, upgradeProductionBatch };
const orderActions = {
  acceptOrder, deliverOrder: deliverLockedOrder, deliverOfferedOrder, accelerateOrder,
  abandonOrder: abandonLockedOrder, replaceOrder,
};
const actions: any = {
  placeBrick, placeDecoration, removeLineGhost,
  placeHouseFurniture, removeHouseFurniture, applyHouseSurface, renameHouse, setHouseRoofColor,
  buyFacility, upgradeFacility, assignFacility, clearFacility, buyStation, upgradeStation, arrangeStation, clearStation,
  ...productionBatchActions,
  setStationPriority, reserve, sell, sellBatch, sellFarm, drawQuality, upgradeTech, resetMarket, updateSettings,
  buyMerchant, sellMerchant, restockMerchant, visitMerchant,
  loadExpeditionCargo, startExpedition, claimExpedition, rushExpedition,
  ...orderActions,
  depositToShop: (draft, shopKind, itemId, count) => depositToShop(draft, shopKind, itemId, count) > 0n,
  withdrawFromShop: (draft, shopKind, itemId, count) => withdrawFromShop(draft, shopKind, itemId, count) > 0n,
  restockShop: (draft, shopKind, strategy?) => restockShop(draft, shopKind, strategy).added > 0n,
  restockAllShops: (draft) => restockAllShops(draft).added > 0n,
  setShopRestockStrategy,
  upgradeShopStorage,
  upgradeShopMarketing,
  startMahjongMatch,
  saveMahjongMatch,
  completeMahjongMatch,
  abandonMahjongMatch,
  startBoardGameMatch,
  saveBoardGameMatch,
  completeBoardGameMatch,
  abandonBoardGameMatch,
  giftManager, giftAllManagers, claimManagerGift, claimAllManagerGifts, switchManagerAppearance,
  useCapsules, claimTaskCapsules, rushOrder, rushChallengeCooldown, applyOrderLines, applyAutoLines, upgradeLines, completeIntro,
  updateManorProfile, claimEstateSurprise,
  acceptPlayGuide, declinePlayGuide, finishPlayGuide,
};
// Play guide records (docs/tasks/2026-12-17-guided-play.md §6.1, §8): a refusal ends the show quietly.
const playGuideActions = new Set(['acceptPlayGuide', 'declinePlayGuide', 'finishPlayGuide']);
const merchantActions = new Set([
  'buyMerchant', 'sellMerchant', 'restockMerchant', 'visitMerchant', 'reserveMerchantSale',
  'loadExpeditionCargo', 'startExpedition', 'claimExpedition', 'rushExpedition',
]);

if (__DEV_TEST_MODE__) {
  const { grantDevelopmentTools, resetAllWishes } = await import('./game/development-tools.ts');
  actions.grantDevelopmentTools = grantDevelopmentTools;
  actions.resetAllWishes = resetAllWishes;
}

// Undefined without cloud saving: every caller then behaves as if it did not exist.
let cloud: ReturnType<typeof import('./platform/cloud-save.ts').createCloudSave> | undefined;
if (__CLOUD_SAVE__) {
  // Browsers without the compression API keep local saves only.
  if (typeof CompressionStream === 'function') {
    const { createCloudSave } = await import('./platform/cloud-save.ts');
    cloud = createCloudSave({
      environment: transfer.environment, api: import.meta.env.VITE_CLOUD_SAVE_API, enqueue,
      world: () => world && !status?.busy ? uncommittedProgress ?? world : undefined,
      visible: () => visible,
      stale: () => { void enqueue(() => { if (world) staleSave(); }); },
      takenOver: (valid) => { void enqueue(() => { if (valid() && world && !status?.busy) showTakenOver(); }); },
      enter: enterCloudSave, restore: restoreCloudSave, updateGame,
    });
  }
}
// Actions that change no progress: they never make this device's save newer than the cloud's.
const uncountedActions = new Set(['visitMerchant', 'updateSettings']);
// Actions the cloud saves within seconds. Task, daily and achievement rewards are recognized in `commit`.
const soonActions = new Set([
  // Rewards
  'claimEstateSurprise', 'claimManagerGift', 'claimAllManagerGifts', 'claimTaskCapsules', 'claimExpedition', 'rushExpedition',
  'deliverOrder', 'deliverOfferedOrder', 'accelerateOrder', 'completeMahjongMatch', 'drawQuality',
  // Building and placing
  'buyFacility', 'buyStation', 'placeBrick', 'placeDecoration', 'removeLineGhost', 'placeHouseFurniture', 'removeHouseFurniture',
  'applyHouseSurface', 'setHouseRoofColor',
  // Upgrades
  'upgradeFacility', 'upgradeStation', 'upgradeProductionBatch', 'upgradeLines', 'upgradeTech', 'upgradeShopStorage',
  'upgradeShopMarketing',
]);
const cloudOperation = (name): CloudOperation | undefined => uncountedActions.has(name) ? undefined
  : { kind: name === 'sellFarm' ? 'sale' : 'action', soon: soonActions.has(name) };
// Runs a save transaction. With cloud saving its sync record is committed in the same transaction.
const saveWith = (write, operation?: CloudOperation) => cloud ? cloud.commit(write, operation) : write(undefined);

const px = (value) => Number.parseFloat(value) || 0;
const copySlots = (groups) => Object.fromEntries(Object.entries(groups).map(([kind, slots]: [string, any]) =>
  [kind, slots.map((slot) => ({ ...slot }))]));
function copyCommerce(commerce) {
  if (!commerce) return commerce;
  const shops = {};
  for (const [kind, shop] of Object.entries(commerce.shops ?? {}) as [string, any][]) {
    shops[kind] = { ...shop, stock: { ...(shop?.stock ?? {}) } };
  }
  return { ...commerce, shops };
}
// Copy the mutable parts used by production projections, foreground saves and transient reservation changes.
// Advance and restart replace slot batch/planting/mining objects, write inventory and stats.produced
// entries, and replace top-level fields, including merchant and ledger. The calendar, estate surprise and
// reward settlement of a save only replace top-level fields. Everything else is shared with `source`:
// code that writes any other nested field needs its own copy here, or a failed save would leave that write behind.
// Routine saves also reuse the last encoding of the shared map and house parts (encodeOnce in world-save.ts).
function projectWorld(source) {
  return {
    ...source,
    inventory: { ...source.inventory },
    stats: { ...source.stats, produced: { ...source.stats.produced } },
    facilities: copySlots(source.facilities),
    stations: copySlots(source.stations),
    ...(source.commerce ? { commerce: copyCommerce(source.commerce) } : {}),
  };
}
function clearProductionAmbience() {
  productionDisplay = null;
  productionDisplaySource = null;
  audio.setProductionAmbience(null);
}
function syncProductionAmbience() {
  const ready = productionViewReady && world && productionDisplaySource === world && visible &&
    !status?.busy && Number.isFinite(frontAnchor) && frontAnchor >= visibleSince && !view.loading;
  audio.setProductionAmbience(ready ? productionAmbienceFor(currentPage, productionDisplay) : null);
}
function paint() {
  let display = world;
  let anchor = frontAnchor;
  // An earlier save can still be in flight when navigation leaves the merchant.
  // Wait for the queued release before projecting production past that departure.
  const releasing = display?.merchantHold && pendingMerchantReleases > 0;
  if (releasing) {
    display = { ...display };
    reserveMerchantSale(display, null);
  }
  const live = display && !releasing && visible && !status?.busy && Number.isFinite(frontAnchor) && frontAnchor >= visibleSince;
  if (live) {
    const now = performance.now();
    display = projectWorld(world);
    const wallAt = Date.now();
    advanceForeground(display, false, now, wallAt);
    // A capsule quote made from this projection uses the same wall time at its operating clock.
    display.wallAnchorMs = Math.max(display.wallAnchorMs, wallAt);
    updateEstateSurprise(display, wallAt);
    const day = localCalendarDay(wallAt);
    // Production may already have advanced the manager calendar at midnight. Draw daily
    // tasks only after the market, merchant and return gifts have all reached that date.
    if (!display.managers.day || day > display.managers.day || display.dailyTasks.day && day > display.dailyTasks.day) {
      synchronizeWorldCalendar(display, wallAt);
    }
    // The projection stores whole milliseconds; keep the remaining frame phase in its anchor.
    anchor = frontAnchor + (display.clockMs - world.clockMs);
    // §10.3: crossing the last paint's boundary or the calendar day checks for unsettled rewards.
    // A new epoch (new run, import, cleared save) starts without a record and without a pending retry.
    const watched = settleWatch?.epoch === worldEpoch ? settleWatch : undefined;
    if (!watched) settlePending = false;
    if (watched &&(display.clockMs >= watched.dueMs || day !== watched.day)) settlePending = true;
    if (settlePending) settleInstantly(display);
    settleWatch = { epoch: worldEpoch, dueMs: Infinity, day };
  }
  const timing = live ? { anchor, epoch: worldEpoch } : undefined;
  productionDisplay = live ? display : null;
  productionDisplaySource = live ? world : null;
  if (layout) view.render(layout, display, status, timing);
  syncProductionAmbience();
  nextDisplayAt = Infinity;
  if (!live) return;
  let nextEnd = Infinity;
  for (const groups of [display.facilities, display.stations]) {
    for (const slots of Object.values(groups) as any[]) {
      for (const slot of slots) {
        if (slot.batch && slot.batch.end > display.clockMs) nextEnd = Math.min(nextEnd, slot.batch.end);
      }
    }
  }
  // Reproject at production, challenge cooldown and expedition boundaries between regular snapshots.
  const holdUntil = display.orders.challengeHoldUntilMs;
  const holdEnd = holdUntil !== null && holdUntil > display.clockMs ? holdUntil : Infinity;
  const expeditionEnd = display.expedition?.active?.endMs ?? 0;
  const expeditionDue = expeditionEnd > display.clockMs ? expeditionEnd - display.clockMs : Infinity;
  // The projection's wall anchor already includes this paint's wall time.
  const surpriseRemaining = (display.estateSurprise?.readyAtMs ?? 0) - display.wallAnchorMs;
  const surpriseDue = currentPage === '庄园' && !display.introPending && surpriseRemaining > 0
    ? surpriseRemaining : Infinity;
  nextDisplayAt = anchor + Math.min(displayRefreshMs, nextEnd - display.clockMs,
    (display.orders.nextAttemptMs ?? Infinity) - display.clockMs, holdEnd - display.clockMs, surpriseDue, expeditionDue);
  // §10.3: the next paint at or past this clock checks rewards (completion, order attempt, cooldown, return).
  const attemptAt = display.orders.nextAttemptMs ?? Infinity;
  settleWatch.dueMs = Math.min(nextEnd, attemptAt > display.clockMs ? attemptAt : Infinity, holdEnd,
    expeditionEnd > display.clockMs ? expeditionEnd : Infinity);
}

// §10.3: save at once when the projected world holds rewards that commit would settle. The check is
// read-only and shares its conditions with settlement; the save itself is the 5-second autosave call.
function settleInstantly(display) {
  if (!hasUnsettledDailyTasks(display) && !hasUnsettledTaskRewards(display)) {
    settlePending = false;
    return;
  }
  if (saveQueue.pending || status?.busy || !visible) {
    settlePending = true;
    return;
  }
  settlePending = false;
  // Settlement and this check share one condition, so a committed save clears it. Should it stay true,
  // the same revision never queues a second instant save; the autosave and later boundaries still run.
  if (settleSavedFor?.epoch === worldEpoch && settleSavedFor.revision === display.revision) return;
  const request = { epoch: worldEpoch, revision: display.revision, pending: true };
  settleSavedFor = request;
  // Keep the gate through the committed paint, until saveForeground has handed off its toast.
  // Release this request even if the queue skips it after a session change.
  const finish = () => { request.pending = false; };
  enqueueCurrent(saveForeground).then(finish, finish);
}
function resize() {
  viewportResizePending = false;
  const css = getComputedStyle(canvas);
  const edges = ['top', 'right', 'bottom', 'left'];
  const inset = Object.fromEntries(edges.map((edge) =>
    [edge, px(css.getPropertyValue('--safe-' + edge))]));
  const { screen } = app.renderer;
  const cssWidth = document.documentElement.clientWidth;
  const cssHeight = window.visualViewport?.height ?? window.innerHeight;
  const resolution = uiResolution(cssWidth, cssHeight);
  const resolutionChanged = resolution !== app.renderer.resolution;
  const alignToDevicePixel = (value) => Math.round(Math.max(1, value) * resolution) / resolution;
  const width = alignToDevicePixel(cssWidth);
  const height = alignToDevicePixel(cssHeight);
  const next = viewportLayout(width, height, inset);
  const bufferChanged = width !== screen.width || height !== screen.height || resolutionChanged;
  if (!bufferChanged && layout && next.width === layout.width && next.height === layout.height &&
      next.x === layout.x && next.y === layout.y && next.scale === layout.scale &&
      edges.every((edge) => next.inset[edge] === layout.inset[edge])) return;
  if (bufferChanged) app.renderer.resize(width, height, resolutionChanged ? resolution : undefined);
  layout = next;
  view.resize(layout);
}

function requestViewportResize() {
  if (viewportResizePending) return;
  viewportResizePending = true;
  // Resizing clears the backing buffer. Do it before the next ticker render, in the same frame.
  app.ticker.addOnce(resize, undefined, UPDATE_PRIORITY.HIGH);
}

function advanceForeground(draft, deferFinalStarts, anchor, wallAt) {
  anchor = Math.max(anchor, frontAnchor);
  const elapsed = Math.max(0, Math.floor(anchor - frontAnchor));
  // The map stays live under every page drawer, so completions are tracked on every page:
  // lamps on the map and in line cards flash while a drawer is open.
  if (visible && frontAnchor >= visibleSince && !status?.busy) trackProduction(world, draft);
  advanceWorld(draft, draft.clockMs + elapsed, { deferFinalStarts, orderWallStartMs: wallAt - elapsed });
  return anchor;
}

// The cooldown ends at a stored wall time, so it runs while the page is hidden or closed.
function updateEstateSurprise(draft, wallAt) {
  if (draft.introPending) return;
  const mapShown = currentPage === '庄园';
  const daySeenInSession = estateSurpriseDaySeen?.epoch === worldEpoch;
  if (!mapShown && !daySeenInSession && !draft.estateSurprise?.readyAtMs) return;
  const surprise = {
    introPending: draft.introPending,
    estateSurprise: draft.estateSurprise,
    wallAnchorMs: Math.max(draft.wallAnchorMs, wallAt),
  };
  // A map visit may observe midnight just before the player moves to a subpage.
  // Carry that reset into the next save even if the map has already been parked.
  const syncDay = mapShown || (daySeenInSession &&
    estateSurpriseDaySeen.day === localCalendarDay(surprise.wallAnchorMs));
  if (syncDay && syncEstateSurpriseDay(surprise)) {
    estateSurpriseDaySeen = { epoch: worldEpoch, day: surprise.estateSurprise.day };
  } else {
    clampEstateSurpriseReady(surprise);
  }
  draft.estateSurprise = surprise.estateSurprise;
}

function foreground(draft, deferFinalStarts = false, anchor = performance.now(), wallAt = Date.now()) {
  const advanced = advanceForeground(draft, deferFinalStarts, anchor, wallAt);
  draft.wallAnchorMs = Math.max(draft.wallAnchorMs, wallAt);
  updateEstateSurprise(draft, wallAt);
  const held = draft.merchantHold;
  synchronizeWorldCalendar(draft, wallAt);
  if (!deferFinalStarts && held && !draft.merchantHold) settleProduction(draft);
  return advanced;
}

async function commit(draft, anchor, { operation, ...options }: any = {}, initialBase?) {
  const before = world;
  const progressBefore = uncommittedProgress ?? before ?? initialBase;
  const daily = settleDailyTasks(draft);
  const rewards = settleTaskRewards(draft);
  synchronizeDailyTasks(draft, localCalendarDay(draft.wallAnchorMs));
  // Rewards also arrive without an action, when production finishes a task.
  const rewarded = rewards.ids.length > 0 || daily.ids.length > 0 || daily.bonus;
  draft.revision = await saveWith((sync) => writeWorldSave(db, draft, { ...options, cloud: sync }),
    rewarded ? { ...operation, soon: true } : operation);
  world = draft;
  if (estateSurpriseDaySeen?.epoch === worldEpoch &&
      estateSurpriseDaySeen.day === draft.estateSurprise?.day) estateSurpriseDaySeen = undefined;
  uncommittedProgress = undefined;
  frontAnchor = anchor;
  audio.configure(draft.settings);
  const batch = draft.merchant.batch;
  if (before && before.completedRuns === draft.completedRuns && batch && batch.id !== before.merchant.batch?.id &&
      currentPage === '行脚商') {
    if (updatePromptOpen) deferredUpdateMerchantNotice = true;
    else if (view.merchantBatchChanged(showOffline)) offlineDialogId = undefined;
  }
  return progressBefore ? progressToast(progressBefore, draft, rewards, daily) : '';
}

function changeMerchantReservation(hold, anchorAt, wallAt) {
  const previous = world.merchantHold;
  const unchanged = previous && hold?.id === previous.id && hold.count === previous.count &&
    hold.run === previous.run && hold.batchId === previous.batchId;
  if (unchanged || hold === null && !previous) return { ok: true };
  // Match a normal action's production boundary without issuing an IndexedDB write for every selection.
  const draft = projectWorld(world);
  advanceForeground(draft, true, anchorAt, wallAt);
  draft.wallAnchorMs = Math.max(draft.wallAnchorMs, wallAt);
  const advancedAnchor = frontAnchor + (draft.clockMs - world.clockMs);
  updateEstateSurprise(draft, wallAt);
  const ok = reserveMerchantSale(draft, hold);
  settleProduction(draft);
  uncommittedProgress ??= world;
  // Keep the sub-millisecond remainder across frequent slider updates.
  frontAnchor = advancedAnchor;
  world = draft;
  paint();
  return { ok };
}

function releaseMerchantReservation(anchorAt, wallAt, visibleFrom) {
  if (!world?.merchantHold) return;
  if (!status?.busy && frontAnchor >= visibleFrom) {
    changeMerchantReservation(null, anchorAt, wallAt);
    return;
  }
  // Resume may still need this hold for production before the departure, even after a save retry.
  deferredMerchantRelease = { hold: world.merchantHold, anchorAt, wallAt };
  world = { ...world };
  reserveMerchantSale(world, null);
  paint();
}

function enqueueMerchantRelease(anchorAt, wallAt) {
  const visibleFrom = visibleSince;
  const epoch = worldEpoch;
  pendingMerchantReleases += 1;
  if (world?.merchantHold) queueMicrotask(paint);
  return enqueue(() => {
    pendingMerchantReleases -= 1;
    if (epoch !== worldEpoch) return { ok: false };
    releaseMerchantReservation(anchorAt, wallAt, visibleFrom);
    return { ok: true };
  });
}

// Committed worlds are never mutated, so each one's guide state is evaluated at most once.
const guideActivity = new WeakMap();
function guideActive(state) {
  if (!guideActivity.has(state)) guideActivity.set(state, activeGuideTask(state) !== null);
  return guideActivity.get(state);
}

function completedGuide(before, after) {
  return guideActive(before) && !guideActive(after);
}

function joinToast(...parts) {
  const text = parts.map((part) => part && typeof part === 'object' ? part.text : part).filter(Boolean).join(' · ');
  const groups: RewardBatch[] = parts.filter((part) => part?.rewards).map((part) => part.rewards);
  if (!groups.length) return text;
  return { text, rewards: {
    sources: groups.flatMap((group) => group.sources),
    items: groups.flatMap((group) => group.items),
  } };
}

function progressToast(before, after, rewards, daily) {
  const text = completedGuide(before, after) ? t(dailyTasksToast) : '';
  const batch = settlementRewards(rewards, daily);
  return batch.items.length ? { text, rewards: batch } : text;
}

function showOffline() {
  const report = world?.pendingOffline;
  // A native file window can hide the document; keep its import flow in front.
  if (!report || updatePromptOpen || view.isImportingSave() || view.hasMerchantRefreshNotice()) return;
  // A prerendered page has a single history entry; its dialog entry would make「知道了」leave the game.
  if ((document as any).prerendering) {
    document.addEventListener('prerenderingchange', showOffline, { once: true });
    return;
  }
  if (offlineDialogId === report.id) return;
  offlineDialogId = report.id;
  const seconds = Math.floor(report.elapsedMs / 1000);
  const span = seconds >= 3600
    ? t('common.duration.hoursMinutes', { hours: Math.floor(seconds / 3600), minutes: Math.floor(seconds % 3600 / 60) })
    : seconds >= 60 ? t('common.duration.minutesSeconds', { minutes: Math.floor(seconds / 60), seconds: seconds % 60 })
      : t('common.duration.seconds', { seconds });
  view.dialog(t('boot.offline.title'), (ui) => {
    ui.row(t('boot.offline.duration'), span);
    const entertainmentShells = report.entertainmentShells ?? 0n;
    if (entertainmentShells > 0n) {
      ui.row(t('boot.offline.entertainmentShells'), '+' + compact(entertainmentShells), {
        icon: 'decoration-shell', valueIcon: true, iconBeforeValue: true, tone: 'green',
      });
    }
    for (const [title, amounts] of [['boot.offline.produced', report.produced], ['boot.offline.inventoryDelta', report.inventoryDelta]]) {
      ui.heading(t(title));
      const entries = Object.entries(amounts);
      if (!entries.length) ui.text(t('common.none'), { muted: true });
      else ui.scrollList(entries, (cell, [id, amount]) => {
        cell.row(itemName(id), (amount > 0n ? '+' : '') + compact(amount), { icon: id });
      });
    }
    const shopRevenue = report.shopRevenue ?? 0n;
    const shopSoldEntries = Object.entries(report.shopSold ?? {});
    if (shopRevenue > 0n || shopSoldEntries.length) {
      ui.heading(t('boot.offline.shopSales'));
      if (shopRevenue > 0n) {
        ui.row(t('boot.offline.shopRevenue'), '+' + compact(shopRevenue), {
          icon: 'coin', valueIcon: true, iconBeforeValue: true, tone: 'green',
        });
      }
      if (shopSoldEntries.length) {
        ui.scrollList(shopSoldEntries, (cell, [id, amount]) => {
          cell.row(itemName(id), '-' + compact(amount), { icon: id });
        });
      }
    }
    ui.button(t('common.gotIt'), ui.close, { tone: 'gold' });
  }, { center: true, flow: 'offline-report', available: (current) => current?.pendingOffline?.id === report.id, onClose: () => {
    const anchor = performance.now();
    const now = Date.now();
    return enqueueCurrent(() => closeOffline(report.id, anchor, now));
  } });
}

function staleSave() {
  cloud?.stop();
  world = null;
  uncommittedProgress = undefined;
  deferredMerchantRelease = undefined;
  offlineDialogId = undefined;
  status = { title: t('boot.status.staleTitle'), message: t('boot.status.staleMessage') };
  paint();
  view.dismiss();
}

function retryInitialization() {
  const failed = status;
  return enqueueCurrent(() => status === failed && initialize());
}

async function closeOffline(id, anchorAt, wallAt) {
  if (!world) return true;
  if (status?.busy) return false;
  const before = world;
  const draft = structuredClone(before);
  if (!acknowledgeOffline(draft, id)) return !draft.pendingOffline;
  try {
    const anchor = foreground(draft, false, anchorAt, wallAt);
    const toast = await commit(draft, anchor);
    offlineDialogId = undefined;
    paint();
    if (toast) view.toast(toast);
    return true;
  } catch (error) {
    if (error.code === 'revision-conflict') staleSave();
    else view.toast(t('boot.offline.closeFailed'));
    return false;
  }
}

function settleInWorker(base, now) {
  const worker = new Worker(new URL('./platform/offline-worker.ts', import.meta.url), { type: 'module' });
  return new Promise((resolve, reject) => {
    worker.onmessage = ({ data }) => resolve(data);
    worker.onerror = reject;
    worker.onmessageerror = reject;
    worker.postMessage({ base, now });
  }).finally(() => worker.terminate());
}

function settleLocally(base, now) {
  const draft = structuredClone(base);
  settleOfflineWorld(base, draft, now);
  return draft;
}

async function settleOffline(base, now, anchor, { resume = false, operation }: { resume?: boolean, operation?: CloudOperation } = {}) {
  const release = deferredMerchantRelease;
  const endsOffline = release && release.anchorAt <= anchor;
  const snapshot = release ? { ...base, merchantHold: release.hold } : base;
  if (endsOffline) snapshot.merchantHoldEndsAt = Math.min(release.wallAt, now);
  let draft;
  mark('offline-settle-start', { awayMs: now - base.wallAnchorMs, resume });
  if (now - base.wallAnchorMs >= offlineWorkerThresholdMs && typeof Worker === 'function') {
    if (resume && visible) view.beginOfflineOpening();
    status = { busy: true, title: t('boot.status.settling') };
    paint();
    mark('offline-worker-start');
    try {
      draft = await settleInWorker(snapshot, now);
      mark('offline-worker-end');
    } catch (error) {
      mark('offline-worker-failed', String(error?.message ?? error));
      draft = settleLocally(snapshot, now);
      mark('offline-local-end');
    }
  } else {
    draft = settleLocally(snapshot, now);
    mark('offline-local-end');
  }
  if (release && !endsOffline) {
    const elapsed = Math.floor(release.anchorAt - anchor);
    advanceWorld(draft, draft.clockMs + elapsed, { deferFinalStarts: true, orderWallStartMs: release.wallAt - elapsed });
    reserveMerchantSale(draft, null);
    draft.wallAnchorMs = Math.max(draft.wallAnchorMs, release.wallAt);
    synchronizeWorldCalendar(draft, release.wallAt);
    settleProduction(draft);
    anchor = release.anchorAt;
  }
  if (currentPage === '行脚商' && !reentering) visitMerchant(draft);
  mark('offline-commit-start');
  const toast = await commit(draft, anchor, { operation }, base);
  mark('offline-commit-end');
  deferredMerchantRelease = undefined;
  status = undefined;
  if (reentering) {
    reentering = false;
    view.resetSession();
  }
  paint();
  showOffline();
  cloud?.entered();
  mark('offline-settle-end');
  if (toast) view.toast(toast);
}

// Takes the running game off the screen. A choice page may keep the returned world and enter it again.
function suspendWorld() {
  const base = { ...world };
  // The hold ends with the merchant page.
  reserveMerchantSale(base, null);
  clearProductionAmbience();
  world = null;
  uncommittedProgress = undefined;
  deferredMerchantRelease = undefined;
  offlineDialogId = undefined;
  nextDisplayAt = 0;
  // Everything queued for the running game is dropped.
  worldEpoch += 1;
  reentering = true;
  return base;
}

// The volumes belong to the device: another save brings its own only to an estate still in its opening, which is silent.
function keepVolumes(draft, local) {
  if (local.introPending) return;
  const { music, sound } = local.settings;
  Object.assign(draft.settings, { music, sound });
}

// The functions below run in the save queue while no world is on screen.
async function adoptCloudSave(arrival: LoadedArrival, base) {
  const operation = await arrival.prepare(base);
  const draft = arrival.world;
  keepVolumes(draft, base);
  initializeAccountSeed(draft);
  recordOrderCapacity(draft);
  if (base.revision) return saveWith((sync) => replaceWorldSave(db, draft, base.revision, { cloud: sync }), operation);
  // The local save is gone but its sync record is not: there is nothing to replace.
  draft.revision = 0;
  delete draft.pendingOffline;
  draft.revision = await saveWith((sync) => writeWorldSave(db, draft, { cloud: sync }), operation);
  return draft;
}

async function enterWorld(base, operation?: CloudOperation) {
  await settleOffline(base, Date.now(), performance.now(), { operation });
  // The page was hidden and shown again meanwhile, and that return was dropped with the old session.
  if (visible && frontAnchor < visibleSince) await settleOffline(world, Date.now(), performance.now());
}

async function continueWith(arrival: Arrival, base) {
  try {
    if (arrival.use === 'choice') showCloudChoice(arrival, base);
    else await enterWorld(arrival.use === 'cloud' ? await adoptCloudSave(arrival, base) : base);
  } catch (error) { enterFailed(error); }
}

function enterFailed(error) {
  if (error.code === 'revision-conflict') { staleSave(); return; }
  world = null;
  status = { title: t('boot.status.openFailed'), retry: retryInitialization };
  paint();
}

// The queue stays free while the player decides. The picked side is carried out whatever the cloud holds by then.
function showCloudChoice(arrival: Extract<Arrival, { use: 'choice' }>, base) {
  const side = (save, at?: number) => ({ ...saveProgress(save), at,
    name: save.manorProfile?.completed ? save.manorProfile.name : undefined });
  const local = side(base, arrival.localAt);
  const other = side(arrival.world, arrival.cloud.at);
  let page;
  const show = (busy?: 'local' | 'cloud') => {
    page = { title: t('cloudSave.choice.title'), cloudChoice: { local, cloud: other, busy, pick } };
    status = page;
    paint();
  };
  const pick = (side: 'local' | 'cloud') => {
    if (status !== page || page.cloudChoice.busy) return;
    show(side);
    void enqueueCurrent(async () => {
      try {
        if (side === 'local') await enterWorld(base, arrival.localOperation);
        else await enterWorld(await adoptCloudSave(arrival, base));
      } catch (error) { enterFailed(error); }
    });
  };
  show();
  if (reentering) view.dismiss();
}

function showTakenOver() {
  const base = suspendWorld();
  const page = {
    title: t('cloudSave.takenOver.title'), message: t('cloudSave.takenOver.message'),
    resume: () => {
      if (status !== page) return;
      status = { busy: true, title: t('boot.status.settling') };
      paint();
      void enqueueCurrent(async () => continueWith(await cloud.arrive({ limitMs: 10_000 }), base));
    },
  };
  status = page;
  paint();
  view.dismiss();
}

function enterCloudSave(arrival: () => LoadedArrival) {
  const epoch = worldEpoch;
  return enqueue(async () => {
    if (epoch !== worldEpoch || !world || status?.busy) return false;
    await view.coverSaveChange();
    const next = arrival();
    const base = suspendWorld();
    status = { busy: true, title: t('boot.status.settling') };
    paint();
    await continueWith(next, base);
    return true;
  });
}

async function initialize(recovery?) {
  status = { busy: true, title: t('boot.status.settling') };
  paint();
  try {
    if (!db) db = await openWorldSave({ development: __DEV_TEST_MODE__ });
    await cloud?.begin(db);
    const previous = recovery ? await saveWith((sync) => restoreWorldSave(db, {
      corruptRevision: recovery.corruptRevision, backupRevision: recovery.revision, cloud: sync,
    }), { kind: 'replace' }) : await readWorldSave(db);
    let now = Date.now();
    let anchor = performance.now();
    let base = previous ?? newWorld(now, null);
    initializeAccountSeed(base);
    // Offline order generation reads recorded capacity; saves from before it start empty.
    recordOrderCapacity(base);
    // Start the opening art and the map before settlement and the first save are done.
    view.prepareOpening(base);
    if (cloud) {
      const arrival = await cloud.arrive();
      if (arrival.use === 'choice') { showCloudChoice(arrival, base); return; }
      if (arrival.use === 'cloud') base = await adoptCloudSave(arrival, base);
      now = Date.now();
      anchor = performance.now();
    }
    await settleOffline(base, now, anchor);
  } catch (error) {
    if (error.code === 'revision-conflict') { staleSave(); return; }
    world = null;
    const corrupted = error.code === 'corrupt-current';
    let backup;
    let backupError;
    if (corrupted) {
      try { backup = await readWorldSave(db, 'previous'); }
      catch (failure) { backupError = failure; }
    }
    const versionError = backupError ?? error;
    if (versionError.code === 'unsupported-version') {
      try {
        const unsupportedSave = await readUnsupportedWorldSave(db);
        if (!unsupportedSave) { staleSave(); return; }
        status = { title: t('boot.status.unreadable'), message: saveFormatMessage(), unsupportedSave };
      } catch {
        status = { title: t('boot.status.openFailed'), retry: retryInitialization };
      }
    } else {
      status = corrupted && (!backupError || backupError.code === 'corrupt-previous') ? { title: t('boot.status.unreadable'),
        message: backup ? t('boot.status.backupLoss') : t('boot.status.noBackup'),
        recovery: backup ? { revision: backup.revision, wallAnchorMs: backup.wallAnchorMs, corruptRevision: error.revision } : null,
        corruptRevision: error.revision, recoverable: Boolean(backup), replaceable: !backup }
        : { title: t('boot.status.openFailed'), retry: retryInitialization };
    }
    paint();
  }
}

function feedback(name, args, revenueBefore, after, actionResult, researchBefore, capsulesBefore, shellsBefore) {
  if (__DEV_TEST_MODE__ && name === 'grantDevelopmentTools') {
    return { toast: t('boot.toast.developmentGranted'), sound: 'success' };
  }
  // The result carries the quality gains and the recipes unlocked in draw order; the research page shows both.
  if (name === 'drawQuality') {
    return { sound: actionResult?.unlocked?.length ? 'research' : 'success', qualityDraw: actionResult };
  }
  if (name === 'giftManager') return { sound: 'success', managerGift: actionResult };
  if (name === 'giftAllManagers') return { sound: 'success', giftAll: actionResult };
  if (name === 'claimManagerGift' || name === 'claimAllManagerGifts') {
    return { sound: 'success', managerGift: actionResult };
  }
  if (name === 'resetMarket') return { toast: t('boot.toast.marketReset'), sound: 'success' };
  if (name === 'useCapsules') {
    const duration = capsuleDuration(actionResult.durationMs);
    return { float: t('boot.toast.capsulesUsed', { duration }), sound: 'success', capsuleUse: actionResult };
  }
  if (name === 'claimTaskCapsules') {
    return { float: actionResult.added > 0n ? t('boot.toast.capsulesGained', { amount: compact(actionResult.added) }) : undefined,
      sound: actionResult.added > 0n ? 'success' : undefined, capsuleClaim: actionResult };
  }
  if (name === 'buyMerchant' || name === 'sellMerchant') {
    const { id, count, total } = args[0];
    const buying = name === 'buyMerchant';
    const text = t(buying ? 'boot.toast.merchantBought' : 'boot.toast.merchantSold',
      { count: compact(count), item: itemName(id), total: compact(total) });
    return { toast: text, sound: buying ? 'success' : 'sell' };
  }
  if (name === 'restockMerchant') return { sound: 'success' };
  if (name === 'startExpedition') return { sound: 'success' };
  if (name === 'claimExpedition' || name === 'rushExpedition') {
    return { toast: { rewards: expeditionRewards(actionResult) }, sound: 'success' };
  }
  if (name === 'upgradeTech') return { toast: t('boot.toast.techUpgraded'), sound: 'success' };
  if (name === 'sellFarm') return { toast: t('boot.toast.newRun'), sound: 'prestige' };
  if (name === 'sell' || name === 'sellBatch') {
    return { float: t('boot.toast.coinsGained', { amount: compact(after.stats.revenue - revenueBefore) }), sound: 'sell' };
  }
  if (name === 'deliverOrder' || name === 'deliverOfferedOrder' || name === 'accelerateOrder') {
    const rewards = orderRewards(args[0], after.stats.revenue - revenueBefore, after.basicResearchPoints - researchBefore,
      after.decorationShells - shellsBefore, 0n);
    return { toast: rewards.items.length ? { rewards } : t('boot.toast.delivered'), sound: 'sell' };
  }
  if (name === 'placeBrick' || name === 'placeDecoration' || name === 'placeHouseFurniture') return { sound: 'success' };
  if (name === 'buyFacility') return { toast: t('boot.toast.buyFacility.' + args[0]), sound: 'success' };
  if (name === 'buyStation') return { toast: t(args[0] === 'I' ? 'boot.toast.buyStation.I' : 'boot.toast.buyStation.R'), sound: 'success' };
  if (name === 'upgradeFacility' || name === 'upgradeStation' || name === 'upgradeProductionBatch') {
    return { float: t('boot.toast.upgraded'), sound: 'success' };
  }
  if (name === 'assignProductionBatch') return { float: t('boot.toast.assigned') };
  if (name === 'applyOrderLines') return { float: t('boot.toast.ordersScheduled'), sound: 'success' };
  // applyAutoLines returns the lines it actually changed (0 is a success with nothing to show).
  if (name === 'applyAutoLines') {
    return actionResult > 0 ? { float: t('boot.toast.autoPlanned', { count: String(actionResult) }), sound: 'success' } : {};
  }
  // upgradeLines returns the lines it raised; 0 (the share buys no level) is a success with nothing to show.
  if (name === 'upgradeLines') {
    return actionResult > 0 ? { float: t('boot.toast.linesUpgraded', { count: String(actionResult) }), sound: 'success' } : {};
  }
  if (name === 'clearProductionBatch') return { float: t('boot.toast.cleared') };
  if (name === 'reserve') return { float: t('boot.toast.reserveSaved') };
  if (name === 'upgradeShopStorage') return { float: t('commerce.toast.storageUpgraded'), sound: 'success' };
  if (name === 'upgradeShopMarketing') return { float: t('commerce.toast.marketingUpgraded'), sound: 'success' };
  if (name === 'restockShop') return { float: t('commerce.toast.restocked'), sound: 'success' };
  if (name === 'restockAllShops') return { float: t('commerce.toast.restockedAll'), sound: 'success' };
  if (name === 'depositToShop') return { float: t('commerce.toast.deposited'), sound: 'success' };
  if (name === 'withdrawFromShop') return { float: t('commerce.toast.withdrawn'), sound: 'success' };
  if (name === 'setShopRestockStrategy') return { sound: 'success' };
  return {};
}

function applyAction(name, draft, args, wallAt) {
  if (!view.houseCourseReleased && !isActionAllowedDuringHouseCourseLock(draft, name, args)) return false;
  if (name === 'claimEstateSurprise') {
    const [day, sequence] = args;
    const surprise = draft.estateSurprise;
    if (day !== localCalendarDay(draft.wallAnchorMs) ||
        day !== surprise?.day || sequence !== surprise.sequence) return { ok: false };
    return claimEstateSurprise(draft);
  }
  if (Object.hasOwn(orderActions, name)) {
    const [shown, ...rest] = args;
    const order = draft.orders.active.find((entry) => entry.id === shown?.id);
    if (!order || order.status !== shown.status || order.item !== shown.item ||
        order.count !== shown.count || order.reward !== shown.reward || order.shellReward !== shown.shellReward) return false;
    return orderActions[name](draft, order.id, ...rest);
  }
  return name === 'sellFarm' ? actions[name](draft, ...args, wallAt) : actions[name](draft, ...args);
}

function dispatch(name, ...args) {
  const releasesHold = name === 'reserveMerchantSale' && args[0] === null;
  if (merchantActions.has(name) && (currentPage !== '行脚商' || !visible && !releasesHold)) {
    return Promise.resolve({ ok: false });
  }
  // The map stays usable behind open pages, so a crate can be claimed from any page.
  if (name === 'claimEstateSurprise' && !visible) {
    return Promise.resolve({ ok: false });
  }
  const anchorAt = performance.now();
  const wallAt = Date.now();
  if (releasesHold) return enqueueMerchantRelease(anchorAt, wallAt);
  const epoch = worldEpoch;
  return enqueue(async () => {
    if (epoch !== worldEpoch || !world || status?.busy) return { ok: false };
    try {
      if (name === 'reserveMerchantSale') return changeMerchantReservation(args[0], anchorAt, wallAt);
      if (!Object.hasOwn(actions, name)) return { ok: false };
      const draft = structuredClone(world);
      const anchor = foreground(draft, true, anchorAt, wallAt);
      // Snapshot reward balances before the action, separately from later task rewards.
      const revenueBefore = draft.stats.revenue;
      const researchBefore = draft.basicResearchPoints;
      const capsulesBefore = draft.capsules ?? 0n;
      const shellsBefore = draft.decorationShells;
      const actionResult = applyAction(name, draft, args, wallAt);
      if (actionResult === false || name === 'claimEstateSurprise' && !actionResult.ok) {
        settleProduction(draft);
        const toast = await commit(draft, anchor);
        paint();
        if (name === 'visitMerchant') return { ok: true, toast };
        if (name === 'buyMerchant' || name === 'sellMerchant') return { ok: false, toast };
        if (name === 'giftManager') return { ok: false, toast, staleManagerGift: true };
        if (name === 'claimManagerGift') return { ok: false, toast };
        if (name === 'completeIntro' || name === 'updateManorProfile' || name === 'claimEstateSurprise' || playGuideActions.has(name)) return { ok: false, toast };
        if (name === 'useCapsules' || name === 'accelerateOrder' || name === 'applyOrderLines' || name === 'applyAutoLines' ||
            name === 'startExpedition' || name === 'loadExpeditionCargo') {
          return { ok: false, toast };
        }
        if (name === 'claimAllManagerGifts') return { ok: false, message: joinToast(t('boot.toast.giftsChanged'), toast) };
        const message = ['sell', 'sellBatch', 'sellFarm', 'drawQuality', 'upgradeProductionBatch',
          'deliverOrder', 'deliverOfferedOrder', 'rushExpedition', 'upgradeShopStorage', 'upgradeShopMarketing'].includes(name)
          ? t('boot.toast.quoteChanged') : t('boot.toast.conditionChanged');
        return { ok: false, message: joinToast(message, toast) };
      }
      if (!Object.hasOwn(productionBatchActions, name) && name !== 'claimManagerGift' &&
          name !== 'claimEstateSurprise' && name !== 'startExpedition') settleProduction(draft);
      // Arrangements, levels and technology only change through actions; keep order size caps current.
      recordOrderCapacity(draft);
      // Snapshot the action's gains before commit credits any task, daily or achievement rewards.
      const result = feedback(name, args, revenueBefore, draft, actionResult, researchBefore, capsulesBefore, shellsBefore);
      const toast = await commit(draft, anchor, { operation: cloudOperation(name) });
      if (name === 'sellFarm') {
        clearProductionAmbience();
        worldEpoch += 1;
        nextDisplayAt = 0;
        view.resetSession();
      }
      paint();
      if (name === 'claimEstateSurprise') return { ...actionResult, toast };
      result.toast = joinToast(result.toast, toast);
      // The reward panel plays its cue when it appears. Return gifts keep their own feedback.
      const rewardCue = typeof result.toast === 'object' && result.toast.rewards.items.some(({ value }) => value > 0n);
      const returnGift = name === 'claimManagerGift' || name === 'claimAllManagerGifts';
      if (result.sound && (!rewardCue || returnGift)) (audio as any).play(result.sound);
      return { ok: true, ...result };
    } catch (error) {
      if (error.code === 'revision-conflict') {
        staleSave();
        return { ok: false };
      }
      return { ok: false, message: t('boot.toast.saveFailed') };
    }
  });
}

function transferFailure(error, fallback) {
  if (error.code === 'revision-conflict') {
    staleSave();
    return t('save.error.staleElsewhere');
  }
  return error.userMessage ?? fallback;
}

function activateReplacement(next) {
  clearProductionAmbience();
  world = next;
  uncommittedProgress = undefined;
  deferredMerchantRelease = undefined;
  worldEpoch += 1;
  frontAnchor = performance.now();
  nextDisplayAt = 0;
  offlineDialogId = undefined;
  status = undefined;
  audio.configure(world.settings);
  view.resetSession();
  paint();
  showOffline();
  cloud?.entered();
}

function exportSave() {
  const epoch = worldEpoch;
  return enqueue(async () => {
    if (epoch !== worldEpoch || !world || status?.busy) {
      throw saveTransferError(t('save.error.exportNotReady'));
    }
    try {
      const draft = structuredClone(world);
      const anchor = foreground(draft);
      const toast = await commit(draft, anchor);
      const exported = transfer.exportWorld(world);
      paint();
      if (toast) view.toast(toast);
      return exported;
    } catch (error) {
      throw saveTransferError(transferFailure(error, t('save.error.exportFailed')), error);
    }
  });
}

function importSave(candidate) {
  const epoch = worldEpoch;
  return enqueue(async () => {
    if (epoch !== worldEpoch || !world || status?.busy) {
      return { ok: false, message: t('save.error.importChanged') };
    }
    try {
      const draft = transfer.resolveCandidate(candidate);
      // Import the saved progress as-is; time since the export earns no extra production.
      draft.wallAnchorMs = Date.now();
      keepVolumes(draft, world);
      initializeAccountSeed(draft);
      synchronizeWorldCalendar(draft, draft.wallAnchorMs);
      recordOrderCapacity(draft);
      const next = await saveWith((sync) => replaceWorldSave(db, draft, world.revision, { cloud: sync }),
        await cloud?.replacing(world));
      activateReplacement(next);
      return { ok: true, message: t('save.imported') };
    } catch (error) {
      return { ok: false, message: transferFailure(error, t('save.error.importFailed')) };
    }
  });
}

// Restores a save from the cloud history. Like an import, the time since that save earns no production.
function restoreCloudSave(draft, prepare: (local) => Promise<CloudOperation>) {
  const epoch = worldEpoch;
  return enqueue(async () => {
    if (epoch !== worldEpoch || !world || status?.busy) return false;
    try {
      const operation = await prepare(world);
      draft.wallAnchorMs = Date.now();
      keepVolumes(draft, world);
      initializeAccountSeed(draft);
      synchronizeWorldCalendar(draft, draft.wallAnchorMs);
      recordOrderCapacity(draft);
      const next = await saveWith((sync) => replaceWorldSave(db, draft, world.revision, { cloud: sync }), operation);
      activateReplacement(next);
      return true;
    } catch (error) {
      if (error.code === 'revision-conflict') staleSave();
      return false;
    }
  });
}

function freshSave() {
  const draft = newWorld(Date.now(), null);
  initializeAccountSeed(draft);
  synchronizeWorldCalendar(draft, draft.wallAnchorMs);
  settleTaskRewards(draft);
  return draft;
}

function clearSave() {
  const epoch = worldEpoch;
  return enqueue(async () => {
    if (epoch !== worldEpoch || !world || status?.busy) {
      return { ok: false, message: t('save.error.clearChanged') };
    }
    try {
      const next = await saveWith((sync) => replaceWorldSave(db, freshSave(), world.revision, { clearBackup: true, cloud: sync }),
        await cloud?.replacing(world));
      activateReplacement(next);
      return { ok: true, message: t('save.cleared') };
    } catch (error) {
      return { ok: false, message: transferFailure(error, t('save.error.clearFailed')) };
    }
  });
}

const saveManagement = {
  rewardSettlementPending: () => !!world && (
    (settleWatch?.epoch === worldEpoch && settlePending) ||
    (settleSavedFor?.epoch === worldEpoch && settleSavedFor.pending)
  ),
  version: transfer.version, environment: transfer.environment, retryInitialization,
  exportSave, inspectSave: transfer.inspectSave, importSave, clearSave,
  captureImport: transfer.captureImport, readImportFile: transfer.readImportFile, readClipboard: transfer.readClipboard,
  copyText: transfer.copyText, download: transfer.download,
  cloud: cloud?.view,
};

const view = createGameView(app, dispatch, () => {
  const recovery = status?.recovery;
  if (recovery) return enqueueCurrent(() => status?.recovery === recovery && initialize(recovery));
}, () => {
  const confirmation = status;
  if (!confirmation?.confirmReplace || confirmation.replacing ||
      (!confirmation.replaceable && !confirmation.unsupportedSave)) return;
  return enqueueCurrent(async () => {
    if (status !== confirmation || !confirmation.confirmReplace) return;
    if (confirmation.unsupportedSave) {
      status = { ...confirmation, replacing: true };
      paint();
      try {
        const next = await saveWith((sync) => resetUnsupportedWorldSave(db, freshSave(), confirmation.unsupportedSave,
          { cloud: sync }), { kind: 'replace' });
        activateReplacement(next);
      } catch (error) {
        if (error.code === 'revision-conflict') staleSave();
        else {
          status = { ...confirmation };
          paint();
          view.toast(t('save.error.deleteFailed'));
        }
      }
      return;
    }
    try {
      const draft = newWorld(Date.now(), null);
      initializeAccountSeed(draft);
      synchronizeWorldCalendar(draft, draft.wallAnchorMs);
      const anchor = performance.now();
      await commit(draft, anchor, { replaceCorrupt: true, corruptRevision: confirmation.corruptRevision,
        operation: { kind: 'replace' } });
      status = undefined;
      paint();
      cloud?.entered();
    } catch (error) {
      if (error.code === 'revision-conflict') staleSave();
      else view.toast(t('save.error.createFailed'));
    }
  });
}, (page) => {
  const wasAtMerchant = currentPage === '行脚商';
  const atMerchant = page === '行脚商';
  currentPage = page;
  if (page === '庄园') queueMicrotask(paint);
  syncProductionAmbience();
  if (wasAtMerchant && !atMerchant) {
    void enqueueMerchantRelease(performance.now(), Date.now());
  }
  if (!wasAtMerchant && atMerchant && world && visible && !status?.busy) {
    dispatch('visitMerchant').then(({ message, toast }) => {
      if (message || toast) view.toast(message || toast);
    });
  }
}, window, saveManagement, audio, {
  // The module downloads at once; building waits until the opening art is on screen.
  async load({ ready, onProgress }) {
    const mod = await import('./harbor/interface.ts');
    onProgress(0);
    await ready;
    return mod.harborFactory(undefined, { onProgress });
  },
});
productionViewReady = true;

window.addEventListener('resize', requestViewportResize);
window.visualViewport?.addEventListener('resize', requestViewportResize);
canvas.addEventListener('pointerdown', () => { if (!view.loading) audio.unlock(); }, { passive: true });
canvas.addEventListener('keydown', () => { if (!view.loading) audio.unlock(); });
resize();
enqueue(() => initialize());

async function saveForeground(anchorAt, wallAt, forUpdate = false) {
  if (!world || status?.busy) return false;
  const draft = projectWorld(world);
  try {
    const anchor = foreground(draft, false, anchorAt, wallAt);
    const toast = await commit(draft, anchor);
    paint();
    if (visible && !forUpdate) showOffline();
    if (toast) view.toast(toast);
    return true;
  } catch (error) {
    if (error.code === 'revision-conflict') staleSave();
    else if (visible && !forUpdate) view.toast(t('boot.toast.autosaveFailed'));
    return false;
  }
}

setInterval(() => { if (world && visible && !status?.busy && !saveQueue.pending) enqueueCurrent(saveForeground); }, 5000);
app.ticker.add(() => {
  if (!world || !visible || status?.busy || frontAnchor < visibleSince) return;
  const now = performance.now();
  if (now < nextDisplayAt) return;
  paint();
});

async function resumeOffline(anchor, now, awayMs) {
  if (!world) return;
  // Another device may have continued: decide on the save before any offline production is added.
  if (cloud?.needsCheck(awayMs)) {
    const arrival = await cloud.arrive({ check: 'meta', onDownload: () => {
      status = { busy: true, title: t('boot.status.settling') };
      paint();
    } });
    if (arrival.use !== 'local') {
      await continueWith(arrival, suspendWorld());
      return;
    }
  }
  try {
    await settleOffline(world, now, Math.max(anchor, frontAnchor), { resume: true });
  } catch (error) {
    view.cancelOfflineOpening();
    if (error.code === 'revision-conflict') staleSave();
    else {
      const failure = { busy: true, title: t('boot.status.offlineSaveFailed'), retry: () =>
        enqueueResume(anchor, now, failure) };
      status = failure;
      paint();
    }
  }
}

function enqueueResume(anchor, now, failure?, awayMs = 0) {
  const revision = visibilityRevision;
  // Only gate the scene, never skip a queued settlement on a rapid hide/show.
  // A replaced world may skip this work via enqueueCurrent, but still needs its scene back.
  return enqueueCurrent(() => {
    if (!failure || status === failure) return resumeOffline(anchor, now, awayMs);
  }).then(() => {
    mark('scene-resume-check', { visible, current: revision === visibilityRevision, busy: Boolean(status?.busy) });
    if (visible && revision === visibilityRevision && !status?.busy) view.resumeScene();
  });
}

document.addEventListener('visibilitychange', () => {
  const becameVisible = !document.hidden;
  if (becameVisible === visible) return;
  if (becameVisible) armFrameTrace(3);
  mark(becameVisible ? 'page-visible' : 'page-hidden');
  visibilityRevision += 1;
  const anchor = performance.now();
  visible = becameVisible;
  visibleSince = visible ? anchor : Infinity;
  clearProductionAmbience();
  view.pauseProgress();
  audio.setVisible(visible);
  const now = Date.now();
  if (becameVisible) enqueueResume(anchor, now, undefined, now - hiddenAt);
  else {
    hiddenAt = now;
    enqueueCurrent(() => saveForeground(anchor, now, false)).then(() => cloud?.hidden());
  }
});

// For a build the cloud no longer accepts. The regular update prompt goes first; when it cannot appear,
// for example because it was dismissed before, the page reloads: pages always come from the network.
async function updateGame() {
  await checkForUpdate?.();
  if (checkForUpdate) await new Promise((resolve) => { setTimeout(resolve, 3000); });
  if (updatePromptOpen) return;
  if (await enqueueCurrent(() => saveForeground(undefined, undefined, true)) !== true) {
    view.toast(t('boot.update.saveFailed'));
    return;
  }
  window.location.reload();
}

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  // scripts/build-offline.mjs writes this build's cache name into the page.
  const build = document.querySelector<HTMLMetaElement>('meta[name="idle-farm-build"]')?.content || undefined;
  const updates = startPwaUpdates({
    serviceWorker: navigator.serviceWorker,
    scriptURL: new URL(build ? './sw.js?v=' + encodeURIComponent(build) : './sw.js', document.baseURI),
    build,
    save: () => enqueueCurrent(() => saveForeground(undefined, undefined, true)),
    canPrompt: () => Boolean(world && visible && !status?.busy && !saveQueue.pending && !view.loading),
    showPrompt: (request) => {
      const shown = view.showGameUpdate({ ...request, onDismiss: () => {
        updatePromptOpen = false;
        // Deliver business notices after the confirmation has left its parent chain.
        if (deferredUpdateMerchantNotice && world && !status?.busy && currentPage === '行脚商') {
          if (view.merchantBatchChanged(showOffline)) offlineDialogId = undefined;
        }
        deferredUpdateMerchantNotice = false;
        if (world && visible && !status?.busy) showOffline();
      } });
      if (shown) updatePromptOpen = true;
      return shown;
    },
    reload: () => window.location.reload(),
  });
  checkForUpdate = () => updates.checkNow();
  // A failed hashed image or on-demand JS chunk can mean this build was replaced: check now.
  onAssetLoadFailure(() => { void updates.checkNow(); });
  window.addEventListener('vite:preloadError', () => { void updates.checkNow(); });
}
