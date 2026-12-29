import {
  batchUpgradeOffer, catalog, facilityOffer, lineUpgradeKinds, lineUpgradeOffer, productionDurationMs, quantity,
  stationOffer, stationRequirements, stationUpgradeOffer, upgradeLineKinds,
} from '../game/world.ts';
import { marketRate, marketUnitPrice } from '../game/market.ts';
import { decorationGroups, pendingLines } from '../game/harbor.ts';
import { commerceKinds, isCommerceKind } from '../game/production-lines.ts';
import { entertainmentKinds, isEntertainmentKind } from '../game/entertainment-catalog.ts';
import { houseKinds, isHouseKind } from '../game/house-catalog.ts';
import { decorationUnlocked } from '../game/crop-decorations.ts';
import { countDecorations, decorationAtLimit, decorationQuote } from '../game/decoration-economy.ts';
import { orderItemTags } from '../game/orders.ts';
import { capsuleStep, capsuleUseLimit, capsuleUseOffer, previewCapsuleUse } from '../game/capsules.ts';
import { autoPlanCounts, autoPlanKinds, autoPlanSettings, planAutoLines } from '../game/auto-plan.ts';
import { computeAutoPlan } from '../platform/plan-compute.ts';
import { hoursLabel, reservePanel } from './management-pages.ts';
import { renderLineOverviewManager, renderManager } from './manager-page.ts';
import { compact } from './numbers.ts';
import { t } from '../i18n/index.ts';
import { itemName, itemSubject, sourceLabel } from '../i18n/game-text.ts';

// Internal source filter values; shown through sourceLabel.
const sources = ['全部', '农业', '畜牧', '水产', '矿业'];
const facilityTabs = { 田地: 'C', 畜牧: 'L', 鱼塘: 'F', 矿洞: 'M' };
const facilityKinds = new Set(['C', 'L', 'F', 'M']);
const facilityArtAspects = { C: 1.06, L: 1.11, F: 1.20, M: 1 };
const stationKinds = new Set(['I', 'P']);
const emptyStationArt = { I: 'facility-mill', P: 'facility-kitchen' };
const emptyProductionIcons = {
  C: 'facility-empty-field', L: 'facility-empty-barn', F: 'facility-empty-pond', M: 'facility-empty-mine', ...emptyStationArt,
};
const emptyListIcons = { C: 'facility-field', L: 'facility-hen', F: 'facility-fish', M: 'mining-tab' };
const lineKindIcons = {
  C: 'menu-field', L: 'menu-livestock', F: 'menu-fish', M: 'menu-mine', I: 'menu-processing', P: 'menu-refining',
};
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
// The lowest and highest of a non-empty list of bigint levels.
function levelSpan(levels) {
  let from = levels[0];
  let to = from;
  for (const level of levels) {
    if (level < from) from = level;
    if (level > to) to = level;
  }
  return { from, to };
}
// A level span as text; one level when they are all equal.
function levelRangeText(levels) {
  const { from, to } = levelSpan(levels);
  return from === to ? levelText(from)
    : t('production.common.levelRange', { from: compact(from), to: compact(to) });
}
const upgradeOptionLabel = (option) => option.labelKey ? t(option.labelKey) : option.label;
const sourceList = (item) => item.sources.map(sourceLabel).join(' · ');

// Tabs keep the internal source value as key and show its label.
function sourceTabs(ui, selected, onSelect, options) {
  ui.tabs(sources.map((key) => ({ key, label: sourceLabel(key) })), selected, onSelect, options);
}

