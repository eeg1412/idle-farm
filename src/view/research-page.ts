import { catalog } from '../game/world.ts';
import { techDefinitions, techEffectAt, techOffer } from '../game/advancement.ts';
import { nextUnlockChanceBasisPoints, qualityDrawCost, qualityDrawOffer } from '../game/quality.ts';
import { hoursLabel } from './management-pages.ts';
import { compact } from './numbers.ts';
import { t } from '../i18n/index.ts';
import { itemName, itemSubject, sourceLabel, techEffectLabel, techName, techUnitLabel } from '../i18n/game-text.ts';
import { pageLabel } from '../i18n/nav-text.ts';

// Internal tab and filter values; each is shown through its label function.
// 品质 is the research (draw) tab and 品种配方 the recipe atlas; the keys stay for routes and saved links.
const recipeTab = '品种配方';
const qualityTab = '品质';
const techTab = '经营改良';
const tabs = [qualityTab, recipeTab, techTab];
const sources = ['全部', '农业', '畜牧', '水产', '矿业'];
const kinds = ['all', 'raw', 'intermediate', 'product'];
const techSources = ['全部', '通用', ...sources.slice(1), '料坊', '工房', '市场', '行脚商', '订单', '商业'];
// Keep the finder in tree order, preserving definition order within each group.
const groupedTechDefinitions = techSources.slice(1).flatMap((source) =>
  techDefinitions.filter((definition) => definition.source === source));

const kindLabel = (kind) => t('research.kind.' + kind);
const levelText = (level) => t('research.common.level', { level });
const sourceList = (item) => item.sources.map(sourceLabel).join(' · ');

// Tabs keep internal values as keys and show each value's label.
function labeledTabs(ui, values, labelOf, selected, onSelect, options) {
  ui.tabs(values.map((key) => ({ key, label: labelOf(key) })), selected, onSelect, options);
}
const catalogItems = Object.entries(catalog.items);
const recipeResearch = Object.entries(catalog.research);
const techByKey = Object.fromEntries(techDefinitions.map((definition) => [definition.key, definition]));
// Stable icon IDs shared by the tree, finder, details and canvas asset registry.
export const techArt = {
  recipeDiscount: 'tech-recipe-discount',
  appraisal: 'tech-appraisal',
  delegation: 'tech-delegation',
  cropBuy: 'tech-crop-buy',
  cropUpgrade: 'tech-crop-upgrade',
  cropYield: 'tech-crop-yield',
  cropProcessing: 'tech-crop-processing',
  cropCycle: 'tech-crop-cycle',
  cropRefining: 'tech-crop-refining',
  cropLines: 'tech-crop-lines',
  livestockBuy: 'tech-livestock-buy',
  livestockUpgrade: 'tech-livestock-upgrade',
  livestockYield: 'tech-livestock-yield',
  livestockProcessing: 'tech-livestock-processing',
  livestockCycle: 'tech-livestock-cycle',
  livestockRefining: 'tech-livestock-refining',
  livestockLines: 'tech-livestock-lines',
  fishBuy: 'tech-fish-buy',
  fishUpgrade: 'tech-fish-upgrade',
  fishYield: 'tech-fish-yield',
  fishProcessing: 'tech-fish-processing',
  fishCycle: 'tech-fish-cycle',
  fishRefining: 'tech-fish-refining',
  fishLines: 'tech-fish-lines',
  miningLines: 'tech-mining-lines',
  processorSpeed: 'tech-processor-speed',
  processorLines: 'tech-processor-lines',
  refinerySpeed: 'tech-refinery-speed',
  refineryLines: 'tech-refinery-lines',
  miningBuy: 'mining-buy', miningUpgrade: 'mining-upgrade', miningYield: 'mining-yield',
  miningProcessing: 'mining-processing',
  miningCycle: 'mining-cycle', miningRefining: 'mining-refining',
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
  commerceMarkup: 'tech-commerce-markup',
  commerceMarketingDiscount: 'tech-commerce-marketing-discount',
  commerceStorageDiscount: 'tech-commerce-storage-discount',
};
// Technologies whose effect label comes from research.techEffects.<key>.
const techEffectKeys = new Set([
  'recipeDiscount', 'appraisal', 'processorSpeed', 'refinerySpeed', 'delegation', 'basicResearchRate',
  'cropBuy', 'cropUpgrade', 'cropYield', 'cropProcessing', 'cropCycle', 'cropRefining',
  'livestockBuy', 'livestockUpgrade', 'livestockYield', 'livestockProcessing',
  'livestockCycle', 'livestockRefining',
  'fishBuy', 'fishUpgrade', 'fishYield', 'fishProcessing', 'fishCycle', 'fishRefining',
  'miningBuy', 'miningUpgrade', 'miningYield', 'miningProcessing', 'miningCycle', 'miningRefining',
  'marketForecast', 'marketManipulation', 'marketPromotion', 'premiumSales',
  'merchantRestock', 'merchantBargaining', 'orderExpansion', 'orderNegotiation', 'orderPremium',
  'commerceMarkup', 'commerceMarketingDiscount', 'commerceStorageDiscount',
]);

