import { merchantProductionGate, merchantSalesGate, merchantStatus, merchantTradeOffer } from '../game/merchant.ts';
import { expeditionStatus } from '../game/expedition.ts';
import { expeditionRewardReady, renderMerchantExpedition } from './merchant-expedition.ts';
import { compact } from './numbers.ts';
import { t } from '../i18n/index.ts';
import { itemName } from '../i18n/game-text.ts';
import { pageLabel } from '../i18n/nav-text.ts';

const compactRow = { compact: true };
const note = { fontSize: 13, muted: true };
const pieces = (count) => t('merchant.pieces', { count: compact(count) });
const coins = (value) => t('merchant.coins', { amount: compact(value) });
const atPercent = (count, percent) => count * BigInt(percent) / 100n;
// Names the coin shortfall; keeps the given fallback when cost or balance are unusable.
const coinShortfall = (cost, balance, fallback) =>
  typeof cost === 'bigint' && typeof balance === 'bigint' && cost > balance
    ? t('merchant.coinShortfall', { amount: compact(cost - balance) }) : fallback;
// Internal tab keys (kept by canvas-ui across page switches); labels come from the language pack.
const tabKeys = ['远征', '买入', '卖出'];
const tabLabel = (key) => key === '远征' ? pageLabel(key) : t(key === '卖出' ? 'merchant.tab.sell' : 'merchant.tab.buy');

export function merchantEntryIndicator(world) {
  return expeditionRewardReady(world);
}

export function renderMerchantEntry(ui) {
  ui.button(pageLabel('行脚商'), () => ui.go('行脚商', expeditionRewardReady(ui.currentWorld()) ? { tab: '远征' } : undefined),
    { indicator: merchantEntryIndicator(ui.w) });
}

function restockDialog(ui) {
  const status = () => merchantStatus(ui.currentWorld());
  ui.centerConfirm({
    icon: () => 'menu-merchant',
    title: () => t('merchant.restock.title'),
    body: () => t('merchant.restock.body'),
    rows: () => [{ label: t('merchant.restock.remaining'),
      value: t('merchant.restock.times', { count: compact(status().restocksRemaining) }) }],
    cancel: () => t('common.cancel'),
    confirm: () => t('merchant.restock.confirm'),
    tone: 'gold',
    disabledReason: () => {
      const { unlocked, restocksRemaining } = status();
      return !unlocked ? t('merchant.restock.notOpen') : restocksRemaining === 0n ? t('merchant.restock.usedUp') : '';
    },
    // The new shelf brings its own notice, which waits for this confirmation to leave (canvas-ui merchantBatchChanged).
    async onConfirm() {
      const { day, run, version } = status();
      return await ui.action('restockMerchant', { day, run, version }) ? undefined : 'retry';
    },
  });
}

function updateSaleHold(ui, editor, offer) {
  if (editor.side !== 'sell') return;
  const count = offer?.canTrade ? offer.count : 0n;
  if (editor.holdCount === count && (editor.holdPending || editor.holdReady || count === 0n)) return;
  editor.holdCount = count;
  editor.holdReady = false;
  editor.holdPending = count > 0n;
  const hold = count > 0n ? { id: editor.id, count, run: offer.run, batchId: offer.batchId } : null;
  const request = ui.reserveMerchantSale(hold);
  editor.holdRequest = request;
  void request.then(({ ok }) => {
    if (!ui.isActive() || ui.local.editor !== editor || editor.holdRequest !== request) return;
    editor.holdPending = false;
    editor.holdReady = ok && count > 0n;
    ui.refresh();
  });
}

function openQuantity(ui, side, id) {
  if (!ui.isActive()) return;
  const offer = merchantTradeOffer(ui.currentWorld(), side, id, 1n);
  if (!offer?.canTrade || ui.local.editor?.id === id) return;
  const editor = { side, id, count: 1n, maximum: offer.maximum, quote: offer, holdCount: 0n };
  ui.local.editor = editor;
  if (side === 'buy') ui.local.focusItem = id;
  updateSaleHold(ui, editor, offer);
  ui.refresh();
}

