import { actualHourlyProduction, catalog, facilityOffer, farmSaleOffer, quantity, tradeOffer } from '../game/world.ts';
import { marketBoard, marketForecast, marketIsActive, marketRate, marketResetsRemaining, marketUnitPrice } from '../game/market.ts';
import { achievementIds, collectionTaskId, collectionTaskTiers, objectives,
  taskCoinRewards, taskProductionGates } from '../game/objectives.ts';
import { dailyTaskStatus } from '../game/daily-tasks.ts';
import { unitPrice } from '../game/advancement.ts';
import { compact } from './numbers.ts';
import { renderCloudReplaceNote, renderCloudSave } from './cloud-save-page.ts';
import { objectiveEntryId } from './reward-sources.ts';
import { saleDate } from './management-records.ts';
import { showProductionChain } from './item-chain.ts';
import { guideNeedsCoins, guideResearchFocus } from './manager-help.ts';
import { managerIds, managerStatus } from '../game/managers.ts';
import { orderItemTags } from '../game/orders.ts';
import { shopDefinitions, shopTagsForItem } from '../game/shop-catalog.ts';
import { getLocale, t } from '../i18n/index.ts';
import { dailyTaskCondition, dailyTaskTitle, itemName, itemSubject, objectiveCondition, objectiveTitle, sourceLabel } from '../i18n/game-text.ts';
import { homeLabel, pageLabel } from '../i18n/nav-text.ts';
import {
  graphicsState, onGraphicsChange, performanceMonitorEnabled, redetect, setGraphics, setPerformanceMonitorEnabled,
} from '../platform/graphics.ts';

const entries = Object.entries(catalog.items);
// Tab values are internal identifiers; the shown text comes from the locale at draw time.
const typeTabs = ['全部', '原料', '中间产物', '商品'];
const sourceTabs = ['全部', '农业', '畜牧', '水产', '矿业'];
const facilityTabs = { C: '田地', L: '畜牧', F: '鱼塘', M: '矿洞' };
const typeKeys = { 原料: 'raw', 中间产物: 'intermediate', 商品: 'product' };

function typeTabLabel(value) {
  return typeKeys[value] ? t('management.filters.type.' + typeKeys[value]) : sourceLabel(value);
}

// Draws tabs with localized labels while handing the internal value back to onSelect.
function labeledTabs(ui, values, selected, onSelect, labelOf, options) {
  const labels = values.map(labelOf);
  ui.tabs(labels, labelOf(selected), (label) => onSelect(values[labels.indexOf(label)] ?? label), options);
}

const managementEntries = [
  { page: '角色管理', icon: 'manager-directory', description: 'management.hub.managers' },
  { page: '成就', icon: 'menu-achievements', description: 'management.hub.achievements' },
  { page: '统计', icon: 'statistics', description: 'management.hub.statistics' },
  { page: '出售庄园历史', icon: 'sale-history', description: 'management.hub.saleHistory' },
  { page: '图鉴', icon: 'nav-catalog', description: 'management.hub.catalog' },
  { page: '出售庄园', icon: 'sale-reset', description: 'management.hub.farmSale' },
];

export function renderManagement(ui) {
  for (const { page, icon, description } of managementEntries) {
    ui.card((card) => card.item(icon, pageLabel(page), t(description)), {
      padding: 16, gap: 12, style: 'navigation', onClick: () => ui.go(page),
      ...(page === '出售庄园' && { guide: 'farmSale.entry' }),
      indicator: page === '角色管理' && managerIds.some((id) => managerStatus(ui.w, id).claim),
    });
  }
}

function typeOf(item) {
  if (item.kind.startsWith('P')) return '商品';
  if (item.kind.startsWith('I')) return '中间产物';
  return '原料';
}

function sourcesLabel(item) {
  return item.sources.map(sourceLabel).join(' · ');
}

// Detail subtitle: raw materials show their type tab label and sources; intermediates and products show only the type.
function itemSubtitle(item) {
  const type = typeOf(item);
  return type === '原料' ? typeTabLabel(type) + ' · ' + sourcesLabel(item) : typeTabLabel(type);
}

// Durations of 60 minutes or more: whole minutes rounded up, no seconds.
export function hoursLabel(seconds) {
  const minutes = Math.ceil(seconds / 60);
  const remainder = minutes % 60;
  const hours = Math.floor(minutes / 60);
  return remainder ? t('management.duration.hoursMinutes', { hours, minutes: remainder })
    : t('management.duration.hours', { hours });
}

function timeLabel(milliseconds) {
  const seconds = Math.ceil(milliseconds / 1000);
  if (seconds >= 3600) return hoursLabel(seconds);
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  if (!minutes) return t('management.duration.seconds', { seconds });
  return remainder ? t('management.duration.minutesSeconds', { minutes, seconds: remainder })
    : t('management.duration.minutes', { minutes });
}

function showFilters(ui) {
  const local = ui.local;
  local.type ??= '全部';
  local.source ??= '全部';
  const select = (key, value) => {
    local[key] = value;
    local.scroll = 0;
    ui.refresh();
  };
  labeledTabs(ui, typeTabs, local.type, (value) => select('type', value), typeTabLabel, { sticky: true, style: 'framed' });
  labeledTabs(ui, sourceTabs, local.source, (value) => select('source', value), sourceLabel, { style: 'framed', compact: true });
}

function matchesFilters(local, item) {
  return (local.type === '全部' || local.type === typeOf(item)) &&
    (local.source === '全部' || item.sources.includes(local.source));
}

function warehouseEntries(world, { type = '全部', source = '全部' } = {}) {
  return entries.filter(([id, item]) => Object.hasOwn(world.inventory, id) &&
    (type === '全部' || type === typeOf(item)) &&
    (source === '全部' || item.sources.includes(source)));
}

function showSource(ui, id) {
  const item = catalog.items[id];
  if (!item) return;
  if (facilityTabs[item.kind]) ui.go('庄园', { tab: facilityTabs[item.kind], id });
  else ui.go('工坊', { tab: typeOf(item) === '商品' ? '工房' : '料坊', id });
}

function salePanel(ui, id) {
  const state = { percent: 0, pending: false, revised: false };
  ui.dialog(t('management.warehouse.sale.title', { name: itemName(id) }), (panel) => {
    const chosen = tradeOffer(panel.w, id, state.percent);
    if (!chosen) return;
    panel.card((entry) => {
      entry.feature(chosen.id, (body) => {
        body.heading(itemName(id), { size: 18, marketRate: marketRate(panel.w, id) });
        body.row(t('management.warehouse.sale.inventory'), chosen.inventory, { compact: true, divider: true });
        body.row(t('management.warehouse.sale.unitPrice'), t('management.units.coins', { amount: compact(chosen.price) }),
          { compact: true });
      }, { ratio: 0.25 });
    }, { padding: 8, gap: 4 });
    panel.slider(state.percent, (percent) => {
      if (state.pending) return;
      state.percent = percent;
      state.revised = false;
      panel.refresh();
    }, { bubble: true, guide: 'sale.amount' });
    panel.row(t('management.warehouse.sale.count'), chosen.count, { compact: true, divider: true });
    panel.row(t('management.warehouse.sale.gain'), chosen.gain, { compact: true, divider: true });
    if (chosen.reserveAffected > 0n) {
      panel.text(t('management.warehouse.sale.reserveUse', { count: compact(chosen.reserveAffected) }));
      panel.row(t('management.warehouse.sale.remaining'), compact(chosen.remaining));
    }
    if (state.revised) panel.text(t('management.warehouse.sale.revised'));
    panel.buttons([
      { label: t('common.cancel'), onClick: () => panel.close(), disabled: state.pending },
      {
        label: t('management.warehouse.sale.confirm'), tone: 'gold', disabled: !chosen.affordable || state.pending,
        ...(chosen.affordable && !state.pending && { guide: 'sale.confirm' }),
        reason: state.pending ? undefined : chosen.inventory === 0n ? t('management.warehouse.noStock')
          : chosen.percent === 0 ? t('management.warehouse.sale.pickAmount') : t('management.warehouse.sale.tooSmall'),
        onClick: async () => {
          if (state.pending) return;
          state.pending = true;
          panel.refresh();
          const sold = await panel.action('sell', chosen.id, chosen.percent, chosen);
          state.pending = false;
          if (sold) {
            panel.close();
          } else {
            state.revised = true;
            panel.refresh();
          }
        },
      },
    ]);
  }, { variant: 'warehouse-sale' });
}

// Same wording and basis as the recipe picker: locked orders' items and their recursive inputs.
function orderTagLabels(tags, id) {
  return [tags.products.has(id) && t('management.warehouse.orderTags.product'),
    tags.materials.has(id) && t('management.warehouse.orderTags.material')].filter(Boolean);
}

