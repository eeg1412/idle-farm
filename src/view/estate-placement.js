import {
  estateFootprint, estateGhosts, expansionOffer, ghostBatchOffer, ghostRebuildOffer, houseBuildOffer, houseUpgradeOffer,
  populationPerHouseLevel, productionBuildOffer,
} from '../game/estate-grid.js';
import { compact } from './numbers.js';
import {
  buildIconKeys, decorKinds, estateGridIcon, estatePlaceholderColor, estateTypeName, productionNames, productionTypes,
} from './estate-grid-view.js';

const number = (value) => typeof value === 'bigint' ? compact(value) : String(value ?? '');

// A button item for ui.buttons: the delivered icon alone, or its short text label until then.
function iconItem(key, label, onClick, options = {}) {
  const icon = estateGridIcon(key);
  return { label, onClick, ...(icon ? { iconOnly: icon } : {}), ...options };
}

function costItem(key, label, cost, onClick, options = {}) {
  return iconItem(key, label, onClick, cost === undefined ? options : { midIcon: 'coin', midText: number(cost), ...options });
}

// A new item waiting for 「确定」, centered on the given cell. Decor and roads collect several cells.
export function newPlacement(type, cell, side) {
  const [w, h] = estateFootprint(type);
  const x = Math.max(0, Math.min(side - w, cell.x - Math.floor((w - 1) / 2)));
  const y = Math.max(0, Math.min(side - h, cell.y - Math.floor((h - 1) / 2)));
  const placement = { mode: 'new', type, x, y, dir: 0, base: { x, y, dir: 0 } };
  if (decorKinds.includes(type)) placement.cells = [[x, y]];
  return placement;
}

// Title and price shown in the placement bar. Moves, decor and roads are free.
export function placementSummary(world, placement) {
  if (placement.mode === 'move') return { title: placement.label ?? estateTypeName(placement.type, placement.level) };
  if (productionTypes.includes(placement.type)) {
    const offer = productionBuildOffer(world, placement.type);
    return { title: productionNames[placement.type], cost: offer?.cost, offer };
  }
  if (placement.type === 'house') {
    const offer = houseBuildOffer(world);
    return { title: estateTypeName('house', 1), cost: offer?.cost, offer };
  }
  return { title: estateTypeName(placement.type) };
}

export const buildTabs = [
  { id: 'production', label: '生产', icon: 'grid-tab-production' },
  { id: 'house', label: '住房', icon: 'grid-tab-house' },
  { id: 'decor', label: '装饰', icon: 'grid-tab-decor' },
  { id: 'expand', label: '扩张', icon: 'grid-expand' },
  { id: 'ghost', label: '虚影', icon: 'grid-ghost' },
];

// The build dialog body: the tab row at the top of the scrolling content, then a card grid for the
// tab's entries. Only the expansion page's confirm reaches the dialog's fixed footer (trailing
// buttons are captured there). `start(type)` closes the dialog and drops the item at the map center.
export function drawBuildMenu(ui, { tab = 'production', highlight, setTab, start, expand, rebuildAll, cancelAll }) {
  const world = ui.w;
  ui.tabRow(buildTabs.map(({ id, label, icon }) =>
    iconItem(icon, label, () => setTab(id), { tone: id === tab ? 'green' : 'plain' })));
  const card = (type, label, extra) => ({
    key: type, label, icon: estateGridIcon(buildIconKeys[type]), swatch: estatePlaceholderColor(type), highlight: type === highlight,
    onClick: () => start(type), ...extra,
  });
  if (tab === 'production') {
    ui.estateCards(productionTypes.flatMap((type) => {
      const offer = productionBuildOffer(world, type);
      if (!offer) return [];
      const reason = !offer.populationOk ? '人口不足' : offer.atLimit ? '已达上限' : !offer.affordable ? '金币不足' : '';
      return [card(type, productionNames[type], { cost: offer.atLimit ? undefined : offer.cost, note: '人口 1', reason })];
    }));
  } else if (tab === 'house') {
    const offer = houseBuildOffer(world);
    if (offer) {
      ui.estateCards([card('house', '住房', {
        cost: offer.cost, note: `+${populationPerHouseLevel} 人口`, reason: offer.affordable ? '' : '金币不足',
      })]);
    }
  } else if (tab === 'decor') {
    ui.estateCards(decorKinds.map((kind) => card(kind, estateTypeName(kind))));
  } else if (tab === 'expand') {
    const offer = expansionOffer(world);
    if (offer) {
      if (offer.atMax) {
        ui.row('地图', `${offer.side}×${offer.side}`);
        ui.text('已达上限', { muted: true });
      } else {
        ui.row('地图', `${offer.side}×${offer.side} → ${offer.nextSide}×${offer.nextSide}`);
        // The confirm is the page's main action and goes to the fixed footer.
        ui.buttons([costItem('grid-expand', '扩张', offer.cost, expand, {
          tone: 'gold', disabled: !offer.affordable, reason: '金币不足',
        })]);
      }
    }
  } else if (tab === 'ghost') {
    const types = [...new Set(estateGhosts(world).map((ghost) => ghost.type))];
    let shown = 0;
    for (const type of types) {
      const offer = ghostBatchOffer(world, type);
      if (!offer?.count) continue;
      shown += 1;
      ui.row(`${estateTypeName(type)} ×${offer.count}`, offer.rebuildable ? `${number(offer.cost)} 金币` : '');
      ui.buttons([
        iconItem('grid-ghost-rebuild-all', '全部重建', () => rebuildAll(type), {
          disabled: !offer.rebuildable, reason: type === 'house' ? '金币不足' : '金币或人口不足',
        }),
        iconItem('grid-ghost-cancel-all', '全部取消', () => cancelAll(type)),
      ]);
      // Keeps each group's buttons in the content; trailing buttons would move to the footer.
      ui.space(4);
    }
    if (!shown) ui.text('暂无虚影', { muted: true });
  }
}

// The house card: level, population and the upgrade.
export function drawHouseCard(ui, index, { upgrade }) {
  const house = ui.w.housing?.houses?.[index];
  if (!house) return;
  ui.row('等级', `${house.level}级`);
  ui.row('人口', String(4 * house.level));
  const offer = houseUpgradeOffer(ui.w, index);
  if (!offer) return;
  if (offer.atMax) ui.text('已满级', { muted: true });
  else {
    ui.buttons([costItem('grid-house-upgrade', '升级住房', offer.cost, () => upgrade(index), {
      disabled: !offer.affordable, reason: '金币不足',
    })]);
  }
}

// The ghost card: rebuild at the current price or remove the ghost.
export function drawGhostCard(ui, index, { rebuild, cancel }) {
  const ghost = estateGhosts(ui.w).find((candidate) => candidate.index === index);
  if (!ghost) return;
  ui.row('类型', estateTypeName(ghost.type));
  const offer = ghostRebuildOffer(ui.w, index);
  const reason = !offer ? '' : offer.placeable === false ? '位置已被占用' : offer.atLimit ? '已达上限'
    : offer.populationOk === false ? '人口不足' : offer.affordable === false ? '金币不足' : '';
  ui.buttons([
    costItem('grid-ghost-rebuild', '重建', offer?.cost, () => rebuild(index), { disabled: !offer || Boolean(reason), reason }),
    iconItem('grid-ghost-cancel', '取消虚影', () => cancel(index)),
  ]);
}