function setQuantity(ui, editor, count, percent?) {
  if (!ui.isActive() || ui.local.editor !== editor) return;
  const offer = merchantTradeOffer(ui.currentWorld(), editor.side, editor.id, count);
  delete editor.preview;
  editor.percent = percent;
  if (editor.count !== count) {
    editor.count = count;
    editor.quote = offer;
  }
  updateSaleHold(ui, editor, offer);
  ui.refresh();
}

function quantityControls(card, ui, editor, available) {
  const { count, percent: selectedPercent } = editor.preview ?? editor;
  const { maximum } = editor;
  const relative = Number(count * 100n / maximum);
  const percent = selectedPercent ?? relative;
  const share = selectedPercent === undefined && count > 0n && relative === 0 ? '<1%' : percent + '%';
  card.row(t('merchant.quantity.selected', { pieces: pieces(count) }), share, compactRow);
  if (maximum > 1n) {
    const setPercent = (value) => setQuantity(ui, editor, atPercent(maximum, value), value);
    if (editor.side === 'sell') {
      const preview = (value) => {
        if (!ui.isActive() || ui.local.editor !== editor) return;
        editor.preview = { count: atPercent(maximum, value), percent: value };
        ui.refresh();
      };
      card.slider(percent, preview, { bubble: true, guide: 'merchant.sell.amount',
        onCommit: () => {
          if (editor.preview) setPercent(editor.preview.percent);
        },
        onCancel: () => {
          if (!editor.preview || !ui.isActive() || ui.local.editor !== editor) return;
          delete editor.preview;
          ui.refresh();
        },
      });
    } else card.slider(percent, setPercent, { bubble: true });
    card.buttons([
      { label: t('merchant.quantity.one'), onClick: () => setQuantity(ui, editor, 1n) },
      ...[25, 50, 100].map((value) => ({
        label: value + '%', onClick: () => setPercent(value), disabled: atPercent(maximum, value) === 0n,
        reason: t('merchant.quantity.percentEmpty'),
      })),
    ], { style: 'filter', compact: true });
  }
  if (available > 1n && available < count) {
    card.button(t('merchant.quantity.reselect', { pieces: pieces(available) }), () => setQuantity(ui, editor, available));
  }
}

function shelf(ui, batch) {
  const { local } = ui;
  const rows = Object.keys(batch.stock).map((id) => merchantTradeOffer(ui.w, 'buy', id, 0n)).filter(Boolean);
  if (!rows.length) {
    ui.empty(t('merchant.shelf.empty'), { icon: 'menu-merchant' });
    return;
  }
  const focusIndex = local.focusItem ? rows.findIndex(({ id }) => id === local.focusItem) : -1;
  delete local.focusItem;
  ui.scrollList(rows, (cell, offer) => {
    const { id, stock, unitPrice, maximum } = offer;
    const editor = local.editor?.id === id ? local.editor : undefined;
    const detail = t('merchant.shelf.detail', { price: coins(unitPrice), pieces: pieces(stock) });
    cell.card((card) => {
      card.item(id, itemName(id), detail);
      if (editor) quantityControls(card, ui, editor, maximum);
      else if (stock === 0n) card.text(t('merchant.shelf.soldOut'), note);
      else if (maximum === 0n) card.text(coinShortfall(unitPrice, ui.w.coins, t('merchant.shelf.noCoins')), note);
    }, { padding: 8, style: editor ? undefined : 'subtle',
      onClick: !editor && maximum > 0n ? () => openQuantity(ui, 'buy', id) : undefined });
  }, { focusIndex });
}

function wantedGoods(ui, wanted) {
  const offer = wanted && merchantTradeOffer(ui.w, 'sell', wanted.id, 0n);
  if (!offer) {
    ui.empty(t('merchant.wanted.empty'), { icon: 'menu-merchant' });
    return;
  }
  const { id, unitPrice, inventory, remaining, maximum } = offer;
  const editor = ui.local.editor;
  ui.card((card) => {
    card.item(id, itemName(id), t('merchant.wanted.detail', { multiplier: wanted.multiplier / 100, price: coins(unitPrice) }));
    card.stats([
      { label: t('merchant.wanted.inventory'), value: pieces(inventory) },
      { label: t('merchant.wanted.remaining'), value: pieces(remaining) },
      { label: t('merchant.wanted.sellable'), value: pieces(maximum) },
    ]);
    if (editor) quantityControls(card, ui, editor, maximum);
    else if (remaining === 0n) card.text(t('merchant.wanted.full'), note);
    else if (inventory === 0n) card.text(t('merchant.wanted.noStock'), note);
    else card.button(t('merchant.wanted.choose'), () => openQuantity(ui, 'sell', id), { tone: 'green', guide: 'merchant.sell.button' });
  }, { padding: 8, style: editor ? undefined : 'subtle' });
}

