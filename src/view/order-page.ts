import { actualHourlyProduction, catalog, orderCompletion, orderStandardTime } from '../game/world.ts';
import { compact } from './numbers.ts';
import { showItemDetail } from './item-chain.ts';
import { hourlyRateLabel, hoursLabel } from './management-pages.ts';
import { planOrderLines } from '../game/order-plan.ts';
import { computeOrderPlan } from '../platform/plan-compute.ts';
import { orderCapsuleQuote } from '../game/capsules.ts';
import { activeMerchantHoldQuantity, canDeliverOffered, canDeliverOrder, capsuleRushCostAt, challengeCooldownRushCost, canReplaceOrder, highBudgetHours, orderDeliveryRewards, orderItemTags, orderPlaceholders, orderReplacementLimit, orderRushCost } from '../game/orders.ts';
import { t } from '../i18n/index.ts';
import { itemName, sourceLabel } from '../i18n/game-text.ts';

// Orders saved before order types existed are high-value orders.
const orderType = (order) => order.type ?? 'high';
const typeTones = { high: 'purple', normal: 'teal', challenge: 'orange' };
const pieces = (count) => t('orders.pieces', { count: compact(count) });
// Quota points an offered high-value order takes when accepted; null for other orders or data without hours.
const offeredQuota = (order) => orderType(order) === 'high' && order.status === 'offered' && order.hours != null
  ? compact(String(order.hours)) : null;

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

// Why nothing of the item is being produced (an orders.rate.* key), or null while it is produced.
function rateBlock(world, item, rates) {
  const rate = rates.get(item);
  if (!world.unlocked.includes(item)) return 'notResearched';
  if (!rate?.arranged) return 'notArranged';
  if (rate.produced === 0n) return 'noMaterial';
  return null;
}
// Stock can never reach the count: no production, or net change per hour is zero or negative.
const orderStuck = (world, item, rates) => rateBlock(world, item, rates) !== null || rates.get(item).net <= 0n;

// Share of the count already in deliverable stock (same basis as canDeliverOrder), 0..1.
function orderProgress(world, order) {
  const have: bigint = (world.inventory[order.item] ?? 0n) - (activeMerchantHoldQuantity(world, order.item) as bigint);
  const count = BigInt(order.count);
  if (have <= 0n || count <= 0n) return 0;
  return Math.min(1, Number(have * 1000n / count) / 1000);
}

// Accepted cards: status outline and a progress fill. Deliverable unaccepted cards share the ready look.
const cardTones: Record<string, any> = { ready: { color: 'green', alpha: 0.16 }, stuck: { color: 'red', alpha: 0.13 }, stocking: { color: 'gold', outline: 0xd39b16, alpha: 0.3 } };
function acceptedCardLook(world, order, rates) {
  // Unaccepted orders keep the default look unless they can be delivered right away.
  if (order.status !== 'locked') {
    return canDeliverOffered(world, order.id)
      ? { outline: cardTones.ready.color, progress: { ratio: 1, color: cardTones.ready.color, alpha: cardTones.ready.alpha } } : {};
  }
  const ready = canDeliverOrder(world, order.id);
  const tone = ready ? cardTones.ready : orderStuck(world, order.item, rates) ? cardTones.stuck : cardTones.stocking;
  return { outline: tone.outline ?? tone.color, progress: { ratio: ready ? 1 : orderProgress(world, order), color: tone.color, alpha: tone.alpha } };
}

