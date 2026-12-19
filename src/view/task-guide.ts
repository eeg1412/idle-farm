import { catalog, facilityOffer, stationUpgradeOffer } from '../game/world.ts';
import { techOffer } from '../game/advancement.ts';
import { qualityDrawOffer } from '../game/quality.ts';
import { nearestEmptyPlot } from '../game/production-lines.ts';
import { orderGuideTarget, playGuideTarget } from '../game/play-guides.ts';
import { t } from '../i18n/index.ts';
import { itemName, itemSubject } from '../i18n/game-text.ts';
import { pageLabel } from '../i18n/nav-text.ts';
import { managerPages } from './manager-page.ts';

// Deep-button guide chains built from the action templates of the play guide
// (docs/tasks/2026-12-17-guided-play.md §5). Lessons and the task cards' 「前往」 share them.
// A chain is a GuideStep[] { mark, tip, params?, slider?, gate?, endable?, done? } listed from the final button
// back to the shallowest step; the view lights the first step whose mark is on screen. Marks are the
// frozen keys the pages put on their controls (§15.4), tips the bubble line keys of §9.4, and
// params already hold the display text the line substitutes.
// `done` marks a closing step (§6.5): { tip, kind?, slot?, item?, open?, afterDialog? }. tip is the
// closing line key; an assignment step carries tip 'doneAssign' with kind, slot (null when the line is
// bought first) and item, and the view picks doneAssign or doneAssignWait by whether that line has a
// batch running. open:true is an opening step (succeeds on the press); afterDialog:true shows the
// closing line once the draw result dialog closes.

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
const kindPages = Object.fromEntries(Object.entries(pageKinds).map(([page, kind]) => [kind, page]));
const productionPages = Object.keys(pageKinds);
// Tasks whose own destination is the warehouse; any other task there came by 「前往出货」.
const warehouseTasks = new Set(['reserveStock', 'firstSale', 'marketSale']);
// Tasks whose own destination is the research page; any other task there waits for a draw.
const researchTasks = new Set(['firstTech', 'delegationTech']);
const orderTasks = { firstOrder: false, firstChallenge: true };
const capsuleTasks = new Set(['firstCapsule']);
// §5.14: tasks whose 「前往」 only speaks, on any page.
const spokenTasks = new Set(['orderPlan', 'firstGift', 'firstReturnGift', 'firstSurprise', 'newFarm']);

// Map site of each page that has a building on the estate map (canvas-ui.ts estateDestinations).
const pageSites = {
  田地: 'field', 畜牧: 'livestock', 鱼塘: 'fish', 矿洞: 'mine', 料坊: 'processing', 工房: 'refining',
  仓库: 'warehouse', 订单中心: 'orders', 研究: 'research', 经营: 'operations', 任务: 'tasks', 行脚商: 'merchant',
};
// Guiding role of each lesson (§3.1).
const lessonRoles = {
  field: 'field', processing: 'processing', refining: 'refining', orders: 'orders', upgrade: 'field',
  livestock: 'livestock', fish: 'fish', mine: 'mine', capsule: 'tasks', expedition: 'merchant',
  merchantTrade: 'merchant', market: 'warehouse', tech: 'research', sellFarm: 'estate', research: 'research',
};
// Destination page of each lesson; capsule follows its target kinds (lessonPage).
const lessonPages = {
  field: '田地', upgrade: '田地', processing: '料坊', refining: '工房', orders: '订单中心',
  livestock: '畜牧', fish: '鱼塘', mine: '矿洞', expedition: '行脚商', merchantTrade: '行脚商',
  market: '仓库', tech: '研究', sellFarm: '经营', research: '研究',
};
const productionLessons = new Set(['field', 'processing', 'refining', 'livestock', 'fish', 'mine']);

const slotsOf = (world, kind) => world.facilities[kind] ?? world.stations[kind] ?? [];
const isWorkshop = (kind) => kind === 'I' || kind === 'P';
const step = (mark, tip, extra: any = {}) => ({ mark, tip, ...extra });

