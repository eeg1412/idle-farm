import { actualHourlyProduction, catalog, facilityOffer, farmSaleOffer, quantity, startingCoins, tradeOffer } from '../game/world.js';
import { marketForecast, marketIsActive, marketRate, marketResetsRemaining, marketUnitPrice } from '../game/market.js';
import { objectives, taskCoinRewards, taskProductionGates } from '../game/objectives.js';
import { qualityDrawTaskTargets } from '../game/quality-tasks.js';
import { compact } from './numbers.js';
import { showProductionChain } from './item-chain.js';
import { guideNeedsCoins, guideResearchFocus } from './manager-help.js';
import { managerIds, managerStatus } from '../game/managers.js';
import { orderItemTags } from '../game/orders.js';

const entries = Object.entries(catalog.items);
const typeTabs = ['全部', '原料', '中间产物', '商品'];
const sourceTabs = ['全部', '农业', '畜牧', '水产', '矿业'];
const complexityTabs = ['全部', '单类', '双类', '三类', '四类'];
const facilityTabs = { C: '田地', L: '畜牧', F: '鱼塘', M: '矿洞' };

const managementEntries = [
  { page: '角色管理', icon: 'manager-directory', description: '查看管理员、送礼与切换角色' },
  { page: '统计', icon: 'statistics', description: '查看产出、收入与经营进度' },
  { page: '出售庄园历史', icon: 'sale-history', description: '查看历次出售时间与产值' },
  { page: '图鉴', icon: 'nav-catalog', description: '查阅物品、配方与来源' },
  { page: '出售庄园', icon: 'sale-reset', description: '预览出售收益与新一轮配置' },
];

export function renderManagement(ui) {
  for (const { page, icon, description } of managementEntries) {
    ui.card((card) => card.item(icon, page, description), {
      padding: 16, gap: 12, style: 'navigation', onClick: () => ui.go(page),
      indicator: page === '角色管理' && managerIds.some((id) => managerStatus(ui.w, id).claim),
    });
  }
}

function typeOf(item) {
  if (item.kind.startsWith('P')) return '商品';
  if (item.kind.startsWith('I')) return '中间产物';
  return '原料';
}

function typeLabel(item) {
  return { C: '作物', L: '畜牧原料', F: '水产原料', M: '矿产原料' }[item.kind] ?? typeOf(item);
}

export function productComplexity(item) {
  return complexityTabs[item.sources.length] ?? '全部';
}

// Durations of 60 minutes or more: whole minutes rounded up, no seconds.
export function hoursLabel(seconds) {
  const minutes = Math.ceil(seconds / 60);
  const remainder = minutes % 60;
  return Math.floor(minutes / 60) + ' 小时' + (remainder ? ' ' + remainder + ' 分' : '');
}

function timeLabel(milliseconds) {
  const seconds = Math.ceil(milliseconds / 1000);
  if (seconds >= 3600) return hoursLabel(seconds);
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return minutes ? minutes + ' 分' + (remainder ? ' ' + remainder + ' 秒' : '') : seconds + ' 秒';
}

function showFilters(ui) {
  const local = ui.local;
  local.type ??= '全部';
  local.source ??= '全部';
  local.complexity ??= '全部';
  const select = (key, value) => {
    local[key] = value;
    local.scroll = 0;
    ui.refresh();
  };
  ui.tabs(typeTabs, local.type, (value) => select('type', value), { sticky: true, style: 'framed' });
  ui.tabs(sourceTabs, local.source, (value) => select('source', value), { style: 'framed', compact: true });
  if (local.type === '商品') {
    ui.tabs(complexityTabs, local.complexity, (value) => select('complexity', value), { style: 'framed', compact: true });
  }
}