// Production line tabs (docs/tasks/2026-12-19-production-line-tabs.md): all six production pages in
// this order on every one of them, the shown page's kind selected. A tab swaps the page in place.
const lineTabPages = [['C', '田地'], ['L', '畜牧'], ['F', '鱼塘'], ['M', '矿洞'], ['I', '料坊'], ['P', '工房']];
function productionLineTabs(ui, kind) {
  // keepScroll: each page keeps its own scroll; the tab must not reset the page being left.
  ui.tabs(lineTabPages.map(([key]) => ({ key, label: t('nav.lineTabs.' + key) })), kind, (key) => {
    const page = lineTabPages.find(([tab]) => tab === key)?.[1];
    if (page) ui.switchProductionPage(page);
  }, { style: 'framed', sticky: true, compact: true, keepScroll: true });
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
// A line arranged by smart production planning (docs/tasks/2026-12-19-smart-production-plan.md §4.1).
const autoLine = (slot) => slot?.auto === true;
const autoTag = () => ({ label: t('production.common.autoTag'), tone: 'teal' });
// The order badge followed by the order-plan or the smart-plan badge, each only when it applies. A line
// never carries both of the last two.
function lineTags(world, id, slot) {
  return [
    ...(orderLine(world, id) ? [orderTag()] : []),
    ...(planCount(slot) ? [planTag()] : autoLine(slot) ? [autoTag()] : []),
  ];
}

// The same tags as one text line for grids (minimal view, batch management): joined when both apply.
function lineTagText(world, id, slot) {
  const [first, second] = lineTags(world, id, slot).map(({ label }) => label);
  return first ? [second ? t('production.common.tagJoin', { a: first, b: second }) : first] : null;
}

function slotAt(world, kind, index) {
  return (isWorkshop(kind) ? world.stations[kind] : world.facilities[kind])?.[index];
}

// Order-plan and smart-plan lines among `indices` that a manual change actually alters: every such
// line when clearing (`id` undefined), only those whose recipe differs from `id` when assigning.
function changedPlanLines(world, kind, indices, id?) {
  const counts = { plan: 0, auto: 0 };
  for (const index of indices) {
    const slot = slotAt(world, kind, index);
    if (!slot || (id !== undefined && slot.recipe === id)) continue;
    if (planCount(slot)) counts.plan += 1;
    else if (autoLine(slot)) counts.auto += 1;
  }
  return counts;
}

// A manual change to order-plan or smart-plan lines asks first; `single` picks the one-line texts,
// otherwise the counts are shown. Both kinds in one change share one confirmation, the order-plan sentence
// first and one closing question last. 「再想想」 only closes the confirmation (back to `origin` or the page);
// 「改吧」 closes it and then runs `commit`, the unchanged original submission. Without such lines `commit`
// runs directly.
function confirmPlanChange(ui, kind, { plan, auto }, single, commit, origin?) {
  if (!plan && !auto) return commit();
  const title = plan && auto ? 'production.autoChange.mixedTitle'
    : plan ? 'production.planChange.title' : 'production.autoChange.title';
  ui.centerConfirm({
    icon: () => lineKindIcons[kind],
    title: () => t(title),
    body: () => [
      plan && (single ? t('production.planChange.single') : t('production.planChange.batch', { count: plan })),
      auto && (single ? t('production.autoChange.single') : t('production.autoChange.batch', { count: auto })),
      t('production.planChange.ask'),
    ].filter(Boolean).join('\n'),
    cancel: () => t('production.planChange.keep'),
    confirm: () => t('production.planChange.confirm'),
    tone: 'gold',
    guide: 'confirm.planChange',
    // `commit` closes the dialog it came from, which waits for the confirmation's Back step.
    async onConfirm() {
      ui.afterConfirm(() => { if (!origin || origin.isActive()) commit(); });
    },
  });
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

export function remainingTime(ms) {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  if (seconds < 60) return t('production.time.seconds', { s: seconds });
  if (seconds >= 3600) return hoursLabel(seconds);
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return remainder ? t('production.time.minutesSeconds', { m: minutes, s: remainder })
    : t('production.time.minutes', { m: minutes });
}

async function submit(ui, name, args, success, feedback, { keepOpen = false, state, isCurrent }: any = {}) {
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

function clearProduction(ui, action, kind, index, label, panel?) {
  return confirmPlanChange(ui, kind, changedPlanLines(ui.currentWorld(), kind, [index]), true, async () => {
    if (!await ui.action(action, kind, index)) return;
    ui.local.id = null;
    delete ui.local.positionedSourceId;
    if (panel) panel.close();
    else ui.refresh();
    ui.float?.(t('production.common.cleared', { place: label }));
  }, panel);
}

function dialogButtons(ui, label, action, disabled = false, style?, reason?, guide?) {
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
function purchaseReason(quote, coins, kind?) {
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
  }, { sticky: true, style: 'filter', compact: true, trailing,
    // Guide mark on the 「全部」 tab while another filter is selected.
    guides: selected === choiceFilterKeys[0] ? undefined : { [choiceFilterKeys[0]]: 'choice.filter.all' } });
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

function batchOutput(world, kind, index, slot, id, upgradeQuote?) {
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
      dialogButtons(dlg, t('production.batch.confirmAction', { action }), () => confirmPlanChange(dlg, kind,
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

// Asked over the batch management dialog `ui`, which stays open with its selection afterwards.
function batchClear(ui, kind, targets) {
  const occupied = () => targets.filter((index) => {
    const slot = slotAt(ui.currentWorld(), kind, index);
    return slot?.recipe || slot?.batch || slot?.planting;
  }).length;
  const cleared = () => ui.float?.(t('production.batch.cleared'));
  ui.centerConfirm({
    icon: () => lineKindIcons[kind],
    title: () => t('production.batch.clearTitle'),
    body: () => {
      const count = occupied();
      return count ? t('production.batch.clearQuestion', { count })
        : t('production.batch.allEmpty', { place: placeName(kind) });
    },
    cancel: () => t('common.cancel'),
    confirm: () => t('production.batch.confirmClear'),
    tone: 'gold',
    disabledReason: () => occupied() ? '' : t('production.batch.allEmpty', { place: placeName(kind) }),
    async onConfirm() {
      const planned = changedPlanLines(ui.currentWorld(), kind, targets);
      if (!planned.plan && !planned.auto) {
        if (!await ui.action('clearProductionBatch', kind, targets)) return 'retry';
        cleared();
        return undefined;
      }
      // Order-plan or smart-plan lines ask once more, after this confirmation has left.
      ui.afterConfirm(() => {
        if (!ui.isActive()) return;
        confirmPlanChange(ui, kind, planned, false, async () => {
          if (await ui.action('clearProductionBatch', kind, targets)) cleared();
        }, ui);
      });
      return undefined;
    },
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
      const before = targets.map((index) => BigInt(slots[index].level));
      dlg.row(t('production.common.levelLabel'), { from: levelRangeText(before), to: levelRangeText(quote.levels) }, { style: 'comparison' });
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
    if (quote) coinCostRow(dlg, quote);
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
        icon: id ?? emptyProductionIcons[kind],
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

// Everything autoPlanCounts reads (auto-plan.ts slotOrigin): per line its recipe, batch item, manual
// priority, whether it has bindings and its smart plan mark, in kind and index order; and the items of
// locked orders, which give the order tags and the complete chains. Equal keys give equal counts.
function autoCountKey(world) {
  const parts = [];
  for (const kind of autoPlanKinds) {
    parts.push(kind);
    const slots = (isWorkshop(kind) ? world.stations[kind] : world.facilities[kind]) ?? [];
    for (const slot of slots) {
      parts.push(`${slot.recipe ?? ''},${slot.batch?.id ?? ''},${slot.priority === true ? 1 : 0}${slot.plans?.length ? 1 : 0}${slot.auto === true ? 1 : 0}`);
    }
  }
  parts.push('O');
  for (const order of world.orders?.active ?? []) if (order.status === 'locked') parts.push(order.item);
  return parts.join(';');
}

// Adjustable line count per kind for the 「智能排产」 button of 「全部产线」. The displayed world is a new
// object on every frame, so the counts are kept by the structural key above: building it walks the
// lines once without the chain classification, which runs only when the key changes.
let autoCountMemo = { key: undefined, counts: {} };
const autoCountWorlds = new WeakMap();
function autoLineCounts(world) {
  const known = autoCountWorlds.get(world);
  if (known) return known;
  const key = autoCountKey(world);
  if (autoCountMemo.key !== key) autoCountMemo = { key, counts: autoPlanCounts(world) ?? {} };
  autoCountWorlds.set(world, autoCountMemo.counts);
  return autoCountMemo.counts;
}

// One change card: line number and level, the origin's tag for a manual or order line, then the swap
// (an idle line shows its empty-slot icon).
function autoChangeCard(cell, world, change) {
  const slot = slotAt(world, change.kind, change.index);
  const tags = change.origin === 'manual' ? [{ label: t('production.autoPlan.manualTag'), tone: 'orange' }]
    : change.origin === 'orderLine' ? [orderTag()] : [];
  cell.card((card) => {
    card.text(t('production.manage.slot', { index: change.index + 1, level: compact(slot?.level ?? 1) }), { fontSize: 12, muted: true });
    if (tags.length) card.badges(tags);
    card.recipeChange(change.from ?? emptyProductionIcons[change.kind], change.to);
  }, { padding: 6, gap: 8, showArrow: false });
}

// Content key of a change card's virtual row (scrollList `virtual`, docs/performance.md §5.4): every
// value autoChangeCard draws. The kind gives the empty-slot icon, the origin the tag.
function autoChangeKey(world, change) {
  return [change.kind, change.index, compact(slotAt(world, change.kind, change.index)?.level ?? 1),
    change.origin ?? '', change.from ?? '', change.to ?? ''].join('|');
}

// Room below the visible content end in the dialog's scroll area (src/view/canvas-ui.ts): the fixed
// footer is one button row of 48px (`buttons`: max(48, 26 × scale()), scale() is 1) with its 7px row
// gap and the scroll area's 10px footer margin (`footerHeight` in scrollArea), 65px in all; the
// scrollable height is the content end plus 5px (setupScrollTarget's `contentHeight`).
const footerReserve = 65 + 5;
// Content end at which the dialog's scroll range reaches exactly its current offset: the scroll body
// starts at 0 and `panel.height` is the viewport before the footer takes its share, while
// `panel.local` is the dialog state whose `scroll` scrollArea keeps and clamps to
// `contentHeight - viewport` on every draw. Content ending here keeps that offset unclamped.
const visibleEnd = (panel) => (panel.local.scroll ?? 0) + panel.height - footerReserve;
// Height for the 「计算中…」 box: it fills the visible room between the last control and the fixed
// footer (its own 7px row gap taken off). After scrolling, the offset is added, so the box reaches
// the visible footer edge and the shorter content does not clamp the scroll position: the controls
// above stay where they are on screen.
const computingHeight = (panel) => Math.max(112, visibleEnd(panel) - panel.bottom - 7);
// Blank room after a shown result shorter than the current scroll offset needs, so that a result
// arriving after a scrolled 「计算中…」 box does not clamp the scroll position either.
const holdScroll = (panel) => {
  const room = visibleEnd(panel) - panel.bottom;
  if ((panel.local.scroll ?? 0) > 0 && room > 0) panel.space(room);
};

// The panel state of `world` under `settings` (its saved settings unless a choice made in the panel
// is still being saved). A chosen kind without adjustable lines is shown unticked and left out of the
// plan; the choice itself is kept. The counts are the synchronous line classification; the plan comes
// from the background computation.
function autoPlanSnapshot(world, settings = autoPlanSettings(world)) {
  const { price, kinds, items } = settings;
  const counts = autoPlanCounts(world) ?? {};
  const scope = autoPlanKinds.filter((kind) => kinds.includes(kind) && (counts[kind] ?? 0) > 0);
  return { world, price, kinds, items, counts, scope };
}

// Smart production planning panel (docs/tasks/2026-12-19-smart-production-plan.md §3). The preview is
// requested on opening and again only after a price or scope change or a refused (malformed) run, never
// per frame or on a world update. Only the newest request's result is kept, and none once the panel is
// closed. While any request computes, a 「计算中…」 box takes the result's place and fills the visible
// room above the footer; price and scope stay usable and in place, and 「执行」 waits. A run sends the
// shown preview's changes for applyAutoLines to carry out as shown.
// A price or scope tap shows its choice, the 「计算中…」 box and the new request in the same redraw;
// the setting is saved in the background after that frame (docs/performance.md §5.4 keeps the page
// below cheap to redraw). The panel shows and plans its unsaved choice until the world holds it; a
// refused save drops the unsaved choice and asks again under the world's saved settings.
function smartPlan(ui) {
  // Settings and counts of the newest request.
  let snapshot;
  // The newest result: { world, plan, id } with `id` the request it answers.
  let shown;
  let token = 0;
  let pending = false;
  // The newest price and scope chosen in the panel and not yet saved; undefined while the world's
  // saved settings are the shown ones.
  let chosen;
  // The background save: `queued` until it starts after the frame that shows the choice, then
  // `saving`, the save in flight (true once the world holds the newest choice).
  let queued = false;
  let saving;
  // A new snapshot of `world` and its plan request; an older request in flight is dropped.
  const request = (panel, world) => {
    const id = ++token;
    const snap = snapshot = autoPlanSnapshot(world, chosen ?? autoPlanSettings(world));
    const settle = (plan) => {
      if (id !== token || !panel.isActive()) return;
      shown = { world, plan, id };
      panel.refresh();
    };
    const options = { price: snap.price, kinds: snap.scope, items: snap.items };
    computeAutoPlan(world, options).then(settle, () => settle(planAutoLines(world, options)));
  };
  // Drops any request in flight; the next draw asks again from its world and shows the 「计算中…」 box
  // until the new result replaces the kept one.
  const retake = () => {
    token += 1;
    snapshot = undefined;
  };
  // Saves the newest choice until the world holds it; a choice made while a save is in flight is
  // saved next, so the last choice is the one kept. quietAction refuses to start while another action
  // runs; that is not a failed save, so the save waits (checked every 50 ms) and the shown choice and
  // its plan stay. A save refused while no other action ran drops every unsaved choice and asks again
  // under the world's saved settings. A save started from here runs on after the panel closes.
  const persist = async (panel) => {
    while (chosen) {
      if (panel.isBusy()) {
        await new Promise((resolve) => setTimeout(resolve, 50));
        continue;
      }
      // Checked idle and started in the same synchronous step: no other action can begin in between.
      const target = chosen;
      if (!await panel.quietAction('updateSettings', { autoPlan: target })) {
        chosen = undefined;
        retake();
        if (panel.isActive()) panel.refresh();
        return false;
      }
      if (chosen === target) chosen = undefined;
    }
    return true;
  };
  const startSave = (panel) => {
    queued = false;
    saving = persist(panel).finally(() => {
      saving = undefined;
    });
    return saving;
  };
  // Starts a queued save at once; resolves true when nothing is left unsaved.
  const flushSave = (panel) => queued ? startSave(panel) : saving ?? Promise.resolve(true);
  // The save waits until the frame showing the choice has been drawn: a save blocks taps and redraws
  // the page and the panel while it runs.
  const queueSave = (panel) => {
    if (queued || saving) return;
    queued = true;
    requestAnimationFrame(() => setTimeout(() => {
      if (queued) startSave(panel);
    }));
  };
  ui.dialog(t('production.autoPlan.title'), (panel) => {
    if (!snapshot) request(panel, panel.w);
    const snap = snapshot;
    const plan = shown?.plan;
    const computing = shown?.id !== token;
    const computingText = t('production.autoPlan.computing');
    // Shows the choice and asks for its plan in this redraw; the save follows in the background.
    const choose = (autoPlan) => {
      if (pending) return;
      chosen = autoPlan;
      retake();
      panel.refresh();
      queueSave(panel);
    };
    panel.heading(t('production.autoPlan.price'), { size: 16 });
    panel.tabs(['base', 'market'].map((key) => ({ key, label: t(key === 'base' ? 'production.autoPlan.priceBase' : 'production.autoPlan.priceMarket') })),
      snap.price, (price) => {
        if (price !== snap.price) choose({ price, kinds: snap.kinds, items: snap.items });
      }, { style: 'segmented', keepScroll: true });
    panel.heading(t('production.autoPlan.scope'), { size: 16 });
    const kindButton = (kind) => {
      const count = snap.counts[kind] ?? 0;
      const on = snap.scope.includes(kind);
      return {
        label: t('nav.lineTabs.' + kind) + '\n' + t('production.autoPlan.kindCount', { count: compact(count) }),
        checked: on, disabled: !count || pending,
        onClick: () => choose({ price: snap.price, items: snap.items, kinds: on ? snap.kinds.filter((item) => item !== kind)
          : autoPlanKinds.filter((item) => item === kind || snap.kinds.includes(item)) }),
      };
    };
    // Two rows of three in page-tab order; each button carries its kind and its adjustable line count.
    panel.buttons(autoPlanKinds.slice(0, 3).map(kindButton), { style: 'filter', size: 'large', compact: true });
    panel.buttons(autoPlanKinds.slice(3).map(kindButton), { style: 'filter', size: 'large', compact: true });
    // Items the plan may arrange (smart production plan dispatch, rulings 46, 49 and 50): one switch
    // below the scope buttons, on for every researched item, off (default) for those made this run.
    // Switched like the price.
    panel.toggle(t('production.autoPlan.includeUnproduced'), snap.items === 'researched', (on) => {
      if (pending) return;
      const items = on ? 'researched' : 'produced';
      if (items !== snap.items) choose({ price: snap.price, kinds: snap.kinds, items });
    });
    if (computing || !plan) {
      // Summary and change list wait for the newest result; the last one is not shown meanwhile.
      panel.empty(computingText, { height: computingHeight(panel) });
    } else {
      panel.text(t('production.autoPlan.changes', { count: plan.changes.length }));
      if (plan.manual > 0) panel.text(t('production.autoPlan.manual', { count: plan.manual }));
      panel.row(t('production.autoPlan.value'), t('production.autoPlan.valueChange',
        { from: compact(plan.valueBefore), to: compact(plan.valueAfter) }), { icon: 'coin', compact: true, noWrap: true });
      // Virtual rows: only cards near the visible area are built (docs/performance.md §5.4).
      const resultWorld = shown.world;
      for (const kind of autoPlanKinds) {
        const group = plan.changes.filter((change) => change.kind === kind);
        if (!group.length) continue;
        panel.heading(t('nav.lineTabs.' + kind), { size: 16 });
        panel.scrollList(group, (cell, change) => autoChangeCard(cell, resultWorld, change),
          { columns: 'auto', virtual: { key: (change) => autoChangeKey(resultWorld, change) } });
      }
      holdScroll(panel);
    }
    const reason = pending ? undefined : computing ? computingText : t('production.autoPlan.noChange');
    panel.footer((footer) => footer.buttons([
      { label: t('common.cancel'), disabled: pending, onClick: panel.close },
      { label: t('production.autoPlan.confirm'), tone: 'gold', disabled: pending || computing || !plan?.changes.length, reason, onClick: async () => {
        // A new request asked since this draw (a price or scope change) shows the 「计算中…」 box on its
        // next draw instead.
        if (pending || shown?.id !== token || !plan || !panel.isActive()) return;
        pending = true;
        let saved = false;
        let done = false;
        try {
          // A choice whose background save has not started yet is saved first.
          saved = await flushSave(panel);
          if (saved && panel.isActive()) done = Boolean(await panel.action('applyAutoLines', plan.changes));
        } finally {
          pending = false;
        }
        if (!panel.isActive()) return;
        if (!saved) {
          // The refused save already asked again under the saved settings; enable the choices again.
          panel.refresh();
          return;
        }
        if (!done) {
          // Refused only for malformed input: the next draw silently asks again from the current world.
          retake();
          panel.refresh();
          return;
        }
        await panel.close();
      } },
    ]));
  }, { lineBanner: 'plan' });
}

// One kind's line count, idle lines (no recipe and no batch) and level text ('' without lines).
function lineSummary(world, kind) {
  const slots = (isWorkshop(kind) ? world.stations[kind] : world.facilities[kind]) ?? [];
  let levels = '';
  if (slots.length) {
    const { from, to } = levelSpan(slots.map((slot) => BigInt(slot.level)));
    levels = from === to ? t('production.overview.level', { level: compact(from) })
      : t('production.overview.levelRange', { from: compact(from), to: compact(to) });
  }
  return { count: slots.length, idle: slots.filter((slot) => !slot.recipe && !slot.batch).length, levels };
}

// 「产线升级」 (docs/tasks/2026-12-28-line-overview-upgrade.md): the player picks kinds and a share of the
// coins, never an amount. A run sends just those two and the logic spends that share of the coins held
// then, so the offer drawn here is a preview only and is never compared or submitted. Every world
// change redraws the dialog (render() in canvas-ui.ts), which updates the preview and the button;
// the kinds and the share live in this closure and stay as chosen.
function lineUpgrade(ui) {
  // Chosen kinds, in upgradeLineKinds order; read from the saved setting on the first draw.
  let kinds;
  let percent = 100;
  let pending = false;
  let saving;
  // Saves the kinds in the background, after the frame that shows the choice (a save blocks taps while
  // it runs). A choice made meanwhile is saved next, so the last one is kept. quietAction refuses to
  // start while another action runs, so the save waits for it. A failed save is not repeated: the
  // choice still holds in this dialog.
  const persist = async (panel) => {
    await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)));
    let target;
    while (target !== kinds) {
      if (panel.isBusy()) {
        await new Promise((resolve) => setTimeout(resolve, 50));
        continue;
      }
      target = kinds;
      await panel.quietAction('updateSettings', { lineUpgradeKinds: target });
    }
  };
  ui.dialog(() => t('production.lineUpgrade.title'), (dlg) => {
    kinds ??= lineUpgradeKinds(dlg.w);
    const lines = Object.fromEntries(upgradeLineKinds.map((kind) => [kind, lineSummary(dlg.w, kind)]));
    // A chosen kind without lines is shown unticked and left out; the choice itself is kept.
    const scope = kinds.filter((kind) => lines[kind].count > 0);
    const quote = lineUpgradeOffer(dlg.w, scope, percent);
    dlg.text(t('production.lineUpgrade.note'), { muted: true });
    const kindButton = (kind) => {
      const { count, levels } = lines[kind];
      const on = scope.includes(kind);
      const change = on ? quote?.levels[kind] : null;
      const detail = !count ? t('production.lineUpgrade.none')
        : change && change.to !== change.from
          ? t('production.lineUpgrade.change', { from: compact(change.from), to: compact(change.to) }) : levels;
      return {
        label: t('nav.lineTabs.' + kind) + '\n' + detail,
        checked: on, disabled: !count || pending,
        onClick: () => {
          if (pending) return;
          kinds = on ? kinds.filter((item) => item !== kind)
            : upgradeLineKinds.filter((item) => item === kind || kinds.includes(item));
          dlg.refresh();
          saving ??= persist(dlg).finally(() => {
            saving = undefined;
          });
        },
      };
    };
    // Three rows of two in page-tab order.
    for (let index = 0; index < upgradeLineKinds.length; index += 2) {
      dlg.buttons(upgradeLineKinds.slice(index, index + 2).map(kindButton), { style: 'filter', size: 'large', compact: true });
    }
    dlg.heading(t('production.lineUpgrade.budget'), { size: 16 });
    dlg.slider(percent, (value) => {
      if (pending) return;
      percent = value;
      dlg.refresh();
    }, { bubble: true });
    coinCostRow(dlg, { cost: quote?.cost ?? 0n, affordable: true });
    const { coins } = dlg.w;
    const reason = pending ? undefined : !scope.length ? t('production.lineUpgrade.pickKind')
      : percent > 0 && quote?.nextCost > coins ? coinShortfall(quote.nextCost, coins) : t('production.lineUpgrade.lowBudget');
    dialogButtons(dlg, t(pending ? 'production.common.upgrading' : 'production.common.upgrade'), async () => {
      if (pending || !dlg.isActive()) return;
      pending = true;
      dlg.refresh();
      let done = false;
      try {
        // A running settings save would refuse the upgrade.
        await saving;
        if (dlg.isActive()) done = Boolean(await dlg.action('upgradeLines', scope, percent));
      } finally {
        pending = false;
      }
      if (!dlg.isActive()) return;
      if (done) await dlg.close();
      else dlg.refresh();
    }, pending || !quote?.count, undefined, reason);
  }, { lineBanner: 'upgrade' });
}

// Whether 「智能排产」 has any line it may change.
const autoPlanReady = (world) => Object.values(autoLineCounts(world)).some((count) => count > 0);

// The banner of 「全部产线」 ('overview'), 「智能排产」 ('plan') or 「产线升级」 ('upgrade'). Dialogs opened over
// one draw it on a hidden ui, which has only `w`, `local`, `nightShift` and `managerBanner`.
export function renderLineOverviewBanner(ui, lineBanner) {
  if (lineBanner !== 'overview') {
    renderLineOverviewManager(ui, lineBanner);
    return;
  }
  let count = 0;
  let idle = 0;
  for (const [kind] of lineTabPages) {
    const lines = lineSummary(ui.w, kind);
    count += lines.count;
    idle += lines.idle;
  }
  // Idle lines are told only while 「智能排产」, which the hint names, can be used.
  renderLineOverviewManager(ui, !count ? 'none' : idle && autoPlanReady(ui.w) ? 'idle' : undefined, idle);
}

// 「全部产线」: one card per line kind, leading to its page, and below them what acts on every kind.
// The manager banner above the cards is drawn by the dialog (canvas-ui.ts).
export function renderLineOverview(dlg) {
  const kinds = lineTabPages.map(([kind, page]) => ({ kind, page, ...lineSummary(dlg.w, kind) }));
  dlg.scrollList(kinds, (cell, { kind, page, count, idle, levels }) => cell.card((card) => {
    const line = { fontSize: 13, muted: true, wrap: false };
    // The empty value keeps a long kind name on one line, shrunk to the card (row `noWrap`).
    card.row(t('nav.lineTabs.' + kind), '', { compact: true, noWrap: true, icon: lineKindIcons[kind] });
    card.text(idle ? t('production.overview.countIdle', { count: compact(count), idle: compact(idle) })
      : t('production.overview.count', { count: compact(count) }), line);
    if (levels) card.text(levels, line);
  }, {
    // `id: null` drops the item an earlier visit focused, as entering from the building does.
    padding: 8, showArrow: false, onClick: () => dlg.go(isWorkshop(kind) ? '工坊' : '庄园', { tab: page, id: null }),
  }), { columns: 2, equalHeight: true });
  const noLines = t('production.manage.noAutoLines');
  dlg.footer((footer) => footer.buttons([
    { label: t('production.manage.autoPlan'), disabled: !autoPlanReady(dlg.w), reason: noLines, onClick: () => smartPlan(dlg) },
    { label: t('production.overview.upgrade'), tone: 'gold', disabled: !kinds.some(({ count }) => count), reason: noLines,
      onClick: () => lineUpgrade(dlg) },
  ]));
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

function productionLayout(ui, kind, list, scope, source?) {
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
    // One row at every width and scale: the labels share the smallest fitted size instead of wrapping.
  ], { style: 'production', uniformLabel: true });
  return level;
}

// One tile of the smallest zoom level. Empty slots show the empty icon and name without a bar;
// a station that cannot produce shows its status in red under the name.
function productionTile(world, kind, index, slot) {
  const workshop = isWorkshop(kind);
  const id = slot.batch?.id ?? slot.recipe;
  const badge = workshop ? stationBadge(world, slot) : null;
  const status = badge?.tone === 'blocked' ? badge.label : undefined;
  // An empty tile opens the choice directly, so it carries `.assign`; an assigned tile opens details (`.open`).
  const guide = 'slot.' + kind + '.' + index;
  const tile = { key: index, index, status, guide: guide + '.open' };
  if (!id) return { ...tile, guide: guide + '.assign', empty: true, icon: emptyProductionIcons[kind], label: emptySlotName(kind) };
  const rate = marketRate(world, id);
  const tagText = lineTagText(world, id, slot);
  return {
    ...tile, icon: id, label: productName(id),
    ...(rate && { marketRate: rate }),
    ...(tagText && { orderTags: tagText }),
    source: { type: workshop ? 'station' : 'facility', kind, index },
  };
}

function productionTiles(ui, kind, list, focusIndex, source?) {
  const workshop = isWorkshop(kind);
  ui.productionTiles(list.map(({ slot, index }) => productionTile(ui.w, kind, index, slot)), ({ index, empty }) => {
    if (empty) {
      if (workshop) chooseRecipe(ui, kind, index, source);
      else chooseFacility(ui, kind, index);
    } else if (workshop) stationDetails(ui, kind, index, source);
    else facilityDetails(ui, kind, index);
  }, { focusIndex });
}

function compactProductionCard(ui, kind, index, slot, source?) {
  const workshop = isWorkshop(kind);
  const id = slot.batch?.id ?? slot.recipe;
  const openDetails = () => workshop ? stationDetails(ui, kind, index, source) : facilityDetails(ui, kind, index);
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
        ({ id }) => confirmPlanChange(dlg, kind, changedPlanLines(dlg.currentWorld(), kind, [index], id), true,
          () => submit(dlg, 'assignFacility', [kind, index, id], null, t('production.assign.done', { action: label })), dlg));
    }
  });
}

// The coin price of a purchase or upgrade; the held coins show in the top bar.
function coinCostRow(ui, quote) {
  ui.row(t('production.common.coinCost'), compact(quote.cost), { icon: 'coin', tone: quote.affordable ? undefined : 'danger' });
}

const lineCapacity = (quote) => compact(quote.count) + ' / ' + compact(quote.limit);

function purchaseFacility(ui, kind) {
  ui.dialog(() => purchaseLabel(kind), (dlg) => {
    const quote = facilityOffer(dlg.w, kind);
    if (!quote) return;
    coinCostRow(dlg, quote);
    dlg.row(facilityName(kind), lineCapacity(quote), { noWrap: true });
    if (!quote.atLimit) dlg.row(t('production.purchase.countAfter'), compact(quote.count + 1));
    dialogButtons(dlg, t('harbor.pick'), () => dlg.placeOnMap(kind, quote.cost), !quote.affordable, undefined, purchaseReason(quote, dlg.w.coins, kind), 'confirm.purchase');
  });
}

function improveFacility(ui, kind, index) {
  let selected: any = upgradeOptions[0];
  const state = { pending: false };
  ui.dialog(t('production.common.upgradeTitle', { place: facilityName(kind) }), (dlg) => {
    const facility = dlg.w.facilities[kind][index];
    if (!facility) return;
    const quote = facilityOffer(dlg.w, kind, index, selected.steps);
    if (!quote) return;
    if (facility.recipe) {
      dlg.feature(facility.recipe, (copy) => {
        copy.heading(assignedName(facility.recipe), { style: 'production' });
      }, { ratio: 0.37, style: 'upgrade', artAspect: facilityArtAspects[kind], align: 'center', linePreview: { kind, index } });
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
    coinCostRow(dlg, quote);
    dlg.text(t(facility.batch ? 'production.facilityDetail.upgradeNoteActive' : 'production.facilityDetail.upgradeNoteIdle'), { muted: true });
    dialogButtons(dlg, t(state.pending ? 'production.common.upgrading' : 'production.common.confirmUpgrade'), () => submit(dlg, 'upgradeFacility', [kind, index, selected.steps], null,
      t('production.common.upgradedTo', { level: compact(quote.target) }), {
        keepOpen: true, state,
        isCurrent: () => currentUpgradeQuote(dlg, facilityOffer, kind, index, selected.steps, quote),
      }), state.pending || !quote.affordable, 'production', state.pending ? undefined : coinShortfall(quote.cost, dlg.w.coins), 'confirm.upgrade');
  }, { variant: 'facility-upgrade' });
}

function detailPreview(dlg, kind, index, slot, id) {
  const workshop = isWorkshop(kind);
  dlg.feature(id ?? emptyStationArt[kind], (copy) => {
    const product = productName(id);
    const name = !id ? emptySlotName(kind) : workshop ? product : assignedName(id);
    const rate = id ? marketRate(dlg.w, id) : 0;
    const showProduct = id && name !== product;
    copy.heading(name, { size: 21, marketRate: name === product ? rate : 0 });
    if (kind === 'L' && showProduct) copy.row(t('production.facilityDetail.product'), product, {
      valueMarketRate: rate, icon: id, valueIcon: true, iconBeforeValue: true,
    });
    copy.badges([
      { label: levelText(slot.level) },
      ...(workshop ? [stationBadge(dlg.w, slot)] : []),
      ...lineTags(dlg.w, id, slot),
    ], { style: 'production' });
    if (!id) return;
    if (workshop) copy.text(sourceList(catalog.items[id]), { fontSize: 13, muted: true });
    else if (kind !== 'L' && showProduct) copy.row(t('production.facilityDetail.product'), product, { valueMarketRate: rate });
  }, {
    ratio: 0.23, artAspect: facilityArtAspects[kind], align: 'center', linePreview: { kind, index },
  });
}

function detailBatch(dlg, kind, index, slot, id, output) {
  const workshop = isWorkshop(kind);
  const reference = { type: workshop ? 'station' : 'facility', kind, index };
  const progress = { icon: 'clock', compact: true, yieldFloat: false };
  if (workshop) {
    stationProgress(dlg, slot.batch, kind, index, progress);
    priorityRow(dlg, kind, index, slot);
  } else if (slot.batch) {
    dlg.countdown(t('production.facilityDetail.untilHarvest'), reference, { format: remainingTime, ...progress });
    dlg.batchProgress(slot.batch, reference);
  }
  if (!id) return;
  const amount = slot.batch?.amount ?? output;
  const unit = workshop ? 'production.common.pieces' : 'production.common.portions';
  const label = slot.batch ? 'production.output.thisBatchOutput'
    : workshop ? 'production.output.perBatchOutput' : 'production.output.nextBatchOutput';
  dlg.stats([
    ...(amount == null ? [] : [{ label: t(label), value: t(unit, { amount: compact(amount) }), icon: id, tone: 'green' }]),
    {
      label: t(workshop ? 'production.station.stock' : 'production.facilityDetail.stock'),
      value: t(unit, { amount: compact(quantity(dlg.w, id)) }), yieldSource: reference,
    },
  ], { style: 'lineDetail' });
}

function detailNextBatch(dlg, kind, slot, output) {
  const { recipe, batch } = slot;
  if (!catalog.items[recipe]) return;
  const workshop = isWorkshop(kind);
  dlg.card((group) => {
    if (workshop || recipe !== batch?.id) {
      const name = workshop ? itemName(recipe) : assignedName(recipe);
      group.row(t(workshop ? 'production.station.nextRecipe' : 'production.output.nextAssigned'), name, {
        icon: recipe, divider: true, valueMarketRate: name === productName(recipe) ? marketRate(dlg.w, recipe) : 0,
      });
    }
    // Batch snapshots store decimal strings. A different product still needs its own quantity.
    if (batch && output != null && (recipe !== batch.id || output !== BigInt(batch.amount))) {
      group.row(t('production.output.nextBatchOutput'),
        t(workshop ? 'production.common.pieces' : 'production.common.portions', { amount: compact(output) }),
        { divider: true, tone: 'green' });
    }
    group.row(t('production.output.nextDuration'), remainingTime(productionDurationMs(dlg.w, recipe)), { icon: 'clock' });
  }, { style: 'subtle', padding: 8, gap: 7 });
}

// Every entry (card, compact card, tile, map) shows the same footer: clear, replace and upgrade on an
// assigned line; the green assignment and upgrade on an empty one.
function detailActions(ui, dlg, kind, index, id, quote, source?) {
  const workshop = isWorkshop(kind);
  const place = workshop ? stationName(kind) : facilityName(kind);
  const guide = 'slot.' + kind + '.' + index;
  const buttons = [];
  if (id) buttons.push({
    label: t('production.manage.clear'), tone: 'danger',
    onClick: () => clearProduction(ui, workshop ? 'clearStation' : 'clearFacility', kind, index, place, dlg),
  });
  buttons.push({
    label: assignmentLabel(kind, Boolean(id)), tone: id ? undefined : 'green', guide: guide + (id ? '.switch' : '.assign'),
    onClick: () => workshop ? chooseRecipe(dlg, kind, index, source) : chooseFacility(dlg, kind, index),
  });
  buttons.push({
    label: t('production.common.upgrade'), tone: 'gold', guide: guide + '.upgrade',
    onClick: () => workshop ? improveStation(dlg, kind, index) : improveFacility(dlg, kind, index),
    disabled: !quote?.affordable, reason: coinShortfall(quote?.cost, dlg.w.coins),
  });
  // Long translated captions wrap inside their own button without shrinking the other labels.
  dlg.buttons(buttons.length === 3
    ? buttons.map((button) => ({ ...button, labelSize: 16 })) : buttons, { style: 'production' });
}

function facilityDetails(ui, kind, index) {
  ui.dialog(t('production.common.detailsTitle', { place: facilityName(kind) }), (dlg) => {
    const facility = dlg.w.facilities[kind][index];
    if (!facility) return;
    const id = facility.batch?.id ?? facility.recipe;
    const quote = facilityOffer(dlg.w, kind, index, 1n);
    detailPreview(dlg, kind, index, facility, id);
    detailBatch(dlg, kind, index, facility, id, quote?.currentNextOutput);
    detailNextBatch(dlg, kind, facility, quote?.currentNextOutput);
    detailActions(ui, dlg, kind, index, id, quote);
  }, { lineDetailKind: kind, lineDetailIndex: index });
}

function facilityCard(ui, kind, index, facility) {
  const crop = kind === 'C';
  const place = facilityName(kind);
  const active = facility.batch;
  const id = active?.id ?? facility.recipe;
  const item = catalog.items[id];
  const openDetails = () => facilityDetails(ui, kind, index);
  const upgradeQuote = item ? facilityOffer(ui.w, kind, index, 1n) : null;
  const actions: any[] = [{
    label: assignmentLabel(kind, Boolean(item)), tone: item ? 'plain' : 'green',
    onClick: () => chooseFacility(ui, kind, index), guide: 'slot.' + kind + '.' + index + (item ? '.switch' : '.assign'),
  }];
  if (item) actions.push({
    label: t('production.common.upgrade'), tone: 'gold', onClick: () => improveFacility(ui, kind, index),
    disabled: !upgradeQuote?.affordable, reason: coinShortfall(upgradeQuote?.cost, ui.w.coins), guide: 'slot.' + kind + '.' + index + '.upgrade',
  });
  ui.card((body) => {
    body.feature(id, (copy) => {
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
    const todayRate = marketRate(ui.w, id);
    if (todayRate) body.item(id, itemName(id), note, { marketRate: todayRate });
    else body.item(id, itemName(id), note);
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
        if (await dlg.action('useCapsules', kind, amount, preview.durationMs)) {
          dlg.close();
          return;
        }
        if (dlg.isActive()) quote(dlg.currentWorld());
      } finally {
        state.pending = false;
        if (dlg.isActive()) dlg.refresh();
      }
    }, state.pending || !usable, undefined, state.pending ? undefined : capsuleReason(dlg.w, kind),
      state.pending || !usable ? undefined : 'capsule.confirm');
  });
}

function capsuleFooter(ui, kind, quote, purchase) {
  return (footer) => {
    const price = quote.atLimit ? t('production.purchase.full') : t('management.units.coins', { amount: compact(quote.cost) });
    footer.row(placeName(kind) + ' ' + lineCapacity(quote), price, { compact: true, noWrap: true });
    const usable = capsuleUsable(ui.w, kind);
    footer.buttons([
      { label: t('production.capsule.accelerate'), tone: 'plain', disabled: !usable, reason: capsuleReason(ui.w, kind), onClick: () => accelerate(ui, kind),
        ...(usable && { guide: 'capsule.' + kind }) },
      { tone: 'gold', ...purchase },
    ], { style: 'production' });
  };
}

// Content keys of the production lists' virtual rows (scrollList `virtual`, docs/performance.md §5.4).
// Each key lists every value its card draws that can set the card's height, its controls (a disabled
// upgrade button has none), its guide marks (kind and index), its images or its watched countdown.
// Countdown texts and progress bars follow the clock and stay out; the countdown row keeps one height
// whatever its text. A card that starts drawing a new value adds it to its key in the same change.
const tagsKey = (tags) => tags.map(({ label, tone }) => label + ':' + (tone ?? '')).join('+');

// facilityCard (full zoom level).
function facilityCardKey(world, kind, index, facility) {
  const active = facility.batch;
  const id = active?.id ?? facility.recipe;
  if (!catalog.items[id]) return ['facility', kind, index].join('|');
  const quote = facilityOffer(world, kind, index, 1n);
  const amount = active?.amount ?? quote?.currentOutput;
  return ['facility', kind, index, id, levelText(facility.level), marketRate(world, id),
    tagsKey(lineTags(world, id, facility)),
    amount == null ? '' : compact(amount) + ':' + compact(BigInt(amount) * marketUnitPrice(world, id)),
    // A running batch adds the countdown and progress rows, and the next recipe's row when it differs.
    active ? (facility.recipe !== active.id ? 'next:' + facility.recipe : 'active') : '',
    quote?.affordable ? 1 : 0].join('|');
}

// stationCard (full zoom level), including its material table and its reserve buttons.
function stationCardKey(world, kind, index, station) {
  const active = station.batch;
  const id = active?.id ?? station.recipe;
  const item = catalog.items[id];
  const quote = stationUpgradeOffer(world, kind, index, 1n);
  const parts = ['station', kind, index, item ? id : '', levelText(station.level), stationBadge(world, station).label,
    station.priority ? 1 : 0, quote?.affordable ? 1 : 0];
  if (item) {
    parts.push(marketRate(world, id), active ? 1 : 0, compact(quantity(world, id)),
      compact(active?.amount ?? quote?.currentOutput), tagsKey(lineTags(world, id, station)));
    for (const { id: material, owned, needed } of stationRequirements(world, station.recipe, BigInt(station.level))) {
      parts.push(material, owned, needed, marketRate(world, material), quantity(world, material) >= needed ? 1 : 0);
    }
  }
  return parts.join('|');
}

// compactProductionCard (compact zoom level) of a facility or a station.
function compactCardKey(world, kind, index, slot) {
  const workshop = isWorkshop(kind);
  const id = slot.batch?.id ?? slot.recipe;
  const quote = (workshop ? stationUpgradeOffer : facilityOffer)(world, kind, index, 1n);
  const status = workshop ? stationBadge(world, slot) : null;
  const output = id ? batchOutput(world, kind, index, slot, id, quote) : null;
  return ['compact', kind, index, id ?? '', marketRate(world, id), levelText(slot.level),
    status ? status.label + ':' + status.tone : '', tagsKey(lineTags(world, id, slot)),
    output ? output.label + ':' + output.amount + ':' + compact(output.total) : '',
    slot.batch ? 1 : 0, quote?.affordable ? 1 : 0].join('|');
}

function facilitySlots(world, kind) {
  return world.facilities[kind].map((slot, index) => ({ slot, index }));
}

export function renderProduction(ui, kind = facilityTabs[ui.local.tab] ?? 'C') {
  productionLineTabs(ui, kind);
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
    }, {
      columns: compactMode ? 'auto' : 1, equalHeight: true, focusIndex,
      // Only cards near the visible area are built; the keys follow the cards (see facilityCardKey).
      virtual: { key: ({ slot, index }) => compactMode ? compactCardKey(ui.w, kind, index, slot)
        : facilityCardKey(ui.w, kind, index, slot) },
    });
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
        ({ id }) => confirmPlanChange(dlg, kind, changedPlanLines(dlg.currentWorld(), kind, [index], id), true,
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
    coinCostRow(dlg, quote);
    dlg.row(t('production.purchase.stationCount'), lineCapacity(quote), { noWrap: true });
    dialogButtons(dlg, t('harbor.pick'), () => dlg.placeOnMap(kind, quote.cost), !quote.affordable, undefined, purchaseReason(quote, dlg.w.coins), 'confirm.purchase');
  });
}

