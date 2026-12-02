import { catalog } from '../game/world.js';
import { researchOffer, techDefinitions, techOffer, unitPrice } from '../game/advancement.js';
import { orderResearchPoints } from '../game/orders.js';
import { qualityDrawCost, qualityDrawOffer } from '../game/quality.js';
import { hoursLabel } from './management-pages.js';
import { compact } from './numbers.js';
import { t } from '../i18n/index.js';
import { itemName, itemSubject, sourceLabel, techEffectLabel, techName, techUnitLabel } from '../i18n/game-text.js';
import { pageLabel } from '../i18n/nav-text.js';

// Names the coin shortfall; falls back to the plain message when cost or coins are unusable.
const coinShortfall = (cost, coins) =>
  typeof cost === 'bigint' && typeof coins === 'bigint' && cost > coins
    ? t('research.reason.coinsMissing', { amount: compact(cost - coins) }) : t('research.reason.coinsShort');

// Internal tab and filter values; each is shown through its label function.
const recipeTab = '品种配方';
const qualityTab = '品质';
const techTab = '经营改良';
const tabs = [recipeTab, qualityTab, techTab];
const sources = ['全部', '农业', '畜牧', '水产', '矿业'];
const kinds = ['all', 'raw', 'intermediate', 'product'];
const techSources = ['全部', '通用', ...sources.slice(1), '市场', '行脚商', '订单'];
const statusFilters = ['all', 'done', 'ready'];
// Crop uses include new recipes made with previously available ingredients.
const cropUseRanges = {
  textile: [['C', 51, 52], ['C', 57, 61], ['I', 101, 102], ['I', 109, 117],
    ['P', 151, 152], ['P', 155, 155], ['P', 161, 169]],
  herb: [['C', 53, 54], ['C', 62, 65], ['I', 103, 104], ['I', 118, 122],
    ['P', 153, 154], ['P', 170, 175]],
  brew: [['C', 55, 56], ['C', 66, 68], ['I', 105, 108], ['I', 123, 127],
    ['P', 156, 160], ['P', 176, 180]],
};
const cropUses = ['all', ...Object.keys(cropUseRanges)];

const kindLabel = (kind) => t('research.kind.' + kind);
const cropUseLabel = (use) => t('research.cropUse.' + use);
const statusFilterLabel = (status) => t('research.statusFilter.' + status);
const levelText = (level) => t('research.common.level', { level });
const sourceList = (item) => item.sources.map(sourceLabel).join(' · ');

// Tabs keep internal values as keys and show each value's label.
function labeledTabs(ui, values, labelOf, selected, onSelect, options) {
  ui.tabs(values.map((key) => ({ key, label: labelOf(key) })), selected, onSelect, options);
}
const catalogItems = Object.entries(catalog.items);
const recipeResearch = Object.entries(catalog.research);
const techByKey = Object.fromEntries(techDefinitions.map((definition) => [definition.key, definition]));
const livestockArt = {
  L01: 'facility-hen',
  L02: 'facility-buffalo',
  L03: 'facility-mallard',
  L04: 'facility-goat',
  L05: 'facility-goose',
  L06: 'facility-pig',
  L07: 'facility-rabbit',
  L08: 'livestock-L08',
  L09: 'facility-muscovy',
  L10: 'facility-cattle',
};
const techSourceArt = {
  通用: 'nav-research',
  农业: 'tech-farm',
  畜牧: 'tech-livestock',
  水产: 'tech-water',
  矿业: 'mining-tab',
};
const techArt = {
  miningBuy: 'mining-buy', miningUpgrade: 'mining-upgrade', miningYield: 'mining-yield',
  miningResearch: 'mining-research', miningProcessing: 'mining-processing',
  miningCycle: 'mining-cycle', miningRefining: 'mining-refining',
  appraisal: 'sale-retain',
  delegation: 'clock',
  workshopSpeed: 'tech-workshop',
  fishBuy: 'facility-fish',
  fishUpgrade: 'facility-empty-pond',
  basicResearchRate: 'tech-basic-research-rate',
  marketManipulation: 'tech-market-manipulation',
  marketForecast: 'tech-market-forecast',
  marketPromotion: 'tech-market-promotion',
  premiumSales: 'tech-premium-sales',
  merchantRestock: 'tech-merchant-restock',
  merchantBargaining: 'tech-merchant-bargaining',
  orderExpansion: 'tech-order-expansion',
  orderNegotiation: 'tech-order-negotiation',
  orderPremium: 'tech-order-premium',
};
// Technologies whose effect label comes from research.techEffects.<key>.
const techEffectKeys = new Set([
  'recipeDiscount', 'appraisal', 'workshopSpeed', 'delegation', 'basicResearchRate',
  'cropBuy', 'cropUpgrade', 'cropYield', 'cropResearch', 'cropProcessing', 'cropCycle', 'cropRefining',
  'livestockBuy', 'livestockUpgrade', 'livestockYield', 'livestockResearch', 'livestockProcessing',
  'livestockCycle', 'livestockRefining',
  'fishBuy', 'fishUpgrade', 'fishYield', 'fishResearch', 'fishProcessing', 'fishCycle', 'fishRefining',
  'miningBuy', 'miningUpgrade', 'miningYield', 'miningResearch', 'miningProcessing', 'miningCycle', 'miningRefining',
  'marketForecast', 'marketManipulation', 'marketPromotion', 'premiumSales',
  'merchantRestock', 'merchantBargaining', 'orderExpansion', 'orderNegotiation', 'orderPremium',
]);

