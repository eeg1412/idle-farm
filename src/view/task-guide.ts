import { catalog } from '../game/world.js';
import { activeGuideTask } from '../game/objectives.js';
import { techDefinitions, techOffer } from '../game/advancement.js';

// Deep-button guide chains for starter and branch tasks (docs/ui/pages/tasks.md#前往演出).
// A chain lists guide marks from the final button back to the shallowest step; the view lights
// the first mark that is on screen. Marks are the frozen keys the pages put on their controls.

const isMixedProduct = (item) => item?.kind.startsWith('P') && item.sources.length >= 2;
const itemIds = Object.keys(catalog.items);

// Production tasks: [facility or station kind, fixed target or predicate over catalog items].
const productionTasks = {
  firstHarvest: ['C', 'C01'], firstFlour: ['I', 'I01'], firstBread: ['P', 'P01'],
  collectLivestock: ['L', (item) => item.kind === 'L'],
  collectFish: ['F', (item) => item.kind === 'F'],
  collectMining: ['M', (item) => item.kind === 'M'],
  firstLivestockProcessing: ['I', (item) => item.kind === 'IL'],
  firstFishProcessing: ['I', (item) => item.kind === 'IF'],
  firstMiningProcessing: ['I', (item) => item.kind === 'IM'],
  firstMixedProduct: ['P', isMixedProduct],
};
const purchaseTasks = {
  firstPlot: 'C', livestockIntro: 'L', buildLivestock: 'L', fishIntro: 'F', buildFish: 'F',
  miningIntro: 'M', buildMine: 'M', addProcessor: 'I', addRefinery: 'P',
};
// Upgrade tasks land on the highest-level slot among these kinds (as the task card's 「前往」).
const upgradeTasks = {
  firstUpgrade: ['C'], fieldLevel10: ['C'], livestockUpgrade: ['L'], fishUpgrade: ['F'], miningUpgrade: ['M'],
  stationUpgrade: ['I', 'P'],
};
const pageKinds = { 田地: 'C', 畜牧: 'L', 鱼塘: 'F', 矿洞: 'M', 料坊: 'I', 工房: 'P' };
// Tasks whose own destination is the warehouse; any other task there came by 「前往出货」.
const warehouseTasks = new Set(['reserveStock', 'firstSale']);
// Tasks whose own destination is the research page; any other task there waits for a draw.
const researchTasks = new Set(['firstTech', 'delegationTech']);

const slotsOf = (world, kind) => world.facilities[kind] ?? world.stations[kind] ?? [];

function highestSlot(world, kinds) {
  let best = null;
  for (const kind of kinds) {
    slotsOf(world, kind).forEach((slot, index) => {
      const level = BigInt(slot.level ?? '1');
      if (!best || level > best.level) best = { kind, index, level };
    });
  }
  return best;
}

function productionChain(world, kind, target, focus) {
  if (!target || !world.unlocked.includes(target)) return null;
  const slots = slotsOf(world, kind);
  // Without a slot of this kind the first step is buying one.
  if (!slots.length) return ['confirm.purchase', 'purchase.' + kind];
  if (slots.some((slot) => slot.recipe === target)) return null;
  let index = slots.findIndex((slot) => !slot.recipe);
  if (index < 0) index = Number.isInteger(focus?.slot) && slots[focus.slot] ? focus.slot : 0;
  const slot = 'slot.' + kind + '.' + index;
  return ['choice.' + target, slot + '.assign', slot + '.switch', slot + '.open'];
}

function firstSwitchChain(world) {
  const target = itemIds.find((id) => id !== 'C01' && catalog.items[id].kind === 'C' && world.unlocked.includes(id));
  if (!target) return null;
  const slots = slotsOf(world, 'C');
  const planted = slots.findIndex((slot) => slot.recipe === 'C01');
  if (planted >= 0) return ['choice.' + target, 'slot.C.' + planted + '.switch', 'slot.C.' + planted + '.open'];
  const empty = slots.findIndex((slot) => !slot.recipe);
  if (empty >= 0) return ['choice.' + target, 'slot.C.' + empty + '.assign', 'slot.C.' + empty + '.open'];
  return null;
}

function upgradeChain(world, kinds, focus) {
  let kind = pageKinds[focus?.tab];
  let index = focus?.slot;
  if (!kinds.includes(kind) || !Number.isInteger(index) || !slotsOf(world, kind)[index]) {
    const best = highestSlot(world, kinds);
    if (!best) return null;
    ({ kind, index } = best);
  }
  const slot = 'slot.' + kind + '.' + index;
  return ['confirm.upgrade', slot + '.upgrade', slot + '.open'];
}

// The guide chain of `taskId` on `page` (the page the task's 「前往」 reached), `focus` being that
// navigation's { tab, id, slot, source }. Null when the task has no deep-button guide there.
export function taskGuideChain(world, taskId, page, focus = {}) {
  if (!world) return null;
  if (page === '仓库') {
    if (taskId === 'marketSale') return null;
    if (taskId === 'reserveStock') return ['item.reserve', 'warehouse.detail'];
    return ['warehouse.sell'];
  }
  if (warehouseTasks.has(taskId)) return null;
  // A locked item sends the task to research, where 「研究一次」 is in view.
  if (page === '研究' && !researchTasks.has(taskId)) return null;
  if (Object.hasOwn(productionTasks, taskId)) {
    const [kind, target] = productionTasks[taskId];
    const id = typeof target === 'string' ? target
      : itemIds.find((entry) => world.unlocked.includes(entry) && target(catalog.items[entry]));
    return productionChain(world, kind, id, focus);
  }
  if (taskId === 'firstSwitch') return firstSwitchChain(world);
  if (Object.hasOwn(purchaseTasks, taskId)) return ['confirm.purchase', 'purchase.' + purchaseTasks[taskId]];
  if (Object.hasOwn(upgradeTasks, taskId)) return upgradeChain(world, upgradeTasks[taskId], focus);
  if (taskId === 'newFarm') return activeGuideTask(world) ? null : ['farmSale.confirm', 'farmSale.open'];
  if (taskId === 'firstTech') {
    const ready = techDefinitions.find(({ key }) => {
      const offer = techOffer(world, key);
      return offer?.eligible && offer.affordable;
    });
    return ready ? ['confirm.tech', 'tech.' + ready.key] : null;
  }
  if (taskId === 'delegationTech') return ['confirm.tech', 'tech.delegation'];
  return null;
}