function itemKind(item) {
  if (item.kind.startsWith('P')) return 'product';
  if (item.kind.startsWith('I')) return 'intermediate';
  return 'raw';
}

function researchName(id) {
  return itemSubject(id) ?? itemName(id);
}

// Livestock recipes show the live animal selection art; every other recipe shows its item icon.
function researchIcon(id) {
  return catalog.items[id]?.kind === 'L' ? 'livestock-' + id : id;
}

function techIcon(definition) {
  return techArt[definition.key];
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

// The recipe atlas shows unlocked recipes only, so every node it draws carries the unlocked status.
function atlasNode(id, requires) {
  return { id, label: researchName(id), icon: researchIcon(id), requires,
    status: t('research.status.done'), tone: 'done' };
}

// Unlocked direct prerequisites and unlocked direct dependents of `id`.
function unlockedLinks(w, id) {
  const unlocked = new Set(w.unlocked);
  return {
    before: (catalog.research[id]?.requires ?? []).filter((key) => unlocked.has(key)),
    after: (researchDependents.get(id) ?? []).filter((key) => unlocked.has(key)),
  };
}

function hasResearchLinks(w, id) {
  const { before, after } = unlockedLinks(w, id);
  return Boolean(before.length || after.length);
}

// The recipe with its unlocked direct prerequisites and the unlocked recipes that directly require it.
// Only links to the recipe itself are kept.
function researchNeighborhood(w, target) {
  const { before, after } = unlockedLinks(w, target);
  return [...before.map((key) => atlasNode(key, [])), atlasNode(target, before),
    ...after.map((key) => atlasNode(key, [target]))];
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
    // Back first steps through earlier middle recipes; close (×) and a map tap that replaces the
    // dialog close it at once.
    canStepBack: () => Boolean(panel?.local.researchCenters?.length),
    onClose: ({ replace = false }: any = {}) => {
      if (replace) return true;
      const previous = panel?.local.researchCenters;
      if (!previous?.length) return true;
      center(previous.pop());
      return false;
    },
  });
}

// Preview of an unlocked recipe: recipes are unlocked by research draws, so the detail has no unlock action
// and no status badge.
function researchDetails(ui, id) {
  const item = catalog.items[id];
  const node = catalog.research[id];
  ui.feature(researchIcon(id), (content) => {
    content.heading(researchName(id), { size: 30 });
  }, { ratio: 0.42, surface: 'none', align: 'center', style: 'research' });

  ui.detailRows([
    { label: t('research.recipe.unlocks'), value: itemName(id), icon: id, iconBeforeValue: true },
    { label: t('research.recipe.quality'), value: t('research.recipe.qualityLevel', { level: compact(ui.w.quality[id] ?? 1n) }) },
    { label: t(itemKind(item) === 'raw' ? 'research.recipe.baseCycle' : 'research.recipe.baseDuration'), value: duration(item.durationMs) },
  ], { variant: 'label' });
  if (node?.requires.length) {
    ui.heading(t('research.common.prerequisites'));
    // Prerequisites of an unlocked recipe are unlocked too; a locked one (older save) is listed without a link.
    const prerequisites = node.requires.map((key) => ({
      label: researchName(key), icon: researchIcon(key),
      onClick: ui.w.unlocked.includes(key) ? () => showResearch(ui, key) : undefined,
    }));
    ui.detailRows(prerequisites, { variant: 'stack' });
  }

  if (ui.w.unlocked.includes(id)) ui.button(t('research.recipe.viewSource'), () => ui.go('图鉴', { id }));
  if (hasResearchLinks(ui.w, id)) ui.button(t('research.recipe.viewTree'), () => showResearchTree(ui, id));
}

export function showResearch(ui, id) {
  ui.dialog(researchName(id), (dialog) => researchDetails(dialog, id));
}

