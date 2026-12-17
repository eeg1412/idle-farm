import { unitPrice } from '../game/advancement.ts';
import { expeditionCargoCandidates, expeditionCargoMaximum, expeditionOffer, expeditionOfferMatches,
  expeditionDailyCap, expeditionRushCost, expeditionStatus, stagedCargo, suggestExpeditionCargo } from '../game/expedition.ts';
import { capsuleRushCostAt } from '../game/orders.ts';
import { itemName } from '../i18n/game-text.ts';
import { t } from '../i18n/index.ts';
import { compact } from './numbers.ts';

const routeIcon = (id) => `expedition-${id}`;
const routeName = (id) => t(`merchant.expedition.routes.${id}.name`);
const label = (key, data?) => t(`merchant.expedition.${key}`, data);
const note = { fontSize: 13, muted: true };
const compactRow = { compact: true, noWrap: true };
const min = (a, b) => a < b ? a : b;
const pieces = (count) => t('merchant.pieces', { count: compact(count) });
const coins = (value) => t('merchant.coins', { amount: compact(value) });
// The goods on the caravan's cart (already taken out of the warehouse) in list order; the number of kinds is not
// limited. The page keeps no copy of its own: every change is committed through loadExpeditionCargo.

export function expeditionRewardReady(world) {
  const active = world?.expedition?.active;
  return Boolean(active && world.clockMs >= active.endMs);
}

// Whether the caravan rush is affordable at the world's clock ('' when it cannot be rushed). The price falls as
// the clock moves; a view that rebuilds when this key changes turns a disabled rush button usable.
export function expeditionRushAffordability(world) {
  const cost = world?.expedition ? expeditionRushCost(world) : null;
  return cost === null ? '' : (world.capsules ?? 0n) >= cost ? '1' : '0';
}

function clockLabel(ms) {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((part) => String(part).padStart(2, '0')).join(':');
}

function rewardEntries(reward, prefix = '') {
  const entries = [
    { label: label('coins'), icon: 'coin', value: prefix + compact(reward.coinReward) },
    { label: label('research'), icon: 'research-point-basic', value: prefix + compact(reward.researchReward) },
  ];
  if (reward.capsuleReward > 0n) entries.push({
    label: label('capsules'), icon: 'time-capsule', value: prefix + compact(reward.capsuleReward),
  });
  return entries;
}

function rewardRows(ui, reward, prefix?) {
  for (const { label: name, value, icon } of rewardEntries(reward, prefix)) {
    ui.row(name, value, { ...compactRow, icon });
  }
}

function blockedReason(offer) {
  if (offer.reason === 'value') return label('blocked.value', { amount: compact(offer.vMin - offer.cargoValue) });
  if (!offer.valid) return label(`blocked.${offer.reason ?? 'cargo'}`);
}

// Pieces a picked good loads at once: as many as fit, keeping the item's reserve when stock above it exists.
function fillCount(world, maximum, id, inventory) {
  const free = inventory - (world.reserves[id] ?? 0n);
  return min(maximum, free > 1n ? free : 1n);
}

function reserveNote(ui, offer, id?) {
  const affected = offer.reserveAffected?.filter((entry) => id === undefined || entry.id === id) ?? [];
  const count = affected.reduce((sum, entry) => sum + entry.count, 0n);
  if (count > 0n) ui.text(label('reserve', { count: pieces(count) }), note);
}

// The cart's goods the route accepts: in list order, each count is clamped to what still fits after the goods
// kept before it; goods that no longer fit at all leave the list.
function routeCargo(world, routeId, cargo, productionValue) {
  const kept = [];
  let removed = false;
  for (const entry of cargo) {
    const maximum = expeditionCargoMaximum(world, routeId, kept, entry.id, productionValue);
    if (maximum < 1n) removed = true;
    else kept.push({ id: entry.id, count: min(entry.count, maximum) });
  }
  return { cargo: kept, removed };
}

// The route the player last selected is saved with the cart; none saved (or unknown) means the first route.
function savedRoute(world, routes) {
  const saved = world.expedition?.routeId;
  return (routes.find(({ id }) => id === saved) ?? routes[0]).id;
}

