import {
  batchUpgradeOffer, catalog, facilityOffer, productionDurationMs, quantity, stationMultiplier, stationOffer,
  stationRequirements, stationUpgradeOffer,
} from '../game/world.js';
import { marketRate, marketUnitPrice } from '../game/market.js';
import { decorationGroups, pendingLines } from '../game/harbor.js';
import { orderItemTags } from '../game/orders.js';
import { capsuleStep, capsuleUseLimit, capsuleUseOffer, previewCapsuleUse } from '../game/capsules.js';
import { hoursLabel, reservePanel } from './management-pages.js';
import { compact } from './numbers.js';
import { t } from '../i18n/index.js';
import { itemName, itemSubject, sourceLabel } from '../i18n/game-text.js';

// Internal source filter values; shown through sourceLabel.
const sources = ['全部', '农业', '畜牧', '水产', '矿业'];
const facilityTabs = { 田地: 'C', 畜牧: 'L', 鱼塘: 'F', 矿洞: 'M' };
const facilityKinds = new Set(['C', 'L', 'F', 'M']);
const facilityArtAspects = { C: 1.06, L: 1.11, F: 1.20, M: 1 };
const emptyFacilityArt = { C: 'scene-empty-field', L: 'scene-empty-barn', F: 'scene-empty-pond', M: 'scene-empty-mine' };
const emptyFacilityRowArt = (kind) => kind === 'M' ? 'facility-empty-mine' : emptyFacilityArt[kind];
const stationKinds = new Set(['I', 'P']);
const emptyStationArt = { I: 'facility-mill', P: 'facility-kitchen' };
const emptyProductionIcons = {
  C: 'facility-empty-field', L: 'facility-empty-barn', F: 'facility-empty-pond', M: 'facility-empty-mine', ...emptyStationArt,
};
const emptyListIcons = { C: 'facility-field', L: 'facility-hen', F: 'facility-fish', M: 'mining-tab' };
const upgradeOptions = [
  { label: '+1', steps: 1n }, { label: '+10', steps: 10n },
  { label: '+100', steps: 100n }, { labelKey: 'production.manage.maxUpgrade', steps: 'max' },
];
const batchUpgradeSteps = [1n, 5n, 10n];
const stationBadgeKeys = ['producing', 'waitingAssign', 'reserved', 'waitingMaterials'];

const confirm = { tone: 'gold' };

const capsuleShortcuts = [capsuleStep, capsuleStep * 10n, capsuleStep * 60n, 'max'];

const facilityName = (kind) => t('production.facility.' + kind);
const stationName = (kind) => t('production.stationName.' + kind);
const purchaseLabel = (kind) => t('production.purchase.' + kind);
const levelText = (level) => t('production.common.level', { level: compact(level) });
const upgradeOptionLabel = (option) => option.labelKey ? t(option.labelKey) : option.label;
const sourceList = (item) => item.sources.map(sourceLabel).join(' · ');

// Tabs keep the internal source value as key and show its label.
function sourceTabs(ui, selected, onSelect, options) {
  ui.tabs(sources.map((key) => ({ key, label: sourceLabel(key) })), selected, onSelect, options);
}
// Footer state per displayed world and kind. capsuleUseOffer simulates the category, so it runs at
// most once per world object, never per frame.
const capsuleFooterStates = new WeakMap();
// Items of accepted orders plus every upstream material, per displayed world.
const orderLineItems = new WeakMap();
const orderTag = () => ({ label: t('production.common.orderTag'), tone: 'gold' });
// Number of locked orders a line is planned for (its plan binding); 0 for an ordinary line.
const planCount = (slot) => slot?.plans?.length ?? 0;
// Like the order badge, the plan badge carries no ×N count.
const planTag = () => ({ label: t('production.common.planTag'), tone: 'blue' });
// The order badge followed by the plan badge, each only when it applies.
function lineTags(world, id, slot) {
  return [...(orderLine(world, id) ? [orderTag()] : []), ...(planCount(slot) ? [planTag()] : [])];
}

// The same tags as one text line for grids (minimal view, batch management): joined when both apply.
function lineTagText(world, id, slot) {
  const [first, second] = lineTags(world, id, slot).map(({ label }) => label);
  return first ? [second ? t('production.common.tagJoin', { a: first, b: second }) : first] : null;
}

function slotAt(world, kind, index) {
  return (isWorkshop(kind) ? world.stations[kind] : world.facilities[kind])?.[index];
}

// Plan lines among `indices` that a manual change actually alters: every plan line when clearing
// (`id` undefined), only those whose recipe differs from `id` when assigning.
function changedPlanLines(world, kind, indices, id) {
  return indices.filter((index) => {
    const slot = slotAt(world, kind, index);
    return planCount(slot) && (id === undefined || slot.recipe !== id);
  }).length;
}

// A manual change to plan lines asks first; `single` picks the one-line text, otherwise `count` is
// shown. 「再想想」 only closes the confirmation (back to `origin` or the page); 「改吧」 closes it and
// runs `commit`, the unchanged original submission. Without plan lines `commit` runs directly.
function confirmPlanChange(ui, count, single, commit, origin) {
  if (!count) return commit();
  ui.dialog(t('production.planChange.title'), (panel) => {
    panel.text(single ? t('production.planChange.single') : t('production.planChange.batch', { count }));
    panel.buttons([
      { label: t('production.planChange.keep'), onClick: panel.close },
      { label: t('production.planChange.confirm'), tone: 'gold', onClick: async () => {
        if (!panel.isActive()) return;
        await panel.close();
        if (panel.isActive() || (origin && !origin.isActive())) return;
        commit();
      } },
    ]);
  }, { center: true, maxHeight: 260 });
}

function orderLine(world, id) {
  if (!id) return false;
  let items = orderLineItems.get(world);
  if (!items) {
    const { products, materials } = orderItemTags(world);
    items = new Set([...products, ...materials]);
    orderLineItems.set(world, items);
  }
  return items.has(id);
}

function productName(id) {
  return catalog.items[id] ? itemName(id) : '';
}

function assignedName(id) {
  if (!catalog.items[id]) return '';
  return itemSubject(id) ?? itemName(id);
}

function facilityImage(kind, id) {
  return id ? 'scene-' + id : emptyFacilityArt[kind];
}

function facilityPreview(ui, kind, id, { note, index }) {
  ui.feature(facilityImage(kind, id), (copy) => {
    if (!id) {
      copy.heading(emptySlotName(kind), { size: 18 });
      return;
    }
    const name = assignedName(id);
    const product = productName(id);
    const rate = marketRate(ui.w, id);
    copy.heading(name, { size: 18, marketRate: name === product ? rate : 0 });
    if (note && name !== product && rate) copy.row(product, undefined, { marketRate: rate });
    if (note) copy.text(note, { fontSize: 13, muted: true });
  }, {
    ratio: 0.23, artAspect: facilityArtAspects[kind], align: 'center',
    linePreview: index == null ? undefined : { kind, index },
  });
}

function remainingTime(ms) {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  if (seconds < 60) return t('production.time.seconds', { s: seconds });
  if (seconds >= 3600) return hoursLabel(seconds);
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return remainder ? t('production.time.minutesSeconds', { m: minutes, s: remainder })
    : t('production.time.minutes', { m: minutes });
}

async function submit(ui, name, args, success, feedback, { keepOpen = false, state, isCurrent } = {}) {
  if (state?.pending || (keepOpen && !ui.isActive())) return;
  if (isCurrent && !isCurrent()) {
    ui.refresh();
    return;
  }
  if (state) {
    state.pending = true;
    ui.refresh();
  }
  try {
    if (!await ui.action(name, ...args)) return;
    success?.();
    if (!keepOpen) ui.close();
    if (feedback && (!keepOpen || ui.isActive())) ui.float?.(feedback);
  } finally {
    if (state) state.pending = false;
    if (keepOpen && ui.isActive()) ui.refresh();
  }
}

function currentUpgradeQuote(ui, offer, kind, index, steps, quote) {
  const current = offer(ui.currentWorld(), kind, index, steps);
  return current?.affordable && current.cost === quote.cost && current.target === quote.target;
}

function clearProduction(ui, action, kind, index, label, panel) {
  return confirmPlanChange(ui, changedPlanLines(ui.currentWorld(), kind, [index]), true, async () => {
    if (!await ui.action(action, kind, index)) return;
    ui.local.id = null;
    delete ui.local.positionedSourceId;
    if (panel) panel.close();
    else ui.refresh();
    ui.float?.(t('production.common.cleared', { place: label }));
  }, panel);
}

function dialogButtons(ui, label, action, disabled = false, style, reason, guide) {
  ui.buttons([
    { label: t('common.cancel'), onClick: () => ui.close() },
    { label, tone: 'gold', disabled, reason, onClick: action, ...(guide && { guide }) },
  ], { style });
}

// Names the coin shortfall; falls back to the plain message when cost or coins are unusable.
function coinShortfall(cost, coins) {
  if (typeof cost !== 'bigint' || typeof coins !== 'bigint' || cost <= coins) return t('production.reason.coinsShort');
  return t('production.reason.coinsMissing', { amount: compact(cost - coins) });
}