function reserveChanged(before, after) {
  return before && before.reserveAffected !== after.reserveAffected &&
    !(after.reserveAffected < before.reserveAffected && after.inventory > before.inventory &&
      after.reserved === before.reserved);
}

function quoteChanged(before, after) {
  return before && (before.unitPrice !== after.unitPrice || before.trades !== after.trades ||
    reserveChanged(before, after));
}

function unavailable(offer, balance) {
  if (offer.count === 0n) return t('merchant.unavailable.none');
  if (offer.side === 'buy') {
    if (offer.count > offer.stock) return t('merchant.unavailable.shelfShort', { pieces: pieces(offer.stock) });
    if (offer.total > balance) return t('merchant.unavailable.coinsShort', { coins: coins(offer.total - balance) });
  } else {
    if (offer.count > offer.remaining) return t('merchant.unavailable.wantedShort', { pieces: pieces(offer.remaining) });
    if (offer.count > offer.inventory) return t('merchant.unavailable.stockShort', { pieces: pieces(offer.inventory) });
  }
  return offer.canTrade ? undefined : t('merchant.unavailable.other');
}

function blockedReason(offer, balance) {
  if (offer.count === 0n) return t('merchant.blocked.none');
  if (offer.side === 'buy') {
    if (offer.count > offer.stock) return t('merchant.blocked.shelf');
    if (offer.total > balance) return coinShortfall(offer.total, balance, t('merchant.blocked.coins'));
  } else {
    if (offer.count > offer.remaining) return t('merchant.blocked.wanted');
    if (offer.count > offer.inventory) return t('merchant.blocked.stock');
  }
  return t('merchant.blocked.other');
}

function tradeFooter(ui, editor) {
  const { preview } = editor;
  const offer = merchantTradeOffer(ui.w, editor.side, editor.id, preview?.count ?? editor.count);
  if (!offer) return;
  const quote = preview ? offer : editor.quote;
  const buy = editor.side === 'buy';
  const side = buy ? 'buy' : 'sell';
  const changed = quoteChanged(quote, offer);
  const affectsReserve = !!reserveChanged(quote, offer);
  const maximumReserve = affectsReserve ? offer.reserveAffected : quote?.reserveAffected ?? offer.reserveAffected;
  const blocked = unavailable(offer, ui.w.coins);
  const confirmDisabled = Boolean(blocked || preview) || (!buy && !editor.holdReady);
  ui.footer((footer) => {
    footer.row(t(`merchant.trade.summary.${side}`, { pieces: pieces(offer.count) }), coins(offer.total), compactRow);
    // A purchase has no note unless it is blocked; the held coins show in the top bar.
    if (blocked) footer.text(blocked, note);
    else if (!buy) footer.text(preview ? t('merchant.trade.release') : editor.holdPending ? t('merchant.trade.reserving')
      : !editor.holdReady ? t('merchant.trade.reserveFailed') : t('merchant.trade.reserved', { pieces: pieces(offer.count) }), note);
    if (changed) {
      const detail = quote.unitPrice !== offer.unitPrice ? t('merchant.trade.newPrice', { price: coins(offer.unitPrice) }) :
        affectsReserve ? t('merchant.trade.reserveChanged') : '';
      footer.text(t('merchant.trade.updated', { detail }), note);
    }
    if (maximumReserve > 0n) footer.text(t('merchant.trade.reserveMax', { pieces: pieces(maximumReserve) }), note);
    footer.buttons([
      { label: t('common.cancel'), onClick: () => {
        if (editor.holdCount > 0n) void ui.reserveMerchantSale(null);
        delete ui.local.editor;
        ui.refresh();
      } },
      { label: changed ? t('merchant.trade.confirmNew') : t(`merchant.trade.confirm.${side}`), tone: 'gold',
        disabled: confirmDisabled,
        ...(!buy && !confirmDisabled && { guide: 'merchant.sell.confirm' }),
        reason: blocked ? blockedReason(offer, ui.w.coins) : preview || buy || editor.holdPending ? undefined
          : t('merchant.trade.preparing'),
        onClick: async () => {
          if (!ui.isActive() || ui.local.editor !== editor || editor.preview ||
              (!buy && (!editor.holdReady || editor.holdCount !== offer.count))) return;
          // Submit the terms visible to the player. Runtime revalidates the committed world.
          const expected = changed ? offer : quote ?? offer;
          if (!await ui.action(buy ? 'buyMerchant' : 'sellMerchant', expected) ||
              !ui.isActive() || ui.local.editor !== editor) return;
          delete ui.local.editor;
          ui.refresh();
        },
      },
    ]);
  });
}