const orderFilterTabs = ['全部', '订单', '非订单'];
const orderFilterLabel = (value) => value === '订单' ? t('management.warehouse.batchSale.order')
  : value === '非订单' ? t('management.warehouse.batchSale.nonOrder') : sourceLabel(value);

function batchSalePanel(ui, filters) {
  const selected = new Set();
  let orderFilter = '全部';
  // Rising narrows whichever order filter is chosen: both apply together.
  let risingOnly = false;
  ui.dialog(t('management.warehouse.batch'), (panel) => {
    const tags = orderItemTags(panel.w);
    const quotes = warehouseEntries(panel.w, filters)
      .filter(([id]) => quantity(panel.w, id) > 0n)
      .filter(([id]) => orderFilter === '全部' ||
        (orderFilter === '订单') === (tags.products.has(id) || tags.materials.has(id)))
      .filter(([id]) => !risingOnly || marketRate(panel.w, id) > 0)
      .map(([id]) => tradeOffer(panel.w, id, 100));
    const available = new Set(quotes.map(({ id }) => id));
    for (const id of selected) {
      if (!available.has(id)) selected.delete(id);
    }
    panel.row(t('management.warehouse.batchSale.selected'), selected.size + ' / ' + quotes.length, { compact: true, noWrap: true });
    panel.buttons(orderFilterTabs.map((value): any => ({
      label: orderFilterLabel(value), tone: orderFilter === value ? 'green' : 'plain',
      onClick: () => {
        orderFilter = value;
        panel.refresh();
      },
    })).concat({
      label: t('management.warehouse.batchSale.rising'), checked: risingOnly,
      onClick: () => {
        risingOnly = !risingOnly;
        panel.refresh();
      },
    }), { style: 'filter' });
    panel.buttons([
      { label: t('management.warehouse.batchSale.selectAll'), disabled: selected.size === quotes.length,
        reason: quotes.length ? t('management.warehouse.batchSale.allSelected') : t('management.warehouse.noStock'), onClick: () => {
          for (const id of available) selected.add(id);
          panel.refresh();
        } },
      { label: t('management.warehouse.batchSale.clearSelection'), disabled: selected.size === 0,
        reason: t('management.warehouse.batchSale.nothingSelected'), onClick: () => {
        selected.clear();
        panel.refresh();
      } },
    ]);
    if (quotes.length) {
      panel.selectionGrid(quotes.map(({ id, inventory, price, gain }) => ({
        id, icon: id, label: itemName(id),
        detail: t('management.warehouse.batchSale.gridDetail',
          { count: compact(inventory), price: compact(price), total: compact(gain) }),
        marketRate: marketRate(panel.w, id), selected: selected.has(id), orderTags: orderTagLabels(tags, id),
      })), ({ id }) => {
        if (selected.has(id)) selected.delete(id);
        else selected.add(id);
        panel.refresh();
      });
    } else panel.text(t('management.warehouse.batchSale.empty'), { muted: true });
    panel.button(t('management.warehouse.batchSale.sell'), () => confirmBatchSale(panel, [...selected]), {
      tone: 'gold', disabled: selected.size === 0, reason: t('management.warehouse.batchSale.nothingSelected'),
    });
  });
}

function confirmBatchSale(ui, ids) {
  const state = { percent: 0, pending: false, revised: false };
  ui.dialog(t('management.warehouse.batchSale.sell'), (panel) => {
    const quotes = ids.map((id) => tradeOffer(panel.w, id, state.percent));
    const total = { count: 0n, gain: 0n, reserveAffected: 0n };
    for (const quote of quotes) {
      total.count += quote.count;
      total.gain += quote.gain;
      total.reserveAffected += quote.reserveAffected;
    }
    const setPercent = (percent) => {
      if (state.pending) return;
      state.percent = percent;
      state.revised = false;
      panel.refresh();
    };
    panel.row(t('management.warehouse.batchSale.selected'), ids.length, { compact: true, noWrap: true });
    if (state.revised) panel.text(t('management.warehouse.sale.revised'));
    panel.slider(state.percent, setPercent, { bubble: true });
    panel.buttons([25, 50, 75, 100].map((percent) => ({
      label: percent + '%', tone: state.percent === percent ? 'green' : 'plain', disabled: state.pending,
      onClick: () => setPercent(percent),
    })), { style: 'filter' });
    panel.row(t('management.warehouse.sale.count'), total.count, { compact: true, divider: true, noWrap: true });
    panel.row(t('management.warehouse.sale.gain'), t('management.units.coins', { amount: compact(total.gain) }),
      { compact: true, divider: true, noWrap: true });
    if (total.reserveAffected > 0n) {
      panel.text(t('management.warehouse.sale.reserveUse', { count: compact(total.reserveAffected) }));
    }
    panel.buttons([
      { label: t('common.cancel'), onClick: () => panel.close(), disabled: state.pending },
      {
        label: t('management.warehouse.sale.confirm'), tone: 'gold', disabled: total.count === 0n || state.pending,
        reason: state.pending ? undefined : state.percent === 0 ? t('management.warehouse.sale.pickAmount')
          : t('management.warehouse.sale.tooSmall'),
        onClick: async () => {
          if (state.pending) return;
          state.pending = true;
          const selections = quotes.map((expectedQuote) => ({
            id: expectedQuote.id, percent: expectedQuote.percent, expectedQuote,
          }));
          const sold = await panel.action('sellBatch', selections);
          state.pending = false;
          if (!panel.isActive()) return;
          if (sold) panel.close();
          else {
            state.revised = true;
            panel.local.scroll = 0;
            panel.refresh();
          }
        },
      },
    ]);
  });
}