// New recipes first, in draw order, revealed with a gold burst (unlockReveal); then the quality gains.
// A section without entries is left out.
function showQualityDrawResults(ui, result) {
  ui.dialog(t('research.quality.resultTitle'), (dialog) => {
    dialog.row(t('research.quality.drawn'), t('research.quality.times', { count: compact(result.count) }));
    const unlocked = result.unlocked ?? [];
    if (unlocked.length) {
      dialog.heading(t('research.quality.unlockedHeading'), { size: 17 });
      // Kept on the dialog so a refresh continues the reveal instead of replaying it.
      const startedAt = dialog.local.unlockRevealAt ??= performance.now();
      // Tapping a new recipe's card opens its recipe detail above this dialog; closing the detail returns here.
      dialog.unlockReveal(unlocked.map((id) => ({
        icon: researchIcon(id), label: researchName(id), value: t('research.status.done'),
        onClick: () => showResearch(dialog, id),
      })), { startedAt });
    }
    const gains = Object.entries(result.gains ?? {}).sort(([a], [b]) => a.localeCompare(b));
    if (gains.length) {
      dialog.heading(t('research.quality.gainsHeading'), { size: 17 });
      dialog.scrollList(gains, (row, [id, gain]) => {
        row.row(itemName(id), t('research.quality.gain', { gain: compact(gain) }), { icon: id });
      });
    }
  });
}

// Basis points (1/10000) as a percentage without trailing zeros, such as 10% or 10.2%.
function chancePercent(basisPoints) {
  return `${Number((Number(basisPoints) / 100).toFixed(2))}%`;
}

function renderQuality(ui) {
  ui.balance(t('research.common.basicPoints'), ui.w.basicResearchPoints, { variant: 'efficiency', icon: 'research-point-basic' });
  const single = qualityDrawOffer(ui.w, 'single');
  const all = qualityDrawOffer(ui.w, 'all');
  const chance = nextUnlockChanceBasisPoints(ui.w);
  if (chance !== null) {
    const help = chance === 10_000 ? ui.pageHelp?.('fixedUnlock', 'research') : undefined;
    ui.row(t('research.quality.unlockChance'), chancePercent(chance), help ? { help, helpAfterValue: true } : undefined);
  }
  const drawReason = t(ui.w.basicResearchPoints < qualityDrawCost ? 'research.reason.basicPointsShort' : 'research.reason.nothingResearched');
  ui.buttons([
    { label: t('research.quality.drawOne'), tone: 'gold', disabled: !single.affordable, reason: drawReason, onClick: () => submit(single),
      ...(single.affordable && { guide: 'research.drawOne' }) },
    { label: t('research.quality.drawAll', { count: compact(all.count) }), disabled: !all.affordable, reason: drawReason, onClick: () => submit(all) },
  ], { style: 'production', size: 'large' });

  async function submit(offer) {
    const result = await ui.action('drawQuality', offer.mode, offer);
    if (result) showQualityDrawResults(ui, result);
  }
  // A kind or source filter change places the quality list heading directly below the sticky tabs.
  if (ui.local.qualityAnchor) {
    ui.scrollAnchor();
    delete ui.local.qualityAnchor;
  }
  ui.heading(t('research.quality.heading'));
  renderQualityGrid(ui);
}

// Unlocked items as a choice grid under the warehouse's kind tabs and source filter. Cells show the item
// (livestock as its product name and icon) with its quality level; a cell opens that recipe's detail.
function renderQualityGrid(ui) {
  const local = ui.local;
  const kind = kinds.includes(local.qualityKind) ? local.qualityKind : kinds[0];
  const source = sources.includes(local.qualitySource) ? local.qualitySource : sources[0];
  const select = (key, value) => {
    local[key] = value;
    local.qualityAnchor = true;
    local.indexKeyboard = 0;
    ui.refresh();
  };
  labeledTabs(ui, kinds, kindLabel, kind, (value) => select('qualityKind', value), { keepScroll: true, sticky: true, style: 'segmented' });
  labeledTabs(ui, sources, sourceLabel, source, (value) => select('qualitySource', value),
    { keepScroll: true, style: 'filter', compact: true });
  const unlocked = new Set(ui.w.unlocked);
  const items = catalogItems.filter(([id, item]) => unlocked.has(id) &&
    (kind === kinds[0] || itemKind(item) === kind) &&
    (source === sources[0] || item.sources.includes(source)))
    .map(([id]) => ({
      id, icon: id, label: itemName(id),
      duration: t('research.quality.level', { level: compact(ui.w.quality[id] ?? 1n) }),
    }));
  if (!items.length) {
    ui.empty(t('research.quality.empty'));
    return;
  }
  ui.choiceGrid(items, (item) => showResearch(ui, item.id));
}