// One gate condition: its text, a progress line (green with a tick once met) and the progress bar.
function gateCondition(card, description, progress, fraction, complete) {
  card.text(description);
  card.text(progress + (complete ? ' ✓' : ''), { ...note, color: complete ? 0x297b34 : undefined });
  card.goalProgress(fraction, { complete });
}

function productionCondition(card, producedCount, target) {
  gateCondition(card, t('merchant.gate.production', { count: target }),
    t('merchant.gate.productionProgress', { count: producedCount, target }),
    producedCount / target, producedCount >= target);
}

function waitingForMerchant(ui, { producedCount, salesLevel12 }) {
  // Once expeditions are open the merchant is already here, so the "not arrived" note is left out.
  const arrived = expeditionStatus(ui.w).unlocked;
  const salesReady = salesLevel12 > merchantSalesGate;
  const salesTarget = compact(merchantSalesGate);
  const sales = compact(salesLevel12);
  const salesAmount = salesReady && sales === salesTarget ? compact(salesLevel12, 6) : sales;
  const salesProgress = salesReady ? 1 : Number(salesLevel12) / Number(merchantSalesGate);

  ui.card((card) => {
    card.heading(t('merchant.gate.title'), { size: 19, aside: arrived ? undefined : t('merchant.gate.aside'), asideNoWrap: true });
    productionCondition(card, producedCount, merchantProductionGate);
    gateCondition(card, t('merchant.gate.sales', { amount: salesTarget }),
      t('merchant.gate.salesProgress', { amount: salesAmount }), salesProgress, salesReady);
  }, { padding: 12 });
}

// Expeditions open on the production condition alone.
function waitingForExpedition(ui, { producedCount, requiredProduced }) {
  ui.card((card) => {
    card.heading(t('merchant.gate.expeditionTitle'), { size: 19 });
    productionCondition(card, producedCount, requiredProduced);
  }, { padding: 12 });
}

export function renderMerchant(ui) {
  const status = merchantStatus(ui.w);
  const tab = tabKeys.includes(ui.local.tab) ? ui.local.tab : '远征';
  // All three tabs always show; a tab whose feature is not open yet shows its own gate card.
  // Guide marks ride on the expedition and sell tabs while they are not the selected tab.
  const tabGuides = Object.fromEntries(Object.entries({ '远征': 'merchant.tab.expedition', '卖出': 'merchant.tab.sell' })
    .filter(([key]) => key !== tab));
  ui.tabs(tabKeys.map((key) => ({ key, label: tabLabel(key) })), tab, ui.switchMerchantTab,
    { style: 'framed', sticky: true, indicatorTabs: expeditionRewardReady(ui.w) ? new Set(['远征']) : undefined,
      guides: tabGuides });
  if (tab === '远征') {
    const expedition = expeditionStatus(ui.w);
    return expedition.unlocked ? renderMerchantExpedition(ui) : waitingForExpedition(ui, expedition);
  }
  if (!status.unlocked) return waitingForMerchant(ui, status);
  if (status.restocksRemaining > 0n) {
    ui.button(t('merchant.restock.button', { count: compact(status.restocksRemaining) }), () => restockDialog(ui));
  }
  if (!status.batch) {
    ui.empty(t('merchant.empty'), { icon: 'menu-merchant' });
    return;
  }
  if (tab === '买入') shelf(ui, status.batch);
  else wantedGoods(ui, status.batch.wanted);
  if (ui.local.editor) tradeFooter(ui, ui.local.editor);
}