// `manager`: the role whose manager explains the reserve from the 「？」 (the opening page's).
export function reservePanel(ui, id, manager) {
  const state = { digits: (ui.w.reserves[id] ?? 0n).toString(), pending: false };
  const set = (value) => {
    if (state.pending) return;
    state.digits = value.replace(/^0+(?=\d)/, '');
    ui.refresh();
  };
  const normalize = (value) => value.replace(/[０-９]/g, (digit) => String(digit.charCodeAt(0) - 0xff10));
  ui.dialog(t('management.warehouse.reserve.title'), (panel) => {
    panel.item(id, itemName(id), undefined, { marketRate: marketRate(panel.w, id) });
    panel.text(t('management.warehouse.reserve.hint'));
    panel.row(t('management.warehouse.reserve.inventory'), quantity(panel.w, id));
    // The amount row, the typed value and the keypad stay pinned together at the bottom.
    panel.footer((footer) => {
      footer.row(t('management.warehouse.reserve.amount'), null, { help: panel.pageHelp?.('reserve', manager) });
      if (state.digits) footer.fullNumber(BigInt(state.digits));
      else footer.text(t('management.warehouse.reserve.placeholder'));
      for (const row of [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9']]) {
        footer.buttons(row.map((digit) => ({ label: digit, onClick: () => set(state.digits + digit), disabled: state.pending })));
      }
      footer.buttons([
        { label: t('management.warehouse.reserve.clear'), onClick: () => set(''), disabled: state.pending },
        { label: '0', onClick: () => set(state.digits + '0'), disabled: state.pending },
        { label: t('management.warehouse.reserve.delete'), onClick: () => set(state.digits.slice(0, -1)), disabled: state.pending },
      ]);
      footer.buttons([
        { label: t('common.cancel'), onClick: () => panel.close(), disabled: state.pending },
        {
          label: t('management.warehouse.reserve.save'), tone: 'gold', disabled: state.pending || !state.digits,
          reason: state.pending ? undefined : t('management.warehouse.reserve.needDigits'), onClick: async () => {
            if (state.pending || !state.digits) return;
            state.pending = true;
            panel.refresh();
            if (await panel.action('reserve', id, BigInt(state.digits))) {
              panel.close();
            } else {
              state.pending = false;
              panel.refresh();
            }
          },
        },
      ]);
    });
  }, {
    minHeight: 480,
    onKeyDown(event) {
      if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return false;
      const key = normalize(event.key);
      if (/^[0-9]$/.test(key)) set(state.digits + key);
      else if (key === 'Backspace') set(state.digits.slice(0, -1));
      else if (key === 'Delete') set('');
      else return false;
      return true;
    },
    onPaste(event) {
      const digits = normalize(event.clipboardData?.getData('text/plain') ?? '');
      if (/^[0-9]+$/.test(digits)) set(digits);
      return true;
    },
  });
}

// Whole integer with thousands separators, never abbreviated (the detail shows exact amounts).
const wholeNumber = (value) => BigInt(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// Item detail, laid out like the line detail (production-pages.ts detailPreview, detailBatch,
// detailNextBatch): icon beside name, subtitle and order badges; stock and unit price as large
// figures; quality and reserve in a subtle card; the actions pinned at the bottom.
// Opened from the warehouse list and from the market dialog's cards; closing returns there.
function warehouseDetail(ui, id) {
  const item = catalog.items[id];
  if (!item) return;
  ui.dialog(itemName(id), (panel) => {
    const amount = quantity(panel.w, id);
    const orderBadges = orderTagLabels(orderItemTags(panel.w), id).map((label) => ({ label, tone: 'green' }));
    panel.feature(id, (copy) => {
      copy.heading(itemName(id), { size: 21, marketRate: marketRate(panel.w, id) });
      copy.text(itemSubtitle(item), { fontSize: 13, muted: true });
      if (orderBadges.length) copy.badges(orderBadges, { style: 'production' });
    }, { ratio: 0.23, align: 'center' });
    panel.stats([
      { label: t('management.warehouse.detail.inventory'), value: wholeNumber(amount), icon: id, tone: 'green' },
      { label: t('management.warehouse.detail.unitPrice'), icon: 'coin',
        value: t('management.units.coins', { amount: wholeNumber(marketUnitPrice(panel.w, id)) }) },
    ], { style: 'lineDetail' });
    const sellableShops = shopTagsForItem(id);
    panel.card((group) => {
      // The label already names the unit (「品质（级）」).
      group.row(t('management.warehouse.detail.quality'), wholeNumber(panel.w.quality[id] ?? 1), { divider: true });
      group.row(t('management.warehouse.reserve.title'), wholeNumber(panel.w.reserves[id] ?? 0n),
        sellableShops.length ? { divider: true } : undefined);
      if (sellableShops.length) {
        group.rewards(
          sellableShops.map((kind) => ({ icon: shopDefinitions[kind].icon, text: t(`commerce.shops.${kind}`) })),
          { label: t('management.catalog.sellableShops'), fontSize: 14 },
        );
      }
    }, { style: 'subtle', padding: 8, gap: 7 });
    // Each row keeps one line: a long caption shrinks the row's labels together.
    panel.footer((footer) => {
      footer.buttons([
        { label: t('management.warehouse.detail.goProduction'), onClick: () => showSource(panel, id) },
        { label: t('management.warehouse.detail.chain'), onClick: () => showProductionChain(panel, id) },
      ], { style: 'production', uniformLabel: true });
      footer.buttons([
        { label: t('management.warehouse.reserve.title'), onClick: () => reservePanel(panel, id, 'warehouse'), guide: 'item.reserve' },
        { label: t('management.warehouse.sell'), tone: 'gold', onClick: () => salePanel(panel, id), disabled: amount <= 0n,
          reason: t('management.warehouse.noStock'), ...(amount > 0n && { guide: 'warehouse.sell.' + id }) },
      ], { style: 'production', uniformLabel: true });
    });
  });
}

export function hourlyRateLabel(rate, signed = false) {
  const whole = rate / 100n;
  const sign = whole < 0n ? '−' : signed && whole > 0n ? '+' : '';
  return sign + compact(whole < 0n ? -whole : whole, 2, 1000n);
}

function compareHourlyRates(left, right) {
  if (left.net === right.net) return left.id.localeCompare(right.id);
  const leftDeficit = left.net < 0n;
  const rightDeficit = right.net < 0n;
  if (leftDeficit !== rightDeficit) return leftDeficit ? -1 : 1;
  return (leftDeficit ? left.net < right.net : left.net > right.net) ? -1 : 1;
}

function sampleHourlyProduction(world) {
  return actualHourlyProduction(world).sort(compareHourlyRates);
}

function showHourlyProduction(ui) {
  ui.dialog(t('management.warehouse.hourly.title'), (panel) => {
    const rows = panel.local.sampledValue ?? [];
    panel.sampleProgress(t('management.warehouse.hourly.sampleEvery'));
    if (!rows.length) {
      panel.empty(t('management.warehouse.hourly.empty'));
      return;
    }
    panel.scrollList(rows, (row, { id, produced, consumed, net, starved, short }) => {
      const netValue = hourlyRateLabel(net, true);
      const netTone = netValue === '0' ? undefined : net < 0n ? 'danger' : 'green';
      const badges = [];
      if (starved) badges.push({ label: t('management.warehouse.hourly.starved'), tone: 'danger' });
      if (short) badges.push({ label: t('management.warehouse.hourly.short'), tone: 'danger' });
      row.card((cell) => {
        cell.item(id, itemName(id), undefined,
          { marketRate: marketRate(panel.w, id), ...(badges.length ? { badges } : {}) });
        cell.stats([
          { label: t('management.warehouse.hourly.produced'), value: hourlyRateLabel(produced) },
          { label: t('management.warehouse.hourly.consumed'), value: hourlyRateLabel(consumed) },
          { label: t('management.warehouse.hourly.net'), value: netValue, tone: netTone },
        ]);
      }, { padding: 8, gap: 8 });
    });
  }, { sample: sampleHourlyProduction, sampleEveryMs: 3000 });
}

// Market dialog tabs: board keys of marketBoard / marketForecast; labels come from the language pack.
const marketTabs = ['rising', 'falling'];

// Unit price at a forecast rate, rounded like marketUnitPrice (which uses today's rate).
function forecastUnitPrice(world, id, rate) {
  const price = unitPrice(world, id);
  if (price === 0n) return 0n;
  const rounded = (price * BigInt(100 + rate) + 50n) / 100n;
  return rounded > 0n ? rounded : 1n;
}

// One day's rising or falling goods as the normal choice grid (icon, name, trade price, rate
// badge); only visible cards load their icons. `forecast` prices the entries at their own rate.
// A tap on a card opens that item's detail over the market dialog. Today's cards (not the
// forecast's) carry guide mark `market.item.<id>` for the market-sale guide (task-guide.ts).
function marketGrid(ui, entries, forecast = false) {
  if (!entries?.length) {
    ui.empty(t('management.warehouse.marketDetail.noChange'), { height: 72 });
    return;
  }
  ui.choiceGrid(entries.map(({ id, rate }) => ({
    id, icon: id, label: itemName(id), marketRate: rate,
    duration: t('management.units.coins', {
      amount: compact(forecast ? forecastUnitPrice(ui.w, id, rate) : marketUnitPrice(ui.w, id)),
    }),
    ...(!forecast && { guide: 'market.item.' + id }),
  })), ({ id }) => warehouseDetail(ui, id));
}

function showMarket(ui) {
  ui.dialog(t('management.warehouse.market'), (panel) => {
    if (!marketIsActive(panel.w)) return;
    const board = marketBoard(panel.w);
    if (!board) return;
    const { day, sequence } = panel.w.market;
    const tab = marketTabs.includes(panel.local.marketTab) ? panel.local.marketTab : 'rising';
    // One tab choice covers today's board and the forecast below it. The unselected 「涨价」 tab
    // carries guide mark `market.tab.rising` (the market-sale guide's targets are rising items).
    panel.tabs(marketTabs.map((key) => ({ key, label: t('management.warehouse.marketDetail.tabs.' + key) })), tab, (key) => {
      panel.local.marketTab = key;
      panel.refresh();
    }, { style: 'filter', compact: true, guides: { rising: 'market.tab.rising' } });
    panel.heading(t('management.warehouse.marketDetail.today', { day: board.day }));
    marketGrid(panel, board[tab]);
    const forecast = marketForecast(panel.w);
    if (forecast) {
      panel.heading(t('management.warehouse.marketDetail.tomorrow', { day: forecast.day }));
      marketGrid(panel, forecast[tab], true);
    }
    if (panel.w.tech.marketManipulation > 0) {
      const remaining = marketResetsRemaining(panel.w);
      panel.row(t('management.warehouse.marketDetail.resetsLeft'), t('management.units.times', { count: remaining }));
      panel.button(t('management.warehouse.marketDetail.reset'), async () => {
        // A reset keeps the chosen tab and brings the list back to its top.
        if (!await panel.action('resetMarket', day, sequence) || !panel.isActive()) return;
        panel.local.scroll = 0;
        panel.refresh();
      }, { tone: 'gold', disabled: remaining === 0, reason: t('management.warehouse.marketDetail.noResets') });
    }
  }, { closeGuide: 'market.close' });
}

export function renderWarehouse(ui) {
  const obtained = warehouseEntries(ui.w);
  if (marketIsActive(ui.w)) {
    ui.buttons([
      { label: t('management.warehouse.chart'), onClick: () => showHourlyProduction(ui) },
      { label: t('management.warehouse.market'), onClick: () => showMarket(ui), guide: 'warehouse.market' },
    ]);
  } else ui.button(t('management.warehouse.chart'), () => showHourlyProduction(ui));
  ui.local.source ??= '全部';
  ui.local.type ??= '全部';
  // Guide mark `warehouse.filter.all` rides on each unselected 全部 tab (tabs key by the shown label).
  const allGuide = (selected, labelOf) => selected === '全部' ? undefined
    : { [labelOf('全部')]: 'warehouse.filter.all' };
  labeledTabs(ui, typeTabs, ui.local.type, (type) => {
    ui.local.type = type;
    ui.local.scroll = 0;
    ui.refresh();
  }, typeTabLabel, { sticky: true, style: 'segmented', guides: allGuide(ui.local.type, typeTabLabel) });
  labeledTabs(ui, sourceTabs, ui.local.source, (source) => {
    ui.local.source = source;
    ui.local.scroll = 0;
    ui.refresh();
  }, sourceLabel, { style: 'filter', compact: true, guides: allGuide(ui.local.source, sourceLabel) });
  const filters = { type: ui.local.type, source: ui.local.source };
  const filtered = filters.type === '全部' && filters.source === '全部' ? obtained : warehouseEntries(ui.w, filters);
  const compactView = (ui.w.settings?.cardZoom?.warehouse ?? 0) === 1;
  const setCompact = (value) => {
    const next = value ? 1 : 0;
    if (next === (ui.w.settings?.cardZoom?.warehouse ?? 0)) return;
    ui.quietAction('updateSettings', { cardZoom: { warehouse: next } });
  };
  ui.buttons([
    { label: t('management.warehouse.batch'), tone: 'gold', onClick: () => batchSalePanel(ui, filters),
      disabled: !filtered.some(([id]) => quantity(ui.w, id) > 0n), reason: t('management.warehouse.noStock') },
    { label: t('management.warehouse.shrink'), onClick: () => setCompact(true), disabled: compactView,
      reason: t('management.warehouse.alreadyCompact') },
    { label: t('management.warehouse.enlarge'), onClick: () => setCompact(false), disabled: !compactView,
      reason: t('management.warehouse.alreadyLarge') },
  ]);
  if (!filtered.length) {
    if (!obtained.length) {
      ui.image('warehouse-empty-v1', Math.min(ui.width, 120), { center: true });
      ui.text(t('management.warehouse.emptyStock'), { muted: true, align: 'center' });
      ui.buttons([
        { label: t('management.warehouse.goFields'), onClick: () => ui.go('庄园', { tab: '田地' }) },
        { label: t('management.warehouse.goWorkshop'), onClick: () => ui.go('工坊') },
      ]);
    } else {
      ui.text(t('management.warehouse.emptyStock'), { muted: true });
    }
    return;
  }
  const tags = orderItemTags(ui.w);
  // Everything a card shows; the virtual list keys each row's measured shape by these values.
  const cards = filtered.map(([id, item]) => ({
    id, item, name: itemName(id),
    orderBadges: orderTagLabels(tags, id).map((label) => ({ label, tone: 'green' })),
    amount: quantity(ui.w, id),
    quality: t('management.units.level', { level: compact(ui.w.quality[id] ?? 1n) }),
    price: t('management.units.coins', { amount: compact(marketUnitPrice(ui.w, id)) }),
    rate: marketRate(ui.w, id),
  }));
  // Guide marks: the first row's details button; every in-stock row's sell button carries
  // `warehouse.sell.<id>`, and the first in-stock row's also `warehouse.sell`.
  const firstId = cards[0].id;
  const firstStockId = cards.find(({ amount }) => amount > 0n)?.id;
  // The key also holds whether the row is the first row or the first in-stock row, so cached
  // placeholders keep the right guide marks.
  const cardKey = ({ id, name, orderBadges, amount, quality, price, rate }) => [
    compactView ? 'compact' : 'large', id, name, orderBadges.map(({ label }) => label).join('\u0003'),
    String(amount), quality, price, String(rate), id === firstId ? 'first' : '', id === firstStockId ? 'firstStock' : '',
  ].join('\u0004');
  ui.scrollList(cards, (cell, { id, name, orderBadges, amount, quality, price, rate }) => {
    const open = () => warehouseDetail(ui, id);
    const sellGuide = amount <= 0n ? undefined
      : id === firstStockId ? ['warehouse.sell', 'warehouse.sell.' + id] : 'warehouse.sell.' + id;
    const drawActions = (row) => row.buttons([
      { label: t('management.warehouse.details'), onClick: open, ...(id === firstId && { guide: 'warehouse.detail' }) },
      { label: t('management.warehouse.sell'), onClick: () => salePanel(ui, id), tone: 'gold', disabled: amount <= 0n,
        reason: t('management.warehouse.noStock'), ...(sellGuide && { guide: sellGuide }) },
    ], { style: 'production' });
    if (compactView) {
      cell.card((row) => {
        row.row(name, null, { icon: id, marketRate: rate, compact: true });
        if (orderBadges.length) row.badges(orderBadges);
        row.row(t('management.warehouse.inventory'), amount, { compact: true, noWrap: true });
        row.row(t('management.warehouse.quality'), quality, { compact: true, noWrap: true });
        row.row(t('management.warehouse.unitPrice'), price, { compact: true, noWrap: true });
      }, { padding: 6, gap: 4, footer: drawActions });
      return;
    }
    cell.card((row) => {
      row.feature(id, (card) => {
        card.heading(name, { marketRate: rate });
        if (orderBadges.length) card.badges(orderBadges);
        card.row(t('management.warehouse.inventory'), amount, { style: 'metric', compact: true, divider: true, noWrap: true });
        card.row(t('management.warehouse.quality'), quality, { compact: true });
        card.row(t('management.warehouse.unitPrice'), price, { compact: true });
      }, { ratio: 0.28, onClick: open });
      drawActions(row);
    }, { padding: 8, gap: 6 });
  }, { columns: compactView ? 'auto' : 1, virtual: { key: cardKey } });
}

function catalogViewSnapshot(local) {
  return {
    catalogId: local.catalogId ?? null,
    scroll: local.scroll ?? 0,
    type: local.type,
    source: local.source,
  };
}

// The title bar is drawn before the page, and restoring a view state drops its functions, so ‹ and ×
// read the saved fields through these two.
export function catalogCanStepBack(local) {
  return Boolean(local.catalogId && local.catalogTrail?.length);
}

// × on an item opened from the list: back to the list as it was left, past every linked item.
export function closeCatalogDetail(local) {
  const list = local.catalogId && local.catalogListParent;
  if (!list) return false;
  delete local.catalogListParent;
  local.catalogTrail = [];
  Object.assign(local, list);
  return true;
}

function renderCatalogDetail(ui, id) {
  const item = catalog.items[id];
  if (!item) return;
  const open = ui.w.unlocked.includes(id);
  ui.local.onBack = () => {
    let parent;
    if (ui.local.catalogTrail?.length) {
      parent = ui.local.catalogTrail.pop();
    } else if (ui.local.catalogListParent) {
      parent = ui.local.catalogListParent;
      delete ui.local.catalogListParent;
    }
    if (!parent) return false;
    Object.assign(ui.local, parent);
    ui.refresh();
    return true;
  };
  const openDetail = (key) => {
    if (key === id) return;
    (ui.local.catalogTrail ??= []).push(catalogViewSnapshot(ui.local));
    ui.local.catalogId = key;
    ui.local.scroll = 0;
    ui.refresh();
  };
  ui.card((header) => {
    header.feature(id, (card) => {
      const name = itemName(id);
      card.heading(name);
      card.text(itemSubtitle(item));
      const subject = itemSubject(id);
      if (subject && subject !== name) {
        const subjectLabel = item.kind === 'C' ? t('management.catalog.treeSpecies') : t('management.catalog.farmedSubject');
        card.text(subjectLabel + ' · ' + subject);
      }
      card.row(t('management.catalog.basePrice'), compact(item.price), { icon: 'coin', compact: true, divider: true });
      card.row(t('management.catalog.baseDuration'), timeLabel(item.durationMs), { icon: 'clock', compact: true, divider: true });
      card.row(t('management.catalog.batchOutput'), t('management.units.pieces', { count: compact(item.output) }),
        { icon: 'nav-warehouse', compact: true });
    }, { ratio: 0.42, surface: 'none', silhouette: !open });
  }, { padding: 8, gap: 7 });
  const materials: [string, any][] = Object.entries(item.inputs);
  if (!materials.length) {
    ui.card((card) => card.row(t('management.catalog.obtain'),
      ['C', 'L', 'F', 'M'].includes(item.kind) ? t('management.catalog.obtainBy.' + item.kind) : undefined));
  } else {
    const needed = materials.reduce((sum, [, amount]) => sum + BigInt(amount), 0n);
    ui.card((card) => {
      card.heading(t('management.catalog.materials'), {
        aside: t('management.catalog.materialsAside', { kinds: compact(materials.length), count: compact(needed) }),
        asideNoWrap: true,
      });
      const unlocked = new Set(ui.w.unlocked);
      card.detailRows(materials.map(([key, amount]) => ({
        icon: key, silhouette: !unlocked.has(key), label: itemName(key), value: compact(amount), onClick: () => openDetail(key),
      })), { variant: 'recipe' });
    }, { padding: 8, gap: 7 });
  }
  const sellableShops = shopTagsForItem(id);
  if (sellableShops.length) {
    ui.card((card) => {
      card.rewards(
        sellableShops.map((kind) => ({ icon: shopDefinitions[kind].icon, text: t(`commerce.shops.${kind}`) })),
        { label: t('management.catalog.sellableShops'), fontSize: 14 },
      );
    }, { padding: 8, gap: 6 });
  }
  const hasChain = materials.length > 0 || entries.some(([, entry]) => entry.inputs[id] != null);
  // A locked item has no link to the recipe atlas, which previews unlocked recipes only.
  ui.buttons([
    ...(open ? [{ label: t('management.warehouse.detail.goProduction'), onClick: () => showSource(ui, id) }] : []),
    ...(hasChain ? [{ label: t('management.warehouse.detail.chain'), onClick: () => showProductionChain(ui, id) }] : []),
  ]);
}

export function renderCatalog(ui) {
  if (ui.local.id && catalog.items[ui.local.id]) {
    ui.local.catalogId = ui.local.id;
    ui.local.catalogTrail = [];
    delete ui.local.catalogListParent;
    ui.local.tab = undefined;
    ui.local.id = undefined;
  }
  if (ui.local.catalogId) {
    renderCatalogDetail(ui, ui.local.catalogId);
    return;
  }
  ui.local.onBack = undefined;
  ui.balance(t('management.catalog.unlocked'), compact(ui.w.unlocked.length) + ' / ' + compact(entries.length), { inline: true });
  showFilters(ui);
  const filtered = entries.filter(([, item]) => matchesFilters(ui.local, item));
  if (ui.local.type === '商品') filtered.sort(([, left]: [string, any], [, right]: [string, any]) => left.level - right.level);
  if (!filtered.length) {
    ui.empty(t('management.catalog.empty'), { icon: 'menu-catalog' });
    return;
  }
  const unlocked = new Set(ui.w.unlocked);
  ui.scrollList(filtered, (cell, [id]) => {
    const open = unlocked.has(id);
    cell.tile(id, itemName(id), () => {
      ui.local.catalogListParent = catalogViewSnapshot(ui.local);
      ui.local.catalogTrail = [];
      ui.local.catalogId = id;
      ui.local.scroll = 0;
      ui.refresh();
    }, { description: open ? undefined : t('management.catalog.locked'), silhouette: !open });
  }, { columns: 'auto', virtual: {
    // A tile draws the name, and while locked the 「未解锁」 line and the icon's silhouette; it has one
    // control and no guide mark.
    key: ([id]) => ['catalog', id, itemName(id), unlocked.has(id) ? 1 : 0].join('\u0004'),
  } });
}

const dailyDestinations = {
  dailyOrders: { target: '订单中心' }, dailySell: { target: '仓库' }, dailyMarket: { target: '仓库' },
  dailyResearch: { target: '研究', tab: '品质' }, dailyUpgrade: { target: '庄园', tab: '田地' },
  dailyCapsules: { target: '庄园', tab: '田地' }, dailyGift: { target: '角色管理' }, dailyReturn: { target: '角色管理' },
  dailyMerchant: { target: '行脚商', tab: '买入' }, dailyExpedition: { target: '行脚商', tab: '远征' },
  dailySurprise: { target: '庄园' },
};

const taskArt = {
  firstHarvest: 'scene-wheat', firstPlot: 'scene-wheat', moreFields: 'scene-wheat',
  firstFlour: 'task-process', firstLivestockProcessing: 'task-process', firstFishProcessing: 'task-process',
  firstMiningProcessing: 'objectives/firstMiningProcessing',
  breadRecipe: 'task-product', firstBread: 'task-product', firstMixedProduct: 'task-product',
  milleCrepe: 'task-product', threeSectorGift: 'task-product',
  livestockIntro: 'scene-hen', buildLivestock: 'scene-hen', collectLivestock: 'scene-hen',
  fishIntro: 'scene-fish', buildFish: 'scene-fish', collectFish: 'scene-fish',
  miningIntro: 'mining-tab', buildMine: 'mining-tab', collectMining: 'mining-tab',
  miningUpgrade: 'mining-tab', miningTop: 'mining-tab', miningProduct: 'mining-tab',
  firstOrder: 'menu-orders', firstSale: 'nav-warehouse', farmIncome: 'nav-warehouse',
  recipeCollection: 'nav-research', qualityCollection: 'nav-research', qualityMaster: 'nav-research',
  newFarm: 'sale-retain',
  firstUpgrade: 'scene-wheat', firstSeed: 'nav-research', firstSwitch: 'scene-wheat',
  reserveStock: 'nav-warehouse', addProcessor: 'task-process', addRefinery: 'task-product',
  stationUpgrade: 'task-process',
  recipeTrio: 'nav-research', fieldLevel10: 'scene-wheat', codex20: 'nav-catalog',
  livestockUpgrade: 'scene-hen', fishUpgrade: 'scene-fish', firstTech: 'tech-farm', delegationTech: 'sale-retain',
  // Every catalog collection tier, including the ones derived from the catalog size.
  ...Object.fromEntries(collectionTaskTiers.map((tier) => [collectionTaskId(tier), 'nav-catalog'])),
  quality25: 'nav-research', quality50: 'nav-research', quality200: 'nav-research', quality400: 'nav-research',
  facilityLevel50: 'scene-wheat', facilityLevel100: 'scene-wheat', facilityLevel200: 'scene-wheat',
  facilityLevel400: 'scene-wheat', stationLevel10: 'task-process', stationLevel50: 'task-process',
  stationLevel100: 'task-process', stationLevel200: 'task-process', techLevel25: 'tech-farm',
  techLevel100: 'tech-farm', techLevel300: 'tech-farm', techLevel600: 'tech-farm', techLevel900: 'tech-farm',
  techLevel1200: 'tech-farm', runs5: 'sale-reset', runs20: 'sale-reset', runs50: 'sale-reset', runs100: 'sale-reset',
  livestockTop: 'scene-L10', fishTop: 'scene-F10',
  dailySurprise: 'task-surprise',
};
// Keep the original cards' art. Each new branch, achievement and daily card has its own asset.
for (const id of [...achievementIds, ...Object.keys(dailyDestinations), 'bonus', 'orderPlan', 'firstChallenge',
  'firstExpedition', 'merchantTrade', 'marketSale', 'firstGift', 'firstReturnGift', 'firstCapsule', 'firstSurprise',
  'firstShopBuild', 'firstShopRestock', 'firstShopSale', 'firstShopUpgrade',
  'firstHouseBuild', 'firstHouseSurface', 'firstHouseFurnish', 'firstHouseComplete']) {
  taskArt[id] ??= 'objectives/' + id;
}
export const objectiveIconKeys = Object.values(taskArt).filter((key) => key.startsWith('objectives/'));
const taskTabs = ['未完成', '已完成'];
const achievementTabs = ['未达成', '已达成'];
// View-side navigation detail for task buttons: research tab, focused item or tech key, workshop source.
// Recipes are unlocked by research draws, so unlocking tasks land on the research tab.
const drawFocus = { tab: '品质' };
const taskFocus = {
  firstHarvest: { id: 'C01' }, firstFlour: { id: 'I01' }, firstBread: { id: 'P01' },
  breadRecipe: drawFocus, firstSeed: drawFocus, recipeTrio: drawFocus,
  firstTech: { tab: '经营改良' },
  delegationTech: { tab: '经营改良', id: 'delegation' },
  firstLivestockProcessing: { source: '畜牧' }, firstFishProcessing: { source: '水产' },
  firstMiningProcessing: { source: '矿业' },
  addProcessor: { source: '全部' }, addRefinery: { source: '全部' }, firstMixedProduct: { source: '全部' },
};
// Upgrade tasks land on the highest-level slot among these kinds (first wins on a tie).
const upgradeTaskKinds = {
  firstUpgrade: ['C'], fieldLevel10: ['C'], livestockUpgrade: ['L'], fishUpgrade: ['F'], miningUpgrade: ['M'],
  stationUpgrade: ['I', 'P'],
};
const kindPages = { C: '田地', L: '畜牧', F: '鱼塘', M: '矿洞', I: '料坊', P: '工房' };

function highestSlot(world, kinds) {
  let best = null;
  for (const kind of kinds) {
    const slots = world.facilities[kind] ?? world.stations[kind] ?? [];
    slots.forEach((slot, index) => {
      const level = BigInt(slot.level ?? '1');
      if (!best || level > best.level) best = { kind, index, level };
    });
  }
  return best;
}

function taskDestination(world, goal) {
  // A task whose item is still locked lands on the research tab, where the task manager's guide speaks.
  const research = !goal.done && guideResearchFocus(world, goal.id);
  if (research) return { target: '研究', ...drawFocus };
  const kinds = upgradeTaskKinds[goal.id];
  if (kinds) {
    const best = highestSlot(world, kinds);
    const kind = best?.kind ?? kinds[0];
    const station = Object.hasOwn(world.stations, kind);
    return {
      target: station ? '工坊' : '庄园', tab: kindPages[kind], id: null,
      ...(best && { slot: best.index }), ...(station && { source: '全部' }),
    };
  }
  const focus = taskFocus[goal.id] ?? {};
  const production = goal.target === '庄园' || goal.target === '工坊';
  return {
    target: goal.target, tab: focus.tab ?? goal.tab,
    id: goal.itemId ?? focus.id ?? (production ? null : undefined),
    ...(focus.source && { source: focus.source }),
  };
}

const selectedGoalTab = (local, tabs) => tabs.includes(local.tab) ? local.tab : tabs[0];

function goalTabs(ui, tabs, label) {
  const selected = selectedGoalTab(ui.local, tabs);
  ui.local.tab = selected;
  ui.tabs(tabs.map((key) => ({ key, label: label(key) })), selected, (next) => {
    if (next === selected) return;
    ui.local.tab = next;
    ui.local.scroll = 0;
    ui.refresh();
  }, { keepScroll: true, sticky: true, style: 'segmented' });
  return selected;
}

function taskPlace(target, tab) {
  if (target !== '庄园') return pageLabel(target);
  if (!tab) return homeLabel();
  return tab === '畜牧' ? t('management.tasks.livestockPlace') : pageLabel(tab);
}

function taskProgress(ui, card, goal, kind, progress) {
  const achievement = kind === 'achievement';
  if (goal.done) {
    card.titleBar(progress, t(achievement ? 'management.achievements.achieved' : 'management.tasks.completed'),
      undefined, { compact: true, disabled: true, tone: 'plain',
        reason: t(achievement ? 'management.achievements.alreadyAchieved' : 'management.tasks.alreadyDone') });
    return;
  }
  if (achievement || goal.id === 'bonus') {
    card.titleBar(progress, undefined, undefined, { compact: true });
    return;
  }
  const guide = kind === 'guide';
  // A purchase or upgrade short of coins first sends the player to the warehouse.
  const earn = guide && (goal.id === 'firstPlot' ? ui.w.coins < facilityOffer(ui.w, 'C').cost : guideNeedsCoins(ui.w, goal.id));
  const { target, tab, ...focus } = earn ? { target: '仓库' } : guide ? taskDestination(ui.w, goal) : dailyDestinations[goal.id];
  const label = earn ? t('management.tasks.goSell') : t('management.tasks.goTo', { place: taskPlace(target, tab) });
  card.titleBar(progress, label, () => ui.go(target, { tab, ...focus, ...(guide && { fromTask: goal.id }) }), {
    compact: true, tone: 'gold', help: guide ? ui.taskHelp?.(goal.id) : undefined,
  });
}

function renderGoalCards(ui, goals, kind) {
  // The completed list can contain every tier. Rewards and targets are fixed per ID.
  const virtual = kind === 'achievement' ? {
    key: (goal) => ['achievement', getLocale(), goal.id, goal.current, goal.gateMet, goal.done, goal.rewarded,
      ui.w.achievementTimes[goal.id]].join(':'),
  } : undefined;
  ui.scrollList(goals, (cell, goal) => cell.card((entry) => entry.feature(taskArt[goal.id], (card) => {
    const daily = kind === 'daily';
    const entryId = objectiveEntryId(goal);
    card.heading(daily ? dailyTaskTitle(goal) : objectiveTitle(goal, entryId), kind === 'guide' ? undefined : { maxLines: 2 });
    card.text(daily ? dailyTaskCondition(goal) : objectiveCondition(goal, entryId));
    if (kind === 'achievement' && goal.done) {
      const time = ui.w.achievementTimes[goal.id];
      if (time != null) card.text(t('management.achievements.achievedAt', { time: saleDate(time) }), { wrap: false });
    }
    // A claimed full-technology card shows no reward amount (docs/ui/pages/tasks.md).
    if (goal.id !== 'techLevel1200' || !goal.rewarded) {
      const rewards = [['coin', goal.rewardCoins], ['research-point', goal.rewardResearchPoints],
        ['research-point-basic', goal.rewardBasicResearchPoints], ['decoration-shell', goal.rewardShells ?? 0n],
        ['time-capsule', goal.rewardCapsules]]
        .filter(([, value]) => value > 0n).map(([icon, value]): any => ({ icon, value }));
      if (goal.gate != null && !goal.gateMet) rewards.push({ text: t('management.tasks.gate', { value: compact(goal.gate) }) });
      card.rewards(rewards, { muted: !goal.rewarded });
    }
    const required = compact(goal.required);
    taskProgress(ui, card, goal, kind, (goal.done ? required : compact(goal.current)) + ' / ' + required);
  }, { ratio: 0.32 }), { padding: 8, gap: 6 }), { virtual });
}

// Only this label follows the device clock. The commit/calendar paths own the actual day change.
function dailyRefreshLabel() {
  let previousSecond;
  let locale;
  let label;
  return () => {
    const now = Date.now();
    const second = Math.floor(now / 1000);
    if (second !== previousSecond || locale !== getLocale()) {
      const midnight = new Date(now).setHours(24, 0, 0, 0);
      label = t('management.tasks.dailyRefresh', { time: timeLabel(midnight - now) });
      previousSecond = second;
      locale = getLocale();
    }
    return label;
  };
}

export function renderTasks(ui) {
  const { guide, active } = objectives(ui.w);
  if (ui.local.guideActive === true && !active) ui.local.scroll = 0;
  ui.local.guideActive = active;
  const pendingCapsules = ui.w.pendingTaskCapsules ?? 0n;
  if (pendingCapsules > 0n) {
    ui.titleBar(t('management.tasks.pendingCapsules', { count: compact(pendingCapsules) }), t('management.tasks.claim'),
      () => ui.action('claimTaskCapsules'), { compact: true });
  }
  const finished = goalTabs(ui, taskTabs, (key) => t(key === '已完成'
    ? 'management.tasks.tabs.done' : 'management.tasks.tabs.open')) === '已完成';
  // The former featured goals already belong to the branch list, in guide order.
  const goals = guide.filter((goal) => goal.done === finished);
  const daily = !finished && !active ? dailyTaskStatus(ui.w) : null;
  if (goals.length) renderGoalCards(ui, goals, 'guide');
  else if (!daily?.tasks.length) {
    ui.empty(t(finished ? 'management.tasks.emptyDone' : 'management.tasks.emptyOpen'), { icon: 'menu-tasks' });
  }
  if (!daily?.tasks.length) return;
  ui.row(t('management.tasks.dailyTitle'), undefined, { compact: true, noWrap: true, valueAtClock: dailyRefreshLabel() });
  renderGoalCards(ui, [...daily.tasks, daily.bonus].map((task) => ({
    id: task.id, target: task.target, required: task.target, current: task.progress, rewarded: task.rewarded,
    done: task.rewarded, rewardBasicResearchPoints: task.basicResearchPoints, rewardCapsules: task.capsules,
  })), 'daily');
}

// The achievements the page lists on its tab: every achieved one, or the first open one of each series.
function achievementList(world, local) {
  const { achievements } = objectives(world);
  const done = achievements.filter((goal) => goal.done);
  const finished = selectedGoalTab(local, achievementTabs) === '已达成';
  const shown = new Set();
  const goals = finished ? done : achievements.filter((goal) => {
    if (goal.done || shown.has(goal.series)) return false;
    shown.add(goal.series);
    return true;
  });
  return { finished, goals, done: done.length, total: achievements.length };
}

// Every value renderAchievements draws from `world` (the view keeps the drawn page while it is equal).
// Targets, gates and rewards are fixed per ID; progress counts as the text shown.
export function achievementsViewKey(world, local) {
  const { finished, goals, done, total } = achievementList(world, local);
  return [finished, done, total, ...goals.map((goal) => [goal.id, goal.done ? null : compact(goal.current),
    goal.gateMet, goal.rewarded, world.achievementTimes[goal.id]])];
}

export function renderAchievements(ui) {
  const { finished, goals, done, total } = achievementList(ui.w, ui.local);
  ui.heading(t('management.achievements.summary', { count: compact(done), total: compact(total) }));
  goalTabs(ui, achievementTabs, pageLabel);
  if (goals.length) renderGoalCards(ui, goals, 'achievement');
  else ui.empty(t(finished ? 'management.achievements.emptyDone' : 'management.achievements.emptyOpen'),
    { icon: 'menu-achievements' });
}

function saveMessage(error, fallback) {
  return error?.userMessage || fallback;
}

function savedResult(result, fallback) {
  if (result?.ok !== false) return result;
  const error: any = new Error(fallback);
  error.userMessage = result.message || fallback;
  throw error;
}

async function showExportSave(ui) {
  let file;
  try {
    file = savedResult(await ui.saveAction('exportSave'), t('management.saveExport.failed'));
    if (!file?.text || !file.filename) throw new Error('Missing save export');
  } catch (error) {
    ui.toast(saveMessage(error, t('management.saveExport.failed')));
    return;
  }
  const state = { pending: false, message: '' };
  const deliver = async (panel, method) => {
    if (state.pending) return;
    state.pending = true;
    state.message = '';
    panel.refresh();
    try {
      savedResult(await panel.saveAction(method, method === 'download' ? file : file.text),
        method === 'download' ? t('management.saveExport.downloadFailed') : t('management.saveExport.copyFailed'));
      state.message = method === 'download' ? t('management.saveExport.downloaded') : t('management.saveExport.copied');
    } catch (error) {
      state.message = saveMessage(error,
        method === 'download' ? t('management.saveExport.downloadFailed') : t('management.saveExport.copyFailed'));
    } finally {
      state.pending = false;
      panel.refresh();
    }
  };
  ui.dialog(t('management.settings.export'), (panel) => {
    panel.card((card) => {
      card.row(t('management.saveExport.version'), panel.saveManagement.version);
      card.text(file.filename, { muted: true });
    }, { padding: 12, gap: 8 });
    panel.text(t('management.saveExport.hint'));
    if (state.message) panel.text(state.message);
    panel.buttons([
      { label: t('management.saveExport.download'), tone: 'gold', disabled: state.pending, onClick: () => deliver(panel, 'download') },
      { label: t('management.saveExport.copy'), disabled: state.pending, onClick: () => deliver(panel, 'copyText') },
    ], { style: 'production' });
  }, { onClose: () => !state.pending });
}

const saveImportFailureColor = 0xa03221;

async function replaceSave(panel, state, operation, candidate?) {
  if (state.pending) return;
  state.pending = true;
  if (operation === 'importSave') state.failed = false;
  state.message = operation === 'importSave' ? t('management.saveReplace.importing') : t('management.saveReplace.clearing');
  panel.local.scroll = 0;
  panel.refresh();
  let succeeded = false;
  const fallback = operation === 'importSave'
    ? t('management.saveReplace.importFailed')
    : t('management.saveReplace.clearFailed');
  try {
    const result = await panel.saveAction(operation, ...(candidate ? [candidate] : []));
    succeeded = Boolean(result?.ok);
    if (!succeeded) {
      if (operation === 'importSave') state.failed = true;
      state.message = result?.message || fallback;
    }
    else panel.toast(result.message || (operation === 'importSave'
      ? t('management.saveReplace.imported') : t('management.saveReplace.cleared')));
  } catch (error) {
    if (operation === 'importSave') state.failed = true;
    state.message = saveMessage(error, fallback);
  } finally {
    state.pending = false;
    if (!succeeded) panel.refresh();
  }
}

function confirmImportSave(ui, candidate) {
  const state = { pending: false, message: '', failed: false };
  ui.dialog(t('management.saveImportConfirm.title'), (panel) => {
    const summary = candidate.summary;
    panel.text(state.message || t('management.saveImportConfirm.ready'),
      { color: state.failed ? saveImportFailureColor : undefined });
    panel.text(t('management.saveImportConfirm.replaceNote'));
    renderCloudReplaceNote(panel);
    panel.card((card) => {
      card.row(t('management.saveImportConfirm.sourceVersion'), candidate.version);
      card.row(t('management.saveImportConfirm.coins'), summary.coins, { compact: true, icon: 'coin' });
      card.row(t('management.saveImportConfirm.researchPoints'), summary.researchPoints, { compact: true });
      card.row(t('management.saveImportConfirm.facilities'), compact(summary.facilities));
      card.row(t('management.saveImportConfirm.unlocked'), compact(summary.unlocked));
      card.row(t('management.saveImportConfirm.runs'), t('management.units.times', { count: compact(summary.completedRuns) }));
    }, { padding: 12, gap: 8 });
    panel.text(t('management.saveImportConfirm.offlineNote'), { muted: true });
    panel.buttons([
      { label: t('common.cancel'), disabled: state.pending, onClick: () => panel.close() },
      {
        label: t('management.saveImportConfirm.confirm'), tone: 'gold', disabled: state.pending,
        onClick: () => replaceSave(panel, state, 'importSave', candidate),
      },
    ], { style: 'production' });
  }, { flow: 'save-import', onClose: () => !state.pending });
}

function showImportSave(ui) {
  const state = { pending: false, message: '', failed: false, closed: false, panel: undefined };
  const showMessage = (message, failed = false) => {
    state.message = message;
    state.failed = failed;
    if (state.panel?.isActive()) {
      state.panel.local.scroll = 0;
      state.panel.refresh();
    }
  };
  const inspect = (text) => {
    if (state.pending || state.closed || !state.panel?.isActive()) return;
    state.pending = true;
    showMessage(t('management.saveImport.checking'));
    try {
      const candidate = ui.saveManagement.inspectSave(text);
      if (!candidate?.summary || !candidate.version) throw new Error('Missing import summary');
      state.pending = false;
      state.message = t('management.saveImport.readOk');
      confirmImportSave(ui, candidate);
    } catch (error) {
      state.pending = false;
      showMessage(saveMessage(error, t('management.saveImport.unreadable')), true);
    }
  };
  const receive = async (panel, method, ...args) => {
    if (state.pending || !panel?.isActive()) return;
    state.pending = true;
    state.failed = false;
    state.message = method === 'captureImport' ? t('management.saveImport.capturing')
      : method === 'readClipboard' ? t('management.saveImport.readingClipboard') : t('management.saveImport.readingFile');
    panel.local.scroll = 0;
    let text;
    let failed = false;
    try {
      text = savedResult(await panel.saveAction(method, ...args), t('management.saveImport.readFailed'));
    } catch (error) {
      failed = true;
      state.failed = true;
      state.message = saveMessage(error, t('management.saveImport.readFailed'));
    } finally {
      state.pending = false;
      if (panel.isActive()) panel.refresh();
    }
    if (state.closed || !panel.isActive()) return;
    if (typeof text === 'string') inspect(text);
    else if (text === null) showMessage(t('management.saveImport.noFile'), true);
    else if (!failed) {
      showMessage(t('management.saveImport.noContent'), true);
    } else showMessage(state.message, true);
  };
  ui.dialog(t('management.saveImport.title'), (panel) => {
    state.panel = panel;
    state.closed = false;
    panel.text(state.message || t('management.saveImport.intro'),
      { color: state.failed ? saveImportFailureColor : undefined });
    panel.row(t('management.saveImport.currentVersion'), panel.saveManagement.version);
    panel.text(t('management.saveImport.matchHint'));
    panel.text(t('management.saveImport.pasteHint'), { muted: true });
    panel.text(t('management.saveImport.summaryHint'));
    panel.buttons([
      { label: t('management.saveImport.chooseFile'), tone: 'gold', disabled: state.pending,
        onClick: () => receive(panel, 'captureImport') },
      { label: t('management.saveImport.readClipboard'), disabled: state.pending, onClick: () => receive(panel, 'readClipboard') },
    ], { style: 'production' });
  }, {
    flow: 'save-import',
    onImportText: inspect,
    onImportFile: (file) => receive(state.panel, 'readImportFile', file),
    onClose() {
      if (state.pending) return false;
      state.closed = true;
      return true;
    },
  });
}

function showClearSave(ui) {
  const state = { pending: false, message: '' };
  ui.dialog(t('management.saveClear.title'), (panel) => {
    if (state.message) panel.text(state.message);
    panel.text(t('management.saveClear.intro'));
    panel.card((card) => {
      card.titleBar(t('management.saveClear.heading'));
      card.detailRows([
        { icon: 'coin', label: t('management.saveClear.coins') },
        { icon: 'nav-research', label: t('management.saveClear.research') },
        { icon: 'task-product', label: t('management.saveClear.progress') },
      ], { variant: 'pill' });
    }, { padding: 12, gap: 8 });
    renderCloudReplaceNote(panel);
    panel.text(t('management.saveClear.exportFirst'));
    panel.buttons([
      { label: t('common.cancel'), disabled: state.pending, onClick: () => panel.close() },
      {
        label: t('management.saveClear.confirm'), tone: 'danger', disabled: state.pending,
        onClick: () => replaceSave(panel, state, 'clearSave'),
      },
    ], { style: 'production' });
  }, { onClose: () => !state.pending });
}

// The save sections of the settings page and of the menu's 「存档管理」 dialog.
export function renderSaveActions(ui) {
  renderCloudSave(ui, () => { void showExportSave(ui); });
  const title = ui.saveManagement?.cloud ? t('cloudSave.choice.local') : t('management.settings.saves');
  ui.section(title, 'menu-save', (section) => {
    section.buttons([
      { label: t('management.settings.export'), singleLineLabel: true, onClick: () => showExportSave(ui) },
      { label: t('management.settings.import'), singleLineLabel: true, onClick: () => showImportSave(ui) },
    ], { style: 'production', uniformLabel: true });
    section.button(t('management.settings.clear'), () => showClearSave(ui),
      { tone: 'danger', style: 'production', singleLineLabel: true });
  });
}

export function renderSettings(ui) {
  const settings = ui.w.settings;
  ui.languageSection();
  ui.section(t('management.settings.sound'), 'settings-sound', (card) => {
    const preview = ui.local.volumePreview ??= {};
    const lastAudible = ui.local.lastAudible ??= {};
    const channels = [
      ['music', 'management.settings.music', 'settings-music', 70],
      ['sound', 'management.settings.soundEffects', 'settings-sound', 75],
    ];
    for (const [key, label, icon, fallbackVolume] of channels) {
      const savedVolume = settings[key];
      const value = preview[key] ?? savedVolume;
      const save = async (next) => {
        if (savedVolume > 0) lastAudible[key] = savedVolume;
        if (next !== savedVolume) await ui.action('updateSettings', { [key]: next });
        delete preview[key];
        ui.refresh();
      };
      card.row(t(label), null, { icon, compact: true });
      card.split((left) => {
        left.slider(value, (next) => {
          preview[key] = next;
          ui.refresh();
        }, { onCommit: save, suffix: value + '%' });
      }, (right) => {
        right.settingToggle(t('management.settings.mute'), value === 0,
          () => save(value === 0 ? lastAudible[key] ?? fallbackVolume : 0));
      }, { ratio: 0.65, divider: key === 'music' });
    }
  });
  ui.section(t('management.settings.display'), 'settings-display', (card) => renderGraphics(ui, card));
  renderSaveActions(ui);
}

const graphicsTiers = ['high', 'medium', 'low'];
const gpuPreferenceKeys = { 'high-performance': 'highPerformance', 'low-power': 'lowPower' };

// One listener redraws the settings page when detection settles or the tier drops while the page
// is shown. Each settings draw hands it the newest `ui`; the first change after the page is left
// removes the listener without redrawing.
let graphicsWatch;

function watchGraphics(ui) {
  if (graphicsWatch) {
    graphicsWatch.ui = ui;
    return;
  }
  const watch = { ui, stopped: false, stop: undefined };
  const end = () => {
    watch.stopped = true;
    watch.stop?.();
    if (graphicsWatch === watch) graphicsWatch = undefined;
  };
  watch.stop = onGraphicsChange(() => {
    if (watch.stopped) return;
    if (watch.ui.isActive()) watch.ui.refresh();
    else end();
  });
  if (watch.stopped) watch.stop();
  else graphicsWatch = watch;
}

// The 「画面」 section: these are device settings kept by the browser, not part of the save.
function renderGraphics(ui, card) {
  watchGraphics(ui);
  const state = graphicsState();
  const apply = (patch) => {
    if (Object.entries(patch).every(([key, value]) => state[key] === value)) return;
    setGraphics(patch);
    ui.refresh();
  };
  const tierLabel = (tier) => t('management.settings.qualityTier.' + tier);
  const current = state.mode !== 'auto' ? null : state.detecting ? t('management.settings.detecting')
    : t('management.settings.qualityCurrent', { tier: tierLabel(state.tier) });
  card.row(t('management.settings.quality'), current, { compact: true, noWrap: true });
  card.tabs(['auto', ...graphicsTiers].map((key) => ({ key, label: tierLabel(key) })), state.mode,
    (mode) => apply({ mode }), { style: 'filter', compact: true, keepScroll: true });
  card.divider();
  card.toggle(t('management.settings.powerSaving'), state.powerSaving, (powerSaving) => apply({ powerSaving }));
  card.divider();
  card.toggle(t('management.settings.performanceMonitor'), performanceMonitorEnabled(), (enabled) => {
    setPerformanceMonitorEnabled(enabled);
    ui.refresh();
  });
  card.divider();
  card.row(t('management.settings.gpu'), null, { compact: true });
  card.tabs(Object.keys(gpuPreferenceKeys).map((key) => ({
    key, label: t('management.settings.gpuPreference.' + gpuPreferenceKeys[key]),
  })), state.gpu, (gpu) => apply({ gpu }), { style: 'filter', compact: true, keepScroll: true });
  if (state.mode === 'auto') card.button(t('management.settings.redetect'), () => {
    redetect();
    ui.refresh();
  });
}

function farmDetails(ui, offer) {
  const multiplier = Math.floor(offer.multiplierBasisPoints / 10000);
  const decimal = String(offer.multiplierBasisPoints % 10000).padStart(4, '0').replace(/0+$/, '');
  const multiplierLabel = t('management.units.multiplier', { value: compact(multiplier) + (decimal ? '.' + decimal : '') });
  const details = [
    { icon: 'coin', label: t('management.farmSale.productionValue'), value: compact(offer.productionValue) },
    { icon: 'nav-workshop', label: t('management.farmSale.multiplier'), value: multiplierLabel },
  ];
  for (const { icon, label, value } of details) {
    ui.card((card) => card.row(label, value, { icon, style: 'metric', compact: true, divider: false }),
      { padding: 8, gap: 6 });
  }
  ui.balance(t('management.farmSale.reward'), offer.reward, { variant: 'centered' });
  const newRun = [{ label: t('management.farmSale.newRunBase', { coins: compact(offer.startingCoins) }) }];
  if (offer.completedRuns === 0 && !ui.w.taskRewards?.includes('newFarm') &&
    (ui.w.lifetimeProductionValue ?? 0n) >= taskProductionGates.newFarm) {
    newRun.push({ label: t('management.farmSale.firstBonus', { coins: compact(taskCoinRewards.newFarm) }) });
  }
  const facilities = ['C', 'L', 'F', 'M'];
  const stations = ['I', 'P'];
  const lineRow = (kind, count) => ({
    label: t((stations.includes(kind) ? 'production.stationName.' : 'production.facility.') + kind),
    value: compact(count), noWrap: true,
  });
  const changes = [
    ['management.farmSale.keep', [{ label: t('management.farmSale.keepItems') }]],
    ['management.farmSale.clear', [
      ...facilities.map((kind) => lineRow(kind, ui.w.facilities[kind].length)),
      { label: t('management.farmSale.clearStock') },
    ]],
    ['management.farmSale.reset', [
      ...stations.map((kind) => lineRow(kind, ui.w.stations[kind].length)),
      { label: t('management.farmSale.resetSlots') },
      { label: t('management.farmSale.resetRecipes') },
    ]],
    ['management.farmSale.newRun', newRun],
    ['management.farmSale.openingLines', [...facilities, ...stations].map((kind) => lineRow(kind, offer.openingCounts[kind]))],
  ];
  for (const [title, rows] of changes) {
    ui.card((card) => {
      card.titleBar(t(title));
      card.detailRows(rows, { variant: 'pill' });
    }, { padding: 8, gap: 6 });
  }
}

// The sale stays gray until the guide main line is done; tapping it floats the reason.
const guideLockReason = 'management.farmSale.guideLock';

export function renderFarmSale(ui) {
  const saleOffer = farmSaleOffer(ui.w);
  farmDetails(ui, saleOffer);
  ui.button(t('management.farmSale.sell'), () => {
    const state = { pending: false, revised: false };
    ui.dialog(() => t('management.farmSale.confirmTitle'), (panel) => {
      const offer = farmSaleOffer(panel.w);
      farmDetails(panel, offer);
      if (offer.expeditionState === 'active') panel.text(t('management.farmSale.expeditionActive'));
      if (offer.expeditionState === 'ready') panel.text(t('management.farmSale.expeditionReady'));
      if (!offer.reward) panel.text(t('management.farmSale.zeroReward'));
      if (state.revised) panel.text(t('management.farmSale.revised'));
      panel.buttons([
        { label: t('management.farmSale.keepPlaying'), onClick: () => panel.close(), disabled: state.pending },
        {
          label: t('management.farmSale.confirm'), tone: 'gold', disabled: state.pending || offer.guideLocked === true, guide: 'farmSale.confirm',
          ...(offer.guideLocked === true && { reason: t(guideLockReason) }),
          onClick: async () => {
            if (state.pending || offer.guideLocked === true) return;
            state.pending = true;
            panel.refresh();
            const sold = await panel.action('sellFarm', offer);
            state.pending = false;
            if (sold) {
              panel.close();
              panel.go('庄园');
            } else {
              state.revised = true;
              panel.refresh();
            }
          },
        },
      ]);
    }, { variant: 'farm-sale' });
  }, { tone: 'gold', style: 'primary', guide: 'farmSale.open',
    ...(saleOffer.guideLocked === true && { disabled: true, reason: t(guideLockReason) }) });
}