// Shared by the effect row and the level table; the table writes multipliers as `×{value}`.
function formatTechEffect(key, { effectKey, unit }, value, { table = false } = {}) {
  if (unit === 'minutes') return hoursLabel(value * 60);
  // The unlock chance moves in 0.2% steps; rounding keeps binary fractions out of the label.
  if (effectKey === 'unlockChance') return `${Number(Number(value).toFixed(2))}%`;
  if (key === 'marketForecast') return t(value ? 'research.tech.viewable' : 'research.tech.locked');
  if (key === 'basicResearchRate') return `${value}%`;
  const shown = key === 'premiumSales' || key === 'merchantBargaining' || key === 'commerceMarkup'
    ? value.toFixed(2) : value;
  if (table && unit === 'multiplier') return t('research.tech.multiplierShort', { value: shown });
  return unit === 'percent' ? `${shown}%` : `${shown} ${techUnitLabel(unit)}`;
}

function techEffect(offer, key) {
  const { effectKey, current, next } = offer.effect;
  const format = (value) => formatTechEffect(key, offer.effect, value);
  const from = format(current);
  const label = techEffectKeys.has(key) ? t('research.techEffects.' + key) : techEffectLabel(effectKey);
  return { label, value: offer.maxed ? from : { from, to: format(next) } };
}

