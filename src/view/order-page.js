import { actualHourlyProduction, catalog, orderCompletion, orderStandardTime } from '../game/world.js';
import { compact } from './numbers.js';
import { showItemDetail } from './item-chain.js';
import { researchPathNodes, showResearch } from './research-page.js';
import { hourlyRateLabel, hoursLabel } from './management-pages.js';
import { planOrderLines } from '../game/order-plan.js';
import { canDeliverOffered, canDeliverOrder, capsuleRushCostAt, challengeCooldownRushCost, canReplaceOrder, orderLimit, orderPlaceholders, orderReplacementLimit, orderResearchReward, orderRushCost } from '../game/orders.js';
import { t } from '../i18n/index.js';
import { itemName, sourceLabel } from '../i18n/game-text.js';

// Orders saved before order types existed are high-value orders.
const orderType = (order) => order.type ?? 'high';
const typeTones = { high: 'purple', normal: 'teal', challenge: 'orange' };
const pieces = (count) => t('orders.pieces', { count: compact(count) });

function typeTag(order) {
  const type = orderType(order);
  return { label: t(`orders.type.${type}`), tone: typeTones[type] };
}

function statusTag(world, order) {
  if (order.status !== 'locked') return { label: t('orders.status.open'), tone: 'blue' };
  return canDeliverOrder(world, order.id) ? { label: t('orders.status.ready'), tone: 'green' }
    : { label: t('orders.status.stocking'), tone: 'gold' };
}

// One actualHourlyProduction pass per render, keyed by item id.
function hourlyRates(world) {
  return new Map(actualHourlyProduction(world).map((row) => [row.id, row]));
}

function hourlyChange(ui, order, rates) {
  const rate = rates.get(order.item);
  let value;
  let tone;
  // A reason instead of a rate means nothing is being produced: shown in red.
  if (!ui.w.unlocked.includes(order.item)) value = t('orders.rate.notResearched');
  else if (!rate?.arranged) value = t('orders.rate.notArranged');
  else if (rate.produced === 0n) value = t('orders.rate.noMaterial');
  if (value) tone = 'danger';
  else {
    const label = hourlyRateLabel(rate.net, true);
    value = t('orders.pieces', { count: label });
    tone = label === '0' ? undefined : rate.net < 0n ? 'danger' : 'green';
  }
  ui.row(t('orders.row.hourly'), value, { compact: true, tone });
}

// Accepted orders only: when running lines reach the count. noWrap is the row layout that ticks valueAtClock.
function expectedCompletion(ui, order) {
  const eta = orderCompletion(ui.w, order);
  const label = t('orders.row.eta');
  if (eta.status === 'ready') ui.row(label, t('orders.eta.ready'), { compact: true, noWrap: true, tone: 'green' });
  else if (eta.status === 'scheduled') {
    ui.row(label, remainingTime(eta.atMs - ui.w.clockMs),
      { compact: true, noWrap: true, valueAtClock: (clock) => remainingTime(eta.atMs - clock) });
  } else if (hasOrderLine(ui.w, order.item)) ui.row(label, t('orders.eta.computing'), { compact: true, noWrap: true, tone: 'muted' });
  else ui.row(label, t('orders.eta.unknown'), { compact: true, noWrap: true, tone: 'danger' });
}

// Researched and set as the recipe of some facility or station, running or not.
function hasOrderLine(world, item) {
  if (!world.unlocked.includes(item)) return false;
  const lists = [...['C', 'L', 'F', 'M'].map((kind) => world.facilities[kind]),
    ...['I', 'P'].map((kind) => world.stations[kind])];
  return lists.some((list) => list?.some((slot) => slot?.recipe === item));
}

// Unaccepted orders: time for the current production to make the count.
function standardTime(ui, order) {
  const ms = orderStandardTime(ui.w, order);
  const help = ui.orderHelp?.('standardTime');
  if (ms !== null) ui.row(t('orders.row.standardTime'), remainingTime(ms), { compact: true, help });
  else ui.row(t('orders.row.standardTime'), t('orders.rate.notArranged'), { compact: true, tone: 'danger', help });
}