// Purchases are blocked by a missing variety of the facility's kind first, then by the slot limit or by coins.
function purchaseReason(quote, coins, kind) {
  if (quote?.varietyLocked) return t('production.purchase.varietyLocked.' + kind);
  return quote?.atLimit ? t('production.purchase.full') : coinShortfall(quote?.cost, coins);
}

function replacementChoices(dialog, kind, choices, isSelected, onSelect) {
  const iconsOnly = dialog.w.settings.pickerIconsOnly;
  let assignments;
  if (!iconsOnly) {
    assignments = new Map();
    const slots = isWorkshop(kind) ? dialog.w.stations[kind] : dialog.w.facilities[kind];
    for (const { recipe } of slots) {
      if (recipe) assignments.set(recipe, (assignments.get(recipe) ?? 0) + 1);
    }
  }
  const { products, materials, counts } = orderItemTags(dialog.w);
  const plans = planOrders(dialog.w, kind);
  const items = choices.map((id) => {
    const orderCount = counts.get(id) ?? 0;
    const planned = plans.get(id)?.size ?? 0;
    const order = orderCount > 0 ? t('production.choose.orderCount', { count: orderCount }) : null;
    const plan = planned > 0 ? t('production.choose.planCount', { count: planned }) : null;
    // Order and plan marks share one info line, joined when both apply.
    const tag = order && plan ? t('production.common.tagJoin', { a: order, b: plan }) : order ?? plan;
    return {
      ...productionChoice(dialog.w, kind, id),
      orderTags: tag ? [tag] : [],
      selected: isSelected(id),
      guide: 'choice.' + id,
      ...(assignments && { assignmentSummary: t('production.choose.assignedCount', { count: compact(assignments.get(id) ?? 0) }) }),
    };
  });
  // Order products first, then order materials; Array#sort is stable, so each group keeps its order.
  const orderRank = (item) => (products.has(item.id) ? 0 : materials.has(item.id) ? 1 : 2);
  items.sort((a, b) => orderRank(a) - orderRank(b));
  dialog.choiceGrid(items, onSelect, { iconsOnly });
}

// Distinct plan-bound order IDs per recipe over the lines of `kind`.
function planOrders(world, kind) {
  const plans = new Map();
  const slots = (isWorkshop(kind) ? world.stations[kind] : world.facilities[kind]) ?? [];
  for (const slot of slots) {
    if (!slot?.recipe || !planCount(slot)) continue;
    const orders = plans.get(slot.recipe) ?? new Set();
    for (const order of slot.plans) orders.add(order);
    plans.set(slot.recipe, orders);
  }
  return plans;
}

// Choice-grid filter keys; 'all' first and default.
const choiceFilterKeys = ['all', 'rising', 'order', 'plan'];
// Selected choice filter per entry (e.g. 'assign.C', 'batch.I'), kept for the game session only, not saved.
const choiceFilters = new Map();

// Draws the 「全部｜涨价｜订单｜排产」 row for `entry`, with the icon/detail view toggle at its right end,
// and returns its selected key.
function choiceFilterTabs(dialog, entry) {
  const selected = choiceFilters.get(entry) ?? choiceFilterKeys[0];
  const iconsOnly = dialog.w.settings.pickerIconsOnly;
  const trailing = {
    icon: iconsOnly ? 'view-list' : 'view-grid',
    label: t(iconsOnly ? 'production.choose.showDetails' : 'production.choose.showIcons'),
    onClick: async () => {
      if (!await dialog.action('updateSettings', { pickerIconsOnly: !iconsOnly })) return;
      dialog.local.scroll = 0;
      dialog.local.indexKeyboard = 0;
      dialog.refresh();
    },
  };
  dialog.tabs(choiceFilterKeys.map((key) => ({ key, label: t('production.choose.filter.' + key) })), selected, (value) => {
    choiceFilters.set(entry, value);
    dialog.local.scroll = 0;
    dialog.local.indexKeyboard = 0;
    dialog.refresh();
  }, { sticky: true, style: 'filter', compact: true, trailing });
  return selected;
}

// Keeps the choices matching `filter`; order is unchanged.
function filterChoices(world, kind, choices, filter) {
  if (filter === 'rising') return choices.filter((id) => marketRate(world, id) > 0);
  if (filter === 'order') {
    const { counts } = orderItemTags(world);
    return choices.filter((id) => (counts.get(id) ?? 0) > 0);
  }
  if (filter === 'plan') {
    const plans = planOrders(world, kind);
    return choices.filter((id) => plans.has(id));
  }
  return choices;
}

function isWorkshop(kind) {
  return stationKinds.has(kind);
}

function placeName(kind) {
  return stationKinds.has(kind) ? stationName(kind) : facilityKinds.has(kind) ? facilityName(kind) : undefined;
}

function emptySlotName(kind) {
  return t('production.emptySlot.' + kind);
}

function selectionIcon(kind, id) {
  if (kind === 'L') return 'livestock-' + id;
  if (kind === 'F') return 'fish-' + id;
  return id;
}

function productionChoice(world, kind, id) {
  const rate = marketRate(world, id);
  return {
    id, icon: selectionIcon(kind, id), label: isWorkshop(kind) ? productName(id) : assignedName(id),
    ...(rate && { marketRate: rate }), duration: remainingTime(productionDurationMs(world, id)),
  };
}

function assignmentKey(kind, occupied) {
  if (isWorkshop(kind)) return occupied ? 'recipeReplace' : 'recipeChoose';
  if (kind === 'C') return occupied ? 'cropReplace' : 'cropSow';
  if (kind === 'M') return occupied ? 'mineReplace' : 'mineStart';
  return occupied ? 'stockReplace' : 'stockStart';
}

function assignmentLabel(kind, occupied) {
  return t('production.assign.' + assignmentKey(kind, occupied));
}

function batchOutput(world, kind, index, slot, id, upgradeQuote) {
  const workshop = isWorkshop(kind);
  const active = slot.batch;
  const amount = active?.amount ?? (upgradeQuote !== undefined ? upgradeQuote
    : workshop ? stationUpgradeOffer(world, kind, index, 1n) : facilityOffer(world, kind, index, 1n))?.currentOutput;
  if (amount == null) return null;
  return {
    label: t(active ? 'production.output.thisBatch' : 'production.output.nextBatch'),
    amount: t(workshop ? 'production.common.pieces' : 'production.common.portions', { amount: compact(amount) }),
    total: BigInt(amount) * marketUnitPrice(world, id),
  };
}

function batchReplace(ui, kind, targets, source, action) {
  const workshop = isWorkshop(kind);
  const title = t(workshop ? 'production.batch.chooseRecipe' : kind === 'C' ? 'production.batch.chooseC'
    : kind === 'L' ? 'production.batch.chooseL' : kind === 'M' ? 'production.batch.chooseM' : 'production.batch.chooseF');
  let filter = source;
  let chosen;
  ui.dialog(title, (dlg) => {
    const slots = workshop ? dlg.w.stations[kind] : dlg.w.facilities[kind];
    if (chosen) {
      const { icon, label, marketRate: rate } = productionChoice(dlg.w, kind, chosen);
      dlg.item(icon, label, t('production.batch.applyTo', { count: targets.length }), { marketRate: rate });
      dialogButtons(dlg, t('production.batch.confirmAction', { action }), () => confirmPlanChange(dlg,
        changedPlanLines(dlg.currentWorld(), kind, targets, chosen), false,
        () => submit(dlg, 'assignProductionBatch', [kind, targets, chosen], null,
          t('production.batch.applied', { count: targets.length })), dlg));
      return;
    }
    if (workshop) sourceTabs(dlg, filter, (value) => {
      filter = value;
      dlg.local.scroll = 0;
      dlg.local.indexKeyboard = 0;
      dlg.refresh();
    }, { sticky: true, style: 'filter', compact: true });
    const choiceFilter = choiceFilterTabs(dlg, 'batch.' + kind);
    const choices = filterChoices(dlg.w, kind, workshop ? workshopRecipes(dlg, kind, filter)
      : dlg.w.unlocked.filter((id) => catalog.items[id]?.kind === kind), choiceFilter);
    if (!choices.length) {
      dlg.empty(t(workshop ? 'production.batch.noneRecipes' : 'production.batch.noneVarieties'));
      dlg.button(t('production.common.goResearch'), () => dlg.go('研究', { tab: '品质' }), confirm);
      return;
    }
    replacementChoices(dlg, kind, choices, (id) =>
      targets.every((index) => slots[index]?.recipe === id && (!slots[index].batch || slots[index].batch.id === id)), ({ id }) => {
      chosen = id;
      dlg.local.scroll = 0;
      dlg.refresh();
    });
  });
}

