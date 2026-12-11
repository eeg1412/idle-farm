import { unitPrice } from '../game/advancement.js';
import { expeditionCargoCandidates, expeditionCargoMaximum, expeditionOffer, expeditionOfferMatches,
  expeditionDailyCap, expeditionStatus, suggestExpeditionCargo } from '../game/expedition.js';
import { itemName } from '../i18n/game-text.js';
import { t } from '../i18n/index.js';
import { compact } from './numbers.js';

const slotCount = 3;
const routeIcon = (id) => `expedition-${id}`;
const routeName = (id) => t(`merchant.expedition.routes.${id}.name`);
const label = (key, data) => t(`merchant.expedition.${key}`, data);
const note = { fontSize: 13, muted: true };
const compactRow = { compact: true, noWrap: true };
const min = (a, b) => a < b ? a : b;
const pieces = (count) => t('merchant.pieces', { count: compact(count) });
const coins = (value) => t('merchant.coins', { amount: compact(value) });
const cargoFor = (draft) => draft.slots.filter(Boolean);
const emptySlots = () => Array(slotCount).fill(null);

export function expeditionRewardReady(world) {
  const active = world?.expedition?.active;
  return Boolean(active && world.clockMs >= active.endMs);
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

function rewardRows(ui, reward, prefix) {
  for (const { label: name, value, icon } of rewardEntries(reward, prefix)) {
    ui.row(name, value, { ...compactRow, icon });
  }
}

function blockedReason(offer) {
  if (!offer.valid) return label(`blocked.${offer.reason ?? 'cargo'}`);
}

function reserveNote(ui, offer, id) {
  const affected = offer.reserveAffected?.filter((entry) => id === undefined || entry.id === id) ?? [];
  const count = affected.reduce((sum, entry) => sum + entry.count, 0n);
  if (count > 0n) ui.text(label('reserve', { count: pieces(count) }), note);
}

function renderRoute(ui, draft, route) {
  const selected = draft.routeId === route.id;
  ui.card((card) => {
    const time = t('management.duration.hours', { hours: route.durationMs / 3_600_000 });
    card.item(routeIcon(route.id), label('routeTime', { name: routeName(route.id), time }),
      label('routeMinimum', { rule: label(`routes.${route.id}.rule`), amount: compact(route.vMin) }),
      { iconSize: 40, rightInset: 24 });
    card.text(label('routeRewards', {
      rate: (Number(route.coinRateBp) / 10_000).toFixed(2),
      research: `${compact(route.researchMin)}–${compact(route.researchMax)}`,
    }), note);
    if (route.capsuleMax > 0n) card.text(label('routeCapsules', {
      capsules: `${compact(route.capsuleMin)}–${compact(route.capsuleMax)}`,
    }), note);
  }, { padding: 8, style: 'subtle', checked: selected, onClick: () => {
    if (!ui.isActive() || selected) return;
    draft.routeId = route.id;
    draft.slots = emptySlots();
    ui.refresh();
  }, showArrow: false });
}

function isCurrent(world, draft, routeId) {
  return world.completedRuns === draft.run && !world.expedition?.active && draft.routeId === routeId;
}

function openCargoPicker(ui, draft, slotIndex) {
  const { routeId } = draft;
  ui.dialog(() => label('choose'), (panel) => {
    if (!isCurrent(panel.w, draft, routeId)) return;
    const cargo = cargoFor(draft);
    const selected = new Set(cargo.map(({ id }) => id));
    const candidates = expeditionCargoCandidates(panel.w, routeId, cargo)
      .filter(({ id, maximum }) => !selected.has(id) && maximum > 0n);
    if (!candidates.length) return panel.text(label('noCargo'), note);
    panel.scrollList(candidates, (cell, { id, inventory, unit }) => {
      cell.card((card) => card.item(id, itemName(id),
        t('merchant.shelf.detail', { price: coins(unit), pieces: pieces(inventory) }), { iconSize: 36 }),
      { padding: 8, style: 'subtle', onClick: () => {
        const current = panel.currentWorld();
        if (!panel.isActive() || !isCurrent(current, draft, routeId) || draft.slots[slotIndex]) return;
        if (expeditionCargoMaximum(current, routeId, cargoFor(draft), id) < 1n) return panel.refresh();
        draft.slots[slotIndex] = { id, count: 1n };
        void panel.close();
      } });
    }, { virtual: { key: ({ id, inventory, unit }) => `expedition:${id}:${inventory}:${unit}` } });
  }, { available: (world) => isCurrent(world, draft, routeId) });
}

function openCargoQuantity(ui, draft, slotIndex) {
  const { routeId } = draft;
  const original = draft.slots[slotIndex];
  const { id } = original;
  let selected = original.count;
  ui.dialog(() => itemName(id), (panel) => {
    if (!isCurrent(panel.w, draft, routeId)) return;
    const cargo = cargoFor(draft);
    const maximum = expeditionCargoMaximum(panel.w, routeId, cargo, id);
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
    const draftCargo = cargo.map((entry) => entry.id === id ? { id, count } : entry);
    if (count > 0n) reserveNote(panel, expeditionOffer(panel.w, routeId, draftCargo), id);
    else panel.text(label('noCargo'), note);
    panel.footer((footer) => footer.button(t('common.confirm'), () => {
      const current = panel.currentWorld();
      if (!panel.isActive() || !isCurrent(current, draft, routeId) || draft.slots[slotIndex] !== original) return;
      if (count > expeditionCargoMaximum(current, routeId, cargoFor(draft), id)) return panel.refresh();
      draft.slots[slotIndex] = { id, count };
      void panel.close();
    }, { disabled: count === 0n, tone: 'gold' }));
  }, { center: true, available: (world) => isCurrent(world, draft, routeId) });
}

function renderCargo(ui, draft, offer) {
  const cargo = cargoFor(draft);
  ui.heading(label('cargo'), { size: 19 });
  ui.buttons([
    { label: label('auto'), onClick: () => {
      if (!ui.isActive()) return;
      const suggested = suggestExpeditionCargo(ui.currentWorld(), draft.routeId);
      if (!suggested.length) return ui.toast(label('noCargo'));
      draft.slots = emptySlots();
      for (const [index, entry] of suggested.entries()) draft.slots[index] = entry;
      ui.refresh();
    } },
    { label: label('clear'), disabled: !cargo.length, onClick: () => {
      draft.slots = emptySlots();
      ui.refresh();
    } },
  ], { style: 'filter', compact: true });
  for (const [index, entry] of draft.slots.entries()) {
    if (!entry) {
      ui.button(label('add'), () => openCargoPicker(ui, draft, index), {
        disabled: offer.cargoValue >= offer.vCap, reason: label('full'),
      });
      continue;
    }
    const { id, count } = entry;
    ui.card((card) => {
      card.split((left) => left.item(id, itemName(id), pieces(count), { iconSize: 36 }),
        (right) => right.text(compact(unitPrice(ui.w, id) * count), { align: 'right', rightInset: 33, wrap: false }),
        { ratio: 0.67 });
      reserveNote(card, offer, id);
    }, { padding: 8, style: 'subtle', showArrow: false, onClick: () => openCargoQuantity(ui, draft, index),
      cornerAction: { label: label('remove'), onClick: () => {
        draft.slots[index] = null;
        ui.refresh();
      } } });
  }
  const full = offer.cargoValue >= offer.vCap;
  ui.row(label('value'), `${compact(offer.cargoValue)} / ${compact(offer.vCap)}`, compactRow);
  ui.goalProgress(offer.fillPercent / 100, { complete: full });
  if (full) ui.text(label('full'), note);
}

function confirmDeparture(ui, draft, initial) {
  const { routeId } = draft;
  const cargo = cargoFor(draft);
  let expected = initial;
  let changed = false;
  ui.dialog(() => label('start'), (panel) => {
    const actual = expeditionOffer(panel.w, routeId, cargo);
    const inRun = isCurrent(panel.w, draft, routeId);
    if (inRun && actual.valid && !expeditionOfferMatches(actual, expected)) {
      expected = actual;
      changed = true;
    }
    panel.item(routeIcon(routeId), routeName(routeId), label('confirm'), { iconSize: 40 });
    panel.row(label('value'), coins(actual.cargoValue), compactRow);
    if (actual.valid) rewardRows(panel, actual);
    reserveNote(panel, actual);
    if (changed) panel.text(label('changed'), note);
    const reason = inRun ? blockedReason(actual) : label('blocked.busy');
    if (reason) panel.text(reason, note);
    panel.footer((footer) => footer.button(t('common.confirm'), async () => {
      const current = panel.currentWorld();
      if (!panel.isActive() || !isCurrent(current, draft, routeId)) return;
      const latest = expeditionOffer(current, routeId, cargo);
      if (!expeditionOfferMatches(latest, expected)) return panel.refresh();
      if (await panel.action('startExpedition', routeId, cargo, expected)) {
        draft.slots = emptySlots();
        if (panel.isActive()) void panel.close();
      }
    }, { tone: 'gold', disabled: Boolean(reason), reason }));
  }, { center: true, available: (world) => isCurrent(world, draft, routeId) });
}

function renderWaitingExpedition(ui, status, draft) {
  const { routes, remainingToday } = status;
  const offer = expeditionOffer(ui.w, draft.routeId, cargoFor(draft));
  ui.row(label('departures'), `${remainingToday} / ${expeditionDailyCap}`, compactRow);
  for (const route of routes) renderRoute(ui, draft, route);
  renderCargo(ui, draft, offer);
  const reason = blockedReason(offer);
  ui.footer((footer) => {
    if (offer.valid || (offer.reason === 'dailyLimit' && offer.coinReward > 0n)) {
      footer.text(label('estimate'), note);
      footer.stats(rewardEntries(offer).map(({ label: name, value }) => ({ label: name, value })));
    }
    if (reason) footer.text(reason, note);
    footer.button(label('start'), () => confirmDeparture(ui, draft, offer),
      { tone: 'gold', disabled: Boolean(reason), reason });
  });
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
    }
    card.heading(label(ready ? 'rewards' : 'estimate'), { size: 18 });
    rewardRows(card, active, ready ? '+' : '');
  });
  if (ready) ui.footer((footer) => footer.button(label('claim'), () => ui.action('claimExpedition'), { tone: 'gold' }));
}

export function renderMerchantExpedition(ui) {
  const status = expeditionStatus(ui.w);
  const run = ui.w.completedRuns;
  if (ui.local.expedition?.run !== run) {
    ui.local.expedition = { run, routeId: status.routes[0].id, slots: emptySlots() };
  }
  const draft = ui.local.expedition;
  if (status.state === 'idle') renderWaitingExpedition(ui, status, draft);
  else {
    if (draft.slots.some(Boolean)) draft.slots = emptySlots();
    renderTravel(ui, status);
  }
}