function quantities(ui, order, rates) {
  const accepted = order.status === 'locked';
  ui.row(t('orders.row.required'), pieces(order.count), { compact: true });
  ui.row(t('orders.row.stock'), pieces(ui.w.inventory[order.item] ?? 0n), { compact: true });
  hourlyChange(ui, order, rates);
  if (accepted) expectedCompletion(ui, order);
  else standardTime(ui, order);
  ui.rewards(rewardEntries(ui.w, order), { label: t('orders.row.reward') });
}

// Coins (all of the reward), boosted basic research points, then capsules when there are any.
function rewardEntries(world, order) {
  // Multiplier over the unit price fixed at generation, drawn like a market rate; older orders have none.
  const rate = typeof order.rewardRate === 'number' ? order.rewardRate - 100 : 0;
  const entries = [{ icon: 'coin', value: order.reward, marketRate: rate || undefined },
    { icon: 'research-point-basic', value: orderResearchReward(world, order) }];
  const capsules = order.capsules ?? 0n;
  if (capsules > 0n) entries.push({ icon: 'time-capsule', value: capsules });
  return entries;
}

// badgeSize shrinks the type and status tags (compact list cards only); the default keeps the item's size.
function orderProduct(ui, order, small = false, badgeSize = undefined) {
  ui.item(order.item, itemName(order.item), undefined,
    { iconSize: small ? 34 : 50, titleSize: small ? 14 : 18, badges: [typeTag(order), statusTag(ui.w, order)], badgeSize });
}

// Delivery's float comes from the action result in main.js.
const successFloat = { replaceOrder: () => t('orders.float.replaced') };

// The order is still active with the same product, count and reward.
function isCurrentOrder(world, order) {
  const current = world.orders.active.find(({ id }) => id === order.id);
  return current && current.item === order.item && current.count === order.count && current.reward === order.reward
    ? current : undefined;
}

function confirmAbandon(ui, order, inDetail) {
  ui.dialog(t('orders.abandon.title'), (panel) => {
    panel.text(t('orders.abandon.question', { item: itemName(order.item), count: compact(order.count) }));
    panel.text(t(`orders.abandon.note.${orderType(order)}`), { muted: true, fontSize: 14 });
    panel.buttons([
      { label: t('orders.keep'), onClick: panel.close },
      { label: t('orders.abandon.confirm'), tone: 'danger', onClick: async () => {
        if (!panel.isActive() || !await panel.action('abandonOrder', order) || !panel.isActive()) return;
        await panel.close();
        if (inDetail && ui.isActive()) ui.close();
      } },
    ]);
  }, { center: true, maxHeight: 240 });
}

const placeKinds = new Set(['C', 'L', 'F', 'M', 'I', 'P']);
const placeName = (kind) => (placeKinds.has(kind) ? t(`orders.place.${kind}`) : undefined);

// One plan per displayed world and order: worlds are replaced on each display refresh, not mutated per frame.
// Buttons only need availability (no completion, no world copy); the preview takes its own snapshot.
const planCache = new WeakMap();
function orderPlan(world, orderId) {
  let plans = planCache.get(world);
  if (!plans) planCache.set(world, plans = new Map());
  if (!plans.has(orderId)) plans.set(orderId, planOrderLines(world, orderId, { completion: false }));
  return plans.get(orderId);
}

function blockedReason(plan) {
  if (plan.reason === 'stockReady') return t('orders.blocked.stockReady');
  const place = placeName(plan.kind);
  if (plan.reason === 'missingFacility' && place) return t('orders.blocked.missingFacility', { place });
  if (plan.reason === 'noSlot' && place) return t('orders.blocked.noSlot', { place });
  if (plan.reason === 'locked' && catalog.items[plan.item]) return t('orders.blocked.locked', { item: itemName(plan.item) });
  if (plan.reason === 'covered') return t('orders.blocked.covered');
  if (plan.reason === 'notAccepted') return t('orders.ended');
  return t('orders.blocked.other');
}