// Button captions as production-pages.ts draws them (assignmentLabel, purchaseLabel).
function assignmentKey(kind, occupied) {
  if (isWorkshop(kind)) return occupied ? 'recipeReplace' : 'recipeChoose';
  if (kind === 'C') return occupied ? 'cropReplace' : 'cropSow';
  if (kind === 'M') return occupied ? 'mineReplace' : 'mineStart';
  return occupied ? 'stockReplace' : 'stockStart';
}
const assignmentLabel = (kind, occupied) => t('production.assign.' + assignmentKey(kind, occupied));
const purchaseLabel = (kind) => isWorkshop(kind)
  ? t('production.purchase.station', { place: t('production.stationName.' + kind) })
  : t('production.purchase.' + kind);
// A line card shows 「换种」 and the like once it has a recipe or a running batch.
const occupiedSlot = (slot) => Boolean(slot?.batch?.id ?? slot?.recipe);

// Number of locked orders a line is planned for (production-pages.ts planCount).
const planCount = (slot) => slot?.plans?.length ?? 0;
// A manual change to an order-plan or smart-plan line asks for confirmation first
// (production-pages.ts confirmPlanChange); its 「改吧」 carries the `confirm.planChange` mark.
const confirmedLine = (slot) => planCount(slot) > 0 || slot?.auto === true;
// Workshop source filters (production-pages.ts sources); the first shows every line.
const allSources = '全部';

// The highest-level line among `kinds`; among equal levels an arranged line comes first.
function highestSlot(world, kinds) {
  let best = null;
  for (const kind of kinds) {
    slotsOf(world, kind).forEach((slot, index) => {
      const level = BigInt(slot.level ?? '1');
      const occupied = occupiedSlot(slot);
      if (!best || level > best.level || (level === best.level && occupied && !best.occupied)) {
        best = { kind, index, level, occupied };
      }
    });
  }
  return best;
}

// Workshop lines shown under a source filter (production-pages.ts workshopSlots).
function visibleUnderSource(slot, source) {
  if (source === allSources || (!slot.recipe && !slot.batch)) return true;
  const current = catalog.items[slot.batch?.id];
  const next = catalog.items[slot.recipe];
  return current?.sources.includes(source) || next?.sources.includes(source);
}

// §5.3 purchase, ending on the map placement panel's 「确认放置」. `alone` is a purchase task's own
// chain, which closes on the placement (§6.5 doneBuy); followed by an assignment it carries no done.
function purchaseSteps(kind, alone = false) {
  return [
    step('map.confirmPlace', 'place', alone ? { done: { tip: 'doneBuy' } } : {}),
    step('confirm.purchase', 'pick'),
    step('purchase.' + kind, 'buy', { params: { buy: purchaseLabel(kind) } }),
  ];
}

// The closing of an assignment (§6.5): the target line, null when it is bought first.
const assignDone = (kind, slot, item) => ({ tip: 'doneAssign', kind, slot, item });
// The choice grid shows what the line raises or grows (production-pages.ts assignedName), e.g. the hen, not the egg.
const choiceStep = (target, done) => step('choice.' + target, 'choice', {
  params: { item: itemSubject(target) ?? itemName(target) }, done,
});
// The choice dialog's 「全部」 filter; it carries no mark while selected, so it drops out by itself.
const choiceFilterStep = () => step('choice.filter.all', 'filterAll');

// §5.2 on a known slot: press its assignment button, show every choice, pick the target, and
// confirm the plan change when the line is an order-plan or smart-plan line and changes recipe
// (production-pages.ts changedPlanLines). An arranged line's 「换种」 and the like sit in its
// details (tile view), so its chain starts by opening the line card. An empty line's details have
// no assignment button; its card button or empty tile carries the `.assign` mark itself, so its
// chain has no open step that would lead into those details.
function assignChain(world, kind, index, target) {
  const line = slotsOf(world, kind)[index];
  const occupied = occupiedSlot(line);
  const slot = 'slot.' + kind + '.' + index;
  const done = assignDone(kind, index, target);
  return [
    ...(confirmedLine(line) && line.recipe !== target ? [step('confirm.planChange', 'confirmPlan', { done })] : []),
    choiceStep(target, done),
    choiceFilterStep(),
    step(slot + (occupied ? '.switch' : '.assign'), 'assign', { params: { action: assignmentLabel(kind, occupied) } }),
    ...(occupied ? [step(slot + '.open', 'open')] : []),
  ];
}

// §5.2 after §5.3: buy a line, place it, pick the target in the choice that opens by itself.
const buyThenAssignChain = (world, kind, target) => placeable(world)
  ? [choiceStep(target, assignDone(kind, null, target)), choiceFilterStep(), ...purchaseSteps(kind)] : null;