function itemKind(item) {
  if (item.kind.startsWith('P')) return 'product';
  if (item.kind.startsWith('I')) return 'intermediate';
  return 'raw';
}

function researchName(id) {
  return itemSubject(id) ?? itemName(id);
}

function researchIcon(id) {
  return livestockArt[id] ?? id;
}

function techIcon(definition) {
  return techArt[definition.key] ?? techSourceArt[definition.source];
}

function duration(milliseconds) {
  const deciseconds = Math.ceil(milliseconds / 100);
  if (deciseconds >= 36000) return hoursLabel(deciseconds / 10);
  const minutes = Math.floor(deciseconds / 600);
  const seconds = (deciseconds % 600) / 10;
  if (!minutes) return t('research.time.seconds', { s: seconds });
  return seconds ? t('research.time.minutesSeconds', { m: compact(minutes), s: seconds })
    : t('research.time.minutes', { m: compact(minutes) });
}

// Recipes that list each recipe as a direct research prerequisite.
const researchDependents = new Map();
for (const [id, node] of recipeResearch) {
  for (const key of node.requires) {
    if (!researchDependents.has(key)) researchDependents.set(key, []);
    researchDependents.get(key).push(id);
  }
}

function hasResearchLinks(id) {
  return Boolean(catalog.research[id]?.requires.length || researchDependents.has(id));
}

// The recipe with its direct prerequisites and the recipes that directly require it.
// Only links to the recipe itself are kept; status uses each recipe's full prerequisites.
function researchNeighborhood(w, target) {
  const unlocked = new Set(w.unlocked);
  const node = (id, requires) => {
    const own = catalog.research[id]?.requires ?? [];
    const offer = own.every((key) => unlocked.has(key)) ? researchOffer(w, id, unlocked) : null;
    return { id, label: researchName(id), icon: researchIcon(id), requires,
      ...researchStatus(w, id, offer, unlocked) };
  };
  const before = catalog.research[target]?.requires ?? [];
  return [...before.map((key) => node(key, [])), node(target, before),
    ...(researchDependents.get(target) ?? []).map((key) => node(key, [target]))];
}

function showResearchTree(ui, id) {
  let panel;
  // Moves the dialog to another middle recipe without a new dialog or history entry.
  const center = (next) => {
    const local = panel.local;
    local.title = researchName(next);
    local.researchCenter = next;
    local.researchTree = { focus: next };
    panel.refresh();
  };
  ui.dialog(researchName(id), (dialog) => {
    panel = dialog;
    const local = dialog.local;
    const current = local.researchCenter ??= id;
    const previous = local.researchCenters ??= [];
    const view = local.researchTree ??= { focus: current };
    dialog.tree({
      nodes: researchNeighborhood(dialog.w, current), production: true, neighborhood: true, current, view,
      onSelect: (next) => {
        if (next === current) {
          showResearch(dialog, next);
          return;
        }
        previous.push(current);
        center(next);
      },
    });
  }, {
    // Closing first steps back through earlier middle recipes.
    onClose: () => {
      const previous = panel?.local.researchCenters;
      if (!previous?.length) return true;
      center(previous.pop());
      return false;
    },
  });
}