// Tab by the line producing the new recipe; raw materials are grouped by industry inside their tab.
// key is the tab's identity; its label is read from the language pack when drawn.
const planTabs = [
  { key: 'raw', kinds: ['C', 'L', 'F', 'M'] },
  { key: 'intermediate', kinds: ['I'] },
  { key: 'product', kinds: ['P'] },
];
// Internal source keys; displayed through sourceLabel.
const industrySources = { C: '农业', L: '畜牧', F: '水产', M: '矿业' };

// The whole plan and its completion text are fixed when taken; later world updates do not redraw them.
// rootLines undefined asks for the recommended count of new lines for the order's product.
function planSnapshot(world, orderId, rootLines) {
  const plan = planOrderLines(world, orderId, rootLines === undefined ? undefined : { rootLines });
  if (plan.status !== 'ok') return { plan };
  const eta = plan.completion;
  const completion = eta?.status === 'ready' ? { value: t('orders.eta.ready'), tone: 'green' }
    : eta?.status === 'scheduled' ? { value: remainingTime(eta.atMs - world.clockMs) }
      : { value: t('orders.eta.unknown'), tone: 'danger' };
  return { plan, completion };
}

// Place at the top left, then the centered swap block; every card reserves a full swap's height.
function planChangeCard(cell, change) {
  cell.card((card) => {
    card.text(t('orders.plan.slot', { place: placeName(change.kind), number: change.index + 1 }), { fontSize: 12, muted: true });
    card.recipeChange(change.from, change.to);
    // gap is the space below the card: 8 matches scrollList's 8px column gap.
  }, { padding: 6, gap: 8, showArrow: false });
}

// 'auto' gives equal-height cards, two per row on regular widths.
function planChangeGrid(panel, changes) {
  panel.scrollList(changes, planChangeCard, { columns: 'auto' });
}

// Preview fixed at opening; only a new slider value or a failed confirm retakes the snapshot (on the next draw,
// from the world it receives). Confirming sends that snapshot's changes, line count and clock for applyOrderLines to match.
function showPlan(ui, order) {
  ui.dialog(t('orders.plan.title'), (panel) => {
    const local = panel.local;
    const current = isCurrentOrder(panel.w, order);
    if (!current) {
      panel.text(t('orders.ended'), { muted: true });
      panel.footer((footer) => footer.buttons([{ label: t('common.cancel'), onClick: panel.close }]));
      return;
    }
    const { plan, completion } = local.planSnapshot ??= planSnapshot(panel.w, current.id, local.planRootLines);
    if (plan.status === 'ok') {
      local.planRootLines = plan.rootLines;
      local.planRange = plan.rootRange;
    }
    // The range from the last workable plan keeps the slider usable even if one count turns out blocked.
    const range = local.planRange;
    if (plan.status === 'ok') {
      panel.row(t('orders.row.eta'), completion.value, { compact: true, noWrap: true, tone: completion.tone });
    }
    if (range && range.max > range.min) {
      const lines = local.planRootLines ?? range.recommended;
      panel.row(t('orders.row.lines'), String(lines), { compact: true, noWrap: true });
      panel.slider(lines, (next) => {
        if (next === local.planRootLines) return;
        local.planRootLines = next;
        local.planSnapshot = undefined;
        panel.refresh();
      }, { min: range.min, max: range.max });
    }
    if (plan.status !== 'ok') {
      panel.text(blockedReason(plan), { muted: true });
      panel.footer((footer) => footer.buttons([{ label: t('common.cancel'), onClick: panel.close }]));
      return;
    }
    const tabs = planTabs.map((tab) => ({ ...tab, label: t(`orders.planTab.${tab.key}`),
      changes: plan.changes.filter((change) => tab.kinds.includes(change.kind)) }))
      .filter((tab) => tab.changes.length);
    const selected = tabs.find((tab) => tab.key === panel.local.planTab) ?? tabs[0];
    if (tabs.length > 1) {
      panel.tabs(tabs.map(({ key, label }) => ({ key, label })), selected?.key, (value) => {
        panel.local.planTab = value;
        panel.refresh();
      }, { style: 'filter', compact: true });
    }
    if (selected?.key === 'raw') {
      for (const kind of selected.kinds) {
        const group = selected.changes.filter((change) => change.kind === kind);
        if (!group.length) continue;
        panel.heading(sourceLabel(industrySources[kind]), { size: 16 });
        planChangeGrid(panel, group);
      }
    } else if (selected) planChangeGrid(panel, selected.changes);
    panel.footer((footer) => footer.buttons([
      { label: t('common.cancel'), onClick: panel.close },
      { label: t('orders.plan.confirm'), tone: 'gold', disabled: !plan.changes.length, reason: t('orders.plan.noChange'), onClick: async () => {
        if (!panel.isActive()) return;
        if (!await panel.action('applyOrderLines', current.id, plan.changes, plan.rootLines, plan.clockMs)) {
          if (!panel.isActive()) return;
          panel.float(t('orders.plan.changed'), { tone: 'danger' });
          // Retaken on the next draw with the current world and the current line count.
          local.planSnapshot = undefined;
          panel.refresh();
          return;
        }
        if (panel.isActive()) await panel.close();
      } },
    ]));
  });
}

