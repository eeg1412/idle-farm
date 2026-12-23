import { catalog } from '../game/world.ts';
import { purchasedTechLevels, techTotalLevels } from '../game/advancement.ts';
import { marketUnitPrice } from '../game/market.ts';
import { compact } from './numbers.ts';
import { canDeliverOrder, highBudgetHours, orderReplacementLimit } from '../game/orders.ts';
import { t } from '../i18n/index.ts';

const silent = { muted: true, fontSize: 14 };
const money = (value) => t('management.units.coins', { amount: compact(value ?? 0n) });
const count = (value) => compact(value ?? 0n);
const inventoryEstimates = new WeakMap();

export function inventoryEstimate(world) {
  const cached = inventoryEstimates.get(world);
  if (cached) return cached.value;
  const value = Object.entries(world.inventory).reduce((total: bigint, [id, amount]: [string, any]) =>
    total + (catalog.items[id] ? amount * marketUnitPrice(world, id) : 0n), 0n);
  inventoryEstimates.set(world, { value });
  return value;
}

// `name` stays the internal line key; the label is looked up at draw time through `kind`.
export function productionSummary(world) {
  return [['C', '田地', world.facilities.C], ['L', '畜牧', world.facilities.L], ['F', '鱼塘', world.facilities.F],
    ['M', '矿洞', world.facilities.M], ['I', '料坊', world.stations.I], ['P', '工房', world.stations.P]]
    .map(([kind, name, slots], index) => ({ kind, name, total: slots.length,
      active: slots.filter((slot) => Boolean(slot.batch)).length,
      empty: slots.filter((slot) => !slot.recipe).length,
      blocked: index < 4 ? undefined : slots.filter((slot) => slot.recipe && !slot.batch).length }));
}

const statisticsTabs = [['现在', 'management.statistics.tabs.now'], ['累计', 'management.statistics.tabs.total']];

export function renderStatistics(ui) {
  const tab = ui.local.statisticsTab ?? '现在';
  const labels = statisticsTabs.map(([, key]) => t(key));
  const labelOf = (value) => labels[statisticsTabs.findIndex(([tabValue]) => tabValue === value)] ?? value;
  ui.tabs(labels, labelOf(tab), (label) => {
    ui.local.statisticsTab = statisticsTabs[labels.indexOf(label)]?.[0] ?? label;
    ui.local.scroll = 0;
    ui.refresh();
  });
  const world = ui.w;
  if (tab === '现在') {
    ui.detailRows([
      { label: t('management.statistics.productionValue'), value: money(world.productionValue) },
      { label: t('management.statistics.revenue'), value: money(world.stats.revenue) },
      { label: t('management.statistics.warehouseRevenue'), value: money(world.stats.warehouseRevenue ?? world.stats.revenue) },
      { label: t('management.statistics.merchantRevenue'), value: money(world.merchant.directSales) },
      { label: t('management.statistics.orderRevenue'), value: money(world.stats.orderRevenue) },
      { label: t('management.statistics.shopRevenue'), value: money(world.stats.shopRevenue) },
      { label: t('management.statistics.inventoryValue'), value: money(inventoryEstimate(world)) },
    ].map((entry) => ({ ...entry, noWrap: true })));
    const { active, acceptedHours, replaced } = world.orders;
    const offered = active.filter((order) => order.status !== 'locked').length;
    const ready = active.filter((order) => order.status === 'locked' && canDeliverOrder(world, order.id)).length;
    ui.card((card) => {
      card.row(t('management.statistics.orders'), count(active.length), { compact: true });
      card.text(t('management.statistics.orderQuota', {
        used: count(acceptedHours), limit: count(highBudgetHours(world)),
        replaced: count(replaced), replaceLimit: count(orderReplacementLimit(world)),
      }), silent);
      card.text(t('management.statistics.orderStates', {
        offered: count(offered), preparing: count(active.length - offered - ready), ready: count(ready),
      }), silent);
    });
    for (const line of productionSummary(world)) ui.card((card) => {
      card.row(t('management.statistics.lines.' + line.kind), count(line.total), { compact: true });
      card.text(line.blocked === undefined
        ? t('management.statistics.lineState', { active: count(line.active), empty: count(line.empty) })
        : t('management.statistics.lineStateBlocked', {
          active: count(line.active), empty: count(line.empty), blocked: count(line.blocked),
        }), silent);
    });
  } else {
    ui.detailRows([
      { label: t('management.statistics.lifetimeValue'), value: money(world.lifetimeProductionValue) },
      { label: t('management.statistics.producedCount'), value: count((Object.values(world.stats.produced) as any[]).reduce((sum, value) => sum + value, 0n)) },
      { label: t('management.statistics.lifetimeRevenue'), value: money(world.stats.lifetimeRevenue) },
      { label: t('management.statistics.soldCount'), value: count(world.stats.sold) },
      { label: t('management.statistics.ordersCompleted'), value: count(world.stats.ordersCompleted) },
      { label: t('management.statistics.lifetimeOrderRevenue'), value: money(world.stats.lifetimeOrderRevenue) },
      { label: t('management.statistics.lifetimeShopRevenue'), value: money(world.stats.lifetimeShopRevenue) },
      { label: t('management.statistics.runs'), value: count(world.completedRuns) },
      { label: t('management.statistics.researched'), value: count(world.unlocked.filter((id) => catalog.items[id]).length) + ' / ' + count(Object.keys(catalog.items).length) },
      { label: t('management.statistics.qualityDraws'), value: count(world.qualityDraws) },
      { label: t('management.statistics.techLevels'), value: count(purchasedTechLevels(world)) + ' / ' + count(techTotalLevels) },
    ].map((entry) => ({ ...entry, noWrap: true })));
  }
}

export function saleDate(time) {
  const date = new Date(time);
  const pad = (value) => String(value).padStart(2, '0');
  return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) + ' ' +
    pad(date.getHours()) + ':' + pad(date.getMinutes());
}

export function renderFarmSaleHistory(ui) {
  const records = ui.w.farmSaleHistory ?? [];
  if (!records.length) { ui.empty(t('management.saleHistory.empty'), { icon: 'sale-history' }); return; }
  ui.scrollList([...records].reverse(), (cell, record) => cell.card((card) => {
    card.heading(t('management.saleHistory.title', { run: count(record.run) }), { size: 18 });
    card.text(saleDate(record.soldAt), silent);
    card.row(t('management.saleHistory.productionValue'), money(record.productionValue), { compact: true, noWrap: true });
  }));
}