function researchStatus(w, id, offer, unlocked = null) {
  if (unlocked ? unlocked.has(id) : w.unlocked.includes(id)) return { status: t('research.status.done'), tone: 'done' };
  if (offer?.eligible && offer.affordable) return { status: t('research.status.ready'), tone: 'ready' };
  if (offer?.eligible) return { status: t('research.status.poor'), tone: 'locked' };
  return { status: t('research.status.locked'), tone: 'locked' };
}

function researchDetails(ui, id) {
  const item = catalog.items[id];
  const price = unitPrice(ui.w, id);
  const node = catalog.research[id];
  const offer = researchOffer(ui.w, id);
  const { status, tone } = researchStatus(ui.w, id, offer);
  ui.feature(researchIcon(id), (content) => {
    content.heading(researchName(id), { size: 30 });
    content.badges([{ label: status, tone: tone === 'ready' ? 'gold' : tone === 'done' ? 'green' : 'plain' }],
      { style: 'production' });
  }, { ratio: 0.42, surface: 'none', align: 'center', style: 'research' });

  ui.detailRows([
    { label: t('research.recipe.unlocks'), value: itemName(id), icon: id },
    { label: t('research.recipe.unitPrice'), value: compact(price) },
    { label: t('research.recipe.batchTotal'), value: compact(price * BigInt(item.output)) },
    { label: t(itemKind(item) === 'raw' ? 'research.recipe.baseCycle' : 'research.recipe.baseDuration'), value: duration(item.durationMs) },
  ], { variant: 'label' });
  if (node?.requires.length) {
    ui.heading(t('research.common.prerequisites'));
    const prerequisites = node.requires.map((key) => ({
      label: researchName(key), icon: researchIcon(key),
      value: t(ui.w.unlocked.includes(key) ? 'research.status.done' : 'research.status.notDone'),
      onClick: () => showResearch(ui, key),
    }));
    ui.detailRows(prerequisites, { variant: 'stack' });
  }

  const showTree = () => {
    if (hasResearchLinks(id)) ui.button(t('research.recipe.viewTree'), () => showResearchTree(ui, id));
  };
  if (!offer) {
    if (ui.w.unlocked.includes(id)) ui.button(t('research.recipe.viewSource'), () => ui.go('图鉴', { id }));
    showTree();
    return;
  }

  ui.materialTable([{ id: 'coin', label: t('research.common.coin'), owned: ui.w.coins, needed: offer.coins }], { style: 'research' });
  ui.buttons([
    {
      label: t('research.recipe.research'), tone: 'gold', disabled: !offer.eligible || !offer.affordable,
      reason: !offer.eligible ? t('research.reason.researchLocked') : coinShortfall(offer.coins, ui.w.coins),
      onClick: async () => {
        if (await ui.action('research', id)) ui.close();
      },
    },
  ], { style: 'production' });
  showTree();
}

export function showResearch(ui, id) {
  ui.dialog(researchName(id), (dialog) => researchDetails(dialog, id));
}

function showQualityDrawResults(ui, result) {
  ui.dialog(t('research.quality.resultTitle'), (dialog) => {
    dialog.row(t('research.quality.drawn'), t('research.quality.times', { count: compact(result.count) }));
    dialog.scrollList(Object.entries(result.gains).sort(([a], [b]) => a.localeCompare(b)), (row, [id, gain]) => {
      row.row(itemName(id), t('research.quality.gain', { gain: compact(gain) }), { icon: id });
    });
  });
}

