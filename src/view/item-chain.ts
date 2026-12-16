import { catalog } from '../game/world.ts';
import { compact } from './numbers.ts';
import { t } from '../i18n/index.ts';
import { itemName, sourceLabel } from '../i18n/game-text.ts';

const sourceList = (item) => item.sources.map(sourceLabel).join(' · ');
const pieces = (amount) => t('production.chain.pieces', { amount: compact(amount) });

// Upstream: the item's full material chain. Downstream: items made directly from it.
// Items outside `unlocked` draw their icon as a silhouette.
function chainNodes(id, needs, unlocked) {
  const nodes = new Map();
  const node = (key, requires) => {
    const item = catalog.items[key];
    const need = needs?.get(key);
    return { id: key, icon: key, silhouette: !unlocked.has(key), label: itemName(key), requires,
      status: need != null ? t('production.chain.need', { amount: compact(need) }) : sourceList(item),
      tone: key === id ? 'done' : 'neutral' };
  };
  (function visit(key) {
    if (nodes.has(key)) return;
    const requires = Object.keys(catalog.items[key].inputs ?? {});
    nodes.set(key, node(key, requires));
    requires.forEach(visit);
  })(id);
  for (const [key, item] of Object.entries(catalog.items)) {
    if (!nodes.has(key) && Object.hasOwn(item.inputs ?? {}, id)) nodes.set(key, node(key, [id]));
  }
  return [...nodes.values()];
}

// Full chain: every upstream material plus every item made directly or indirectly from it.
function fullChainNodes(id, unlocked) {
  const keys = new Set<any>();
  (function visit(key) {
    if (keys.has(key)) return;
    keys.add(key);
    Object.keys(catalog.items[key].inputs ?? {}).forEach(visit);
  })(id);
  const downstream = new Set([id]);
  for (let grown = true; grown;) {
    grown = false;
    for (const [key, item] of Object.entries(catalog.items)) {
      if (downstream.has(key) || !Object.keys(item.inputs ?? {}).some((input) => downstream.has(input))) continue;
      downstream.add(key);
      keys.add(key);
      grown = true;
    }
  }
  return [...keys].map((key) => {
    const item = catalog.items[key];
    return { id: key, icon: key, silhouette: !unlocked.has(key), label: itemName(key),
      requires: Object.keys(item.inputs ?? {}).filter((input) => keys.has(input)),
      status: sourceList(item), tone: key === id ? 'done' : 'neutral' };
  });
}

export function showProductionChain(ui, id) {
  const item = catalog.items[id];
  ui.dialog(itemName(id), (panel) => {
    const unlocked = new Set(panel.w.unlocked);
    panel.item(id, itemName(id), sourceList(item), { silhouette: !unlocked.has(id) });
    panel.row(t('production.chain.stock'), pieces(panel.w.inventory[id] ?? 0n), { compact: true });
    panel.heading(t('production.chain.heading'), { size: 17 });
    const view = panel.local.productionChain ??= {};
    panel.tree({
      nodes: fullChainNodes(id, unlocked), production: true, view,
      onSelect: (next) => { if (next !== id) showProductionChain(panel, next); },
    });
  });
}

// Item detail dialog shared by every page; `needs` adds the order's required units
// while `isCurrent(world)` reports the order as still active.
export function showItemDetail(ui, id, { needs, isCurrent }: any = {}) {
  const item = catalog.items[id];
  ui.dialog(itemName(id), (panel) => {
    const orderNeeds = needs && (!isCurrent || isCurrent(panel.w)) ? needs : undefined;
    const unlocked = new Set(panel.w.unlocked);
    panel.item(id, itemName(id), sourceList(item), { silhouette: !unlocked.has(id) });
    const need = orderNeeds?.get(id);
    if (need != null) panel.row(t('production.chain.orderNeed'), pieces(need), { compact: true });
    panel.row(t('production.chain.stock'), pieces(panel.w.inventory[id] ?? 0n), { compact: true });
    const nodes = chainNodes(id, orderNeeds, unlocked);
    if (nodes.length < 2) return;
    panel.heading(t('production.chain.heading'), { size: 17 });
    const view = panel.local.itemChain ??= {};
    panel.tree({
      nodes, production: true, view,
      onSelect: (next) => { if (next !== id) showItemDetail(panel, next, { needs: orderNeeds, isCurrent }); },
    });
  });
}