// Switching commits the clamped cart (the clamped-off pieces go back to the warehouse) together with the selected
// route, which is saved; the route only changes once that commit succeeds.
async function switchRoute(ui, draft, routeId) {
  const world = ui.currentWorld();
  const current = stagedCargo(world);
  const { cargo, removed } = routeCargo(world, routeId, current, draft.productionValue);
  if (!await ui.action('loadExpeditionCargo', cargo, routeId)) return ui.isActive() && ui.refresh();
  if (!ui.isActive() || ui.local.expedition !== draft) return;
  draft.routeId = routeId;
  if (removed) ui.toast(label('routeRemoved'));
  ui.refresh();
}

// Three route cells side by side (badge, name, duration); the selected route's terms show below them.
function renderRoutes(ui, draft, routes) {
  ui.choiceGrid(routes.map((route) => ({
    id: route.id, icon: routeIcon(route.id), label: routeName(route.id),
    duration: t('management.duration.hours', { hours: route.durationMs / 3_600_000 }),
    selected: draft.routeId === route.id,
    // Guide mark on the 近郊集市 cell while it is not the selected route.
    ...(route.id === 'suburb' && draft.routeId !== route.id && { guide: 'expedition.route.suburb' }),
  })), (item) => {
    if (!ui.isActive() || draft.routeId === item.id) return;
    void switchRoute(ui, draft, item.id);
  }, { columns: routes.length });
  const route = routes.find(({ id }) => id === draft.routeId);
  if (!route) return;
  ui.card((card) => {
    card.text(label('routeMinimum', { rule: label(`routes.${route.id}.rule`), amount: compact(route.vMin) }), note);
    card.text(label('routeRewards', {
      rate: (Number(route.coinRateBp) / 10_000).toFixed(2),
      research: `${compact(route.researchMin)}–${compact(route.researchMax)}`,
    }), note);
    if (route.capsuleMax > 0n) card.text(label('routeCapsules', {
      capsules: `${compact(route.capsuleMin)}–${compact(route.capsuleMax)}`,
    }), note);
  }, { padding: 8, style: 'subtle', showArrow: false });
}

function isCurrent(world, draft, routeId) {
  return world.completedRuns === draft.run && !world.expedition?.active && draft.routeId === routeId;
}