function batchClear(ui, kind, targets) {
  const workshop = isWorkshop(kind);
  ui.dialog(t('production.batch.clearTitle'), (dlg) => {
    const slots = workshop ? dlg.w.stations[kind] : dlg.w.facilities[kind];
    const occupied = targets.map((index) => slots[index]).filter((slot) => slot?.recipe || slot?.batch || slot?.planting);
    dlg.row(t('production.batch.clearCount'), String(occupied.length));
    dialogButtons(dlg, t('production.batch.confirmClear'), () => confirmPlanChange(dlg,
      changedPlanLines(dlg.currentWorld(), kind, targets), false,
      () => submit(dlg, 'clearProductionBatch', [kind, targets], null, t('production.batch.cleared')), dlg),
    !occupied.length, undefined,
    t('production.batch.allEmpty', { place: placeName(kind) }));
  });
}

function batchUpgrade(ui, kind, targets) {
  let steps = batchUpgradeSteps[0];
  let pending = false;
  ui.dialog(t('production.batch.upgradeTitle'), (dlg) => {
    const even = dlg.w.settings.batchUpgradeEven === true;
    const quote = batchUpgradeOffer(dlg.w, kind, targets, steps, even);
    // On: the same total levels go to the lowest levels first.
    dlg.toggle(t('production.batch.even'), even, async (on) => {
      if (pending || !await dlg.quietAction('updateSettings', { batchUpgradeEven: on })) return;
      dlg.refresh();
    });
    dlg.row(t('production.batch.upgradable'),
      t('production.batch.upgradableCount', { count: quote?.count ?? targets.length, total: targets.length }));
    if (quote) {
      const slots = isWorkshop(kind) ? dlg.w.stations[kind] : dlg.w.facilities[kind];
      const lowest = (list) => list.reduce((value, level) => level < value ? level : value);
      const highest = (list) => list.reduce((value, level) => level > value ? level : value);
      const before = targets.map((index) => BigInt(slots[index].level));
      const range = (list) => {
        const from = lowest(list);
        const to = highest(list);
        return from === to ? levelText(from)
          : t('production.common.levelRange', { from: compact(from), to: compact(to) });
      };
      dlg.row(t('production.common.levelLabel'), { from: range(before), to: range(quote.levels) }, { style: 'comparison' });
      // The comparison row ends with a divider; keep the step buttons clear of it.
      dlg.space(9);
    }
    dlg.buttons(batchUpgradeSteps.map((step) => ({
      label: '+' + step,
      tone: step === steps ? 'gold' : 'plain',
      disabled: pending,
      onClick: () => {
        if (pending) return;
        steps = step;
        dlg.refresh();
      },
    })), { style: 'production' });
    if (quote) dlg.materialTable([{ id: 'coin', label: t('production.common.coin'), owned: dlg.w.coins, needed: quote.cost }], { style: 'balance' });
    dlg.text(t(isWorkshop(kind) ? 'production.batch.stationNote' : 'production.batch.facilityNote'), { muted: true });
    dialogButtons(dlg, t(pending ? 'production.common.upgrading' : 'production.common.confirmUpgrade'), async () => {
      if (pending || !quote?.affordable || !dlg.isActive()) return;
      const current = batchUpgradeOffer(dlg.currentWorld(), kind, targets, steps, even);
      if (!current?.affordable || current.cost !== quote.cost) {
        dlg.refresh();
        return;
      }
      pending = true;
      dlg.refresh();
      try {
        await dlg.action('upgradeProductionBatch', kind, targets, steps, quote.cost, even);
      } finally {
        pending = false;
        if (dlg.isActive()) dlg.refresh();
      }
    }, pending || !quote?.affordable, undefined, pending ? undefined : coinShortfall(quote?.cost, dlg.w.coins));
  });
}

function manageProduction(ui, kind, scope, source) {
  const workshop = isWorkshop(kind);
  const place = placeName(kind);
  const title = workshop && source !== sources[0]
    ? t('production.manage.titleFiltered', { place, source: sourceLabel(source) })
    : t('production.manage.title', { place });
  const selected = new Set();
  ui.dialog(title, (dlg) => {
    const pickFirst = t('production.manage.pickFirst', { place });
    const allEmpty = t('production.batch.allEmpty', { place });
    const list = scope(dlg.w);
    const checked = list.filter(({ index }) => selected.has(index));
    const targets = checked.map(({ index }) => index);
    const upgradeQuote = targets.length ? batchUpgradeOffer(dlg.w, kind, targets, batchUpgradeSteps[0]) : null;
    const canClear = checked.some(({ slot }) => slot.recipe || slot.batch || slot.planting);
    const replaceLabel = assignmentLabel(kind, canClear);
    dlg.row(t('production.manage.selected'), targets.length + ' / ' + list.length);
    dlg.buttons([
      { label: t('production.manage.selectAll'), disabled: targets.length === list.length, reason: t('production.manage.allSelected'), onClick: () => {
        for (const { index } of list) selected.add(index);
        dlg.refresh();
      } },
      { label: t('production.manage.deselect'), disabled: !targets.length, reason: pickFirst, onClick: () => {
        selected.clear();
        dlg.refresh();
      } },
    ]);
    dlg.selectionGrid(list.map(({ slot, index }) => {
      const id = slot.batch?.id ?? slot.recipe;
      const output = id ? batchOutput(dlg.w, kind, index, slot, id) : null;
      const slotLabel = t('production.manage.slot', { index: index + 1, level: compact(slot.level) });
      return {
        id: index,
        icon: id ?? (emptyStationArt[kind] ?? emptyFacilityRowArt(kind)),
        linePreview: { kind, index },
        label: id ? productName(id) : emptySlotName(kind),
        detail: output ? slotLabel + '\n' + t('production.output.line', { label: output.label, amount: output.amount })
          + '\n' + t('production.manage.total', { total: compact(output.total) }) : slotLabel,
        marketRate: marketRate(dlg.w, id), selected: selected.has(index),
        ...(lineTagText(dlg.w, id, slot) && { orderTags: lineTagText(dlg.w, id, slot) }),
      };
    }), ({ id }) => {
      if (selected.has(id)) selected.delete(id);
      else selected.add(id);
      dlg.refresh();
    });
    dlg.buttons([
      { label: replaceLabel, disabled: !targets.length, reason: pickFirst, onClick: () => batchReplace(dlg, kind, targets, source, replaceLabel) },
      { label: t('production.manage.clear'), disabled: !canClear, reason: targets.length ? allEmpty : pickFirst, onClick: () => batchClear(dlg, kind, targets) },
      { label: t('production.common.upgrade'), tone: 'gold', disabled: !upgradeQuote?.affordable, reason: targets.length ? coinShortfall(upgradeQuote?.cost, dlg.w.coins) : pickFirst,
        onClick: () => batchUpgrade(dlg, kind, targets) },
    ], { style: 'production' });
  });
}

// Production list zoom levels: full cards, compact cards, tiles (icon, name, progress bar).
const zoomFull = 0;
const zoomCompact = 1;
const zoomTiles = 2;

// Persisted zoom level per production kind.
function productionZoom(world, kind) {
  const value = world.settings?.cardZoom?.[kind];
  return [zoomFull, zoomCompact, zoomTiles].includes(value) ? value : zoomFull;
}

function productionLayout(ui, kind, list, scope, source) {
  const level = productionZoom(ui.w, kind);
  function zoom(value) {
    if (value === level) return;
    ui.quietAction('updateSettings', { cardZoom: { [kind]: value } });
  }
  ui.buttons([
    { label: t('production.manage.button'), tone: 'gold', disabled: !list.length,
      reason: t(isWorkshop(kind) && source !== sources[0] && ui.w.stations[kind].length ? 'production.manage.noneInFilter' : 'production.manage.noneYet',
        { place: placeName(kind) }), onClick: () => manageProduction(ui, kind, scope, source) },
    { label: t('production.manage.zoomOut'), disabled: level === zoomTiles, reason: t('production.manage.zoomedOut'), onClick: () => zoom(level + 1) },
    { label: t('production.manage.zoomIn'), disabled: level === zoomFull, reason: t('production.manage.zoomedIn'), onClick: () => zoom(level - 1) },
  ], { style: 'production' });
  return level;
}

// One tile of the smallest zoom level. Empty slots show the empty icon and name without a bar;
// a station that cannot produce shows its status in red under the name.
function productionTile(world, kind, index, slot) {
  const workshop = isWorkshop(kind);
  const id = slot.batch?.id ?? slot.recipe;
  const badge = workshop ? stationBadge(world, slot) : null;
  const status = badge?.tone === 'blocked' ? badge.label : undefined;
  const tile = { key: index, index, status, guide: 'slot.' + kind + '.' + index + '.open' };
  if (!id) return { ...tile, empty: true, icon: emptyProductionIcons[kind], label: emptySlotName(kind) };
  const rate = marketRate(world, id);
  const tagText = lineTagText(world, id, slot);
  return {
    ...tile, icon: id, label: productName(id),
    ...(rate && { marketRate: rate }),
    ...(tagText && { orderTags: tagText }),
    source: { type: workshop ? 'station' : 'facility', kind, index },
  };
}