function techRequirements(ui, requires) {
  const rows = [];
  for (const { tech, level, item, kind } of requires) {
    const value = t('research.common.unmet');
    if (tech) {
      const prerequisite = techByKey[tech];
      rows.push({
        label: t('research.tech.prerequisite', { name: techName(tech), level }),
        icon: techIcon(prerequisite), value,
        onClick: () => showTech(ui, prerequisite),
      });
    } else if (item) {
      rows.push({
        label: t('research.tech.researched', { name: researchName(item) }),
        icon: researchIcon(item), value,
      });
    } else if (kind) {
      rows.push({ label: t('research.tech.unlock' + kind), value });
    }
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
  techRequirements(ui, offer.requires);
  if (offer.maxed) {
    ui.row(t('research.common.advancedPoints'), compact(ui.w.researchPoints));
    techLevelTable(ui, definition, offer);
    return;
  }
  ui.materialTable([{ id: 'research-point', label: t('research.common.advancedPoints'), owned: ui.w.researchPoints, needed: offer.cost }],
    { style: 'research' });
  // Drawn before the upgrade button: the dialog pins trailing buttons as its fixed footer, so the
  // table ends the scrolling content and the button keeps its footer place.
  techLevelTable(ui, definition, offer);
  techUpgradeButton(ui, definition, state, offer);
}

// Every level 1..max with its own cost and the cumulative effect at that level.
function techLevelTable(ui, definition, offer) {
  const rows = definition.costs.slice(0, offer.maxLevel).map((cost, index) => {
    const level = index + 1;
    const effect = techEffectAt(definition.key, level);
    return {
      level: levelText(compact(level)),
      cost: compact(cost),
      effect: formatTechEffect(definition.key, effect, effect.value, { table: true }),
      state: level <= offer.level ? 'owned' : level === offer.level + 1 ? 'next' : 'normal',
    };
  });
  ui.levelTable(rows, {
    headings: [t('research.tech.tableLevel'), t('research.tech.tableCost'), t('research.tech.tableEffect')],
    icon: 'research-point',
  });
}

function techUpgradeButton(ui, definition, state, offer) {
  const missingKind = offer.requires.find(({ kind }) => kind)?.kind;
  const reasonKey = missingKind ? 'research.tech.unlock' + missingKind
    : !offer.eligible ? 'research.reason.techLocked' : 'research.reason.advancedPointsShort';
  ui.buttons([
    {
      label: t(state.pending ? 'research.common.upgrading' : 'research.common.confirmUpgrade'), tone: 'gold', guide: 'confirm.tech',
      disabled: state.pending || !offer.eligible || !offer.affordable,
      reason: state.pending ? undefined : t(reasonKey),
      onClick: async () => {
        if (state.pending || !ui.isActive()) return;
        const current = techOffer(ui.currentWorld(), definition.key);
        if (!current?.eligible || !current.affordable || current.level !== offer.level || current.cost !== offer.cost ||
          current.key !== offer.key || current.completedRuns !== offer.completedRuns || current.nextLevel !== offer.nextLevel) {
          ui.refresh();
          return;
        }
        state.pending = true;
        ui.refresh();
        try {
          await ui.action('upgradeTech', definition.key, offer);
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
  ui.dialog(() => techName(definition.key), (dialog) => techDetails(dialog, definition, state));
}

// Recipe atlas nodes: unlocked recipes only, in catalog order. The tree lays out this subset afresh
// (atlasLayout layers by prerequisites present in the list), so locked recipes leave no gaps.
function researchNodes(w) {
  const unlocked = new Set(w.unlocked);
  return catalogItems.filter(([id]) => unlocked.has(id))
    .map(([id]) => atlasNode(id, catalog.research[id]?.requires ?? []));
}

function techNodes(w) {
  return groupedTechDefinitions.map((definition) => {
    const { key, prerequisite, source } = definition;
    const offer = techOffer(w, key);
    const showLimit = definition.lineKind || definition.stationSpeed;
    const level = showLimit ? `${compact(offer.level)}/${compact(offer.maxLevel)}` : compact(offer.level);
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

// The recipe finder lists the atlas nodes, which are unlocked recipes only; readyOnly applies to technologies.
export function showNodeFinder(ui, active, readyOnly, onFocus, productionNodes?) {
  const efficiency = active === techTab;
  ui.dialog(t('research.finder.title'), (dialog) => {
    const nodes = productionNodes ?? (efficiency ? techNodes(dialog.w) : researchNodes(dialog.w));
    const local = dialog.local;
    const source = local.source ?? sources[0];
    const kind = local.kind ?? kinds[0];
    const select = (key, value) => {
      local[key] = value;
      local.indexKeyboard = 0;
      local.scroll = 0;
      dialog.refresh();
    };
    labeledTabs(dialog, efficiency ? techSources : sources, sourceLabel, source,
      (value) => select('source', value), { style: 'filter', compact: !efficiency });
    if (!efficiency) labeledTabs(dialog, kinds, kindLabel, kind, (value) => select('kind', value), { style: 'filter' });
    const matches = nodes.filter((node) => {
      const { id } = node;
      if (efficiency && readyOnly && node.tone !== 'ready') return false;
      if (efficiency) return source === sources[0] || techByKey[id].source === source;
      const item = catalog.items[id];
      const matchesSource = source === sources[0] || item.sources.includes(source);
      return matchesSource && (kind === kinds[0] || itemKind(item) === kind);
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
  // The recipe atlas is a preview with no action of its own, so it never carries the indicator.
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
  // Only an unlocked recipe links into the atlas; a locked item opens the research tab without a detail.
  const linked = id && Object.hasOwn(catalog.items, id) && ui.w.unlocked.includes(id);
  // The research tab opens by default; a link to an unlocked recipe without a tab opens the recipe atlas.
  const requested = tabs.includes(local.tab) ? local.tab : linked ? recipeTab : qualityTab;
  const active = linked && requested === techTab ? recipeTab
    : !linked && requested === recipeTab && id && Object.hasOwn(catalog.items, id) ? qualityTab : requested;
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
  }, { keepScroll: true, sticky: true, style: 'segmented', indicatorTabs: readyTabs,
    // Guide marks on the research (品质) and 经营改良 tabs while they are not the selected tab.
    guides: {
      ...(active !== qualityTab && { [qualityTab]: 'research.tab.research' }),
      ...(active !== techTab && { [techTab]: 'research.tab.tech' }),
    } });
  const efficiency = active === techTab;
  const quality = active === qualityTab;
  if (quality) {
    renderQuality(ui);
    return;
  }
  if (efficiency) ui.balance(t('research.common.advancedPoints'), ui.w.researchPoints, { variant: 'efficiency', icon: 'research-point' });
  const panels = local.researchPanels ?? (local.researchPanels = {});
  const panel = panels[active] ?? (panels[active] = { all: {}, ready: {} });
  // The 可升级 filter belongs to the technology tree; the recipe atlas already shows unlocked recipes only.
  if (!efficiency) panel.readyOnly = false;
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
  const shown = panel.readyOnly ? nodes.filter(({ tone }) => tone === 'ready') : nodes;
  ui.tree({
    // Technology nodes carry the guide mark `tech.<key>`; the finder rows built from the same nodes do not.
    nodes: efficiency ? shown.map((node) => ({ ...node, guide: 'tech.' + node.id })) : shown,
    view: viewport(), readyOnly: panel.readyOnly,
    groups: efficiency ? techSources.slice(1) : undefined,
    groupLabel: efficiency ? sourceLabel : undefined,
    onSelect: select, onFind: () => showNodeFinder(ui, active, panel.readyOnly, find),
    onToggleStatus: efficiency ? () => {
      panel.readyOnly = !panel.readyOnly;
      ui.refresh();
    } : undefined,
  });
}