// A purchase chain needs a free plot for the new line (§5.3); without one there is no chain.
function placeable(world) {
  return nearestEmptyPlot(world) != null;
}

function productionChain(world, kind, target, focus) {
  if (!target || !world.unlocked.includes(target)) return null;
  const slots = slotsOf(world, kind);
  if (!slots.length) return buyThenAssignChain(world, kind, target);
  if (slots.some((slot) => slot.recipe === target)) return null;
  let index = slots.findIndex((slot) => !slot.recipe);
  // A workshop without an empty line takes the first line its source filter shows.
  const source = focus?.source;
  if (index < 0 && isWorkshop(kind) && source && source !== allSources) {
    index = slots.findIndex((slot) => visibleUnderSource(slot, source));
  }
  if (index < 0) index = Number.isInteger(focus?.slot) && slots[focus.slot] ? focus.slot : 0;
  return assignChain(world, kind, index, target);
}

function firstSwitchChain(world) {
  const target = itemIds.find((id) => id !== 'C01' && catalog.items[id].kind === 'C' && world.unlocked.includes(id));
  if (!target) return null;
  const slots = slotsOf(world, 'C');
  if (slots.some((slot) => slot.recipe === target)) return null;
  const planted = slots.findIndex((slot) => slot.recipe === 'C01');
  if (planted >= 0) return assignChain(world, 'C', planted, target);
  const empty = slots.findIndex((slot) => !slot.recipe);
  if (empty >= 0) return assignChain(world, 'C', empty, target);
  return null;
}

// §5.5.
function upgradeSteps(kind, index) {
  const slot = 'slot.' + kind + '.' + index;
  return [
    step('confirm.upgrade', 'confirmUpgrade', { done: { tip: 'doneUpgrade' } }),
    step(slot + '.upgrade', 'upgrade'),
    step(slot + '.open', 'open'),
  ];
}

function upgradeChain(world, kinds, focus) {
  let kind = pageKinds[focus?.tab];
  let index = focus?.slot;
  if (!kinds.includes(kind) || !Number.isInteger(index) || !slotsOf(world, kind)[index]) {
    const best = highestSlot(world, kinds);
    if (!best) return null;
    ({ kind, index } = best);
  }
  // Without the coins for one level the task keeps its spoken guidance only.
  const offer = isWorkshop(kind) ? stationUpgradeOffer(world, kind, index, 1n) : facilityOffer(world, kind, index, 1n);
  if (!offer?.affordable) return null;
  return upgradeSteps(kind, index);
}

// §5.4: open the target card, then its 「立即交付」 or 「交付」; 「接受」 leads on to the same card's
// 「交付」.
function orderChain(target) {
  if (!target?.orderId) return null;
  const order = 'order.' + target.orderId;
  const open = step(order + '.open', 'openOrder');
  const delivered = { done: { tip: 'doneDeliver' } };
  const deliver = step(order + '.deliver', 'deliver', delivered);
  if (target.step === 'deliverNow') return [step(order + '.deliverNow', 'deliverNow', delivered), open];
  if (target.step === 'deliver') return [deliver, open];
  if (target.step === 'accept') {
    return [deliver, step(order + '.accept', 'accept', { endable: true, done: { tip: 'doneAccept' } }), open];
  }
  return null;
}

// The capsule kind a chain works on: the production page's own kind when it is among the
// accelerable kinds, otherwise the first of them.
function capsuleKind(target, page) {
  const kinds = target?.kinds ?? [];
  const own = pageKinds[page];
  return own && kinds.includes(own) ? own : kinds[0];
}

// §5.6.
function capsuleChain(kind) {
  if (!kind) return null;
  const params = { place: t('production.capsuleCategory.' + kind) };
  return [
    step('capsule.confirm', 'confirmAccelerate', { params, done: { tip: 'doneAccelerate' } }),
    step('capsule.' + kind, 'accelerate', { params }),
  ];
}

// §5.7. The selected tab and route carry no mark, so they drop out by themselves.
function expeditionChain(target) {
  if (!target) return null;
  const tab = step('merchant.tab.expedition', 'tabExpedition', { gate: true });
  if (target.step === 'claim') return [step('expedition.claim', 'claim', { done: { tip: 'doneClaim' } }), tab];
  if (target.step !== 'start') return null;
  return [
    step('expedition.startConfirm', 'startConfirm', { done: { tip: 'doneStart' } }),
    step('expedition.start', 'start'),
    step('expedition.autoLoad', 'autoLoad'),
    step('expedition.route.' + (target.route ?? 'suburb'), 'route', { gate: true }),
    tab,
  ];
}