function productionTiles(ui, kind, list, focusIndex, source) {
  const workshop = isWorkshop(kind);
  ui.productionTiles(list.map(({ slot, index }) => productionTile(ui.w, kind, index, slot)), ({ index, empty }) => {
    if (empty) {
      if (workshop) chooseRecipe(ui, kind, index, source);
      else chooseFacility(ui, kind, index);
    } else if (workshop) stationDetails(ui, kind, index, true, { actions: true, source });
    else facilityDetails(ui, kind, index, true, { actions: true });
  }, { focusIndex });
}

function compactProductionCard(ui, kind, index, slot, source) {
  const workshop = isWorkshop(kind);
  const id = slot.batch?.id ?? slot.recipe;
  const openDetails = () => workshop ? stationDetails(ui, kind, index, true) : facilityDetails(ui, kind, index, true);
  const choose = workshop ? () => chooseRecipe(ui, kind, index, source) : () => chooseFacility(ui, kind, index);
  const improve = workshop ? () => improveStation(ui, kind, index) : () => improveFacility(ui, kind, index);
  const offer = workshop ? stationUpgradeOffer : facilityOffer;
  const upgradeQuote = offer(ui.w, kind, index, 1n);
  ui.card((body) => {
    body.row(id ? productName(id) : emptySlotName(kind), undefined, {
      compact: true, icon: id ?? emptyProductionIcons[kind],
      marketRate: marketRate(ui.w, id), onClick: openDetails, guide: 'slot.' + kind + '.' + index + '.open',
    });
    const level = levelText(slot.level);
    const status = workshop ? stationBadge(ui.w, slot) : null;
    const textOptions = { fontSize: 13, muted: true };
    if (status?.tone === 'blocked') {
      body.text(level + ' · ', { ...textOptions, suffix: { value: status.label, tone: 'danger' } });
    } else body.text(status ? level + ' · ' + status.label : level, textOptions);
    const tags = lineTags(ui.w, id, slot);
    if (tags.length) body.badges(tags, { style: 'production' });
    const output = id ? batchOutput(ui.w, kind, index, slot, id, upgradeQuote) : null;
    if (output) body.text(t('production.output.compactLine', { label: output.label, amount: output.amount, total: compact(output.total) }), { fontSize: 13 });
    if (slot.batch) body.countdown(t(workshop ? 'production.station.remaining' : 'production.facilityDetail.untilHarvest'), {
      type: workshop ? 'station' : 'facility', kind, index,
    }, { format: remainingTime, compact: true });
  }, {
    padding: 7, style: 'production',
    footer: (actions) => actions.buttons([
      { label: assignmentLabel(kind, Boolean(id)), tone: id ? 'plain' : 'green', onClick: choose, guide: 'slot.' + kind + '.' + index + (id ? '.switch' : '.assign') },
      { label: t('production.common.upgrade'), tone: 'gold', onClick: improve, disabled: !upgradeQuote?.affordable, reason: coinShortfall(upgradeQuote?.cost, ui.w.coins), guide: 'slot.' + kind + '.' + index + '.upgrade' },
    ]),
  });
}

function chooseFacility(ui, kind, index) {
  const crop = kind === 'C';
  const title = t(crop ? 'production.choose.C' : kind === 'L' ? 'production.choose.L'
    : kind === 'M' ? 'production.choose.M' : 'production.choose.F');
  ui.dialog(title, (dlg) => {
    const facility = dlg.w.facilities[kind][index];
    if (!facility) return;
    const choiceFilter = choiceFilterTabs(dlg, 'assign.' + kind);
    const choices = filterChoices(dlg.w, kind, dlg.w.unlocked.filter((id) => catalog.items[id]?.kind === kind), choiceFilter);
    const label = assignmentLabel(kind, Boolean(facility.batch));
    if (!choices.length) {
      dlg.text(t('production.choose.noneVarieties'));
      dlg.button(t('production.common.goResearch'), () => dlg.go('研究', { tab: '品质' }), confirm);
    } else {
      replacementChoices(dlg, kind, choices, (id) => id === facility.recipe && (!facility.batch || facility.batch.id === id),
        ({ id }) => confirmPlanChange(dlg, changedPlanLines(dlg.currentWorld(), kind, [index], id), true,
          () => submit(dlg, 'assignFacility', [kind, index, id], null, t('production.assign.done', { action: label })), dlg));
    }
  });
}

const lineCapacity = (quote) => compact(quote.count) + ' / ' + compact(quote.limit);

function purchaseFacility(ui, kind) {
  ui.dialog(() => purchaseLabel(kind), (dlg) => {
    const quote = facilityOffer(dlg.w, kind);
    if (!quote) return;
    dlg.row(t('production.purchase.coinsOwnedNeeded'), compact(dlg.w.coins) + ' / ' + compact(quote.cost));
    dlg.row(facilityName(kind), lineCapacity(quote), { noWrap: true });
    if (!quote.atLimit) dlg.row(t('production.purchase.countAfter'), compact(quote.count + 1));
    dialogButtons(dlg, t('harbor.pick'), () => dlg.placeOnMap(kind, quote.cost), !quote.affordable, undefined, purchaseReason(quote, dlg.w.coins, kind), 'confirm.purchase');
  });
}

function improveFacility(ui, kind, index) {
  let selected = upgradeOptions[0];
  const state = { pending: false };
  ui.dialog(t('production.common.upgradeTitle', { place: facilityName(kind) }), (dlg) => {
    const facility = dlg.w.facilities[kind][index];
    if (!facility) return;
    const quote = facilityOffer(dlg.w, kind, index, selected.steps);
    if (!quote) return;
    if (facility.recipe) {
      dlg.feature(facilityImage(kind, facility.recipe), (copy) => {
        copy.heading(assignedName(facility.recipe), { style: 'production' });
      }, { ratio: 0.37, style: 'upgrade', artAspect: 0.82, align: 'center' });
    }
    dlg.buttons(upgradeOptions.map((option) => ({
      label: upgradeOptionLabel(option),
      tone: option === selected ? 'gold' : 'plain',
      disabled: state.pending,
      onClick: () => {
        if (state.pending) return;
        selected = option;
        dlg.refresh();
      },
    })), { style: 'production' });
    const level = compact(facility.level);
    const target = compact(quote.target);
    dlg.row(t('production.common.levelLabel'), { from: level, to: target }, { style: 'comparison' });
    if (quote.output != null) {
      const outputId = facility.batch?.id ?? facility.recipe;
      const current = quote.currentOutput ?? facility.batch?.amount;
      const from = current == null ? undefined : compact(current);
      const to = compact(quote.output);
      dlg.row(t(facility.batch ? 'production.output.thisBatchOf' : 'production.output.perBatchOf', { item: productName(outputId) }),
        from == null ? to : { from, to }, {
        style: 'comparison', icon: outputId,
      });
    }
    if (facility.batch && quote.nextOutput != null &&
      (facility.batch.id !== facility.recipe || quote.nextOutput !== quote.output || quote.currentNextOutput !== quote.currentOutput)) {
      dlg.row(t('production.output.nextBatchOutput'), { from: compact(quote.currentNextOutput), to: compact(quote.nextOutput) }, {
        style: 'comparison', icon: facility.recipe,
      });
    }
    dlg.materialTable([{ id: 'coin', label: t('production.common.coin'), owned: dlg.w.coins, needed: quote.cost }], { style: 'balance' });
    dlg.text(t(facility.batch ? 'production.facilityDetail.upgradeNoteActive' : 'production.facilityDetail.upgradeNoteIdle'), { muted: true });
    dialogButtons(dlg, t(state.pending ? 'production.common.upgrading' : 'production.common.confirmUpgrade'), () => submit(dlg, 'upgradeFacility', [kind, index, selected.steps], null,
      t('production.common.upgradedTo', { level: compact(quote.target) }), {
        keepOpen: true, state,
        isCurrent: () => currentUpgradeQuote(dlg, facilityOffer, kind, index, selected.steps, quote),
      }), state.pending || !quote.affordable, 'production', state.pending ? undefined : coinShortfall(quote.cost, dlg.w.coins), 'confirm.upgrade');
  }, { variant: 'facility-upgrade' });
}