function planButton(ui, order, inDetail) {
  const plan = orderPlan(ui.w, order.id);
  const blocked = plan.status !== 'ok';
  return { label: t('orders.action.plan'), tone: 'gold', disabled: blocked, reason: blocked ? blockedReason(plan) : undefined,
    blockCardTap: !inDetail, onClick: () => showPlan(ui, order) };
}

function orderActions(ui, order, inDetail = false) {
  const submit = async (action) => {
    if (!ui.isActive() || !await ui.action(action, order)) return;
    if (successFloat[action]) ui.float(successFloat[action](order));
    if (inDetail && action !== 'acceptOrder' && ui.isActive()) ui.close();
  };
  if (order.status === 'locked') return [
    { label: t('orders.action.deliver'), tone: 'green', disabled: !canDeliverOrder(ui.w, order.id),
      reason: t('orders.action.deliverShort'), blockCardTap: !inDetail,
      onClick: () => submit('deliverOrder') },
    planButton(ui, order, inDetail),
    { label: t('orders.action.abandon'), onClick: () => confirmAbandon(ui, order, inDetail) },
  ];
  // Enough free stock turns 接受 into a one-step accept-and-deliver in the same slot.
  const buttons = [canDeliverOffered(ui.w, order.id)
    ? { label: t('orders.action.deliverNow'), tone: 'green', onClick: () => submit('deliverOfferedOrder') }
    : { label: t('orders.action.accept'), tone: 'gold', onClick: () => submit('acceptOrder') }];
  // Replace stays visible; when unavailable it is grey and a tap shows the reason in red.
  const usedUp = ui.w.orders.replaced >= orderReplacementLimit(ui.w);
  buttons.push({ label: t('orders.action.replace'), disabled: !canReplaceOrder(ui.w, order.id),
    reason: usedUp ? t('orders.action.replaceUsedUp')
      : orderType(order) === 'challenge' ? t('orders.action.replaceNoChallenge') : t('orders.action.replaceNoCandidate'),
    blockCardTap: !inDetail,
    onClick: () => submit('replaceOrder') });
  return buttons;
}

// Units each chain item needs for the order: whole base batches per recipe, shared materials summed.
function orderRequirements(product, count) {
  const order = [];
  const seen = new Set();
  (function visit(id) {
    if (seen.has(id)) return;
    seen.add(id);
    for (const input of Object.keys(catalog.items[id].inputs ?? {})) visit(input);
    order.push(id);
  })(product);
  const needed = new Map([[product, count]]);
  for (const id of order.reverse()) {
    const item = catalog.items[id];
    const need = needed.get(id) ?? 0n;
    if (!item.inputs || need <= 0n) continue;
    const output = BigInt(item.output ?? 1);
    const batches = (need + output - 1n) / output;
    for (const [input, amount] of Object.entries(item.inputs)) {
      needed.set(input, (needed.get(input) ?? 0n) + batches * BigInt(amount));
    }
  }
  return needed;
}