function renderQuality(ui) {
  ui.balance(t('research.common.basicPoints'), ui.w.basicResearchPoints, { variant: 'efficiency', icon: 'research-point-basic' });
  const points = (type) => compact(orderResearchPoints(ui.w, type));
  ui.text(t('research.quality.note', {
    normal: points('normal'), high: points('high'), challenge: points('challenge'), cost: compact(qualityDrawCost),
  }), { muted: true });
  const single = qualityDrawOffer(ui.w, 'single');
  const all = qualityDrawOffer(ui.w, 'all');
  const drawReason = t(ui.w.basicResearchPoints < qualityDrawCost ? 'research.reason.basicPointsShort' : 'research.reason.nothingResearched');
  ui.buttons([
    { label: t('research.quality.drawOne'), tone: 'gold', disabled: !single.affordable, reason: drawReason, onClick: () => submit(single) },
    { label: t('research.quality.drawAll', { count: compact(all.count) }), disabled: !all.affordable, reason: drawReason, onClick: () => submit(all) },
  ], { style: 'production', size: 'large' });

  async function submit(offer) {
    const result = await ui.action('drawQuality', offer.mode, offer);
    if (result) showQualityDrawResults(ui, result);
  }
  const unlocked = new Set(ui.w.unlocked);
  ui.heading(t('research.quality.heading'));
  ui.indexRows(catalogItems.filter(([id]) => unlocked.has(id)).map(([id]) => ({
    icon: id, label: itemName(id), status: t('research.quality.level', { level: compact(ui.w.quality[id] ?? 1n) }),
  })));
}

function techEffect(offer, key) {
  const { effectKey, current, next, unit } = offer.effect;
  const unitText = techUnitLabel(unit);
  const format = (value) => {
    if (unit === 'minutes') return hoursLabel(value * 60);
    if (key === 'marketForecast') return t(value ? 'research.tech.viewable' : 'research.tech.locked');
    if (key === 'basicResearchRate') return `${value}%`;
    if (key === 'premiumSales' || key === 'merchantBargaining') return `${value.toFixed(2)} ${unitText}`;
    return unit === 'percent' ? `${value}%` : `${value} ${unitText}`;
  };
  const from = format(current);
  const label = techEffectKeys.has(key) ? t('research.techEffects.' + key) : techEffectLabel(effectKey);
  return { label, value: offer.maxed ? from : { from, to: format(next) } };
}

function techRequirements(ui, definition) {
  const rows = [];
  if (definition.prerequisite && (ui.w.tech[definition.prerequisite] ?? 0) < definition.prerequisiteLevel) {
    const prerequisite = techByKey[definition.prerequisite];
    rows.push({
      label: t('research.tech.prerequisite', { name: techName(prerequisite.key), level: definition.prerequisiteLevel }),
      icon: techIcon(prerequisite),
      value: t('research.common.unmet'),
      onClick: () => showTech(ui, prerequisite),
    });
  }
  if (definition.item && !ui.w.unlocked.includes(definition.item)) {
    rows.push({
      label: t('research.tech.researched', { name: researchName(definition.item) }),
      icon: researchIcon(definition.item),
      value: t('research.common.unmet'),
      onClick: () => showResearch(ui, definition.item),
    });
  }
  if (!rows.length) return;
  ui.heading(t('research.common.prerequisites'));
  ui.detailRows(rows, { variant: 'stack' });
}

function techDetails(ui, definition, state) {
  const offer = techOffer(ui.w, definition.key);
  if (!offer) return;
  ui.feature(techIcon(definition), (content) => {
    content.heading(techName(definition.key), { size: 30 });
    const level = offer.maxed ? { label: t('research.tech.maxed', { level: offer.maxLevel }) }
      : { from: levelText(compact(offer.level)), to: levelText(compact(offer.level + 1)) };
    content.badges([level], { style: 'production' });
  }, {
    ratio: 0.42,
    surface: definition.source === '水产' ? 'water' : undefined,
    align: 'center',
    style: 'research',
  });
  ui.detailRows([techEffect(offer, definition.key)], { variant: 'stack' });
  techRequirements(ui, definition);
  if (offer.maxed) {
    ui.row(t('research.common.advancedPoints'), compact(ui.w.researchPoints));
    return;
  }
  ui.materialTable([{ id: 'research-point', label: t('research.common.advancedPoints'), owned: ui.w.researchPoints, needed: offer.cost }],
    { style: 'research' });
  ui.buttons([
    {
      label: t(state.pending ? 'research.common.upgrading' : 'research.common.confirmUpgrade'), tone: 'gold',
      disabled: state.pending || !offer.eligible || !offer.affordable,
      reason: state.pending ? undefined : t(!offer.eligible ? 'research.reason.techLocked' : 'research.reason.advancedPointsShort'),
      onClick: async () => {
        if (state.pending || !ui.isActive()) return;
        const current = techOffer(ui.currentWorld(), definition.key);
        if (!current?.eligible || !current.affordable || current.maxed || current.level !== offer.level || current.cost !== offer.cost) {
          ui.refresh();
          return;
        }
        state.pending = true;
        ui.refresh();
        try {
          await ui.action('upgradeTech', definition.key);
        } finally {
          state.pending = false;
          if (ui.isActive()) ui.refresh();
        }
      },
    },
  ], { style: 'production' });
}