// `actions` (opened from a tile, which has no buttons of its own) adds the replace and upgrade entries.
function facilityDetails(ui, kind, index, compactMode = false, { actions = false } = {}) {
  ui.dialog(t('production.common.detailsTitle', { place: facilityName(kind) }), (dlg) => {
    const facility = dlg.w.facilities[kind][index];
    if (!facility) return;
    const id = facility.batch?.id ?? facility.recipe;
    const portions = (amount) => t('production.common.portions', { amount: compact(amount) });
    facilityPreview(dlg, kind, id, { index });
    dlg.row(t('production.common.levelLabel'), levelText(facility.level));
    if (id) {
      const todayRate = marketRate(dlg.w, id);
      dlg.row(t('production.facilityDetail.product'), productName(id), todayRate && assignedName(id) !== productName(id) ? { valueMarketRate: todayRate } : undefined);
      // The dialog's yield float rises from the stock amount instead of the countdown.
      dlg.yieldAnchor({ type: 'facility', kind, index });
      dlg.row(t('production.facilityDetail.stock'), portions(quantity(dlg.w, id)));
      if (facility.batch) {
        dlg.row(t('production.output.thisBatchOutput'), portions(facility.batch.amount));
        dlg.countdown(t('production.facilityDetail.untilHarvest'), { type: 'facility', kind, index }, { format: remainingTime, yieldFloat: false });
      }
      if (facility.recipe && facility.recipe !== facility.batch?.id) {
        const nextName = assignedName(facility.recipe);
        dlg.row(t('production.output.nextAssigned'), nextName, { valueMarketRate: nextName === productName(facility.recipe) ? marketRate(dlg.w, facility.recipe) : 0 });
      }
      if (facility.recipe) {
        const output = facilityOffer(dlg.w, kind, index, 1n)?.currentNextOutput;
        if (output != null && output !== facility.batch?.amount) dlg.row(t('production.output.nextBatchOutput'), portions(output));
        dlg.row(t('production.output.nextDuration'), remainingTime(productionDurationMs(dlg.w, facility.recipe)));
      }
    }
    if (actions && id) {
      const quote = facilityOffer(dlg.w, kind, index, 1n);
      dlg.buttons([
        { label: assignmentLabel(kind, true), onClick: () => chooseFacility(dlg, kind, index), guide: 'slot.' + kind + '.' + index + '.switch' },
        { label: t('production.common.upgrade'), tone: 'gold', onClick: () => improveFacility(dlg, kind, index),
          disabled: !quote?.affordable, reason: coinShortfall(quote?.cost, dlg.w.coins), guide: 'slot.' + kind + '.' + index + '.upgrade' },
      ], { style: 'production' });
    }
    if (compactMode && id) {
      const label = facilityName(kind);
      dlg.button(t('production.common.clear', { place: label }), () => clearProduction(ui, 'clearFacility', kind, index, label, dlg));
    } else if (!id) {
      const quote = facilityOffer(dlg.w, kind, index, 1n);
      dlg.button(t('production.common.upgrade'), () => improveFacility(dlg, kind, index), {
        ...confirm, disabled: !quote?.affordable, reason: coinShortfall(quote?.cost, dlg.w.coins), guide: 'slot.' + kind + '.' + index + '.upgrade',
      });
    }
  });
}

function facilityCard(ui, kind, index, facility) {
  const crop = kind === 'C';
  const place = facilityName(kind);
  const active = facility.batch;
  const id = active?.id ?? facility.recipe;
  const item = catalog.items[id];
  const openDetails = () => facilityDetails(ui, kind, index);
  const upgradeQuote = item ? facilityOffer(ui.w, kind, index, 1n) : null;
  const actions = [{
    label: assignmentLabel(kind, Boolean(item)), tone: item ? 'plain' : 'green',
    onClick: () => chooseFacility(ui, kind, index), guide: 'slot.' + kind + '.' + index + (item ? '.switch' : '.assign'),
  }];
  if (item) actions.push({
    label: t('production.common.upgrade'), tone: 'gold', onClick: () => improveFacility(ui, kind, index),
    disabled: !upgradeQuote?.affordable, reason: coinShortfall(upgradeQuote?.cost, ui.w.coins), guide: 'slot.' + kind + '.' + index + '.upgrade',
  });
  ui.card((body) => {
    body.feature(facilityImage(kind, id), (copy) => {
      if (!item) {
        copy.heading(emptySlotName(kind), { style: 'production' });
        return;
      }
      const level = levelText(facility.level);
      const todayRate = marketRate(ui.w, id);
      const name = assignedName(id);
      const product = productName(id);
      copy.heading(name, { style: 'production', aside: crop && !todayRate ? level : undefined, marketRate: name === product ? todayRate : 0 });
      const badges = [...(!crop || todayRate ? [{ label: level }] : []), ...lineTags(ui.w, id, facility)];
      if (badges.length) copy.badges(badges, { style: 'production' });
      const amount = active?.amount ?? upgradeQuote?.currentOutput;
      if (amount != null) {
        copy.row(crop ? t('production.output.cropPerBatch') : t('production.output.perBatchOutputOf', { item: product }),
          t('production.common.portions', { amount: compact(amount) }), {
            style: 'metric', icon: id, marketRate: name === product ? 0 : todayRate,
          });
        copy.row(t('production.output.total'), compact(BigInt(amount) * marketUnitPrice(ui.w, id)), { style: 'metric' });
      }
      if (active) {
        const reference = { type: 'facility', kind, index };
        copy.countdown(t('production.facilityDetail.untilHarvest'), reference, { format: remainingTime, style: 'metric', icon: 'clock' });
        copy.batchProgress(active, reference);
        if (facility.recipe !== active.id) {
          copy.row(t(crop ? 'production.output.nextSown' : 'production.output.nextAssigned'), assignedName(facility.recipe), { style: 'metric' });
        }
      }
    }, {
      ratio: 0.36, style: 'facility', artAspect: facilityArtAspects[kind], onClick: openDetails, copyClick: true, guide: 'slot.' + kind + '.' + index + '.open',
      linePreview: { kind, index },
    });
  }, {
    style: 'production',
    footer: (footer) => footer.buttons(actions, { style: 'production' }),
    cornerAction: item ? {
      label: t('production.common.clear', { place }),
      onClick: () => clearProduction(ui, 'clearFacility', kind, index, place),
    } : undefined,
  });
}

// A locked item gets no link to the recipe atlas, which previews unlocked recipes only.
function sourceSummary(ui, kind, id, note) {
  const item = catalog.items[id];
  if (item?.kind?.[0] !== kind) return;
  ui.card((card) => {
    const body = card ?? ui;
    if (kind === 'I' || kind === 'P') {
      const todayRate = marketRate(ui.w, id);
      if (todayRate) body.item(id, itemName(id), note, { marketRate: todayRate });
      else body.item(id, itemName(id), note);
    }
    else facilityPreview(body, kind, id, { note });
  });
}

function productionFocusIndex(local, kind, purchasedIndex, sourceId, sourceIndex, list) {
  if (local.focusPurchasedKind === kind) {
    delete local.focusPurchasedKind;
    return purchasedIndex;
  }
  // A directed slot (task navigation) is positioned once, then dropped.
  if (local.focusSlot !== undefined) {
    const slotIndex = list.findIndex(({ index }) => index === local.focusSlot);
    delete local.focusSlot;
    if (slotIndex >= 0) return slotIndex;
  }
  if (sourceIndex < 0 || local.positionedSourceId === sourceId) return -1;
  local.positionedSourceId = sourceId;
  return sourceIndex;
}

export function capsuleDuration(durationMs) {
  const seconds = Math.floor(durationMs / 1000);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds % 3600 / 60);
  const rest = seconds % 60;
  if (hours === 0 && minutes === 0 && rest > 0) return t('production.time.seconds', { s: rest });
  if (hours === 0 && rest > 0) return t('production.time.minutesSeconds', { m: minutes, s: rest });
  if (hours === 0) return t('production.time.capsuleMinutes', { m: minutes });
  const span = minutes > 0 ? t('production.time.capsuleHoursMinutes', { h: hours, m: minutes })
    : t('production.time.capsuleHours', { h: hours });
  return rest === 0 ? span : span + ' ' + t('production.time.seconds', { s: rest });
}

// Disabled when the category has no running batch, fewer capsules than one step, or a selectable
// maximum of 0 (spec 10.4). Facilities have no stall cutoff, so only stations simulate; one step is
// enough to tell whether the maximum is 0 (stall or guard within one step).
function capsuleUsable(world, kind) {
  let states = capsuleFooterStates.get(world);
  if (!states) capsuleFooterStates.set(world, states = new Map());
  const owned = world.capsules ?? 0n;
  const slots = isWorkshop(kind) ? world.stations[kind] : world.facilities[kind];
  const running = slots.filter((slot) => slot.recipe && slot.batch);
  const cached = states.get(kind);
  if (cached?.owned === owned && cached.running === running.length) return cached.usable;
  let usable = owned >= capsuleStep && running.length > 0;
  if (usable && isWorkshop(kind)) usable = capsuleUseOffer({ ...world, capsules: capsuleStep }, kind).maximum > 0n;
  states.set(kind, { owned, running: running.length, usable });
  return usable;
}

function capsuleReason(world, kind) {
  if ((world.capsules ?? 0n) < capsuleStep) return t('production.capsule.notEnough');
  const slots = isWorkshop(kind) ? world.stations[kind] : world.facilities[kind];
  return t(slots.some((slot) => slot.recipe && slot.batch) ? 'production.capsule.nothingToSpeed' : 'production.capsule.idle');
}

// Shortcut disabled reason: the first limit that equals the selectable maximum (stall, per-use cap, owned, guard).
function capsuleLimitReason(offer) {
  if (offer.stallMinutes !== null && offer.minutes === offer.stallMinutes) return t('production.capsule.stalled');
  if (offer.maximum === capsuleUseLimit) return t('production.capsule.useLimit', { amount: compact(capsuleUseLimit) });
  if (offer.maximum === offer.owned / capsuleStep * capsuleStep) return t('production.capsule.notEnough');
  return t('production.capsule.tooMany');
}