// §5.8.
const merchantSellChain = () => [
  step('merchant.sell.confirm', 'confirmSell', { done: { tip: 'doneSell' } }),
  step('merchant.sell.amount', 'amount', { slider: true }),
  step('merchant.sell.button', 'chooseAmount'),
  step('merchant.tab.sell', 'tabSell', { gate: true }),
];

// The sale dialog's 「确认出售」, shared by §5.9 and §5.10.
const saleConfirmStep = () => step('sale.confirm', 'confirmSale', { done: { tip: 'doneSale' } });

// §5.9: the first in-stock row's 「出售」, after the 「全部」 filter when the current one shows no stock.
const warehouseSaleChain = () => [
  saleConfirmStep(),
  step('sale.amount', 'amount', { slider: true }),
  step('warehouse.sell', 'sell'),
  step('warehouse.filter.all', 'filterAll'),
];

// §5.10. The warehouse lists stock in catalog order under its default 「全部」 filters, so the
// first of the target's items (catalog order) is the first match in that order.
function marketSaleChain(target) {
  const item = target?.items?.[0];
  if (!item) return null;
  return [
    saleConfirmStep(),
    step('sale.amount', 'amount', { slider: true }),
    step('warehouse.sell.' + item, 'sell', { params: { item: itemName(item) } }),
    step('warehouse.filter.all', 'filterAll'),
    step('market.close', 'closeMarket'),
    step('warehouse.market', 'market', { gate: true }),
  ];
}

// §5.11.
const reserveChain = () => [
  step('item.reserve', 'reserve', { done: { tip: 'doneReserve', open: true } }),
  step('warehouse.detail', 'detail'),
  step('warehouse.filter.all', 'filterAll'),
];

// §5.12; null once the node is maxed or its next level is beyond the advanced research points.
function techChain(world, key = 'delegation') {
  const offer = techOffer(world, key);
  if (!offer || offer.maxed || !offer.affordable) return null;
  return [
    step('confirm.tech', 'confirmTech', { done: { tip: 'doneTech' } }),
    step('tech.' + key, 'node'),
    step('research.filterReady', 'filterReady', { gate: true }),
    step('research.tab.tech', 'tabTech', { gate: true }),
  ];
}

// §5.13: the management page's farm-sale card; the chain ends when the farm-sale page opens and
// the sale itself is the player's call. Task newFarm reaches that page directly, without a chain.
const farmSaleChain = () => [step('farmSale.entry', 'sellFarmEntry', { done: { tip: 'doneSellFarmEntry', open: true } })];

// §5.15: the 「研究」 tab, then 「研究一次」; the chain ends on the draw.
const researchChain = () => [
  step('research.drawOne', 'drawOne', { done: { tip: 'doneDraw', afterDialog: true } }),
  step('research.tab.research', 'tabResearch', { gate: true }),
];
// 「研究一次」 is enabled exactly when its single-draw offer is affordable (research-page.ts).
const drawReady = (world) => Boolean(qualityDrawOffer(world, 'single')?.affordable);