// Researched recipes are green; unresearched ones are grey and say so.
function productionNodes(product, needed, unlocked) {
  const nodes = new Map();
  function visit(id) {
    if (nodes.has(id)) return;
    const item = catalog.items[id];
    const requires = Object.keys(item.inputs ?? {});
    const researched = unlocked.has(id);
    const count = compact(needed.get(id) ?? 0n);
    nodes.set(id, { id, icon: id, label: itemName(id), requires,
      status: t(researched ? 'orders.chain.need' : 'orders.chain.needLocked', { count }), tone: researched ? 'done' : 'locked' });
    requires.forEach(visit);
  }
  visit(product);
  return [...nodes.values()];
}

function showOrder(ui, order) {
  // The order's count is fixed, so the required units are too; research states come from each draw's world.
  const needs = orderRequirements(order.item, BigInt(order.count));
  ui.dialog(t('orders.detail.title'), (dlg) => {
    const current = isCurrentOrder(dlg.w, order);
    if (!current) {
      dlg.text(t('orders.ended'), { muted: true });
      return;
    }
    orderProduct(dlg, current, true);
    quantities(dlg, current, hourlyRates(dlg.w));
    // An unresearched challenge target can also show its research prerequisites.
    const locked = orderType(current) === 'challenge' && !dlg.w.unlocked.includes(current.item);
    // Tab keys are 'chain' and 'tree'; labels come from the language pack.
    const tab = locked && dlg.local.chainTab === 'tree' ? 'tree' : 'chain';
    const chainLabel = t('orders.detail.chain');
    if (locked) {
      dlg.tabs([{ key: 'chain', label: chainLabel }, { key: 'tree', label: t('orders.detail.tree') }], tab, (value) => {
        dlg.local.chainTab = value;
        dlg.refresh();
      }, { style: 'filter', compact: true });
    } else dlg.heading(chainLabel, { size: 17 });
    if (tab === 'tree') {
      const view = dlg.local.researchTree ??= { focus: current.item };
      dlg.tree({ nodes: researchPathNodes(dlg.w, current.item), production: true, view,
        onSelect: (id) => showResearch(dlg, id) });
    } else {
      const view = dlg.local.productionTree ??= {};
      dlg.tree({
        nodes: productionNodes(current.item, needs, new Set(dlg.w.unlocked)), production: true, view,
        onSelect: (id) => showItemDetail(dlg, id, { needs, isCurrent: (world) => Boolean(isCurrentOrder(world, order)) }),
      });
    }
    dlg.footer((footer) => footer.buttons(orderActions(dlg, current, true),
      { uniformLabel: current.status === 'locked' }));
  });
}

function remainingTime(ms) {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  if (seconds >= 3600) return hoursLabel(seconds);
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  if (!minutes) return t('orders.time.seconds', { seconds });
  return remainder ? t('orders.time.minutesSeconds', { minutes, seconds: remainder }) : t('orders.time.minutes', { minutes });
}

// Operating-clock time of the next local midnight; wallAnchorMs is the wall time at clockMs.
function nextMidnightClock(world) {
  const midnight = new Date(world.wallAnchorMs);
  return world.clockMs + Math.max(0, midnight.setHours(24, 0, 0, 0) - world.wallAnchorMs);
}

const countdownTo = (dueMs) => (clock) => t('orders.countdown', { time: remainingTime(dueMs - clock) });