function accelerate(ui, kind) {
  const state = { world: null, offer: null, amount: 0n, preview: null, pending: false };
  const quote = (world) => {
    state.world = world;
    state.offer = capsuleUseOffer(world, kind);
    const { maximum } = state.offer;
    state.amount = state.amount > maximum ? maximum : state.amount || (maximum < capsuleStep ? maximum : capsuleStep);
    state.preview = state.amount === maximum ? state.offer : previewCapsuleUse(world, kind, state.amount);
  };
  const choose = (dlg, amount) => {
    if (state.pending) return;
    const { maximum } = state.offer;
    const next = amount < capsuleStep ? capsuleStep : amount > maximum ? maximum : amount;
    if (next === state.amount || next <= 0n) return;
    const world = dlg.currentWorld();
    const preview = previewCapsuleUse(world, kind, next);
    if (preview.valid) {
      state.amount = next;
      state.preview = preview;
    } else quote(world);
    dlg.refresh();
  };
  ui.dialog(() => t('production.capsule.title', { place: t('production.capsuleCategory.' + kind) }), (dlg) => {
    if (state.world !== dlg.w) quote(dlg.w);
    const { offer, amount, preview } = state;
    const usable = offer.maximum > 0n;
    dlg.itemQuantity('time-capsule', t('production.capsule.name'), compact(offer.owned));
    dlg.stepper(compact(amount, 2, 10n ** 15n), () => choose(dlg, amount - capsuleStep), () => choose(dlg, amount + capsuleStep));
    dlg.buttons(capsuleShortcuts.map((shortcut) => {
      const target = shortcut === 'max' ? offer.maximum : shortcut;
      return {
        label: shortcut === 'max' ? t('production.capsule.max') : compact(target),
        tone: usable && target === amount ? 'gold' : 'plain',
        // Shortcuts beyond the selectable maximum are disabled rather than clamped.
        disabled: state.pending || !usable || target > offer.maximum,
        reason: state.pending ? undefined : !usable ? capsuleReason(dlg.w, kind) : capsuleLimitReason(offer),
        onClick: () => choose(dlg, target),
      };
    }));
    dlg.detailRows([
      { label: t('production.capsule.duration'), value: capsuleDuration(preview.durationMs) },
      { label: t('production.capsule.cost'), value: compact(amount) },
      { label: t('production.capsule.batches'), value: compact(preview.batches) },
    ]);
    if (!usable) dlg.text(t('production.capsule.unusable'), { muted: true });
    dialogButtons(dlg, t(state.pending ? 'production.capsule.accelerating' : 'production.capsule.accelerate'), async () => {
      if (state.pending || !usable || !dlg.isActive()) return;
      state.pending = true;
      dlg.refresh();
      try {
        if (await dlg.action('useCapsules', kind, amount, preview.durationMs, preview.batches)) {
          dlg.close();
          return;
        }
        if (dlg.isActive()) quote(dlg.currentWorld());
      } finally {
        state.pending = false;
        if (dlg.isActive()) dlg.refresh();
      }
    }, state.pending || !usable, undefined, state.pending ? undefined : capsuleReason(dlg.w, kind));
  });
}

function capsuleFooter(ui, kind, quote, purchase) {
  return (footer) => {
    const price = quote.atLimit ? t('production.purchase.full') : t('management.units.coins', { amount: compact(quote.cost) });
    footer.row(placeName(kind) + ' ' + lineCapacity(quote), price, { compact: true, noWrap: true });
    footer.buttons([
      { label: t('production.capsule.accelerate'), tone: 'plain', disabled: !capsuleUsable(ui.w, kind), reason: capsuleReason(ui.w, kind), onClick: () => accelerate(ui, kind) },
      { tone: 'gold', ...purchase },
    ], { style: 'production' });
  };
}

function facilitySlots(world, kind) {
  return world.facilities[kind].map((slot, index) => ({ slot, index }));
}

export function renderProduction(ui, kind = facilityTabs[ui.local.tab] ?? 'C') {
  const scope = (world) => facilitySlots(world, kind);
  const list = scope(ui.w);
  const zoomLevel = productionLayout(ui, kind, list, scope);
  const compactMode = zoomLevel === zoomCompact;
  const focus = catalog.items[ui.local.id]?.kind === kind ? ui.local.id : null;
  const sourceIndex = focus ? list.findIndex(({ slot }) => slot.recipe === focus || slot.batch?.id === focus) : -1;
  if (sourceIndex < 0) sourceSummary(ui, kind, focus, t('production.page.facilityNote', { place: facilityName(kind) }));
  const quote = facilityOffer(ui.w, kind);
  if (list.length) {
    const focusIndex = productionFocusIndex(ui.local, kind, list.length - 1, focus, sourceIndex, list);
    if (zoomLevel === zoomTiles) productionTiles(ui, kind, list, focusIndex);
    else ui.scrollList(list, (cell, { slot, index }) => {
      if (compactMode) compactProductionCard(cell, kind, index, slot);
      else facilityCard(cell, kind, index, slot);
    }, { columns: compactMode ? 'auto' : 1, equalHeight: true, focusIndex });
  } else {
    // Without an unlocked variety of this kind the facility cannot be bought yet: point to research instead.
    ui.empty(t((quote?.varietyLocked ? 'production.page.researchHint.' : 'production.page.emptyHint.') + kind), {
      icon: emptyListIcons[kind],
      ...(quote?.varietyLocked && {
        action: { label: t('production.common.goResearch'), onClick: () => ui.go('研究', { tab: '品质' }) },
      }),
    });
  }
  // Fixed page footer: must stay the last draw call of the page.
  ui.footer(capsuleFooter(ui, kind, quote, {
    label: purchaseLabel(kind), onClick: () => purchaseFacility(ui, kind), disabled: !quote?.affordable, guide: 'purchase.' + kind,
    reason: purchaseReason(quote, ui.w.coins, kind),
  }));
}

function workshopRecipes(ui, kind, source) {
  return ui.w.unlocked.filter((id) => {
    const item = catalog.items[id];
    return item?.kind?.[0] === kind && (source === sources[0] || item.sources.includes(source));
  });
}

function chooseRecipe(ui, kind, index, source) {
  let sourceFilter = source;
  ui.dialog(t('production.choose.recipe'), (dlg) => {
    const station = dlg.w.stations[kind][index];
    if (!station) return;
    sourceTabs(dlg, sourceFilter, (value) => {
      sourceFilter = value;
      dlg.local.scroll = 0;
      dlg.local.indexKeyboard = 0;
      dlg.refresh();
    }, { sticky: true, style: 'filter', compact: true });
    const choiceFilter = choiceFilterTabs(dlg, 'assign.' + kind);
    const choices = filterChoices(dlg.w, kind, workshopRecipes(dlg, kind, sourceFilter), choiceFilter);
    if (!choices.length) {
      dlg.empty(t('production.choose.noneRecipes'));
      dlg.button(t('production.common.goResearch'), () => dlg.go('研究', { tab: '品质' }), confirm);
    } else {
      replacementChoices(dlg, kind, choices, (id) => id === station.recipe && (!station.batch || station.batch.id === id),
        ({ id }) => confirmPlanChange(dlg, changedPlanLines(dlg.currentWorld(), kind, [index], id), true,
          () => submit(dlg, 'arrangeStation', [kind, index, id], null,
            t(station.batch ? 'production.assign.recipeSwitched' : 'production.assign.recipeArranged')), dlg));
    }
  });
}

function purchaseStation(ui, kind) {
  const title = () => t('production.purchase.station', { place: stationName(kind) });
  ui.dialog(title, (dlg) => {
    const quote = stationOffer(dlg.w, kind);
    if (!quote) return;
    dlg.row(t('production.purchase.coinsOwnedNeeded'), compact(dlg.w.coins) + ' / ' + compact(quote.cost));
    dlg.row(t('production.purchase.stationCount'), lineCapacity(quote), { noWrap: true });
    dialogButtons(dlg, t('harbor.pick'), () => dlg.placeOnMap(kind, quote.cost), !quote.affordable, undefined, purchaseReason(quote, dlg.w.coins), 'confirm.purchase');
  });
}