function improveStation(ui, kind, index) {
  let selected: any = upgradeOptions[0];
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
    coinCostRow(dlg, quote);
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

function requirementRows(ui, recipe, { withLinks = false, style, level = '1', title }: any = {}) {
  if (!recipe) return [];
  const requirements = stationRequirements(ui.w, recipe, BigInt(level));
  if (!requirements.length) return requirements;
  // withLinks: each material row opens that material's catalog entry, which shows its sources.
  ui.materialTable(requirements.map((row) => ({
    ...row, label: itemName(row.id), marketRate: marketRate(ui.w, row.id),
    onClick: withLinks ? () => ui.go('图鉴', { id: row.id }) : undefined,
  })), { style, title, ownedLabel: t('hud.material.available') });
  return requirements;
}

// The manager of a workshop station's kind: 料坊 for I stations, 工房 for P stations.
const stationManagers = { I: 'processing', P: 'refining' };

function reserveButtons(ui, requirements, kind, { inline = false } = {}) {
  const blocked = requirements.filter(({ id, owned, needed }) => owned < needed && quantity(ui.w, id) >= needed);
  for (const { id } of blocked) {
    const label = blocked.length === 1 ? t('production.station.adjustReserve')
      : t('production.station.adjustReserveOf', { item: itemName(id) });
    ui.button(label, () => reservePanel(ui, id, stationManagers[kind]), { inline });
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

function stationProgress(ui, batch, kind, index, options = {}) {
  const reference = { type: 'station', kind, index };
  ui.countdown(t('production.station.remaining'), reference, {
    format: remainingTime, inactiveText: t('production.station.paused'), inactiveTone: 'danger', ...options,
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

function priorityRow(dlg, kind, index, station) {
  const value = station.priority ? 'production.station.priorityHigh'
    : orderLine(dlg.w, station.recipe) ? 'production.station.priorityOrder' : 'production.station.priorityNormal';
  dlg.row(t('production.station.priority'), t(value), {
    help: dlg.pageHelp?.('priority', stationManagers[kind]),
    tone: station.priority ? 'green' : 'plain',
    action: {
      label: t(station.priority ? 'production.station.setNormal' : 'production.station.setHigh'),
      onClick: async () => {
        if (!await dlg.action('setStationPriority', kind, index, !station.priority)) return;
        dlg.float?.(t(station.priority ? 'production.station.setNormalDone' : 'production.station.setHighDone'));
        dlg.refresh();
      },
    },
  });
}

// `source` is the page's source filter for the recipe choice.
function stationDetails(ui, kind, index, source = sources[0]) {
  ui.dialog(t('production.common.detailsTitle', { place: stationName(kind) }), (dlg) => {
    const station = dlg.w.stations[kind][index];
    if (!station) return;
    const id = station.batch?.id ?? station.recipe;
    const quote = stationUpgradeOffer(dlg.w, kind, index, 1n);
    detailPreview(dlg, kind, index, station, id);
    detailBatch(dlg, kind, index, station, id, quote?.currentOutput);
    detailNextBatch(dlg, kind, station, quote?.currentOutput);
    if (station.recipe) {
      const requirements = requirementRows(dlg, station.recipe, {
        withLinks: true, level: station.level, style: 'lineDetail',
        title: t(station.batch ? 'production.station.nextMaterials' : 'production.station.materials'),
      });
      reserveButtons(dlg, requirements, kind, { inline: true });
    }
    detailActions(ui, dlg, kind, index, id, quote, source);
  }, { lineDetailKind: kind, lineDetailIndex: index });
}

function stationCard(ui, kind, index, station, source) {
  const active = station.batch;
  const id = active?.id ?? station.recipe;
  const item = catalog.items[id];
  const badge = stationBadge(ui.w, station);
  const level = { label: levelText(station.level) };
  const priority = station.priority ? [{ label: t('production.station.priorityHigh'), tone: 'priority' }] : [];
  const openDetails = () => stationDetails(ui, kind, index, source);
  const upgradeQuote = stationUpgradeOffer(ui.w, kind, index, 1n);
  const upgrade = {
    label: t('production.common.upgrade'), tone: 'gold', onClick: () => improveStation(ui, kind, index),
    disabled: !upgradeQuote?.affordable, reason: coinShortfall(upgradeQuote?.cost, ui.w.coins), guide: 'slot.' + kind + '.' + index + '.upgrade',
  };
  let requirements = [];
  ui.card((body) => {
    body.feature(item ? id : emptyStationArt[kind], (copy) => {
      copy.heading(item ? itemName(id) : emptySlotName(kind), {
        size: 21, maxLines: 2, marketRate: item ? marketRate(ui.w, id) : undefined,
      });
      copy.badges([level, badge], { style: 'production' });
      if (!item) return;
      copy.stats([
        { label: t('production.station.stock'), value: compact(quantity(ui.w, id)) },
        {
          label: t(active ? 'production.output.thisBatchOutput' : 'production.output.perBatchOutput'),
          value: t('production.common.pieces', { amount: compact(active?.amount ?? upgradeQuote?.currentOutput) }),
        },
      ], { style: 'workshop' });
    }, {
      ratio: 0.36, style: 'workshop', align: 'center',
      onClick: openDetails, copyClick: true, linePreview: { kind, index }, guide: 'slot.' + kind + '.' + index + '.open',
    });
    stationProgress(body, active, kind, index);
    // Optional badges can wrap, so keep them below the shared progress row.
    const tags = item ? [...lineTags(ui.w, id, station), ...priority] : priority;
    if (tags.length) body.badges(tags, { style: 'production' });
    if (!item) return;
    body.text(t(active ? 'production.station.nextMaterials' : 'production.station.materials'), { muted: true });
    requirements = requirementRows(body, station.recipe, { style: 'workshop', level: station.level });
  }, {
    style: 'production',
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
  productionLineTabs(ui, kind);
  const scope = (world) => workshopSlots(world, kind, source);
  const list = scope(ui.w);
  const zoomLevel = productionLayout(ui, kind, list, scope, source);
  // The source filter sits on its own row under the batch management row, apart from the line tabs.
  sourceTabs(ui, source, (value) => {
    local[sourceKey] = value;
    local.id = null;
    delete local.positionedSourceId;
    local.scroll = 0;
    ui.refresh();
  }, { style: 'filter', compact: true });
  const compactMode = zoomLevel === zoomCompact;
  const sourceIndex = focus ? list.findIndex(({ slot }) => slot.recipe === focus || slot.batch?.id === focus) : -1;
  if (sourceIndex < 0) sourceSummary(ui, kind, focus, t('production.page.stationNote', { place: stationName(kind) }));
  if (list.length) {
    const focusIndex = productionFocusIndex(local, kind, list.length - 1, focus, sourceIndex, list);
    if (zoomLevel === zoomTiles) productionTiles(ui, kind, list, focusIndex, source);
    else ui.scrollList(list, (cell, { slot, index }) => {
      if (compactMode) compactProductionCard(cell, kind, index, slot, source);
      else stationCard(cell, kind, index, slot, source);
    }, {
      columns: compactMode ? 'auto' : 1, equalHeight: true, focusIndex,
      // Only cards near the visible area are built; the keys follow the cards (see stationCardKey).
      virtual: { key: ({ slot, index }) => compactMode ? compactCardKey(ui.w, kind, index, slot)
        : stationCardKey(ui.w, kind, index, slot) },
    });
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
    else stationDetails(ui,kind,index,sources[0]);
  } else if (!active) chooseFacility(ui,kind,index);
  else facilityDetails(ui,kind,index);
}

// Browsing a stage only changes the gallery. A card returns a complete selection
// to the existing placement, including {} for an empty scene.
export function drawVarietyChoices(dlg, edit, category, choose) {
  const stage = category === 'C' ? dlg.local.cropStage ?? edit.stage ?? 3 : undefined;
  if (category === 'C') {
    const stages = ['stageSow', 'stageSeedling', 'stageGrowing', 'stageMature'];
    dlg.tabs(stages.map((name, key) => ({ key, label: t('harbor.' + name) })), stage, key => {
      dlg.local.cropStage = key;
      dlg.refresh();
    }, { style: 'segmented', compact: true, sticky: true, keepScroll: true });
  }
  const varieties = dlg.w.unlocked.filter(id => catalog.items[id]?.kind === category);
  const cards = [
    { kind: edit.kind, label: t('harbor.emptyScenery'), choice: {}, selected: edit.variety === undefined },
    ...varieties.map(variety => ({
      kind: edit.kind, label: assignedName(variety),
      choice: stage === undefined ? { variety } : { variety, stage },
      selected: edit.variety === variety && edit.stage === stage,
    })),
  ];
  // Leave the stage tabs in view on short screens when starting from an empty field.
  const focusAt = edit.variety && dlg.local.indexKeyboard == null ? cards.findIndex(card => card.selected) : -1;
  dlg.local.indexKeyboard ??= Math.max(0, focusAt);
  dlg.buildCards(cards, card => choose(card.choice), { focusAt });
}

// A move or an edit on the same plot reuses that piece even if another is in stock.
function decorationPrice({ stock, cost }, reuse) {
  if (reuse) return undefined;
  if (stock > 0n) return { text: t('harbor.decorStock', { count: compact(stock) }) };
  return { shells: cost };
}

export function renderBuildManager(dlg) {
  renderManager(dlg, 'construction', false, '建造');
}

export function drawPlotChoices(dlg,plot,returnKind) {
  const waiting = pendingLines(dlg.w);
  const existing = plot && dlg.w.decorations?.find(d => d.x === plot.x && d.z === plot.z);
  const tabs = waiting.length
    ? ['pending', 'lines', 'commerceTab', 'houseTab', 'entertainmentTab', 'decor']
    : ['lines', 'commerceTab', 'houseTab', 'entertainmentTab', 'decor'];
  const targetKind = returnKind ?? existing?.kind;
  const fallbackTab = returnKind === 'commerceTab'
    ? 'commerceTab'
    : returnKind === 'entertainmentTab'
      ? 'entertainmentTab'
      : targetKind
        ? (isCommerceKind(targetKind)
          ? 'commerceTab'
          : isHouseKind(targetKind)
            ? 'houseTab'
            : isEntertainmentKind(targetKind)
              ? 'entertainmentTab'
              : 'decor')
        : tabs[0];
  const selected = tabs.includes(dlg.local.buildTab) ? dlg.local.buildTab : fallbackTab;
  // Let the banner use the active tab, including the initial selection on return from placement.
  dlg.local.buildTab = selected;
  renderBuildManager(dlg);
  dlg.tabs(tabs.map(key => ({key, label:t('harbor.' + key)})), selected, key => {
    dlg.local.buildTab = key;
    dlg.local.indexKeyboard = 0;
    dlg.local.scroll = 0;
    dlg.refresh();
  }, {style:'segmented', sticky:true, uniformLabel:true, guides:{ houseTab: 'build.tab.house' }});
  // Every tab lists cards like the decorations: picture, name, then price.
  const pick = item => item.onClick();
  const drawDecorationCards = kinds => {
    const placed = countDecorations(dlg.w.decorations);
    const available = kinds.filter(kind => decorationUnlocked(kind, dlg.w.unlocked));
    dlg.buildCards(available.map(kind => {
      const quote = decorationQuote(dlg.w, kind, existing ?? null, placed);
      const disabled = decorationAtLimit(kind, placed);
      const purchaseHint = disabled ? t('harbor.decorLimit') : undefined;
      const price = disabled && quote.stock <= 0n ? undefined : decorationPrice(quote, existing?.kind === kind);
      return { kind, label: t('harbor.' + kind), price, cost: quote.cost, disabled, purchaseHint, reason: purchaseHint, guide: 'build.decor.' + kind };
    }), item => {
      const world = dlg.currentWorld?.() ?? dlg.w;
      const counts = countDecorations(world.decorations);
      if (!decorationUnlocked(item.kind, world.unlocked) || decorationAtLimit(item.kind, counts)) {
        dlg.refresh();
        return;
      }
      const target = plot && world.decorations.find(d => d.x === plot.x && d.z === plot.z);
      const { cost } = decorationQuote(world, item.kind, target ?? null, counts);
      if (cost > world.decorationShells) {
        dlg.float(t('harbor.shellShort'), { tone: 'danger' });
        return;
      }
      // Show the new price before turning a stock or same-plot choice into a purchase.
      if (cost > item.cost) {
        dlg.refresh();
        return;
      }
      dlg.placeOnMap(item.kind, cost, plot);
    });
    dlg.text(t('harbor.decorHint'), {muted:true, fontSize:14});
  };
  if (selected === 'commerceTab') {
    drawDecorationCards(commerceKinds);
    return;
  }
  if (selected === 'houseTab') {
    drawDecorationCards(houseKinds);
    return;
  }
  if (selected === 'entertainmentTab') {
    drawDecorationCards(entertainmentKinds);
    return;
  }
  if (selected === 'decor') {
    const groups = Object.keys(decorationGroups);
    const category = groups.includes(dlg.local.decorGroup)
      ? dlg.local.decorGroup
      : groups.find(key => decorationGroups[key].includes(targetKind)) ?? groups[0];
    dlg.tabs(groups.map(key => ({key,label:t('harbor.'+key)})), category, key => {
      dlg.local.decorGroup = key;
      dlg.local.scroll = dlg.local.indexKeyboard = 0;
      dlg.refresh();
    }, {style:'filter', compact:true, sticky:true, size:'touch'});
    drawDecorationCards(decorationGroups[category]);
    return;
  }
  if (selected === 'pending') {
    dlg.buildCards(waiting.map(({kind,index}) => {
      const title = isWorkshop(kind)?stationName(kind):facilityName(kind);
      const slot = slotAt(dlg.w,kind,index);
      return {
        label:title+' '+(index+1),
        icon:slot.recipe || emptyStationArt[kind] || emptyListIcons[kind],
        onClick:()=>dlg.placeOnMap(kind,0n,plot,index),
      };
    }), pick);
    return;
  }
  const choice = kind => {
    const workshop = isWorkshop(kind);
    const q = workshop ? stationOffer(dlg.w,kind) : facilityOffer(dlg.w,kind);
    const title = workshop ? stationName(kind) : facilityName(kind);
    const reason = purchaseReason(q,dlg.w.coins,kind);
    return {
      label: title, price: q.atLimit ? {text:t('production.purchase.full')} : {coins:q.cost},
      purchaseHint: 'varietyLocked' in q && q.varietyLocked ? reason : undefined,
      icon: workshop ? emptyStationArt[kind] : emptyListIcons[kind],
      disabled: !q.affordable, reason,
      onClick: () => dlg.placeOnMap(kind,q.cost,plot),
    };
  };
  dlg.buildCards(['C','L','F','M','I','P'].map(choice), pick);
}