function matchesFilters(local, item) {
  return (local.type === '全部' || local.type === typeOf(item)) &&
    (local.source === '全部' || item.sources.includes(local.source)) &&
    (local.type !== '商品' || local.complexity === '全部' || local.complexity === productComplexity(item));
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

function showResearch(ui, id) {
  ui.go('研究', { tab: '品种配方', id });
}

function salePanel(ui, id) {
  const state = { percent: 0, pending: false, revised: false };
  ui.dialog('出售' + catalog.items[id].name, (panel) => {
    const chosen = tradeOffer(panel.w, id, state.percent);
    if (!chosen) return;
    panel.card((entry) => {
      entry.feature(chosen.id, (body) => {
        body.heading(catalog.items[id].name, { size: 18, marketRate: marketRate(panel.w, id) });
        body.row('当前库存', chosen.inventory, { compact: true, divider: true });
        body.row('单价', compact(chosen.price) + ' 金币', { compact: true });
      }, { ratio: 0.25 });
    }, { padding: 8, gap: 4 });
    panel.slider(state.percent, (percent) => {
      if (state.pending) return;
      state.percent = percent;
      state.revised = false;
      panel.refresh();
    }, { bubble: true });
    panel.row('出售数量', chosen.count, { compact: true, divider: true });
    panel.row('预计得款', chosen.gain, { compact: true, divider: true });
    if (chosen.reserveAffected > 0n) {
      panel.text('本次将动用保留库存 ' + compact(chosen.reserveAffected) + ' 件。');
      panel.row('出售后库存', compact(chosen.remaining));
    }
    if (state.revised) panel.text('售价或保留库存有变化，请核对后重新确认。');
    panel.buttons([
      { label: '取消', onClick: () => panel.close(), disabled: state.pending },
      {
        label: '确认出售', tone: 'gold', disabled: !chosen.affordable || state.pending,
        reason: state.pending ? undefined : chosen.inventory === 0n ? '仓库里还没有存货' : chosen.percent === 0 ? '先选个数量吧' : '比例太小，凑不出一件',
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
  return [tags.products.has(id) && '订单商品', tags.materials.has(id) && '订单原料'].filter(Boolean);
}

const orderFilterTabs = ['全部', '订单', '非订单'];

function batchSalePanel(ui, filters) {
  const selected = new Set();
  let orderFilter = '全部';
  ui.dialog('批量管理', (panel) => {
    const tags = orderItemTags(panel.w);
    const quotes = warehouseEntries(panel.w, filters)
      .filter(([id]) => quantity(panel.w, id) > 0n)
      .filter(([id]) => orderFilter === '全部' ||
        (orderFilter === '订单') === (tags.products.has(id) || tags.materials.has(id)))
      .map(([id]) => tradeOffer(panel.w, id, 100));
    const available = new Set(quotes.map(({ id }) => id));
    for (const id of selected) {
      if (!available.has(id)) selected.delete(id);
    }
    panel.row('已选品项', selected.size + ' / ' + quotes.length, { compact: true, noWrap: true });
    panel.buttons(orderFilterTabs.map((label) => ({
      label, tone: orderFilter === label ? 'green' : 'plain',
      onClick: () => {
        orderFilter = label;
        panel.refresh();
      },
    })), { style: 'filter' });
    panel.buttons([
      { label: '全选', disabled: selected.size === quotes.length, reason: quotes.length ? '已经全选了' : '仓库里还没有存货', onClick: () => {
        for (const id of available) selected.add(id);
        panel.refresh();
      } },
      { label: '取消选择', disabled: selected.size === 0, reason: '还没选要卖的东西', onClick: () => {
        selected.clear();
        panel.refresh();
      } },
    ]);
    if (quotes.length) {
      panel.selectionGrid(quotes.map(({ id, inventory, price, gain }) => ({
        id, icon: id, label: catalog.items[id].name,
        detail: '库存 ' + compact(inventory) + ' 件\n单价 ' + compact(price) + '\n总价 ' + compact(gain),
        marketRate: marketRate(panel.w, id), selected: selected.has(id), orderTags: orderTagLabels(tags, id),
      })), ({ id }) => {
        if (selected.has(id)) selected.delete(id);
        else selected.add(id);
        panel.refresh();
      });
    } else panel.text('当前筛选无可出售库存。', { muted: true });
    panel.button('批量出售', () => confirmBatchSale(panel, [...selected]), {
      tone: 'gold', disabled: selected.size === 0, reason: '还没选要卖的东西',
    });
  });
}

function confirmBatchSale(ui, ids) {
  const state = { percent: 0, pending: false, revised: false };
  ui.dialog('批量出售', (panel) => {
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
    panel.row('已选品项', ids.length, { compact: true, noWrap: true });
    if (state.revised) panel.text('售价或保留库存有变化，请核对后重新确认。');
    panel.slider(state.percent, setPercent, { bubble: true });
    panel.buttons([25, 50, 75, 100].map((percent) => ({
      label: percent + '%', tone: state.percent === percent ? 'green' : 'plain', disabled: state.pending,
      onClick: () => setPercent(percent),
    })), { style: 'filter' });
    panel.row('出售数量', total.count, { compact: true, divider: true, noWrap: true });
    panel.row('预计得款', compact(total.gain) + ' 金币', { compact: true, divider: true, noWrap: true });
    if (total.reserveAffected > 0n) {
      panel.text('本次将动用保留库存 ' + compact(total.reserveAffected) + ' 件。');
    }
    panel.buttons([
      { label: '取消', onClick: () => panel.close(), disabled: state.pending },
      {
        label: '确认出售', tone: 'gold', disabled: total.count === 0n || state.pending,
        reason: state.pending ? undefined : state.percent === 0 ? '先选个数量吧' : '比例太小，凑不出一件',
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

export function reservePanel(ui, id) {
  const state = { digits: (ui.w.reserves[id] ?? 0n).toString(), pending: false };
  const set = (value) => {
    if (state.pending) return;
    state.digits = value.replace(/^0+(?=\d)/, '');
    ui.refresh();
  };
  const normalize = (value) => value.replace(/[０-９]/g, (digit) => String(digit.charCodeAt(0) - 0xff10));
  ui.dialog('加工保留量', (panel) => {
    panel.item(id, catalog.items[id].name, undefined, { marketRate: marketRate(panel.w, id) });
    panel.text('工位开批后，库存仍须达到此数量。');
    panel.row('当前库存', quantity(panel.w, id));
    panel.text('保留数量');
    if (state.digits) panel.fullNumber(BigInt(state.digits));
    else panel.text('请输入保留量');
    for (const row of [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9']]) {
      panel.buttons(row.map((digit) => ({ label: digit, onClick: () => set(state.digits + digit), disabled: state.pending })));
    }
    panel.buttons([
      { label: '清空', onClick: () => set(''), disabled: state.pending },
      { label: '0', onClick: () => set(state.digits + '0'), disabled: state.pending },
      { label: '删除', onClick: () => set(state.digits.slice(0, -1)), disabled: state.pending },
    ]);
    panel.buttons([
      { label: '取消', onClick: () => panel.close(), disabled: state.pending },
      {
        label: '保存', tone: 'gold', disabled: state.pending || !state.digits,
        reason: state.pending ? undefined : '先输入数量吧', onClick: async () => {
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
  }, {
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

function warehouseDetail(ui, id) {
  const item = catalog.items[id];
  if (!item) return;
  ui.dialog(item.name, (panel) => {
    const amount = quantity(panel.w, id);
    panel.item(id, item.name, item.sources.join(' · ') + ' · ' + typeLabel(item), { marketRate: marketRate(panel.w, id) });
    for (const [label, value] of [
      ['库存', amount],
      ['品质（级）', BigInt(panel.w.quality[id] ?? 1)],
      ['单价', marketUnitPrice(panel.w, id)],
      ['加工保留量', panel.w.reserves[id] ?? 0n],
    ]) {
      panel.text(label);
      panel.fullNumber(value);
    }
    panel.buttons([
      { label: '加工保留量', onClick: () => reservePanel(panel, id) },
      { label: '出售', tone: 'gold', onClick: () => salePanel(panel, id), disabled: amount <= 0n, reason: '仓库里还没有存货' },
    ]);
    panel.buttons([
      { label: '去生产线', onClick: () => showSource(panel, id) },
      { label: '查看生产链', onClick: () => showProductionChain(panel, id) },
    ]);
  });
}

export function hourlyRateLabel(rate, signed = false) {
  const whole = rate / 100n;
  const sign = whole < 0n ? '−' : signed && whole > 0n ? '+' : '';
  return sign + compact(whole < 0n ? -whole : whole, 0, 1000n);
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
  ui.dialog('每小时产出与支出', (panel) => {
    const rows = panel.local.sampledValue ?? [];
    panel.sampleProgress('每 3 秒更新一次');
    if (!rows.length) {
      panel.empty('暂无已安排生产的设施或工位。');
      return;
    }
    panel.scrollList(rows, (row, { id, produced, consumed, net, starved, short }) => {
      const netValue = hourlyRateLabel(net, true);
      const netTone = netValue === '0' ? undefined : net < 0n ? 'danger' : 'green';
      const badges = [];
      if (starved) badges.push({ label: '缺料', tone: 'danger' });
      if (short) badges.push({ label: '不足', tone: 'danger' });
      row.card((cell) => {
        cell.item(id, catalog.items[id].name, undefined,
          { marketRate: marketRate(panel.w, id), ...(badges.length ? { badges } : {}) });
        cell.stats([
          { label: '产出', value: hourlyRateLabel(produced) },
          { label: '支出', value: hourlyRateLabel(consumed) },
          { label: '净变化', value: netValue, tone: netTone },
        ]);
      }, { padding: 8, gap: 8 });
    });
  }, { sample: sampleHourlyProduction, sampleEveryMs: 3000 });
}

function marketRows(ui, rates, showPrice) {
  const changes = Object.entries(rates).filter(([, rate]) => rate !== 0);
  if (!changes.length) {
    ui.empty('暂无品项涨跌', { height: 72 });
    return;
  }
  ui.scrollList(changes, (row, [id, rate], index) => {
    row.row(catalog.items[id].name, showPrice ? compact(marketUnitPrice(ui.w, id)) + ' 金币' : null,
      { compact: true, divider: index < changes.length - 1, icon: id, marketRate: rate });
  });
}

function showMarket(ui) {
  ui.dialog('市场行情', (panel) => {
    if (!marketIsActive(panel.w)) return;
    const { day, sequence, rates } = panel.w.market;
    panel.heading('今日行情 · ' + day);
    marketRows(panel, rates, true);
    const forecast = marketForecast(panel.w);
    if (forecast) {
      panel.heading('明日预测 · ' + forecast.day);
      marketRows(panel, forecast.rates, false);
    }
    if (panel.w.tech.marketManipulation > 0) {
      const remaining = marketResetsRemaining(panel.w);
      panel.row('今日剩余重置', remaining + ' 次');
      panel.button('重置今日行情', () => panel.action('resetMarket', day, sequence), {
        tone: 'gold', disabled: remaining === 0, reason: '今天的重置次数用完了',
      });
    }
  });
}

export function renderWarehouse(ui) {
  const obtained = warehouseEntries(ui.w);
  if (marketIsActive(ui.w)) {
    ui.buttons([
      { label: '查看产出／支出图表', onClick: () => showHourlyProduction(ui) },
      { label: '市场行情', onClick: () => showMarket(ui) },
    ]);
  } else ui.button('查看产出／支出图表', () => showHourlyProduction(ui));
  ui.local.source ??= '全部';
  ui.local.type ??= '全部';
  ui.tabs(typeTabs, ui.local.type, (type) => {
    ui.local.type = type;
    ui.local.scroll = 0;
    ui.refresh();
  }, { sticky: true, style: 'segmented' });
  ui.tabs(sourceTabs, ui.local.source, (source) => {
    ui.local.source = source;
    ui.local.scroll = 0;
    ui.refresh();
  }, { style: 'filter', compact: true });
  const filters = { type: ui.local.type, source: ui.local.source };
  const filtered = filters.type === '全部' && filters.source === '全部' ? obtained : warehouseEntries(ui.w, filters);
  const compactView = Boolean(ui.local.compactWarehouse);
  const setCompact = (value) => {
    ui.local.compactWarehouse = value;
    ui.refresh();
  };
  ui.buttons([
    { label: '批量管理', tone: 'gold', onClick: () => batchSalePanel(ui, filters),
      disabled: !filtered.some(([id]) => quantity(ui.w, id) > 0n), reason: '仓库里还没有存货' },
    { label: '缩小', onClick: () => setCompact(true), disabled: compactView, reason: '已经是缩小视图了' },
    { label: '放大', onClick: () => setCompact(false), disabled: !compactView, reason: '已经是放大视图了' },
  ]);
  if (!filtered.length) {
    if (!obtained.length) {
      ui.image('warehouse-empty-v1', Math.min(ui.width, 120), { center: true });
      ui.text('库存 0', { muted: true, align: 'center' });
      ui.buttons([
        { label: '前往田地', onClick: () => ui.go('庄园', { tab: '田地' }) },
        { label: '前往料坊', onClick: () => ui.go('工坊') },
      ]);
    } else {
      ui.text('库存 0', { muted: true });
    }
    return;
  }
  const tags = orderItemTags(ui.w);
  // Everything a card shows; the virtual list keys each row's measured shape by these values.
  const cards = filtered.map(([id, item]) => ({
    id, item,
    orderBadges: orderTagLabels(tags, id).map((label) => ({ label, tone: 'green' })),
    amount: quantity(ui.w, id),
    quality: compact(ui.w.quality[id] ?? 1n) + ' 级',
    price: compact(marketUnitPrice(ui.w, id)) + ' 金币',
    rate: marketRate(ui.w, id),
  }));
  const cardKey = ({ id, item, orderBadges, amount, quality, price, rate }) => [
    compactView ? 'compact' : 'large', id, item.name, orderBadges.map(({ label }) => label).join('\u0003'),
    String(amount), quality, price, String(rate),
  ].join('\u0004');
  ui.scrollList(cards, (cell, { id, item, orderBadges, amount, quality, price, rate }) => {
    const open = () => warehouseDetail(ui, id);
    const drawActions = (row) => row.buttons([
      { label: '详情', onClick: open },
      { label: '出售', onClick: () => salePanel(ui, id), tone: 'gold', disabled: amount <= 0n, reason: '仓库里还没有存货' },
    ], { style: 'production' });
    if (compactView) {
      cell.card((row) => {
        row.row(item.name, null, { icon: id, marketRate: rate, compact: true });
        if (orderBadges.length) row.badges(orderBadges);
        row.row('库存', amount, { compact: true, noWrap: true });
        row.row('品质', quality, { compact: true, noWrap: true });
        row.row('单价', price, { compact: true, noWrap: true });
      }, { padding: 6, gap: 4, footer: drawActions });
      return;
    }
    cell.card((row) => {
      row.feature(id, (card) => {
        card.heading(item.name, { marketRate: rate });
        if (orderBadges.length) card.badges(orderBadges);
        card.row('库存', amount, { style: 'metric', compact: true, divider: true, noWrap: true });
        card.row('品质', quality, { compact: true });
        card.row('单价', price, { compact: true });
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
    complexity: local.complexity,
  };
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
  const artwork = id === 'PT50' ? 'scene-composite-gift' : id;
  ui.card((header) => {
    header.feature(artwork, (card) => {
      card.heading(item.name);
      if (item.level) {
        card.badges([{ label: productComplexity(item) }, { label: compact(item.level) + ' 级', tone: 'gold' }]);
      } else {
        card.text(typeLabel(item) + ' · ' + item.sources.join(' · '));
      }
      if (item.subject && item.subject !== item.name) {
        const subjectLabel = item.kind === 'C' ? '树种' : '养殖对象';
        card.text(subjectLabel + ' · ' + item.subject);
      }
      card.row('基准单价', compact(item.price), { icon: 'coin', compact: true, divider: true });
      card.row('基础耗时', timeLabel(item.durationMs), { icon: 'clock', compact: true, divider: true });
      card.row('每批产出', compact(item.output) + ' 件', { icon: 'nav-warehouse', compact: true });
    }, { ratio: 0.42, cover: artwork !== id, surface: 'none' });
  }, { padding: 8, gap: 7 });
  const materials = Object.entries(item.inputs);
  if (!materials.length) {
    ui.card((card) => card.row('获取方式', { C: '农田收获', L: '养殖场产出', F: '鱼塘养殖', M: '矿洞开采' }[item.kind]));
  } else {
    const needed = materials.reduce((sum, [, amount]) => sum + BigInt(amount), 0n);
    ui.card((card) => {
      card.heading('配方材料', {
        aside: compact(materials.length) + ' 种 · 共 ' + compact(needed) + ' 件', asideNoWrap: true,
      });
      card.detailRows(materials.map(([key, amount]) => ({
        icon: key, label: catalog.items[key].name, value: compact(amount), onClick: () => openDetail(key),
      })), { variant: 'recipe' });
    }, { padding: 8, gap: 7 });
  }
  const hasChain = materials.length > 0 || entries.some(([, entry]) => entry.inputs[id] != null);
  ui.buttons([
    open
      ? { label: '去生产线', onClick: () => showSource(ui, id) }
      : { label: '查看研发', tone: 'gold', onClick: () => showResearch(ui, id) },
    ...(hasChain ? [{ label: '查看生产链', onClick: () => showProductionChain(ui, id) }] : []),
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
  ui.balance('已解锁', compact(ui.w.unlocked.length) + ' / ' + compact(entries.length), { inline: true });
  showFilters(ui);
  const filtered = entries.filter(([, item]) => matchesFilters(ui.local, item));
  if (ui.local.type === '商品') filtered.sort(([, left], [, right]) => left.level - right.level);
  if (!filtered.length) {
    ui.empty('此类别暂无品项。', { icon: 'menu-catalog' });
    return;
  }
  ui.scrollList(filtered, (cell, [id, item]) => {
    const open = ui.w.unlocked.includes(id);
    cell.tile(id, item.name, () => {
      ui.local.catalogListParent = catalogViewSnapshot(ui.local);
      ui.local.catalogTrail = [];
      ui.local.catalogId = id;
      ui.local.scroll = 0;
      ui.refresh();
    }, { description: open ? undefined : '未解锁' });
  }, { columns: 'auto' });
}

const taskArt = {
  firstHarvest: 'scene-wheat', firstPlot: 'scene-wheat', moreFields: 'scene-wheat',
  firstFlour: 'task-process', firstLivestockProcessing: 'task-process', firstFishProcessing: 'task-process',
  breadRecipe: 'task-product', firstBread: 'task-product', firstMixedProduct: 'task-product',
  milleCrepe: 'task-product', threeSectorGift: 'task-product',
  livestockIntro: 'scene-hen', buildLivestock: 'scene-hen', collectLivestock: 'scene-hen',
  fishIntro: 'scene-fish', buildFish: 'scene-fish', collectFish: 'scene-fish',
  miningIntro: 'mining-tab', buildMine: 'mining-tab', collectMining: 'mining-tab',
  miningUpgrade: 'mining-tab', miningTop: 'mining-tab', miningProduct: 'mining-tab',
  firstOrder: 'menu-orders', firstSale: 'nav-warehouse', farmIncome: 'nav-warehouse',
  recipeCollection: 'nav-research', qualityCollection: 'nav-research', qualityMaster: 'nav-research',
  newFarm: 'sale-retain', itemCollection: 'nav-catalog',
  firstUpgrade: 'scene-wheat', firstSeed: 'nav-research', firstSwitch: 'scene-wheat',
  reserveStock: 'nav-warehouse', addProcessor: 'task-process', addRefinery: 'task-product',
  stationUpgrade: 'task-process',
  recipeTrio: 'nav-research', fieldLevel10: 'scene-wheat', codex20: 'nav-catalog',
  livestockUpgrade: 'scene-hen', fishUpgrade: 'scene-fish', firstTech: 'tech-farm', delegationTech: 'sale-retain',
  collection100: 'nav-catalog', collection200: 'nav-catalog', collection300: 'nav-catalog', collection400: 'nav-catalog',
  quality25: 'nav-research', quality50: 'nav-research', quality200: 'nav-research', quality400: 'nav-research',
  facilityLevel50: 'scene-wheat', facilityLevel100: 'scene-wheat', facilityLevel200: 'scene-wheat',
  facilityLevel400: 'scene-wheat', stationLevel10: 'task-process', stationLevel50: 'task-process',
  stationLevel100: 'task-process', stationLevel200: 'task-process', techLevel25: 'tech-farm',
  techLevel100: 'tech-farm', techLevel300: 'tech-farm', techLevel600: 'tech-farm', techLevel900: 'tech-farm',
  techLevel1200: 'tech-farm', runs5: 'sale-reset', runs20: 'sale-reset', runs50: 'sale-reset', runs100: 'sale-reset',
  livestockTop: 'scene-L10', fishTop: 'scene-F10',
};
const taskTabs = ['未完成', '已完成'];
const featuredGoals = ['buildLivestock', 'collectFish', 'firstLivestockProcessing', 'firstMixedProduct'];
// View-side navigation detail for task buttons: research tab, focused item or tech key, workshop source.
const recipeFocus = (id) => ({ tab: '品种配方', ...(id && { id }) });
const taskFocus = {
  firstHarvest: { id: 'C01' }, firstFlour: { id: 'I01' }, firstBread: { id: 'P01' },
  milleCrepe: { id: 'P150' }, threeSectorGift: { id: 'PT50' }, miningProduct: { id: 'PM14' },
  breadRecipe: recipeFocus('P01'), firstSeed: recipeFocus('C02'), livestockTop: recipeFocus('L10'),
  fishTop: recipeFocus('F10'), miningTop: recipeFocus('M10'), recipeTrio: recipeFocus(), recipeCollection: recipeFocus(),
  ...Object.fromEntries(Object.keys(qualityDrawTaskTargets).map((id) => [id, { tab: '品质' }])),
  ...Object.fromEntries(['firstTech', 'techLevel25', 'techLevel100', 'techLevel300', 'techLevel600', 'techLevel900',
    'techLevel1200'].map((id) => [id, { tab: '经营改良' }])),
  delegationTech: { tab: '经营改良', id: 'delegation' },
  firstLivestockProcessing: { source: '畜牧' }, firstFishProcessing: { source: '水产' },
  firstMiningProcessing: { source: '矿业' },
  firstMixedProduct: { source: '全部' },
};
// Upgrade tasks land on the highest-level slot among these kinds (first wins on a tie).
const allFacilityKinds = ['C', 'L', 'F', 'M'];
const allStationKinds = ['I', 'P'];
const upgradeTaskKinds = {
  firstUpgrade: ['C'], fieldLevel10: ['C'], livestockUpgrade: ['L'], fishUpgrade: ['F'], miningUpgrade: ['M'],
  facilityLevel50: allFacilityKinds, facilityLevel100: allFacilityKinds, facilityLevel200: allFacilityKinds,
  facilityLevel400: allFacilityKinds,
  stationUpgrade: allStationKinds, stationLevel10: allStationKinds, stationLevel50: allStationKinds,
  stationLevel100: allStationKinds, stationLevel200: allStationKinds,
};
const kindPages = { C: '田地', L: '畜牧', F: '鱼塘', M: '矿洞', I: '料坊', P: '工房' };
// Build tasks land on the estate map, which points at its 「建造」 button and this production type.
const buildTaskKinds = {
  firstPlot: 'C', addProcessor: 'I', addRefinery: 'P', livestockIntro: 'L', buildLivestock: 'L',
  fishIntro: 'F', buildFish: 'F', miningIntro: 'M', buildMine: 'M',
};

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
  // A task whose item is still locked lands on the recipe the task manager names (same rule as the banner).
  const research = !goal.done && guideResearchFocus(world, goal.id);
  if (research) return { target: '研究', ...recipeFocus(research.step) };
  if (Object.hasOwn(buildTaskKinds, goal.id)) return { target: '庄园', guideBuild: buildTaskKinds[goal.id] };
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

export function renderTasks(ui) {
  const { guide, active, long } = objectives(ui.w);
  if (ui.local.guideActive === true && !active) ui.local.scroll = 0;
  ui.local.guideActive = active;
  const pendingCapsules = ui.w.pendingTaskCapsules ?? 0n;
  if (pendingCapsules > 0n) {
    ui.titleBar('待领时空胶囊 ' + compact(pendingCapsules), '领取', () => ui.action('claimTaskCapsules'), { compact: true });
  }
  const taskTab = taskTabs.includes(ui.local.tab) ? ui.local.tab : taskTabs[0];
  ui.local.tab = taskTab;
  ui.tabs(taskTabs, taskTab, (next) => {
    if (next === taskTab) return;
    ui.local.tab = next;
    ui.local.scroll = 0;
    ui.refresh();
  }, { keepScroll: true, sticky: true, style: 'segmented' });
  const finished = taskTab === '已完成';
  const longIds = new Set(long.map((goal) => goal.id));
  const stage = active ? guide : [
    ...guide.filter((goal) => goal.branch || !goal.done),
    ...featuredGoals.map((id) => long.find((goal) => goal.id === id)).filter(Boolean),
    ...long.filter((goal) => !featuredGoals.includes(goal.id)),
  ];
  const goals = finished
    ? [...guide, ...long].filter((goal, index, all) =>
      goal.done && all.findIndex((other) => other.id === goal.id) === index)
    : stage.filter((goal) => !goal.done);
  if (!goals.length) {
    ui.empty(finished ? '暂无已完成任务。' : '全部任务已完成。', { icon: 'menu-tasks' });
    return;
  }
  ui.scrollList(goals, (cell, goal) => {
    cell.card((entry) => entry.feature(taskArt[goal.id], (card) => {
      card.heading(goal.name);
      const required = compact(goal.required);
      card.text(goal.condition.replace('{目标}', required));
      // A claimed full-technology card shows no reward amount (docs/ui/pages/tasks.md).
      if (goal.id !== 'techLevel1200' || !goal.rewarded) {
        const rewards = [['coin', goal.rewardCoins], ['research-point', goal.rewardResearchPoints],
          ['time-capsule', goal.rewardCapsules]].filter(([, value]) => value > 0n).map(([icon, value]) => ({ icon, value }));
        if (goal.gate != null && !goal.gateMet) rewards.push({ text: '需累计产值 ' + compact(goal.gate) });
        card.rewards(rewards, { muted: !goal.rewarded });
      }
      const progress = (goal.done ? required : compact(goal.current)) + ' / ' + required;
      // Short of coins for land or for the next level of an upgrade task: the card goes to the warehouse first.
      const earnForLand = !goal.done && (goal.id === 'firstPlot' ? ui.w.coins < facilityOffer(ui.w, 'C').cost
        : guideNeedsCoins(ui.w, goal.id));
      const { target, tab, ...focus } = earnForLand ? { target: '仓库' } : taskDestination(ui.w, goal);
      const destination = focus.guideBuild ? '建造' : target === '庄园' ? (tab === '畜牧' ? '养殖场' : tab ?? target) : target;
      // Main and branch tasks under 「未完成」 explain themselves through the task manager.
      const help = !finished && !goal.done && !longIds.has(goal.id) ? ui.taskHelp?.(goal.id) : undefined;
      card.titleBar(progress, goal.done ? '已完成' : earnForLand ? '前往出货' : '前往' + destination,
        // A starter task's 「前往」 marks the trip so the destination's manager explains the task there.
        () => ui.go(target, { tab, ...focus, ...(!longIds.has(goal.id) && { fromTask: goal.id }) }), {
          compact: true, disabled: goal.done, reason: '这个任务已经完成了', tone: goal.done ? 'plain' : 'gold', help,
        });
    }, { ratio: 0.32 }), { padding: 8, gap: 6 });
  });
}

function saveMessage(error, fallback) {
  return error?.userMessage || fallback;
}

function savedResult(result, fallback) {
  if (result?.ok !== false) return result;
  const error = new Error(fallback);
  error.userMessage = result.message || fallback;
  throw error;
}

async function showExportSave(ui) {
  let file;
  try {
    file = savedResult(await ui.saveAction('exportSave'), '未能导出存档，请重试。');
    if (!file?.text || !file.filename) throw new Error('Missing save export');
  } catch (error) {
    ui.toast(saveMessage(error, '未能导出存档，请重试。'));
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
        method === 'download' ? '未能下载存档，可以尝试复制存档。' : '未能复制存档，可以尝试下载存档。');
      state.message = method === 'download' ? '已交给浏览器下载。' : '存档已复制。';
    } catch (error) {
      state.message = saveMessage(error,
        method === 'download' ? '未能下载存档，可以尝试复制存档。' : '未能复制存档，可以尝试下载存档。');
    } finally {
      state.pending = false;
      panel.refresh();
    }
  };
  ui.dialog('导出存档', (panel) => {
    panel.card((card) => {
      card.row('存档版本', panel.saveManagement.version);
      card.text(file.filename, { muted: true });
    }, { padding: 12, gap: 8 });
    panel.text('下载存档文件，或复制存档以便保存和迁移。');
    if (state.message) panel.text(state.message);
    panel.buttons([
      { label: '下载存档', tone: 'gold', disabled: state.pending, onClick: () => deliver(panel, 'download') },
      { label: '复制存档', disabled: state.pending, onClick: () => deliver(panel, 'copyText') },
    ], { style: 'production' });
  }, { onClose: () => !state.pending });
}

const saveImportFailureColor = 0xa03221;

async function replaceSave(panel, state, operation, candidate) {
  if (state.pending) return;
  state.pending = true;
  if (operation === 'importSave') state.failed = false;
  state.message = operation === 'importSave' ? '正在导入存档，请稍候…' : '正在清除存档，请稍候…';
  panel.local.scroll = 0;
  panel.refresh();
  let succeeded = false;
  const fallback = operation === 'importSave'
    ? '未能导入存档，当前经营记录已保留。'
    : '未能清除存档，当前经营记录已保留。';
  try {
    const result = await panel.saveAction(operation, ...(candidate ? [candidate] : []));
    succeeded = Boolean(result?.ok);
    if (!succeeded) {
      if (operation === 'importSave') state.failed = true;
      state.message = result?.message || fallback;
    }
    else panel.toast(result.message || (operation === 'importSave' ? '存档已导入' : '存档已清除，新庄园已准备好'));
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
  ui.dialog('确认导入存档', (panel) => {
    const summary = candidate.summary;
    panel.text(state.message || '存档读取成功，请核对摘要后确认导入。',
      { color: state.failed ? saveImportFailureColor : undefined });
    panel.text('导入后，将用此存档替换当前全部经营记录。');
    panel.card((card) => {
      card.row('源存档版本', candidate.version);
      card.row('金币', summary.coins, { compact: true, icon: 'coin' });
      card.row('高级研发点', summary.researchPoints, { compact: true });
      card.row('设施总数（含矿洞）', compact(summary.facilities));
      card.row('已研发品项', compact(summary.unlocked));
      card.row('已出售庄园', compact(summary.completedRuns) + ' 次');
    }, { padding: 12, gap: 8 });
    panel.text('不会补算存档导出后的离线收获。', { muted: true });
    panel.buttons([
      { label: '取消', disabled: state.pending, onClick: () => panel.close() },
      {
        label: '确认导入', tone: 'gold', disabled: state.pending,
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
    showMessage('正在核对存档版本与数据…');
    try {
      const candidate = ui.saveManagement.inspectSave(text);
      if (!candidate?.summary || !candidate.version) throw new Error('Missing import summary');
      state.pending = false;
      state.message = '存档读取成功，请核对确认面板中的摘要。';
      confirmImportSave(ui, candidate);
    } catch (error) {
      state.pending = false;
      showMessage(saveMessage(error, '无法读取这份存档，请确认文件完整，且存档格式与环境匹配。'), true);
    }
  };
  const receive = async (panel, method, ...args) => {
    if (state.pending || !panel?.isActive()) return;
    state.pending = true;
    state.failed = false;
    state.message = method === 'captureImport' ? '正在选择并读取存档文件…'
      : method === 'readClipboard' ? '正在读取剪贴板…' : '正在读取存档文件…';
    panel.local.scroll = 0;
    let text;
    let failed = false;
    try {
      text = savedResult(await panel.saveAction(method, ...args), '未能读取存档，请使用粘贴或拖入文件。');
    } catch (error) {
      failed = true;
      state.failed = true;
      state.message = saveMessage(error, '未能读取存档，请使用粘贴或拖入文件。');
    } finally {
      state.pending = false;
      if (panel.isActive()) panel.refresh();
    }
    if (state.closed || !panel.isActive()) return;
    if (typeof text === 'string') inspect(text);
    else if (text === null) showMessage('未能取得存档文件：可能已取消选择，或受隐私模式／权限限制。请在此面板粘贴存档文本，或拖入 JSON 存档文件。', true);
    else if (!failed) {
      showMessage('没有读取到存档内容，请重新选择文件，或在此面板粘贴存档文本／拖入 JSON 存档文件。', true);
    } else showMessage(state.message, true);
  };
  ui.dialog('导入存档', (panel) => {
    state.panel = panel;
    state.closed = false;
    panel.text(state.message || '请选择存档文件，读取后将显示确认摘要。',
      { color: state.failed ? saveImportFailureColor : undefined });
    panel.row('当前版本', panel.saveManagement.version);
    panel.text('请选择与当前游戏格式和环境匹配的存档。');
    panel.text('也可以在此页面粘贴存档文本，或拖入一个 JSON 存档文件。', { muted: true });
    panel.text('读取后会先显示存档摘要，确认后才替换当前记录。');
    panel.buttons([
      { label: '选择文件', tone: 'gold', disabled: state.pending, onClick: () => receive(panel, 'captureImport') },
      { label: '读取剪贴板', disabled: state.pending, onClick: () => receive(panel, 'readClipboard') },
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
  ui.dialog('确认清除存档', (panel) => {
    if (state.message) panel.text(state.message);
    panel.text('清除后将从新庄园重新开始。');
    panel.card((card) => {
      card.titleBar('全部重新开始');
      card.detailRows([
        { icon: 'coin', label: '金币、库存和全部设施' },
        { icon: 'nav-research', label: '品种、配方、品质和永久科技' },
        { icon: 'task-product', label: '任务进度、经营记录和出售庄园次数' },
      ], { variant: 'pill' });
    }, { padding: 12, gap: 8 });
    panel.text('需要保留进度时，请先导出存档。');
    panel.buttons([
      { label: '取消', disabled: state.pending, onClick: () => panel.close() },
      {
        label: '确认清除', tone: 'danger', disabled: state.pending,
        onClick: () => replaceSave(panel, state, 'clearSave'),
      },
    ], { style: 'production' });
  }, { onClose: () => !state.pending });
}

export function renderSettings(ui) {
  const settings = ui.w.settings;
  ui.image('settings-banner', 96);
  ui.section('声音', 'settings-sound', (card) => {
    const preview = ui.local.volumePreview ??= {};
    const lastAudible = ui.local.lastAudible ??= {};
    const channels = [
      ['music', '音乐', 'settings-music', 70],
      ['sound', '音效', 'settings-sound', 75],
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
      card.row(label, value + '%', { icon, compact: true });
      card.split((left) => {
        left.slider(value, (next) => {
          preview[key] = next;
          ui.refresh();
        }, { onCommit: save });
      }, (right) => {
        right.settingToggle('静音', value === 0, () => save(value === 0 ? lastAudible[key] ?? fallbackVolume : 0));
      }, { ratio: 0.65, divider: key === 'music' });
    }
  });
  ui.section('存档管理', 'nav-warehouse', (card) => {
    card.buttons([
      { label: '导出存档', onClick: () => showExportSave(ui) },
      { label: '导入存档', onClick: () => showImportSave(ui) },
    ], { style: 'production' });
    card.button('清除存档', () => showClearSave(ui), { tone: 'danger' });
  });
}

function farmDetails(ui, offer) {
  const multiplier = Math.floor(offer.multiplierBasisPoints / 10000);
  const decimal = String(offer.multiplierBasisPoints % 10000).padStart(4, '0').replace(/0+$/, '');
  const multiplierLabel = compact(multiplier) + (decimal ? '.' + decimal : '') + ' 倍';
  const details = [
    { icon: 'coin', label: '本轮生产总值', value: compact(offer.productionValue) },
    { icon: 'nav-workshop', label: '后续生产评估倍率', value: multiplierLabel },
  ];
  for (const { icon, label, value } of details) {
    ui.card((card) => card.row(label, value, { icon, style: 'metric', compact: true, divider: false }),
      { padding: 8, gap: 6 });
  }
  ui.balance('预计获得高级研发点', offer.reward, { variant: 'centered' });
  const newRun = [{ label: '2 块空田、基础 ' + compact(startingCoins) + ' 金币' }];
  if (offer.completedRuns === 0 && !ui.w.taskRewards?.includes('newFarm') &&
    (ui.w.lifetimeProductionValue ?? 0n) >= taskProductionGates.newFarm) {
    newRun.push({ label: '首次经营交接另奖 ' + compact(taskCoinRewards.newFarm) + ' 金币（仅一次）' });
  }
  const changes = [
    ['保留', [{ label: '已研发品项、品质、普通研发点、经营改良、任务进度' }]],
    ['清空', [
      { label: '田地、养殖场、鱼塘、矿洞' },
      { label: '库存、金币' },
    ]],
    ['料坊与工房重置', [
      { label: '重置为料坊位、工房位各 1 个' },
      { label: '原配方、优先生产和未完成批次清空' },
    ]],
    ['新一轮', newRun],
  ];
  for (const [title, rows] of changes) {
    ui.card((card) => {
      card.titleBar(title);
      card.detailRows(rows, { variant: 'pill' });
    }, { padding: 8, gap: 6 });
  }
}

// The sale stays gray until the guide main line is done; tapping it floats the reason.
const guideLockReason = '完成新手任务后可出售';

export function renderFarmSale(ui) {
  const saleOffer = farmSaleOffer(ui.w);
  farmDetails(ui, saleOffer);
  ui.button('出售庄园', () => {
    const state = { pending: false, revised: false };
    ui.dialog('确认出售庄园', (panel) => {
      const offer = farmSaleOffer(panel.w);
      farmDetails(panel, offer);
      if (!offer.reward) panel.text('本次出售可获得 0 点高级研发点。');
      if (state.revised) panel.text('经营记录或预计点数已变化，请重新确认。');
      panel.buttons([
        { label: '继续经营', onClick: () => panel.close(), disabled: state.pending },
        {
          label: '确认出售', tone: 'gold', disabled: state.pending || offer.guideLocked === true,
          ...(offer.guideLocked === true && { reason: guideLockReason }),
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
  }, { tone: 'gold', style: 'primary',
    ...(saleOffer.guideLocked === true && { disabled: true, reason: guideLockReason }) });
}