function improveStation(ui, kind, index) {
  let selected = upgradeOptions[0];
  const state = { pending: false };
  ui.dialog(t('production.common.upgradeTitle', { place: stationName(kind) }), (dlg) => {
    const station = dlg.w.stations[kind][index];
    if (!station) return;
    const quote = stationUpgradeOffer(dlg.w, kind, index, selected.steps);
    if (!quote) return;
    const id = station.recipe ?? station.batch?.id;
    const item = catalog.items[id];
    if (item) dlg.item(id, itemName(id), sourceList(item), { marketRate: marketRate(dlg.w, id) });
    dlg.buttons(upgradeOptions.map((option) => ({
      label: upgradeOptionLabel(option),
      tone: option === selected ? 'gold' : 'plain',
      disabled: state.pending,
      onClick: () => {
        if (state.pending) return;
        selected = option;
        dlg.refresh();
      },
    })), { style: 'production' });
    dlg.row(t('production.common.levelLabel'), { from: compact(station.level), to: compact(quote.target) }, { style: 'comparison' });
    // An empty station has no next-batch output to compare.
    if (quote.currentOutput != null && quote.output != null) {
      dlg.row(item ? t('production.output.stationPerBatchOf', { item: itemName(id) }) : t('production.output.perBatchOutput'), {
        from: t('production.common.pieces', { amount: compact(quote.currentOutput) }),
        to: t('production.common.pieces', { amount: compact(quote.output) }),
      }, { style: 'comparison', icon: item ? id : undefined });
    }
    dlg.materialTable([{ id: 'coin', label: t('production.common.coin'), owned: dlg.w.coins, needed: quote.cost }], { style: 'balance' });
    dlg.text(t(station.batch ? 'production.station.upgradeNoteActive' : 'production.station.upgradeNoteIdle'), { muted: true });
    dialogButtons(dlg, t(state.pending ? 'production.common.upgrading' : 'production.common.confirmUpgrade'), () => submit(dlg, 'upgradeStation', [kind, index, selected.steps], null,
      t('production.common.upgradedTo', { level: compact(quote.target) }), {
        keepOpen: true, state,
        isCurrent: () => currentUpgradeQuote(dlg, stationUpgradeOffer, kind, index, selected.steps, quote),
      }), state.pending || !quote.affordable, 'production', state.pending ? undefined : coinShortfall(quote.cost, dlg.w.coins), 'confirm.upgrade');
  }, { variant: 'facility-upgrade' });
}

function sourceButton(ui, id) {
  ui.button(t('production.station.sourceOf', { item: itemName(id) }), () => ui.go('图鉴', { id }));
}

function requirementRows(ui, recipe, { withLinks = false, style, level = '1' } = {}) {
  if (!recipe) return [];
  const requirements = stationRequirements(ui.w, recipe, BigInt(level));
  if (!requirements.length) return requirements;
  ui.materialTable(requirements.map((row) => ({ ...row, label: itemName(row.id), marketRate: marketRate(ui.w, row.id) })), {
    style, ownedLabel: t('hud.material.available'),
  });
  if (withLinks) for (const { id, owned, needed } of requirements) {
    if (owned < needed) sourceButton(ui, id);
  }
  return requirements;
}

// The manager of a workshop station's kind: 料坊 for I stations, 工房 for P stations.
const stationManagers = { I: 'processing', P: 'refining' };

function reserveButtons(ui, requirements, kind) {
  const blocked = requirements.filter(({ id, owned, needed }) => owned < needed && quantity(ui.w, id) >= needed);
  for (const { id } of blocked) {
    const label = blocked.length === 1 ? t('production.station.adjustReserve')
      : t('production.station.adjustReserveOf', { item: itemName(id) });
    ui.button(label, () => reservePanel(ui, id, stationManagers[kind]));
  }
}

function stationBadge(world, station) {
  let key = 'waitingAssign';
  if (station.batch) key = 'producing';
  else if (station.recipe) {
    const requirements = stationRequirements(world, station.recipe, BigInt(station.level));
    const waiting = requirements.filter(({ owned, needed }) => owned < needed);
    key = waiting.length && waiting.every(({ id, needed }) => quantity(world, id) >= needed)
      ? 'reserved' : 'waitingMaterials';
  }
  // Every status badge keeps the width of the longest status text in the current language.
  const minCharacters = Math.max(...stationBadgeKeys.map((name) => Array.from(t('production.station.' + name)).length));
  return { label: t('production.station.' + key), tone: station.batch ? 'green' : 'blocked', minCharacters };
}

function stationProgress(ui, batch, kind, index, { yieldFloat = true } = {}) {
  const reference = { type: 'station', kind, index };
  ui.countdown(t('production.station.remaining'), reference, {
    format: remainingTime, inactiveText: t('production.station.paused'), inactiveTone: 'danger', yieldFloat,
  });
  ui.batchProgress(batch, reference);
}

function openSources(ui, requirements) {
  const waitingFor = requirements.filter(({ owned, needed }) => owned < needed);
  const materials = waitingFor.length ? waitingFor : requirements;
  if (materials.length === 1) {
    ui.go('图鉴', { id: materials[0].id });
    return;
  }
  ui.dialog(t('production.station.sourcesTitle'), (dlg) => {
    for (const { id } of materials) sourceButton(dlg, id);
  });
}

// `actions` (opened from a tile, which has no buttons of its own) adds the replace-recipe entry; `source`
// is the page's source filter for the recipe choice.
function stationDetails(ui, kind, index, compactMode = false, { actions = false, source = sources[0] } = {}) {
  ui.dialog(t('production.common.detailsTitle', { place: stationName(kind) }), (dlg) => {
    const station = dlg.w.stations[kind][index];
    if (!station) return;
    const active = station.batch;
    const id = active?.id ?? station.recipe;
    const item = catalog.items[id];
    const quote = stationUpgradeOffer(dlg.w, kind, index, 1n);
    const output = quote?.currentOutput;
    const pieces = (amount) => t('production.common.pieces', { amount: compact(amount) });
    dlg.badges([stationBadge(dlg.w, station)], { style: 'production' });
    dlg.row(t('production.common.levelLabel'), levelText(station.level));
    const priorityRow = () => dlg.row(t('production.station.priority'),
      t(station.priority ? 'production.station.priorityHigh'
        : orderLine(dlg.w, station.recipe) ? 'production.station.priorityOrder' : 'production.station.priorityNormal'),
      { help: dlg.pageHelp?.('priority', stationManagers[kind]) });
    if (item) {
      dlg.item(id, itemName(id), sourceList(item), { marketRate: marketRate(dlg.w, id), linePreview: { kind, index } });
      priorityRow();
      // The dialog's yield float rises from the stock amount instead of the countdown.
      dlg.yieldAnchor({ type: 'station', kind, index });
      dlg.row(t('production.station.stock'), pieces(quantity(dlg.w, id)));
      dlg.row(t(active ? 'production.output.thisBatchOutput' : 'production.output.perBatchOutput'), pieces(active?.amount ?? output));
      if (active && output != null && output !== active.amount) dlg.row(t('production.output.nextBatchOutput'), pieces(output));
      stationProgress(dlg, active, kind, index, { yieldFloat: false });
      const next = catalog.items[station.recipe];
      if (next) {
        dlg.row(t('production.station.nextRecipe'), itemName(station.recipe), { valueMarketRate: marketRate(dlg.w, station.recipe) });
        dlg.row(t('production.output.nextDuration'), remainingTime(productionDurationMs(dlg.w, station.recipe)));
        const level = stationMultiplier(station.level);
        const materialValue = Object.entries(next.inputs).reduce(
          (sum, [material, amount]) => sum + marketUnitPrice(dlg.w, material) * BigInt(amount) * level, 0n,
        );
        const valueAdded = marketUnitPrice(dlg.w, station.recipe) * output - materialValue;
        dlg.row(t('production.station.valueAdded'), t('production.station.valueAddedAmount', { amount: compact(valueAdded) }));
        if (valueAdded < 0n) {
          dlg.text(t('production.station.negativeValue'), { muted: true });
        }
        dlg.text(t(active ? 'production.station.nextMaterials' : 'production.station.materials'), { muted: true });
        const requirements = requirementRows(dlg, station.recipe, { withLinks: true, level: station.level });
        if (compactMode && requirements.length && requirements.every(({ owned, needed }) => owned >= needed)) {
          dlg.button(t('production.station.viewSources'), () => openSources(dlg, requirements));
        }
        reserveButtons(dlg, requirements, kind);
      }
    } else {
      dlg.item(emptyStationArt[kind], emptySlotName(kind), undefined, { linePreview: { kind, index } });
      priorityRow();
      stationProgress(dlg, active, kind, index, { yieldFloat: false });
    }
    dlg.buttons([
      ...(actions && id ? [{ label: t('production.assign.recipeReplace'), onClick: () => chooseRecipe(dlg, kind, index, source), guide: 'slot.' + kind + '.' + index + '.switch' }] : []),
      {
        label: t(station.priority ? 'production.station.setNormal' : 'production.station.setHigh'),
        onClick: async () => {
          if (!await dlg.action('setStationPriority', kind, index, !station.priority)) return;
          dlg.float?.(t(station.priority ? 'production.station.setNormalDone' : 'production.station.setHighDone'));
          dlg.refresh();
        },
      },
      {
        label: t('production.common.upgrade'), tone: 'gold', onClick: () => improveStation(dlg, kind, index),
        disabled: !quote?.affordable, reason: coinShortfall(quote?.cost, dlg.w.coins), guide: 'slot.' + kind + '.' + index + '.upgrade',
      },
    ], { style: 'production' });
    if (compactMode && id) {
      const label = stationName(kind);
      dlg.button(t('production.common.clear', { place: label }), () => clearProduction(ui, 'clearStation', kind, index, label, dlg));
    }
  });
}