function showTech(ui, definition) {
  const state = { pending: false };
  ui.dialog(techName(definition.key), (dialog) => techDetails(dialog, definition, state));
}

function researchNodes(w) {
  const unlocked = new Set(w.unlocked);
  return catalogItems.map(([id]) => {
    const requires = catalog.research[id]?.requires ?? [];
    const offer = requires.every((key) => unlocked.has(key)) ? researchOffer(w, id, unlocked) : null;
    return { id, label: researchName(id), icon: researchIcon(id), requires,
      ...researchStatus(w, id, offer, unlocked) };
  });
}

// The item and every recipe it transitively requires, with research status.
export function researchPathNodes(w, target) {
  const unlocked = new Set(w.unlocked);
  const nodes = new Map();
  (function visit(id) {
    if (nodes.has(id)) return;
    const requires = catalog.research[id]?.requires ?? [];
    const offer = requires.every((key) => unlocked.has(key)) ? researchOffer(w, id, unlocked) : null;
    nodes.set(id, { id, label: researchName(id), icon: researchIcon(id), requires,
      ...researchStatus(w, id, offer, unlocked) });
    requires.forEach(visit);
  })(target);
  return [...nodes.values()];
}

function techNodes(w) {
  return techDefinitions.map((definition) => {
    const { key, prerequisite, source } = definition;
    const offer = techOffer(w, key);
    const level = compact(offer.level);
    let statusKey = 'research.tech.statusShort';
    let tone = 'locked';
    if (offer.maxed) {
      statusKey = 'research.tech.statusMaxed';
      tone = 'done';
    } else if (!offer.eligible) {
      statusKey = 'research.tech.statusLocked';
    } else if (offer.affordable) {
      statusKey = 'research.tech.statusReady';
      tone = 'ready';
    }
    const status = t(statusKey, { level });
    return {
      id: key, label: techName(key), icon: techIcon(definition), status, tone, group: source,
      requires: prerequisite ? [prerequisite] : [],
    };
  });
}

export function showNodeFinder(ui, active, readyOnly, onFocus, productionNodes) {
  const efficiency = active === techTab;
  const recipes = active === recipeTab;
  ui.dialog(t('research.finder.title'), (dialog) => {
    const nodes = productionNodes ?? (efficiency ? techNodes(dialog.w) : researchNodes(dialog.w));
    const local = dialog.local;
    const source = local.source ?? sources[0];
    const kind = local.kind ?? kinds[0];
    const status = local.status ?? statusFilters[0];
    const cropUse = local.cropUse ?? cropUses[0];
    const showCropUses = !efficiency && (source === sources[0] || source === '农业');
    const cropRanges = showCropUses ? cropUseRanges[cropUse] : undefined;
    const select = (key, value) => {
      local[key] = value;
      local.indexKeyboard = 0;
      local.scroll = 0;
      dialog.refresh();
    };
    labeledTabs(dialog, efficiency ? techSources : sources, sourceLabel, source,
      (value) => select('source', value), { style: 'filter', compact: true });
    if (showCropUses) labeledTabs(dialog, cropUses, cropUseLabel, cropUse, (value) => select('cropUse', value), { style: 'filter' });
    if (!efficiency) labeledTabs(dialog, kinds, kindLabel, kind, (value) => select('kind', value), { style: 'filter' });
    if (recipes && !readyOnly) labeledTabs(dialog, statusFilters, statusFilterLabel, status,
      (value) => select('status', value), { style: 'filter' });
    const matches = nodes.filter((node) => {
      const { id } = node;
      if (readyOnly && node.tone !== 'ready') return false;
      // Recipe status tones: done is 已研发 and ready is 可研发.
      if (!readyOnly && recipes && status !== statusFilters[0] && node.tone !== status) return false;
      if (efficiency) return source === sources[0] || techByKey[id].source === source;
      const item = catalog.items[id];
      const matchesSource = source === sources[0] || item.sources.includes(source);
      const rank = Number(id.slice(1));
      const matchesUse = !cropRanges || cropRanges.some(([prefix, first, last]) =>
        item.kind === prefix && rank >= first && rank <= last);
      return matchesSource && matchesUse && (kind === kinds[0] || itemKind(item) === kind);
    });
    if (!matches.length) dialog.empty(t('research.finder.empty'));
    dialog.indexRows(matches, (node) => {
      onFocus(node);
      dialog.close();
    });
  });
}