function hourlyChange(ui, order, rates) {
  const rate = rates.get(order.item);
  let value;
  let tone;
  // A reason instead of a rate means nothing is being produced: shown in red.
  const block = rateBlock(ui.w, order.item, rates);
  if (block) value = t(`orders.rate.${block}`);
  if (value) tone = 'danger';
  else {
    const label = hourlyRateLabel(rate.net, true);
    value = t('orders.perHour', { count: label });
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

// Unaccepted orders: time to make the count with every production line serving the order's product chain.
function standardTime(ui, order) {
  const ms = orderStandardTime(ui.w, order);
  const help = ui.pageHelp?.('standardTime', 'orders');
  if (ms !== null) ui.row(t('orders.row.standardTime'), remainingTime(ms), { compact: true, help });
  else ui.row(t('orders.row.standardTime'), t('orders.rate.notArranged'), { compact: true, tone: 'danger', help });
}

// Quote the capsule cost when the order cannot be delivered as-is; null when delivery is already ready.
function orderAccelerateQuote(world, order) {
  const ready = order.status === 'locked' ? canDeliverOrder(world, order.id) : canDeliverOffered(world, order.id);
  return ready ? null : orderCapsuleQuote(world, order);
}

function quantities(ui, order, rates, accelQuote = null) {
  const accepted = order.status === 'locked';
  ui.row(t('orders.row.required'), pieces(order.count), { compact: true });
  const quota = offeredQuota(order);
  if (quota !== null) ui.row(t('orders.row.quota'), quota, { compact: true });
  ui.row(t('orders.row.stock'), pieces(ui.w.inventory[order.item] ?? 0n), { compact: true });
  hourlyChange(ui, order, rates);
  if (accepted) expectedCompletion(ui, order);
  else standardTime(ui, order);
  ui.rewards(rewardEntries(ui.w, order), { label: t('orders.row.reward') });
  if (accelQuote?.status === 'ok') {
    ui.row(t('orders.row.accelerateCost'), compact(accelQuote.capsules), {
      compact: true,
      icon: 'time-capsule',
      valueIcon: true,
      iconBeforeValue: true,
      tone: !accelQuote.affordable ? 'danger' : undefined,
    });
  } else if (accelQuote?.status === 'blocked') {
    ui.row(t('orders.row.accelerateCost'), accelerateBlockedReason(accelQuote), {
      compact: true,
      tone: 'danger',
    });
  }
}

// Coins plus the basic research points and decoration shells granted on delivery.
function rewardEntries(world, order) {
  // Multiplier over the unit price fixed at generation, drawn like a market rate; older orders have none.
  const rate = typeof order.rewardRate === 'number' ? order.rewardRate - 100 : 0;
  const { research, shells } = orderDeliveryRewards(world, order);
  const entries: any[] = [{ icon: 'coin', value: order.reward, marketRate: rate || undefined }];
  if (research > 0n) entries.push({ icon: 'research-point-basic', value: research });
  if (shells > 0n) entries.push({ icon: 'decoration-shell', value: shells });
  return entries;
}

// A challenge generated by unlocking its product's recipe carries a short extra tag.
const isUnlockChallenge = (order) => orderType(order) === 'challenge' && order.origin === 'unlock';

// badgeSize shrinks the type and status tags (compact list cards only); the default keeps the item's size.
function orderProduct(ui, order, small = false, badgeSize = undefined) {
  const badges = [typeTag(order), ...(isUnlockChallenge(order) ? [{ label: t('orders.origin.unlock'), tone: 'gold' }] : []),
    statusTag(ui.w, order)];
  ui.item(order.item, itemName(order.item), undefined,
    { iconSize: small ? 34 : 50, titleSize: small ? 14 : 18, badges, badgeSize });
}

// Delivery's float comes from the action result in main.ts.
const successFloat = { replaceOrder: () => t('orders.float.replaced') };

// The order is still active with the same product, count and reward.
function isCurrentOrder(world, order) {
  const current = world.orders.active.find(({ id }) => id === order.id);
  return current && current.item === order.item && current.count === order.count && current.reward === order.reward
    ? current : undefined;
}

// Runs a submission that takes the order off the list. With `inDetail`, `ui` is the order's detail dialog, which
// keeps showing the order as it was (`heldWorld`) from here until leaveDetail; a submission that fails or throws
// shows the current state again. Off the dialog `ui.local` is the page's own state and stays untouched.
async function submitEnding(ui, inDetail, run) {
  if (!inDetail) return run();
  const { local } = ui;
  local.heldWorld = ui.currentWorld();
  let done;
  try {
    done = await run();
  } finally {
    if (!done) {
      delete local.heldWorld;
      if (ui.isActive()) ui.refresh();
    }
  }
  return done;
}

// Closes the detail dialog if it is still open. Closing redraws at once, so the held world can go right after:
// a dialog brought back by the browser's Forward shows the current state.
function leaveDetail(ui) {
  if (ui.isActive()) ui.close();
  delete ui.local.heldWorld;
}

// The order's detail dialog closes after the confirmation it opened.
const closeDetail = (ui) => ui.afterConfirm(() => leaveDetail(ui));

// `ui` is the order page or, with `inDetail`, the order's detail dialog.
function confirmAbandon(ui, order, inDetail) {
  const current = () => isCurrentOrder(ui.currentWorld(), order);
  // A new-recipe challenge leaves no cooldown, so its note matches the plain one.
  const note = isUnlockChallenge(order) ? 'normal' : orderType(order);
  ui.centerConfirm({
    icon: () => order.item,
    title: () => t('orders.abandon.title'),
    body: () => current() ? t('orders.abandon.question', { item: itemName(order.item), count: compact(order.count) })
      : t('orders.ended'),
    note: () => current() ? t(`orders.abandon.note.${note}`) : '',
    cancel: () => t(current() ? 'orders.keep' : 'common.close'),
    confirm: () => current() ? t('orders.abandon.confirm') : null,
    tone: 'danger',
    async onConfirm() {
      // Quiet over the detail: its buttons under the confirmation do not turn gray and back.
      if (!await submitEnding(ui, inDetail, () => (inDetail ? ui.quietAction : ui.action)('abandonOrder', order))) return 'retry';
      if (inDetail) closeDetail(ui);
      return undefined;
    },
  });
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

// One text per slot kind the plan's short list still lacks, e.g. 料坊位不足（差 2）.
function shortTexts(short) {
  return (short ?? []).filter((entry) => placeName(entry.kind) && entry.count > 0)
    .map((entry) => t('orders.plan.short', { place: placeName(entry.kind), count: String(entry.count) }));
}

function blockedReason(plan) {
  if (plan.reason === 'stockReady') return t('orders.blocked.stockReady');
  const place = placeName(plan.kind);
  if (plan.reason === 'missingFacility' && place) return t('orders.blocked.missingFacility', { place });
  const short = plan.reason === 'noSlot' ? shortTexts(plan.short) : [];
  // One line per slot kind in the reason float.
  if (short.length) return short.join('\n');
  if (plan.reason === 'noSlot' && place) return t('orders.blocked.noSlot', { place });
  if (plan.reason === 'locked' && catalog.items[plan.item]) return t('orders.blocked.locked', { item: itemName(plan.item) });
  if (plan.reason === 'notAccepted') return t('orders.ended');
  return t('orders.blocked.other');
}

// Tab by the changed slot's line kind (removed lines included); raw materials are grouped by industry inside their tab.
// key is the tab's identity; its label is read from the language pack when drawn.
const planTabs = [
  { key: 'raw', kinds: ['C', 'L', 'F', 'M'] },
  { key: 'intermediate', kinds: ['I'] },
  { key: 'product', kinds: ['P'] },
];
// Internal source keys; displayed through sourceLabel.
const industrySources = { C: '农业', L: '畜牧', F: '水产', M: '矿业' };

// The whole plan and its completion text are fixed when taken; later world updates do not redraw them.
// `plan` is the completion plan computed on `world`.
function planSnapshot(world, plan) {
  if (plan.status !== 'ok') return { plan };
  const eta = plan.completion;
  const completion = eta?.status === 'ready' ? { value: t('orders.eta.ready'), tone: 'green' }
    : eta?.status === 'scheduled' ? { value: remainingTime(eta.atMs - world.clockMs) }
      : { value: t('orders.eta.unknown'), tone: 'danger' };
  // Arrangements that replace an order line (its old recipe carries the order tag), keyed kind:index.
  const tags = orderItemTags(world);
  const orderLines = new Set(plan.changes
    .filter((change) => change.to !== null && change.from && (tags.products.has(change.from) || tags.materials.has(change.from)))
    .map((change) => `${change.kind}:${change.index}`));
  return { plan, completion, orderLines };
}

// Place at the top left, the order badge when the card replaces an order line, then the centered swap
// block; every card reserves a full swap's height.
function planChangeCard(cell, change, orderLines) {
  cell.card((card) => {
    card.text(t('orders.plan.slot', { place: placeName(change.kind), number: change.index + 1 }), { fontSize: 12, muted: true });
    if (orderLines.has(`${change.kind}:${change.index}`)) card.badges([{ label: t('production.common.orderTag'), tone: 'gold' }]);
    card.recipeChange(change.from, change.to);
    // gap is the space below the card: 8 matches scrollList's 8px column gap.
  }, { padding: 6, gap: 8, showArrow: false });
}

// 'auto' gives equal-height cards, two per row on regular widths. Virtual rows: only cards near the
// visible area are built (docs/performance.md §5.4); the key lists every value planChangeCard draws
// (place, number, order badge, both sides of the swap).
function planChangeGrid(panel, changes, orderLines) {
  panel.scrollList(changes, (cell, change) => planChangeCard(cell, change, orderLines), {
    columns: 'auto',
    virtual: { key: (change) => [change.kind, change.index, orderLines.has(`${change.kind}:${change.index}`) ? 1 : 0,
      change.from ?? '', change.to ?? ''].join('|') },
  });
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
// the visible footer edge and the shorter content does not clamp the scroll position: the slider
// and the rows above it stay where they are on screen.
const computingHeight = (panel) => Math.max(112, visibleEnd(panel) - panel.bottom - 7);
// Blank room after a shown result shorter than the current scroll offset needs, so that a result
// arriving after a scrolled 「计算中…」 box does not clamp the scroll position either.
const holdScroll = (panel) => {
  const room = visibleEnd(panel) - panel.bottom;
  if ((panel.local.scroll ?? 0) > 0 && room > 0) panel.space(room);
};

// Asks the background computation for the completion plan of `world` at the current line count; only
// the newest request's result is kept, and none once the preview is closed. A result replaces the shown
// snapshot in place and carries its line count and range to the slider.
function requestPlan(panel, world, orderId) {
  const local = panel.local;
  const token = local.planToken = (local.planToken ?? 0) + 1;
  local.planIssued = true;
  const rootLines = local.planRootLines;
  const settle = (plan) => {
    if (local.planToken !== token || !panel.isActive()) return;
    local.planSnapshot = planSnapshot(world, plan);
    local.planShown = token;
    // A blocked count still carries its range, so the slider stays to pick another count.
    if (plan.rootRange) {
      local.planRootLines = plan.rootLines;
      local.planRange = plan.rootRange;
    }
    panel.refresh();
  };
  computeOrderPlan(world, orderId, { rootLines }).then(settle,
    () => settle(planOrderLines(world, orderId, rootLines === undefined ? undefined : { rootLines })));
}

// Drops any request in flight; the next draw asks again from the world it receives and shows the
// 「计算中…」 box below the slider until the new result replaces the kept snapshot.
function retakePlan(local) {
  local.planToken = (local.planToken ?? 0) + 1;
  local.planIssued = false;
}

// Preview requested at opening; only a new slider value asks again (on the next draw, from the world it
// receives). Before the first result a 「计算中…」 box fills the room above the footer. While a new
// count computes, the same box takes the place of everything below the slider, the completion slot
// and the slider stay in place with the last known range, and confirming waits. Confirming sends that
// snapshot's changes and its smart-plan rebalance for applyOrderLines to carry out as shown.
function showPlan(ui, order) {
  ui.dialog(t('orders.plan.title'), (panel) => {
    const local = panel.local;
    const current = isCurrentOrder(panel.w, order);
    if (!current) {
      panel.text(t('orders.ended'), { muted: true });
      panel.footer((footer) => footer.buttons([{ label: t('common.cancel'), onClick: panel.close }]));
      return;
    }
    if (!local.planIssued) requestPlan(panel, panel.w, current.id);
    const snapshot = local.planSnapshot;
    const plan = snapshot?.plan;
    const computing = local.planShown !== local.planToken;
    const computingText = t('orders.plan.computing');
    const waitingFooter = () => panel.footer((footer) => footer.buttons([
      { label: t('common.cancel'), onClick: panel.close },
      { label: t('orders.plan.confirm'), tone: 'gold', disabled: true, reason: computingText },
    ]));
    if (!plan) {
      panel.empty(computingText, { height: computingHeight(panel) });
      waitingFooter();
      return;
    }
    // The last known range keeps the slider usable even if a blocked plan comes without one, and while
    // a new count computes.
    const range = local.planRange;
    // One fixed single-line slot above the slider, so the slider stays put between states: the
    // completion time or the first blocked reason (shrunk to fit, the others below the slider). While
    // computing it keeps its label with an empty value (a single-line row's height does not depend on
    // its value); the 「计算中…」 box below says the rest.
    const blocked = plan.status === 'ok' ? [] : blockedReason(plan).split('\n');
    const slot = computing ? { value: '' }
      : blocked.length ? { value: blocked[0], tone: 'danger' } : snapshot.completion;
    panel.row(t('orders.row.eta'), slot.value, { compact: true, noWrap: true, tone: slot.tone });
    if (range && range.max > range.min) {
      const lines = local.planRootLines ?? range.recommended;
      const linesValue = range.current === undefined || lines === range.current ? String(lines)
        : t('orders.plan.lineChange', { from: String(range.current), to: String(lines) });
      panel.row(t('orders.row.lines'), linesValue, { compact: true, noWrap: true });
      panel.slider(lines, (next) => {
        if (next === local.planRootLines) return;
        local.planRootLines = next;
        retakePlan(local);
        panel.refresh();
      }, { min: range.min, max: range.max });
    }
    if (computing) {
      // The last result is not shown while the new count computes.
      panel.empty(computingText, { height: computingHeight(panel) });
      waitingFooter();
      return;
    }
    const { orderLines } = snapshot;
    if (plan.status !== 'ok') {
      for (const text of blocked.slice(1)) panel.text(text, { muted: true });
      holdScroll(panel);
      panel.footer((footer) => footer.buttons([{ label: t('common.cancel'), onClick: panel.close }]));
      return;
    }
    // Slot shortfall of this snapshot, one line per kind; a new snapshot replaces or clears it.
    // shortNext: the shortfall belongs to one more product line, so a heading names that case first.
    const short = shortTexts(plan.short);
    if (short.length && plan.shortNext) panel.text(t('orders.plan.shortNext'), { muted: true });
    for (const text of short) panel.text(text, { muted: true });
    // The smart-plan rebalance that runs with this arrangement (smart production plan §8.3); confirming
    // the order plan confirms it too.
    const rebalance = plan.rebalance;
    if (rebalance?.count > 0) {
      panel.text(rebalance.manual > 0
        ? t('orders.plan.autoRebalanceManual', { count: rebalance.count, manual: rebalance.manual })
        : t('orders.plan.autoRebalance', { count: rebalance.count }));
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
        planChangeGrid(panel, group, orderLines);
      }
    } else if (selected) planChangeGrid(panel, selected.changes, orderLines);
    holdScroll(panel);
    panel.footer((footer) => footer.buttons([
      { label: t('common.cancel'), onClick: panel.close },
      { label: t('orders.plan.confirm'), tone: 'gold', disabled: !plan.changes.length,
        reason: t('orders.plan.noChange'), onClick: async () => {
        // A new count asked since this draw shows the 「计算中…」 box on its next draw instead.
        if (local.planShown !== local.planToken || !panel.isActive()) return;
        // The preview's changes are carried out as shown; a refusal only means the order is no longer
        // locked, so either way the preview closes without a float.
        await panel.action('applyOrderLines', current.id, plan.changes, plan.rebalance?.changes ?? []);
        if (panel.isActive()) await panel.close();
      } },
    ]));
  });
}

function planButton(ui, order, inDetail) {
  const plan = orderPlan(ui.w, order.id);
  // A blocked plan with a choosable range still opens the preview, where another line count can be picked.
  const blocked = plan.status !== 'ok' && !(plan.rootRange && plan.rootRange.max > plan.rootRange.min);
  return { label: t('orders.action.plan'), tone: 'gold', disabled: blocked, reason: blocked ? blockedReason(plan) : undefined,
    blockCardTap: !inDetail, onClick: () => showPlan(ui, order) };
}

function accelerateBlockedReason(quote) {
  const place = placeName(quote.kind);
  if (quote.reason === 'missingFacility' && place) return t('orders.blocked.missingFacility', { place });
  if (quote.reason === 'locked' && quote.item && catalog.items[quote.item]) {
    return t('orders.blocked.locked', { item: itemName(quote.item) });
  }
  if (quote.reason === 'budget') return t('orders.accelerate.noBudget');
  return t('orders.ended');
}

function confirmOrderAccelerate(ui, order, inDetail) {
  // One quote per world: the texts, the price and the button are read from it separately.
  let read;
  const state = () => {
    const world = ui.currentWorld();
    if (read?.world !== world) {
      const current = isCurrentOrder(world, order);
      read = { world, current, quote: current && orderCapsuleQuote(world, current) };
    }
    return read;
  };
  const priced = () => state().quote?.status === 'ok';
  const open = () => priced() || state().quote?.status === 'ready';
  // The price on screen; a higher one at submission is refused and shown anew.
  let shown = 0n;
  ui.centerConfirm({
    cost: () => {
      const { quote } = state();
      shown = priced() ? quote.capsules : 0n;
      return priced() ? { label: t('orders.rush.costLabel'), icon: 'time-capsule', value: compact(shown),
        short: !quote.affordable } : undefined;
    },
    icon: () => order.item,
    title: () => t('orders.accelerate.title'),
    body: () => {
      const { quote } = state();
      if (!quote) return t('orders.ended');
      if (quote.status === 'blocked') return accelerateBlockedReason(quote);
      return t(priced() ? 'orders.accelerate.question' : 'orders.accelerate.readyQuestion',
        { item: itemName(order.item), count: compact(order.count) });
    },
    cancel: () => t(open() ? 'orders.keep' : 'common.close'),
    confirm: () => open() ? t('common.confirm') : null,
    tone: 'gold',
    disabledReason: () => priced() && !state().quote.affordable ? t('orders.rush.short') : '',
    async onConfirm() {
      const { world, current } = state();
      if (!current || !await submitEnding(ui, inDetail, () => (inDetail ? ui.quietAction : ui.action)('accelerateOrder',
        current, shown, orderDeliveryRewards(world, current)))) return 'retry';
      if (inDetail) closeDetail(ui);
      return undefined;
    },
  });
}

function accelerateButton(ui, order, inDetail, quote = orderCapsuleQuote(ui.w, order)) {
  const blocked = quote.status === 'blocked';
  const short = quote.status === 'ok' && !quote.affordable;
  return {
    label: t('orders.action.accelerate'),
    tone: 'plain',
    disabled: blocked || short,
    reason: blocked ? accelerateBlockedReason(quote) : t('orders.rush.short'),
    blockCardTap: !inDetail,
    onClick: () => confirmOrderAccelerate(ui, order, inDetail),
  };
}

function orderActions(ui, order, inDetail = false, accelQuote = null) {
  const expectedReward = orderDeliveryRewards(ui.w, order);
  const submit = async (action) => {
    if (!ui.isActive()) return;
    const args = action === 'deliverOrder' || action === 'deliverOfferedOrder' ? [order, expectedReward] : [order];
    // Accepting keeps the order and its detail.
    const leaves = inDetail && action !== 'acceptOrder';
    if (!await submitEnding(ui, leaves, () => ui.action(action, ...args))) return;
    if (successFloat[action]) ui.float(successFloat[action](order));
    if (leaves) leaveDetail(ui);
  };
  // Guide marks `order.<id>.deliver|deliverNow|accept` ride on these buttons while usable.
  const mark = 'order.' + order.id;
  if (order.status === 'locked') {
    const deliverable = canDeliverOrder(ui.w, order.id);
    return [
      deliverable
        ? { label: t('orders.action.deliver'), tone: 'green', blockCardTap: !inDetail,
            onClick: () => submit('deliverOrder'), guide: mark + '.deliver' }
        : accelerateButton(ui, order, inDetail, accelQuote ?? orderCapsuleQuote(ui.w, order)),
      planButton(ui, order, inDetail),
      { label: t('orders.action.abandon'), onClick: () => confirmAbandon(ui, order, inDetail) },
    ];
  }
  // Enough free stock turns 接受 into a one-step accept-and-deliver in the same slot.
  const deliverNow = canDeliverOffered(ui.w, order.id);
  const buttons: any[] = deliverNow
    ? [{ label: t('orders.action.deliverNow'), tone: 'green', onClick: () => submit('deliverOfferedOrder'), guide: mark + '.deliverNow' }]
    : [
        { label: t('orders.action.accept'), tone: 'gold', onClick: () => submit('acceptOrder'), guide: mark + '.accept' },
        accelerateButton(ui, order, inDetail, accelQuote ?? orderCapsuleQuote(ui.w, order)),
      ];
  // Challenge orders cannot be replaced and show no replace button. For the other types replace stays
  // visible; when unavailable it is grey and a tap shows the reason in red.
  if (orderType(order) === 'challenge') return buttons;
  const usedUp = ui.w.orders.replaced >= orderReplacementLimit(ui.w);
  buttons.push({ label: t('orders.action.replace'), disabled: !canReplaceOrder(ui.w, order.id),
    reason: usedUp ? t('orders.action.replaceUsedUp') : t('orders.action.replaceNoCandidate'),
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
    for (const [input, amount] of Object.entries(item.inputs) as [string, any][]) {
      needed.set(input, (needed.get(input) ?? 0n) + batches * BigInt(amount));
    }
  }
  return needed;
}

// Researched recipes are green; unresearched ones are grey, say so and draw their icon as a silhouette.
function productionNodes(product, needed, unlocked) {
  const nodes = new Map();
  function visit(id) {
    if (nodes.has(id)) return;
    const item = catalog.items[id];
    const requires = Object.keys(item.inputs ?? {});
    const researched = unlocked.has(id);
    const count = compact(needed.get(id) ?? 0n);
    nodes.set(id, { id, icon: id, silhouette: !researched, label: itemName(id), requires,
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
    const accelQuote = orderAccelerateQuote(dlg.w, current);
    quantities(dlg, current, hourlyRates(dlg.w), accelQuote);
    // The recipe atlas previews unlocked recipes only, so the detail shows the production chain alone.
    dlg.heading(t('orders.detail.chain'), { size: 17 });
    const view = dlg.local.productionTree ??= {};
    dlg.tree({
      nodes: productionNodes(current.item, needs, new Set(dlg.w.unlocked)), production: true, view,
      onSelect: (id) => showItemDetail(dlg, id, { needs, isCurrent: (world) => Boolean(isCurrentOrder(world, order)) }),
    });
    dlg.footer((footer) => {
      const actions = orderActions(dlg, current, true, accelQuote);
      footer.buttons(actions, { uniformLabel: actions.length >= 3 });
    });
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

// Asks before capsules are spent to end a wait. `texts` gives the title, the question and the note shown once
// there is nothing to rush; costOf(world) the price, null when the rush no longer applies; submit(cost) runs it.
// The price only falls. The one submitted is that of the pressing moment, never more than the one shown.
export function confirmCapsuleRush(ui, { title, question, ended }, costOf, submit) {
  const cost = () => costOf(ui.currentWorld());
  const costNow = () => costOf({ ...ui.currentWorld(), clockMs: ui.clockNow() });
  const short = () => (ui.currentWorld().capsules ?? 0n) < (cost() ?? 0n);
  ui.centerConfirm({
    cost: () => cost() === null ? undefined
      : { label: t('orders.rush.costLabel'), icon: 'time-capsule', value: compact(cost()), short: short() },
    title,
    body: () => cost() === null ? ended() : question(),
    cancel: () => t(cost() === null ? 'common.close' : 'orders.keep'),
    confirm: () => cost() === null ? null : t('common.confirm'),
    tone: 'gold',
    disabledReason: () => short() ? t('orders.rush.short') : '',
    async onConfirm() {
      const price = costNow();
      return price !== null && await submit(price) ? undefined : 'retry';
    },
  });
}

const checkpointRushCost = (world) => orderRushCost(world, nextMidnightClock(world));

function confirmRush(ui) {
  confirmCapsuleRush(ui, {
    title: () => t('orders.rush.orderTitle'), question: () => t('orders.rush.orderQuestion'), ended: () => t('orders.rush.orderEnded'),
  }, checkpointRushCost, () => ui.action('rushOrder', { dayEndMs: nextMidnightClock(ui.currentWorld()) }));
}

function confirmChallengeRush(ui) {
  confirmCapsuleRush(ui, {
    title: () => t('orders.rush.challengeTitle'), question: () => t('orders.rush.challengeQuestion'),
    ended: () => t('orders.rush.challengeEnded'),
  }, challengeCooldownRushCost, (cost) => ui.action('rushChallengeCooldown', cost));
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
  const { active, acceptedHours, replaced } = ui.w.orders;
  ui.row(t('orders.summary.quotaToday'), t('orders.summary.used', { used: acceptedHours ?? 0, limit: highBudgetHours(ui.w) }));
  ui.row(t('orders.summary.replacedToday'), t('orders.summary.used', { used: replaced, limit: orderReplacementLimit(ui.w) }));
  const small = (ui.w.settings?.cardZoom?.orders ?? 0) === 1;
  const setCompact = (value) => {
    const next = value ? 1 : 0;
    if (next === (ui.w.settings?.cardZoom?.orders ?? 0)) return;
    ui.quietAction('updateSettings', { cardZoom: { orders: next } });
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
  const rates = !small || active.some((order) => order.status === 'locked') ? hourlyRates(ui.w) : null;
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
        const quota = offeredQuota(order);
        if (quota !== null) card.text(t('orders.compactCard.quota', { count: quota }), { fontSize: 13 });
        card.rewards([{ text: t('orders.compactCard.reward'), tight: true }, ...rewardEntries(ui.w, order)], { fontSize: 13 });
      } else {
        const accelQuote = orderAccelerateQuote(ui.w, order);
        quantities(card, order, rates, accelQuote);
        const actions = orderActions(ui, order, false, accelQuote);
        card.buttons(actions, { uniformLabel: actions.length >= 3 });
      }
    }, { style: 'production', showArrow: false, onClick: () => showOrder(ui, order), guide: 'order.' + order.id + '.open',
      ...acceptedCardLook(ui.w, order, rates) });
  }, { columns: small ? 'auto' : 1 });
}