function stationCard(ui, kind, index, station, source) {
  const active = station.batch;
  const id = active?.id ?? station.recipe;
  const item = catalog.items[id];
  const badge = stationBadge(ui.w, station);
  const level = { label: levelText(station.level) };
  const priority = station.priority ? [{ label: t('production.station.priorityHigh'), tone: 'priority' }] : [];
  const openDetails = () => stationDetails(ui, kind, index);
  const upgradeQuote = stationUpgradeOffer(ui.w, kind, index, 1n);
  const upgrade = {
    label: t('production.common.upgrade'), tone: 'gold', onClick: () => improveStation(ui, kind, index),
    disabled: !upgradeQuote?.affordable, reason: coinShortfall(upgradeQuote?.cost, ui.w.coins), guide: 'slot.' + kind + '.' + index + '.upgrade',
  };
  let requirements = [];
  ui.card((body) => {
    body.feature(item ? id : emptyStationArt[kind], (copy) => {
      copy.heading(item ? itemName(id) : emptySlotName(kind), {
        style: 'production', marketRate: item ? marketRate(ui.w, id) : undefined,
      });
      copy.badges([level, badge], { style: 'production' });
      stationProgress(copy, active, kind, index);
      // Optional badges can wrap, so keep them below the shared progress row.
      const tags = item ? [...lineTags(ui.w, id, station), ...priority] : priority;
      if (tags.length) copy.badges(tags, { style: 'production' });
      if (!item) return;
      copy.stats([
        { label: t('production.station.stock'), value: compact(quantity(ui.w, id)) },
        {
          label: t(active ? 'production.output.thisBatchOutput' : 'production.output.perBatchOutput'),
          value: t('production.common.pieces', { amount: compact(active?.amount ?? upgradeQuote?.currentOutput) }),
        },
      ], { style: 'workshop' });
    }, {
      onClick: openDetails, copyClick: true, linePreview: { kind, index }, guide: 'slot.' + kind + '.' + index + '.open',
    });
    if (!item) return;
    body.text(t(active ? 'production.station.nextMaterials' : 'production.station.materials'), { muted: true });
    requirements = requirementRows(body, station.recipe, { style: 'workshop', level: station.level });
  }, {
    style: 'production',
    bleedWorkshopArt: true,
    footer: (footer) => {
      if (requirements.length) {
        footer.button(t('production.station.viewSources'), () => openSources(ui, requirements), { style: 'production' });
        reserveButtons(footer, requirements, kind);
      }
      footer.buttons([
        {
          label: assignmentLabel(kind, Boolean(item)), tone: item ? 'plain' : 'green',
          onClick: () => chooseRecipe(ui, kind, index, source), guide: 'slot.' + kind + '.' + index + (item ? '.switch' : '.assign'),
        },
        upgrade,
      ], { style: 'production' });
    },
    cornerAction: item ? {
      label: t('production.common.clear', { place: stationName(kind) }),
      outline: 0xffffff,
      onClick: () => clearProduction(ui, 'clearStation', kind, index, stationName(kind)),
    } : undefined,
  });
}

function workshopSlots(world, kind, source) {
  return world.stations[kind].map((slot, index) => ({ slot, index })).filter(({ slot }) => {
    if (source === sources[0] || (!slot.recipe && !slot.batch)) return true;
    const current = catalog.items[slot.batch?.id];
    const next = catalog.items[slot.recipe];
    return current?.sources.includes(source) || next?.sources.includes(source);
  });
}

export function renderWorkshop(ui, kind = ui.local.tab === '工房' ? 'P' : 'I') {
  const local = ui.local;
  const sourceKey = 'workshopSource' + kind;
  const focus = catalog.items[local.id]?.kind?.[0] === kind ? local.id : null;
  // A directed source filter applies only without an item focus, and is consumed once.
  if (!focus && sources.includes(local.focusSource)) local[sourceKey] = local.focusSource;
  delete local.focusSource;
  const source = !focus && sources.includes(local[sourceKey]) ? local[sourceKey] : sources[0];
  sourceTabs(ui, source, (value) => {
    local[sourceKey] = value;
    local.id = null;
    delete local.positionedSourceId;
    local.scroll = 0;
    ui.refresh();
  }, { style: 'filter', compact: true });
  const scope = (world) => workshopSlots(world, kind, source);
  const list = scope(ui.w);
  const zoomLevel = productionLayout(ui, kind, list, scope, source);
  const compactMode = zoomLevel === zoomCompact;
  const sourceIndex = focus ? list.findIndex(({ slot }) => slot.recipe === focus || slot.batch?.id === focus) : -1;
  if (sourceIndex < 0) sourceSummary(ui, kind, focus, t('production.page.stationNote', { place: stationName(kind) }));
  if (list.length) {
    const focusIndex = productionFocusIndex(local, kind, list.length - 1, focus, sourceIndex, list);
    if (zoomLevel === zoomTiles) productionTiles(ui, kind, list, focusIndex, source);
    else ui.scrollList(list, (cell, { slot, index }) => {
      if (compactMode) compactProductionCard(cell, kind, index, slot, source);
      else stationCard(cell, kind, index, slot, source);
    }, { columns: compactMode ? 'auto' : 1, equalHeight: true, focusIndex });
  } else ui.empty(t('production.page.noStations'), { icon: 'nav-workshop' });
  const quote = stationOffer(ui.w, kind);
  // Fixed page footer: must stay the last draw call of the page.
  ui.footer(capsuleFooter(ui, kind, quote, {
    label: t('production.purchase.station', { place: stationName(kind) }), onClick: () => purchaseStation(ui, kind), disabled: !quote?.affordable, guide: 'purchase.' + kind,
    reason: purchaseReason(quote, ui.w.coins),
  }));
}

// Map hits reuse the production page's own selectors and detail dialogs.
export function openMappedLine(ui,kind,index) {
  const slot=slotAt(ui.w,kind,index);
  if (!slot) return;
  const active=slot.recipe||slot.batch;
  if(isWorkshop(kind)) {
    if(!active) chooseRecipe(ui,kind,index,sources[0]);
    else stationDetails(ui,kind,index,true,{actions:true,source:sources[0]});
  } else if (!active) chooseFacility(ui,kind,index);
  else facilityDetails(ui,kind,index,true,{actions:true});
}

export function drawPlotChoices(dlg,plot,returnKind) {
  const waiting = pendingLines(dlg.w);
  const existing = plot && dlg.w.decorations?.find(d => d.x === plot.x && d.z === plot.z);
  const tabs = waiting.length ? ['pending', 'lines', 'decor'] : ['lines', 'decor'];
  const selected = tabs.includes(dlg.local.buildTab) ? dlg.local.buildTab : existing || returnKind ? 'decor' : tabs[0];
  dlg.tabs(tabs.map(key => ({key, label:t('harbor.' + key)})), selected, key => {
    dlg.local.buildTab = key;
    dlg.local.indexKeyboard = 0;
    dlg.local.scroll = 0;
    dlg.refresh();
  }, {style:'segmented', sticky:true});
  const pairs = items => {
    for (let i=0; i<items.length; i+=2) dlg.buttons(items.slice(i,i+2), {style:'production'});
  };
  if (selected === 'decor') {
    const groups = Object.keys(decorationGroups);
    const category = dlg.local.decorGroup ??
      groups.find(key => decorationGroups[key].includes(returnKind ?? existing?.kind)) ?? groups[0];
    dlg.tabs(groups.map(key => ({key,label:t('harbor.'+key)})), category, key => {
      dlg.local.decorGroup = key;
      dlg.local.scroll = dlg.local.indexKeyboard = 0;
      dlg.refresh();
    }, {style:'filter', compact:true, sticky:true});
    dlg.decorationCards(decorationGroups[category].map(kind => ({
      kind, label:t('harbor.'+kind),
    })), item => dlg.placeOnMap(item.kind,0n,plot));
    dlg.text(t('harbor.decorHint'), {muted:true, fontSize:14});
    return;
  }
  if (selected === 'pending') {
    pairs(waiting.map(({kind,index}) => {
      const title = isWorkshop(kind)?stationName(kind):facilityName(kind);
      const slot = slotAt(dlg.w,kind,index);
      return {
        label:title+' '+(index+1)+' · '+t('harbor.free'),
        icon:slot.recipe || emptyStationArt[kind] || emptyListIcons[kind],
        onClick:()=>dlg.placeOnMap(kind,0n,plot,index),
      };
    }));
    dlg.text(t('harbor.coveredHint'), {muted:true, fontSize:14});
    return;
  }
  const choice = kind => {
    const workshop = isWorkshop(kind);
    const q = workshop ? stationOffer(dlg.w,kind) : facilityOffer(dlg.w,kind);
    const title = workshop ? stationName(kind) : facilityName(kind);
    const price = q.atLimit ? t('production.purchase.full') : compact(q.cost);
    return {
      label: title+' · '+price, icon: workshop ? emptyStationArt[kind] : emptyListIcons[kind],
      disabled: !q.affordable, reason: purchaseReason(q,dlg.w.coins,kind),
      onClick: () => dlg.placeOnMap(kind,q.cost,plot),
    };
  };
  pairs(['C','L','F','M','I','P'].map(choice));
  dlg.text(t('harbor.coveredHint'), {muted:true, fontSize:14});
}