export function researchReadyTabs(world) {
  const readyTabs = new Set();
  const unlocked = new Set(world.unlocked);
  if (recipeResearch.some(([id, node]) => {
    if (unlocked.has(id) || !node.requires.every((required) => unlocked.has(required))) return false;
    const offer = researchOffer(world, id, unlocked);
    return offer?.eligible && offer.affordable;
  })) readyTabs.add(recipeTab);

  if (qualityDrawOffer(world).affordable) readyTabs.add(qualityTab);

  if (techDefinitions.some(({ key }) => {
    const offer = techOffer(world, key);
    return offer?.eligible && offer.affordable;
  })) readyTabs.add(techTab);
  return readyTabs;
}

export function renderResearch(ui, readyTabs = researchReadyTabs(ui.w)) {
  const local = ui.local;
  const { id, openResearchItem } = local;
  const linked = id && Object.hasOwn(catalog.items, id);
  const requested = tabs.includes(local.tab) ? local.tab : recipeTab;
  const active = linked && (requested === techTab ||
    (requested === qualityTab && !ui.w.unlocked.includes(id))) ? recipeTab : requested;
  local.tab = active;
  local.activeResearchTab = active;
  if (linked) local.linkedResearchItem = id;
  delete local.id;
  delete local.openResearchItem;

  labeledTabs(ui, tabs, pageLabel, active, (tab) => {
    if (tab === active) return;
    local.tab = tab;
    delete local.linkedResearchItem;
    ui.refresh();
  }, { keepScroll: true, sticky: true, style: 'segmented', indicatorTabs: readyTabs });
  const efficiency = active === techTab;
  const quality = active === qualityTab;
  if (quality) {
    renderQuality(ui);
    return;
  }
  if (efficiency) ui.balance(t('research.common.advancedPoints'), ui.w.researchPoints, { variant: 'efficiency', icon: 'research-point' });
  const panels = local.researchPanels ?? (local.researchPanels = {});
  const panel = panels[active] ?? (panels[active] = { all: {}, ready: {} });
  const nodes = efficiency ? techNodes(ui.w) : researchNodes(ui.w);
  const select = (key) => efficiency ? showTech(ui, techByKey[key]) : showResearch(ui, key);
  const viewport = () => panel.readyOnly ? panel.ready : panel.all;
  const focus = (node) => {
    if (panel.readyOnly && node.tone !== 'ready') panel.readyOnly = false;
    viewport().focus = node.id;
  };
  if (linked && openResearchItem) {
    focus(nodes.find((node) => node.id === id));
    select(id);
  }
  // A technology key on the efficiency tab (task navigation) focuses that node and opens it once.
  if (efficiency && openResearchItem && id && Object.hasOwn(techByKey, id)) {
    focus(nodes.find((node) => node.id === id));
    select(id);
  }
  // A recipe picked in the finder opens its detail once the finder has closed back to this page.
  const found = local.foundResearchItem;
  delete local.foundResearchItem;
  if (!efficiency && found && Object.hasOwn(catalog.items, found)) select(found);
  const find = efficiency ? focus : (node) => { local.foundResearchItem = node.id; };
  ui.tree({
    nodes: panel.readyOnly ? nodes.filter(({ tone }) => tone === 'ready') : nodes,
    view: viewport(), readyOnly: panel.readyOnly,
    groups: efficiency ? techSources.slice(1) : undefined,
    groupLabel: efficiency ? sourceLabel : undefined,
    onSelect: select, onFind: () => showNodeFinder(ui, active, panel.readyOnly, find),
    onToggleStatus: () => {
      panel.readyOnly = !panel.readyOnly;
      ui.refresh();
    },
  });
}