// One placeholder card per remaining order slot today; the reason, countdown and progress stay inside it.
// rush: { cost, onClick, disabled } puts the capsule rush button inside the scheduled card.
function placeholderCard(cell, placeholder, rush = null) {
  const icon = 'menu-orders';
  const { kind, dueMs, batch } = placeholder;
  if (kind === 'firstProduct' && batch) {
    const span = Math.max(1, batch.end - batch.start);
    cell.empty(t('orders.placeholder.firstProduct'), {
      icon,
      valueAtClock: (clock) => t('orders.placeholder.firstProductBatch',
        { item: itemName(batch.id), time: remainingTime(batch.end - clock) }),
      progressAtClock: (clock) => Math.min(1, Math.max(0, (clock - batch.start) / span)),
    });
  } else if (kind === 'firstProduct') {
    cell.empty(t('orders.placeholder.firstProduct'), { icon, hint: t('orders.placeholder.firstProductHint') });
  } else if (kind === 'afterFirst') {
    cell.empty(t('orders.placeholder.afterFirst'), { icon,
      hint: t('orders.placeholder.afterFirstHint', { minutes: placeholder.afterMinutes }) });
  } else if (kind === 'noCandidate') {
    cell.empty(t('orders.placeholder.noCandidate'), { icon, hint: t('orders.placeholder.noCandidateHint') });
  } else if (kind === 'slotsFull') cell.empty(t('orders.placeholder.slotsFull'), { icon, hint: t('orders.placeholder.slotsFullHint') });
  else if (kind === 'tomorrow') cell.empty(t('orders.placeholder.tomorrow'), { icon, hint: t('orders.placeholder.tomorrowHint') });
  else cell.empty(t('orders.placeholder.scheduled'), { icon, valueAtClock: countdownTo(dueMs),
    action: rush && rushAction(rush) });
}

// costOf(world) gives the price shown when the dialog draws; null means the rush no longer applies.
// submit(panel, cost) dispatches the rush action.
function confirmCapsuleRush(ui, title, question, ended, costOf, submit) {
  ui.dialog(title, (panel) => {
    const cost = costOf(panel.w);
    if (cost === null) {
      panel.text(ended, { muted: true });
      panel.buttons([{ label: t('common.close'), onClick: panel.close }]);
      return;
    }
    panel.text(t('orders.rush.cost', { count: compact(cost), question }));
    panel.buttons([
      { label: t('orders.keep'), onClick: panel.close },
      { label: t('common.confirm'), tone: 'gold', onClick: async () => {
        if (!panel.isActive() || !await submit(panel, cost) || !panel.isActive()) return;
        await panel.close();
      } },
    ]);
  }, { center: true, maxHeight: 240 });
}

const checkpointRushCost = (world) => orderRushCost(world, nextMidnightClock(world));

// Both rush dialogs recalculate the price from the world when they draw.
function confirmRush(ui) {
  confirmCapsuleRush(ui, t('orders.rush.orderTitle'), t('orders.rush.orderQuestion'), t('orders.rush.orderEnded'),
    checkpointRushCost,
    (panel) => panel.action('rushOrder', { dayEndMs: nextMidnightClock(panel.w) }));
}

// The cooldown price is also sent along as the confirmed price.
function confirmChallengeRush(ui) {
  confirmCapsuleRush(ui, t('orders.rush.challengeTitle'), t('orders.rush.challengeQuestion'),
    t('orders.rush.challengeEnded'), challengeCooldownRushCost,
    (panel, cost) => panel.action('rushChallengeCooldown', cost));
}

// Whether each rush button (checkpoint, challenge cooldown) is affordable at the world's clock. The price
// falls as the clock moves; the view rebuilds once when this key changes so a disabled button turns usable.
export function orderRushAffordability(world) {
  if (!world?.orders) return '';
  const capsules = world.capsules ?? 0n;
  const affordable = (cost) => cost !== null && capsules >= cost ? '1' : '0';
  return affordable(checkpointRushCost(world)) + affordable(challengeCooldownRushCost(world));
}

// rush: { cost, dueMs, disabled, onClick }. The button's capsule count follows the clock frame by frame;
// it is sized for the longest count it can show (the price only falls, but a compact count such as
// "12K" is shorter than "9,900").
function rushAction(rush) {
  const longest = [rush.cost, rush.cost < 9900n ? rush.cost : 9900n].map((cost) => compact(cost))
    .reduce((a, b) => b.length > a.length ? b : a);
  return { label: t('orders.rush.buttonPrefix'), midIcon: 'time-capsule', midIconSize: 26,
    midText: t('orders.rush.buttonCount', { count: longest }),
    midTextAtClock: (clock) => t('orders.rush.buttonCount', { count: compact(capsuleRushCostAt(rush.dueMs, clock)) }),
    tone: 'plain', disabled: rush.disabled, reason: t('orders.rush.short'), onClick: rush.onClick };
}