function openCargoPicker(ui, draft) {
  const { routeId, productionValue } = draft;
  ui.dialog(() => label('choose'), (panel) => {
    if (!isCurrent(panel.w, draft, routeId)) return;
    const cargo = stagedCargo(panel.w);
    const selected = new Set(cargo.map(({ id }) => id));
    // Each row shows the pieces a pick loads and their value; the most valuable load comes first.
    const candidates = expeditionCargoCandidates(panel.w, routeId, cargo, productionValue)
      .filter(({ id, maximum }) => !selected.has(id) && maximum > 0n)
      .map((candidate) => {
        const count = fillCount(panel.w, candidate.maximum, candidate.id, candidate.inventory);
        return { ...candidate, count, load: count * candidate.unit };
      })
      .sort((a, b) => a.load !== b.load ? (a.load > b.load ? -1 : 1) : a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    if (!candidates.length) return panel.text(label('noCargo'), note);
    panel.scrollList(candidates, (cell, { id, count, load }) => {
      cell.card((card) => card.item(id, itemName(id),
        label('pickDetail', { pieces: pieces(count), amount: coins(load) }), { iconSize: 36 }),
      { padding: 8, style: 'subtle', onClick: async () => {
        const current = panel.currentWorld();
        const loaded = stagedCargo(current);
        if (!panel.isActive() || !isCurrent(current, draft, routeId) || loaded.some((entry) => entry.id === id)) return;
        const maximum = expeditionCargoMaximum(current, routeId, loaded, id, productionValue);
        if (maximum < 1n) return panel.refresh();
        const next = [...loaded, { id, count: fillCount(current, maximum, id, current.inventory[id] ?? 0n) }];
        if (!await panel.action('loadExpeditionCargo', next)) return panel.isActive() && panel.refresh();
        if (panel.isActive()) void panel.close();
      } });
    }, { virtual: { key: ({ id, count, load }) => `expedition:${id}:${count}:${load}` } });
  }, { available: (world) => isCurrent(world, draft, routeId) });
}

function openCargoQuantity(ui, draft, id) {
  const { routeId, productionValue } = draft;
  const loaded = ui.isActive() ? stagedCargo(ui.currentWorld()).find((entry) => entry.id === id) : undefined;
  if (!loaded) return;
  let selected = loaded.count;
  const onCart = (world) => isCurrent(world, draft, routeId) && stagedCargo(world).some((entry) => entry.id === id);
  ui.dialog(() => itemName(id), (panel) => {
    if (!onCart(panel.w)) return;
    const cargo = stagedCargo(panel.w);
    const maximum = expeditionCargoMaximum(panel.w, routeId, cargo, id, productionValue);
    const count = min(selected, maximum);
    const percent = maximum > 0n ? Number(count * 100n / maximum) : 0;
    panel.item(id, itemName(id), label('unitValue', { amount: coins(unitPrice(panel.w, id)) }), { iconSize: 42 });
    panel.row(t('merchant.quantity.selected', { pieces: pieces(count) }), coins(count * unitPrice(panel.w, id)), compactRow);
    const setCount = (value) => {
      selected = value;
      panel.refresh();
    };
    if (maximum > 1n) {
      const at = (value) => maximum * BigInt(value) / 100n;
      panel.slider(percent, (value) => setCount(at(value) || 1n), { bubble: true });
      panel.buttons([{ label: t('merchant.quantity.one'), onClick: () => setCount(1n) },
        ...[25, 50, 100].map((value) => ({ label: `${value}%`, disabled: at(value) === 0n,
          reason: t('merchant.quantity.percentEmpty'), onClick: () => setCount(at(value)) }))],
      { style: 'filter', compact: true });
    }
    // Preview only: the dialog's count is committed by the confirm button.
    const draftCargo = cargo.map((entry) => entry.id === id ? { id, count } : entry);
    if (count > 0n) reserveNote(panel, expeditionOffer(panel.w, routeId, draftCargo, productionValue), id);
    else panel.text(label('noCargo'), note);
    // Both buttons commit the whole cart with this good changed; the other goods stay as they are on the cart.
    const commit = async (change) => {
      const current = panel.currentWorld();
      if (!panel.isActive() || !onCart(current)) return;
      const loaded = stagedCargo(current);
      if (change === 'set' && count > expeditionCargoMaximum(current, routeId, loaded, id, productionValue)) {
        return panel.refresh();
      }
      const next = change === 'remove' ? loaded.filter((entry) => entry.id !== id)
        : loaded.map((entry) => entry.id === id ? { id, count } : entry);
      if (!await panel.action('loadExpeditionCargo', next)) return panel.isActive() && panel.refresh();
      if (panel.isActive()) void panel.close();
    };
    // The grid has no per-card remove control, so this dialog removes the good as well.
    panel.footer((footer) => footer.buttons([
      { label: label('remove'), onClick: () => commit('remove') },
      { label: t('common.confirm'), tone: 'gold', disabled: count === 0n, onClick: () => commit('set') },
    ]));
  }, { center: true, available: onCart });
}

// Loaded goods as the icon-only choice grid (count on the info line below each icon); tapping one opens its
// quantity dialog, where it can also be removed.
function renderCargo(ui, draft, offer) {
  const cargo = stagedCargo(ui.w);
  const submit = async (next) => {
    if (!await ui.action('loadExpeditionCargo', next) && ui.isActive()) ui.refresh();
  };
  ui.heading(label('cargo'), { size: 19 });
  ui.buttons([
    { label: label('auto'), onClick: () => {
      const current = ui.currentWorld();
      if (!ui.isActive() || !isCurrent(current, draft, draft.routeId)) return;
      const suggested = suggestExpeditionCargo(current, draft.routeId, draft.productionValue);
      if (!suggested.length) return ui.toast(label('noCargo'));
      void submit(suggested.map(({ id, count }) => ({ id, count })));
    }, guide: 'expedition.autoLoad' },
    { label: label('clear'), disabled: !cargo.length, onClick: () => {
      if (!ui.isActive() || !stagedCargo(ui.currentWorld()).length) return;
      void submit([]);
    } },
  ], { style: 'filter', compact: true });
  ui.button(label('add'), () => openCargoPicker(ui, draft), {
    disabled: offer.cargoValue >= offer.vCap, reason: label('full'),
  });
  if (cargo.length) {
    ui.choiceGrid(cargo.map(({ id, count }) => ({
      id, icon: id, label: itemName(id), orderTags: [pieces(count)],
    })), ({ id }) => openCargoQuantity(ui, draft, id), { iconsOnly: true });
    ui.text(label('onCart'), note);
  }
  reserveNote(ui, offer);
  const full = offer.cargoValue >= offer.vCap;
  ui.row(label('value'), `${compact(offer.cargoValue)} / ${compact(offer.vCap)}`, compactRow);
  // The tick marks the route's minimum value on the bar, which ends at the full-load cap.
  const marker = offer.vCap > 0n ? Number(offer.vMin * 10_000n / offer.vCap) / 10_000 : undefined;
  ui.goalProgress(offer.fillPercent / 100, { complete: full, marker });
  ui.text(label('bounds', { min: compact(offer.vMin), cap: compact(offer.vCap) }), note);
  if (full) ui.text(label('full'), note);
}

function confirmDeparture(ui, draft, initial) {
  const { routeId, productionValue } = draft;
  let expected = initial;
  ui.dialog(() => label('start'), (panel) => {
    const actual = expeditionOffer(panel.w, routeId, undefined, productionValue);
    const inRun = isCurrent(panel.w, draft, routeId);
    if (inRun && actual.valid && !expeditionOfferMatches(actual, expected)) {
      expected = actual;
    }
    panel.item(routeIcon(routeId), routeName(routeId), label('confirm'), { iconSize: 40 });
    panel.row(label('value'), coins(actual.cargoValue), compactRow);
    if (actual.valid) rewardRows(panel, actual);
    reserveNote(panel, actual);
    const reason = inRun ? blockedReason(actual) : label('blocked.busy');
    if (reason) panel.text(reason, note);
    panel.footer((footer) => footer.button(t('common.confirm'), async () => {
      const current = panel.currentWorld();
      if (!panel.isActive() || !isCurrent(current, draft, routeId)) return;
      const latest = expeditionOffer(current, routeId, undefined, productionValue);
      if (!expeditionOfferMatches(latest, expected)) return panel.refresh();
      if (await panel.action('startExpedition', routeId, expected, productionValue) && panel.isActive()) {
        void panel.close();
      }
    }, { tone: 'gold', disabled: Boolean(reason), reason, ...(!reason && { guide: 'expedition.startConfirm' }) }));
  }, { center: true, available: (world) => isCurrent(world, draft, routeId) });
}

function renderWaitingExpedition(ui, status, draft) {
  const { routes, remainingToday } = status;
  const offer = expeditionOffer(ui.w, draft.routeId, undefined, draft.productionValue);
  ui.row(label('departures'), `${remainingToday} / ${expeditionDailyCap}`, compactRow);
  // Today's departures used up: a placeholder replaces routes, cargo and departure until the day changes.
  if (remainingToday <= 0 && !stagedCargo(ui.w).length) return ui.empty(label('blocked.dailyLimit'));
  renderRoutes(ui, draft, routes);
  renderCargo(ui, draft, offer);
  const reason = blockedReason(offer);
  ui.footer((footer) => {
    if (offer.valid || (offer.reason === 'dailyLimit' && offer.coinReward > 0n)) {
      footer.text(label('footerEstimate'), note);
      footer.stats(rewardEntries(offer).map(({ label: name, value }) => ({ label: name, value })));
    }
    if (reason) footer.text(reason, note);
    footer.button(label('start'), () => confirmDeparture(ui, draft, offer),
      { tone: 'gold', disabled: Boolean(reason), reason, ...(!reason && { guide: 'expedition.start' }) });
  });
}

// The price is recalculated from the world each time the dialog draws and sent along as the confirmed price.
// Once the caravan has arrived (or is gone), only a note and the close button remain.
function confirmExpeditionRush(ui) {
  ui.dialog(() => label('rushTitle'), (panel) => {
    const cost = expeditionRushCost(panel.w);
    if (cost === null) {
      panel.text(label('arrived'), { muted: true });
      panel.buttons([{ label: t('common.close'), onClick: panel.close }]);
      return;
    }
    panel.text(t('orders.rush.cost', { count: compact(cost), question: label('rushQuestion') }));
    const short = (panel.w.capsules ?? 0n) < cost;
    const reason = t('production.capsule.notEnough');
    if (short) panel.text(reason, note);
    panel.buttons([
      { label: t('orders.keep'), onClick: panel.close },
      { label: t('common.confirm'), tone: 'gold', disabled: short, reason, onClick: async () => {
        if (!panel.isActive()) return;
        if (expeditionRushCost(panel.currentWorld()) !== cost) return panel.refresh();
        if (!await panel.action('rushExpedition', cost) || !panel.isActive()) return;
        await panel.close();
      } },
    ]);
  }, { center: true, maxHeight: 260 });
}

// Same face as the order page's rush button: label, capsule icon, then the price, which follows the clock frame
// by frame. midText only sizes the button for the longest count it can show (the price only falls, but a
// compact count such as "12K" is shorter than "9,900").
function rushButton(cost, endMs, disabled) {
  const longest = [cost, cost < 9900n ? cost : 9900n].map((value) => compact(value))
    .reduce((a, b) => b.length > a.length ? b : a);
  return { midIcon: 'time-capsule', midIconSize: 26,
    midText: t('orders.rush.buttonCount', { count: longest }),
    midTextAtClock: (clock) => t('orders.rush.buttonCount', { count: compact(capsuleRushCostAt(endMs, clock)) }),
    tone: 'plain', disabled, reason: t('production.capsule.notEnough') };
}

function renderTravel(ui, { active, state }) {
  const ready = state === 'ready';
  ui.card((card) => {
    card.item(routeIcon(active.routeId), routeName(active.routeId), label(ready ? 'arrived' : 'traveling'), { iconSize: 40 });
    if (!ready) {
      card.row(label('remaining'), clockLabel(active.endMs - ui.w.clockMs), {
        ...compactRow, valueAtClock: (clock) => clockLabel(active.endMs - clock),
      });
      card.batchProgress({ start: active.startMs, end: active.endMs });
      const cost = expeditionRushCost(ui.w);
      if (cost !== null) {
        card.button(t('orders.rush.buttonPrefix'), () => confirmExpeditionRush(ui),
          rushButton(cost, active.endMs, (ui.w.capsules ?? 0n) < cost));
      }
    }
    card.heading(label(ready ? 'rewards' : 'estimate'), { size: 18 });
    rewardRows(card, active, ready ? '+' : '');
  });
  if (ready) ui.footer((footer) => footer.button(label('claim'), () => ui.action('claimExpedition'),
    { tone: 'gold', guide: 'expedition.claim' }));
}

export function renderMerchantExpedition(ui) {
  let status = expeditionStatus(ui.w);
  const run = ui.w.completedRuns;
  // canvas-ui replaces the merchant page's locals whenever the page is left or its tab changes, so a missing
  // draft marks an entry to this tab: the production value P is recorded here once and holds for the whole stay
  // (rebuilds, closed dialogs and day changes keep it). A new run (farm sold) starts a new draft as well.
  if (ui.local.expedition?.run !== run) {
    const productionValue = ui.w.productionValue;
    ui.local.expedition = { run, routeId: savedRoute(ui.w, status.routes), productionValue };
  }
  const draft = ui.local.expedition;
  // Route terms (minimum value on the route card) follow the same fixed P as the cargo bar.
  status = expeditionStatus(ui.w, draft.productionValue);
  if (status.state === 'idle') renderWaitingExpedition(ui, status, draft);
  else renderTravel(ui, status);
}