// The guide chain of `taskId` on `page` (the page the task's 「前往」 reached), `focus` being that
// navigation's { tab, id, slot, source }. Null when the task has no deep-button guide there (§5.14).
export function taskGuideChain(world, taskId, page, focus = {}) {
  if (!world || spokenTasks.has(taskId)) return null;
  if (page === '仓库') {
    if (taskId === 'marketSale') return marketSaleChain(playGuideTarget(world, 'market'));
    if (taskId === 'reserveStock') return reserveChain();
    return warehouseSaleChain();
  }
  if (warehouseTasks.has(taskId)) return null;
  // A locked item sends the task to research, where 「研究一次」 is in view.
  // Draw tasks, and a task whose item is still locked, are led to 「研究一次」 while a draw is
  // possible; without one the task keeps its spoken guidance only.
  if (page === '研究' && !researchTasks.has(taskId)) return drawReady(world) ? researchChain() : null;
  if (Object.hasOwn(productionTasks, taskId)) {
    const [kind, target] = productionTasks[taskId];
    const id = typeof target === 'string' ? target
      : itemIds.find((entry) => world.unlocked.includes(entry) && target(catalog.items[entry]));
    return productionChain(world, kind, id, focus);
  }
  if (taskId === 'firstSwitch') return firstSwitchChain(world);
  if (Object.hasOwn(purchaseTasks, taskId)) return placeable(world) ? purchaseSteps(purchaseTasks[taskId], true) : null;
  if (Object.hasOwn(upgradeTasks, taskId)) return upgradeChain(world, upgradeTasks[taskId], focus);
  if (Object.hasOwn(orderTasks, taskId)) return orderChain(orderGuideTarget(world, orderTasks[taskId]));
  // The task lights the 「加速」 of the production page it reached, when that kind is accelerable.
  if (capsuleTasks.has(taskId)) {
    const kind = pageKinds[page];
    const target: any = playGuideTarget(world, 'capsule');
    return kind && target?.kinds?.includes(kind) ? capsuleChain(kind) : null;
  }
  // Without a departure or a reward to claim the task keeps its spoken guidance only.
  if (taskId === 'firstExpedition') return expeditionChain(playGuideTarget(world, 'expedition'));
  if (taskId === 'merchantTrade') return playGuideTarget(world, 'merchantTrade') ? merchantSellChain() : null;
  if (researchTasks.has(taskId)) return techChain(world);
  return null;
}

// The page segment of lesson `lessonId` for `target` (play-guides.ts playGuideTarget), `page`
// being the page the segment runs on. Null without a target.
export function lessonGuideChain(world, lessonId, target, page) {
  if (!world || !target) return null;
  if (productionLessons.has(lessonId)) {
    const { kind, slot, item } = target;
    if (!kind || !item) return null;
    if (slot == null) return buyThenAssignChain(world, kind, item);
    if (!slotsOf(world, kind)[slot]) return null;
    return assignChain(world, kind, slot, item);
  }
  switch (lessonId) {
    case 'orders': return orderChain(target);
    case 'upgrade': return Number.isInteger(target.slot) ? upgradeSteps(target.kind ?? 'C', target.slot) : null;
    case 'capsule': return capsuleChain(capsuleKind(target, page));
    case 'expedition': return expeditionChain(target);
    case 'merchantTrade': return merchantSellChain();
    case 'market': return marketSaleChain(target);
    case 'tech': return techChain(world, target.key ?? 'delegation');
    case 'sellFarm': return farmSaleChain();
    case 'research': return researchChain();
    default: return null;
  }
}

// Role that guides the lesson (§3.1); capsule is 'tasks'.
export function lessonRole(lessonId) {
  return lessonRoles[lessonId];
}

// The lesson's destination page. Capsule goes to the production page of its target kinds: the
// current page when it is a production page of one of them, otherwise the first kind's page.
export function lessonPage(lessonId, target, currentPage?) {
  if (lessonId === 'capsule') {
    const kinds = target?.kinds ?? [];
    const own = pageKinds[currentPage];
    if (own && kinds.includes(own)) return currentPage;
    return kindPages[kinds[0]] ?? kindPages.C;
  }
  return lessonPages[lessonId];
}

// The ask and lead line key (play-guide-text.ts playGuideTalk).
export function lessonTalkKey(lessonId, target) {
  if (lessonId === 'orders') return target?.step === 'accept' ? 'ordersAccept' : 'ordersDeliver';
  if (lessonId === 'expedition') return target?.step === 'claim' ? 'expeditionClaim' : 'expeditionStart';
  return lessonId;
}

// The map segment: the destination page's building and its bubble line.
export function lessonMapStep(lessonId, target) {
  const page = lessonPage(lessonId, target);
  return { site: pageSites[page], tip: 'building', params: { building: pageLabel(page) } };
}

// Pages that are trigger scenes of the lesson besides the estate map (§3.1).
export function lessonTriggerPages(lessonId) {
  if (lessonId === 'capsule') return [...productionPages];
  const page = lessonPages[lessonId];
  return page ? [page] : [];
}

// Role that speaks a task's 「前往」 on `page` (§7 step 2): the capsule template's task speaks
// for the tasks role, every other task for the page's role.
export function taskGuideRole(taskId, page) {
  if (capsuleTasks.has(taskId)) return 'tasks';
  return managerPages[page];
}