// Capsule rush for the earliest scheduled checkpoint (nextAttemptMs); cost is null when it cannot be rushed.
const rushOption = (ui, cost) => ({ cost, dueMs: ui.w.orders.nextAttemptMs, disabled: (ui.w.capsules ?? 0n) < cost,
  onClick: () => confirmRush(ui) });

// Shown while an abandoned challenge's cooldown runs and no challenge order exists.
function challengeCooldownCard(cell, ui, cost) {
  const dueMs = ui.w.orders.challengeHoldUntilMs;
  cell.empty(t('orders.placeholder.cooldown'), { icon: 'menu-orders', valueAtClock: countdownTo(dueMs),
    action: rushAction({ cost, dueMs, disabled: (ui.w.capsules ?? 0n) < cost, onClick: () => confirmChallengeRush(ui) }) });
}

export function renderOrders(ui) {
  const { active, generated, replaced } = ui.w.orders;
  ui.row(t('orders.summary.capsules'), compact(ui.w.capsules ?? 0n), { icon: 'time-capsule' });
  ui.row(t('orders.summary.highToday'), t('orders.summary.used', { used: generated, limit: orderLimit(ui.w) }));
  ui.row(t('orders.summary.replacedToday'), t('orders.summary.used', { used: replaced, limit: orderReplacementLimit(ui.w) }));
  const small = Boolean(ui.local.compactOrders);
  const setCompact = (value) => {
    ui.local.compactOrders = value;
    ui.refresh();
  };
  ui.buttons([
    { label: t('orders.view.shrink'), disabled: small, reason: t('orders.view.shrinkDone'), onClick: () => setCompact(true) },
    { label: t('orders.view.enlarge'), disabled: !small, reason: t('orders.view.enlargeDone'), onClick: () => setCompact(false) },
  ], { style: 'production' });
  const forecast = orderPlaceholders(ui.w, nextMidnightClock(ui.w));
  // Show the "not enough products" card only once, however many slots it covers.
  const placeholders = forecast.filter(({ kind }, index) => kind !== 'dailyLimit' &&
    (kind !== 'noCandidate' || forecast.findIndex((entry) => entry.kind === 'noCandidate') === index))
    .map((placeholder) => ({ placeholder }));
  const firstScheduled = placeholders.find(({ placeholder }) => placeholder.kind === 'scheduled');
  const rushCost = firstScheduled ? orderRushCost(ui.w, nextMidnightClock(ui.w)) : null;
  const rates = small ? null : hourlyRates(ui.w);
  const cooldownCost = challengeCooldownRushCost(ui.w);
  const cooldown = cooldownCost === null ? [] : [{ cooldown: true }];
  // Cards with a rush button come first after the orders: the rushable checkpoint, then the cooldown card.
  const rushable = firstScheduled && rushCost != null ? [firstScheduled] : [];
  const others = placeholders.filter((entry) => !rushable.includes(entry));
  ui.scrollList([...active, ...rushable, ...cooldown, ...others], (cell, order) => {
    if (order.cooldown) return challengeCooldownCard(cell, ui, cooldownCost);
    if (order.placeholder) {
      return placeholderCard(cell, order.placeholder,
        order === firstScheduled && rushCost != null ? rushOption(ui, rushCost) : null);
    }
    cell.card((card) => {
      orderProduct(card, order, small, small ? 11 : undefined);
      if (small) {
        card.text(t('orders.compactCard.need', { count: compact(order.count) }), { fontSize: 13 });
        card.rewards([{ text: t('orders.compactCard.reward'), tight: true }, ...rewardEntries(ui.w, order)], { fontSize: 13 });
      } else {
        quantities(card, order, rates);
        card.buttons(orderActions(ui, order), { uniformLabel: order.status === 'locked' });
      }
    }, { style: 'production', showArrow: false, onClick: () => showOrder(ui, order) });
  }, { columns: small ? 'auto' : 1 });
}
