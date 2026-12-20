import assert from 'node:assert/strict';
import test from 'node:test';
import { catalog, newWorld } from '../src/game/world.ts';
import { plots } from '../src/game/harbor.ts';
import {
  lessonGuideChain, lessonMapStep, lessonPage, lessonRole, lessonTalkKey, lessonTriggerPages, taskGuideChain, taskGuideRole,
} from '../src/view/task-guide.ts';
import { itemName, itemSubject } from '../src/i18n/game-text.ts';
import { pageLabel } from '../src/i18n/nav-text.ts';
import { t } from '../src/i18n/index.ts';

// Action template chains of the play guide (docs/tasks/2026-12-17-guided-play.md §5, §15.5).

const emptySlot = () => ({ recipe: null, level: '1', batch: null });
const marks = (chain) => chain.map(({ mark }) => mark);
const tips = (chain) => chain.map(({ tip }) => tip);
const byMark = (chain, mark) => chain.find((entry) => entry.mark === mark);

function world({ fields = 1, unlocked = ['C01', 'I01'] } = {}) {
  const w = newWorld(0);
  w.introPending = false;
  w.unlocked = [...unlocked];
  w.facilities = { C: Array.from({ length: fields }, emptySlot), L: [], F: [], M: [] };
  w.stations = { I: [emptySlot()], P: [emptySlot()] };
  return w;
}

test('production: assign and choice with the button caption and item name', () => {
  const w = world();
  const chain = taskGuideChain(w, 'firstHarvest', '田地');
  assert.deepEqual(marks(chain), ['choice.C01', 'choice.filter.all', 'slot.C.0.assign']);
  assert.deepEqual(tips(chain), ['choice', 'filterAll', 'assign']);
  // Crops have no separate subject, so the choice names the item.
  assert.deepEqual(chain[0].params, { item: itemSubject('C01') ?? itemName('C01') });
  assert.deepEqual(chain[2].params, { action: t('production.assign.cropSow') });
});

test('production: the choice names what the line raises, as the choice grid shows it', () => {
  const w = world({ unlocked: ['C01', 'I01', 'L01'] });
  const chain = lessonGuideChain(w, 'livestock', { kind: 'L', slot: null, item: 'L01' }, '畜牧');
  // L01 is raised as the hen (subjects.L01), not named after its egg (items.L01).
  assert.ok(itemSubject('L01'));
  assert.notEqual(itemSubject('L01'), itemName('L01'));
  assert.deepEqual(byMark(chain, 'choice.L01').params, { item: itemSubject('L01') });
});

test('production: an occupied slot is switched and the caption follows', () => {
  const w = world({ unlocked: ['C01', 'C02', 'I01'] });
  w.facilities.C[0].recipe = 'C01';
  const chain = taskGuideChain(w, 'firstSwitch', '田地');
  assert.deepEqual(marks(chain), ['choice.C02', 'choice.filter.all', 'slot.C.0.switch', 'slot.C.0.open']);
  assert.deepEqual(chain[2].params, { action: t('production.assign.cropReplace') });
});

test('production: a line planned for orders ends on the plan change confirmation', () => {
  const w = world({ unlocked: ['C01', 'C02', 'I01'] });
  w.facilities.C[0].recipe = 'C01';
  w.facilities.C[0].plans = ['plan-1'];
  const chain = taskGuideChain(w, 'firstSwitch', '田地');
  assert.deepEqual(marks(chain), ['confirm.planChange', 'choice.C02', 'choice.filter.all', 'slot.C.0.switch', 'slot.C.0.open']);
  assert.equal(chain[0].tip, 'confirmPlan');
  // Without plans the choice is the final step.
  w.facilities.C[0].plans = [];
  assert.equal(taskGuideChain(w, 'firstSwitch', '田地')[0].mark, 'choice.C02');
});

test('production: a workshop without an empty line takes the first line its source filter shows', () => {
  // Lines on other products than the task's own target P01.
  const products = Object.entries(catalog.items).filter(([id, item]) => item.kind[0] === 'P' && id !== 'P01');
  const [other] = products.find(([, item]) => !item.sources.includes('畜牧')) ?? [];
  const [livestock] = products.find(([, item]) => item.sources.includes('畜牧')) ?? [];
  assert.ok(other && livestock);
  const w = world({ unlocked: ['C01', 'I01', 'P01', other, livestock] });
  w.stations.P = [{ ...emptySlot(), recipe: other }, { ...emptySlot(), recipe: livestock }];
  const chain = taskGuideChain(w, 'firstBread', '工房', { source: '畜牧' });
  assert.equal(chain.at(-1).mark, 'slot.P.1.open');
  // Under 「全部」 or without a source the current rule applies (first line).
  assert.equal(taskGuideChain(w, 'firstBread', '工房', { source: '全部' }).at(-1).mark, 'slot.P.0.open');
  assert.equal(taskGuideChain(w, 'firstBread', '工房').at(-1).mark, 'slot.P.0.open');
});

test('production: a target already arranged on a line has no chain', () => {
  const w = world();
  w.facilities.C[0].recipe = 'C01';
  assert.equal(taskGuideChain(w, 'firstHarvest', '田地'), null);
});

test('production without a line of the kind buys and places one before the choice', () => {
  const w = world({ unlocked: ['C01', 'I01', 'L01'] });
  const chain = taskGuideChain(w, 'collectLivestock', '畜牧');
  assert.deepEqual(marks(chain), ['choice.L01', 'choice.filter.all', 'map.confirmPlace', 'confirm.purchase', 'purchase.L']);
  assert.deepEqual(tips(chain), ['choice', 'filterAll', 'place', 'pick', 'buy']);
  assert.deepEqual(chain[4].params, { buy: t('production.purchase.L') });
});

test('purchase task ends on the map placement panel', () => {
  const chain = taskGuideChain(world(), 'addProcessor', '料坊');
  assert.deepEqual(marks(chain), ['map.confirmPlace', 'confirm.purchase', 'purchase.I']);
  assert.deepEqual(chain[2].params, { buy: t('production.purchase.station', { place: t('production.stationName.I') }) });
});

test('purchase chains need a free plot', () => {
  const w = world({ unlocked: ['C01', 'I01', 'L01'] });
  // Remembered sites reserve every plot, so no plot is free for a new line.
  w.lineGhosts = plots.map(({ x, z }) => ({ kind: 'C', x, z, turn: 0 }));
  assert.equal(taskGuideChain(w, 'addProcessor', '料坊'), null);
  assert.equal(taskGuideChain(w, 'livestockIntro', '畜牧'), null);
  assert.equal(taskGuideChain(w, 'collectLivestock', '畜牧'), null);
  assert.equal(lessonGuideChain(w, 'livestock', { kind: 'L', slot: null, item: 'L01' }, '畜牧'), null);
  // Chains on an existing line need no plot.
  assert.ok(taskGuideChain(w, 'firstHarvest', '田地'));
});

test('upgrade: open, upgrade, confirm', () => {
  const w = world({ fields: 2 });
  w.coins = 1_000_000_000_000_000n;
  const chain = taskGuideChain(w, 'firstUpgrade', '田地', { tab: '田地', slot: 1 });
  assert.deepEqual(marks(chain), ['confirm.upgrade', 'slot.C.1.upgrade', 'slot.C.1.open']);
  assert.deepEqual(tips(chain), ['confirmUpgrade', 'upgrade', 'open']);
  // Without a landing line, equal levels prefer an arranged line.
  w.facilities.C[1].recipe = 'C01';
  assert.equal(taskGuideChain(w, 'firstUpgrade', '田地').at(-1).mark, 'slot.C.1.open');
  // A level the coins cannot pay for has no chain.
  w.coins = 0n;
  assert.equal(taskGuideChain(w, 'firstUpgrade', '田地'), null);
  assert.deepEqual(marks(lessonGuideChain(world(), 'upgrade', { kind: 'C', slot: 0 }, '田地')),
    ['confirm.upgrade', 'slot.C.0.upgrade', 'slot.C.0.open']);
});

test('lesson production with a null slot buys first', () => {
  const w = world({ unlocked: ['C01', 'I01', 'F01'] });
  const chain = lessonGuideChain(w, 'fish', { kind: 'F', slot: null, item: 'F01' }, '鱼塘');
  assert.deepEqual(marks(chain), ['choice.F01', 'choice.filter.all', 'map.confirmPlace', 'confirm.purchase', 'purchase.F']);
  const field = lessonGuideChain(world(), 'field', { kind: 'C', slot: 0, item: 'C01' }, '田地');
  assert.deepEqual(marks(field), ['choice.C01', 'choice.filter.all', 'slot.C.0.assign']);
});

// Lessons and tasks use the empty card or tile's direct assignment shortcut even when details also offer it.
const emptyLineCases = [
  { kind: 'C', lesson: 'field', task: 'firstHarvest', page: '田地' },
  { kind: 'L', lesson: 'livestock', task: 'collectLivestock', page: '畜牧' },
  { kind: 'F', lesson: 'fish', task: 'collectFish', page: '鱼塘' },
  { kind: 'M', lesson: 'mine', task: 'collectMining', page: '矿洞' },
  { kind: 'I', lesson: 'processing', task: 'firstFlour', page: '料坊' },
  { kind: 'P', lesson: 'refining', task: 'firstBread', page: '工房' },
];

for (const { kind, lesson, task, page } of emptyLineCases) {
  test(`production on an empty ${kind} line: assign step, no open step`, () => {
    const fixed = { C: 'C01', I: 'I01', P: 'P01' }[kind];
    const item = fixed ?? Object.keys(catalog.items).find((id) => catalog.items[id].kind === kind);
    const w = world({ unlocked: ['C01', 'I01', 'P01', item] });
    w.facilities.L = [emptySlot()];
    w.facilities.F = [emptySlot()];
    w.facilities.M = [emptySlot()];
    const chains = [lessonGuideChain(w, lesson, { kind, slot: 0, item }, page), taskGuideChain(w, task, page)];
    for (const chain of chains) {
      assert.ok(chain, lesson + '/' + task);
      assert.ok(!marks(chain).some((mark) => mark.endsWith('.open')), marks(chain).join());
      assert.ok(marks(chain).includes('slot.' + kind + '.0.assign'), marks(chain).join());
    }
  });
}

test('production on an arranged line keeps the open step before switch', () => {
  const w = world({ unlocked: ['C01', 'I01', 'P01'] });
  const other = Object.keys(catalog.items).find((id) => catalog.items[id].kind === 'I' && id !== 'I01');
  w.stations.I = [{ ...emptySlot(), recipe: other }];
  const chain = taskGuideChain(w, 'firstFlour', '料坊');
  assert.deepEqual(marks(chain), ['choice.I01', 'choice.filter.all', 'slot.I.0.switch', 'slot.I.0.open']);
  assert.equal(chain.at(-1).tip, 'open');
});

test('orders: open the card, then deliverNow, deliver, or accept then deliver', () => {
  const w = world();
  assert.deepEqual(marks(lessonGuideChain(w, 'orders', { orderId: 'o1', step: 'deliverNow' }, '订单中心')),
    ['order.o1.deliverNow', 'order.o1.open']);
  assert.deepEqual(marks(lessonGuideChain(w, 'orders', { orderId: 'o1', step: 'deliver' }, '订单中心')),
    ['order.o1.deliver', 'order.o1.open']);
  const accept = lessonGuideChain(w, 'orders', { orderId: 'o1', step: 'accept' }, '订单中心');
  assert.deepEqual(marks(accept), ['order.o1.deliver', 'order.o1.accept', 'order.o1.open']);
  assert.deepEqual(tips(accept), ['deliver', 'accept', 'openOrder']);
  // Accepting is a stop point: the chain may end there when 「交付」 is not yet available.
  assert.equal(byMark(accept, 'order.o1.accept').endable, true);
  assert.equal(byMark(accept, 'order.o1.deliver').endable, undefined);
});

test('capsule: the current production page kind when accelerable, otherwise the first kind', () => {
  const w = world();
  const here = lessonGuideChain(w, 'capsule', { kinds: ['C', 'L'] }, '畜牧');
  assert.deepEqual(marks(here), ['capsule.confirm', 'capsule.L']);
  assert.deepEqual(tips(here), ['confirmAccelerate', 'accelerate']);
  assert.equal(here[1].params.place, t('production.capsuleCategory.L'));
  assert.deepEqual(marks(lessonGuideChain(w, 'capsule', { kinds: ['F'] }, '田地')), ['capsule.confirm', 'capsule.F']);
  assert.equal(lessonPage('capsule', { kinds: ['C', 'L'] }, '畜牧'), '畜牧');
  assert.equal(lessonPage('capsule', { kinds: ['F'] }, '田地'), '鱼塘');
  assert.equal(lessonPage('capsule', { kinds: ['M'] }), '矿洞');
});

test('expedition: gates on the tab and the route', () => {
  const w = world();
  const claim = lessonGuideChain(w, 'expedition', { step: 'claim', route: 'suburb' }, '行脚商');
  assert.deepEqual(marks(claim), ['expedition.claim', 'merchant.tab.expedition']);
  assert.equal(byMark(claim, 'merchant.tab.expedition').gate, true);
  const start = lessonGuideChain(w, 'expedition', { step: 'start', route: 'suburb' }, '行脚商');
  assert.deepEqual(marks(start), ['expedition.startConfirm', 'expedition.start', 'expedition.autoLoad',
    'expedition.route.suburb', 'merchant.tab.expedition']);
  assert.deepEqual(tips(start), ['startConfirm', 'start', 'autoLoad', 'route', 'tabExpedition']);
  assert.equal(byMark(start, 'expedition.route.suburb').gate, true);
  assert.equal(byMark(start, 'expedition.start').gate, undefined);
});

test('merchant sale: slider and gate flags', () => {
  const chain = lessonGuideChain(world(), 'merchantTrade', { item: 'C01' }, '行脚商');
  assert.deepEqual(marks(chain), ['merchant.sell.confirm', 'merchant.sell.amount', 'merchant.sell.button', 'merchant.tab.sell']);
  assert.deepEqual(tips(chain), ['confirmSell', 'amount', 'chooseAmount', 'tabSell']);
  assert.equal(byMark(chain, 'merchant.sell.amount').slider, true);
  assert.equal(byMark(chain, 'merchant.tab.sell').gate, true);
});

test('warehouse: sale, reserve and market sale', () => {
  const w = world();
  const sale = taskGuideChain(w, 'firstSale', '仓库');
  assert.deepEqual(marks(sale), ['sale.confirm', 'sale.amount', 'warehouse.sell', 'warehouse.filter.all']);
  assert.equal(byMark(sale, 'warehouse.filter.all').tip, 'filterAll');
  assert.equal(byMark(sale, 'sale.amount').slider, true);
  // Any other task that reached the warehouse by 「前往出货」 uses the same chain.
  assert.deepEqual(marks(taskGuideChain(w, 'firstUpgrade', '仓库')), marks(sale));
  const reserve = taskGuideChain(w, 'reserveStock', '仓库');
  assert.deepEqual(marks(reserve), ['item.reserve', 'warehouse.detail', 'warehouse.filter.all']);
  assert.deepEqual(tips(reserve), ['reserve', 'detail', 'filterAll']);
  const market = lessonGuideChain(w, 'market', { items: ['C01', 'I01'] }, '仓库');
  // §5.10: the market dialog's 「涨价」 tab and the target's card open its detail; no list or filter step.
  assert.deepEqual(marks(market), ['sale.confirm', 'sale.amount', 'warehouse.sell.C01', 'market.item.C01',
    'market.tab.rising', 'warehouse.market']);
  assert.deepEqual(tips(market), ['confirmSale', 'amount', 'sell', 'marketItem', 'tabRising', 'market']);
  assert.equal(byMark(market, 'warehouse.market').gate, true);
  assert.equal(byMark(market, 'sale.amount').slider, true);
  assert.deepEqual(byMark(market, 'sale.confirm').done, { tip: 'doneSale' });
  assert.equal(byMark(market, 'market.item.C01').params.item, itemName('C01'));
  assert.equal(byMark(market, 'warehouse.sell.C01').params.item, itemName('C01'));
});

test('tech: delegation chain while affordable, null when not', () => {
  const w = world();
  w.researchPoints = 1_000_000n;
  const chain = taskGuideChain(w, 'delegationTech', '研究');
  assert.deepEqual(marks(chain), ['confirm.tech', 'tech.delegation', 'research.filterReady', 'research.tab.tech']);
  assert.deepEqual(tips(chain), ['confirmTech', 'node', 'filterReady', 'tabTech']);
  assert.equal(byMark(chain, 'research.filterReady').gate, true);
  assert.equal(byMark(chain, 'research.tab.tech').gate, true);
  assert.deepEqual(marks(taskGuideChain(w, 'firstTech', '研究')), marks(chain));
  assert.deepEqual(marks(lessonGuideChain(w, 'tech', { key: 'delegation' }, '研究')), marks(chain));
  w.researchPoints = 0n;
  assert.equal(taskGuideChain(w, 'firstTech', '研究'), null);
});

test('sell farm lesson: the management page entry only', () => {
  assert.deepEqual(lessonGuideChain(world(), 'sellFarm', {}, '经营'),
    [{ mark: 'farmSale.entry', tip: 'sellFarmEntry', done: { tip: 'doneSellFarmEntry', open: true } }]);
});

test('§5.14 tasks have no chain', () => {
  const w = world();
  w.basicResearchPoints = 1_000n;
  for (const id of ['orderPlan', 'firstGift', 'firstReturnGift', 'firstSurprise']) {
    assert.equal(taskGuideChain(w, id, '研究'), null, id);
  }
  // newFarm reaches the farm-sale page directly, with or without the starter line done.
  assert.equal(taskGuideChain(w, 'newFarm', '出售庄园'), null);
  w.legacyGuideCompleted = true;
  assert.equal(taskGuideChain(w, 'newFarm', '出售庄园'), null);
});

test('research draw: tab gate then 「研究一次」 while a draw is affordable', () => {
  const w = world();
  w.basicResearchPoints = 100n;
  const expected = [
    { mark: 'research.drawOne', tip: 'drawOne', done: { tip: 'doneDraw', afterDialog: true } },
    { mark: 'research.tab.research', tip: 'tabResearch', gate: true },
  ];
  // Draw tasks and a production task sent to research by a locked item.
  for (const id of ['breadRecipe', 'firstSeed', 'recipeTrio', 'codex20', 'firstBread']) {
    assert.deepEqual(taskGuideChain(w, id, '研究'), expected, id);
  }
  assert.deepEqual(lessonGuideChain(w, 'research', {}, '研究'), expected);
  // Without the points for one draw the tasks keep their spoken guidance only.
  w.basicResearchPoints = 99n;
  for (const id of ['breadRecipe', 'firstSeed', 'recipeTrio', 'codex20', 'firstBread']) {
    assert.equal(taskGuideChain(w, id, '研究'), null, id);
  }
  // The research page's own tech tasks keep their chain.
  w.researchPoints = 1_000_000n;
  assert.equal(taskGuideChain(w, 'firstTech', '研究')[0].mark, 'confirm.tech');
});

// §6.5 closing steps (§15.5 `done`).
const doneMarks = (chain) => chain.filter((entry) => entry.done).map(({ mark }) => mark);

test('closing: an assignment closes on the target item with its line', () => {
  const w = world({ fields: 2 });
  const field = lessonGuideChain(w, 'field', { kind: 'C', slot: 1, item: 'C01' }, '田地');
  assert.deepEqual(byMark(field, 'choice.C01').done, { tip: 'doneAssign', kind: 'C', slot: 1, item: 'C01' });
  assert.deepEqual(doneMarks(field), ['choice.C01']);
  // Production tasks and firstSwitch carry the same closing.
  assert.deepEqual(taskGuideChain(world(), 'firstHarvest', '田地')[0].done,
    { tip: 'doneAssign', kind: 'C', slot: 0, item: 'C01' });
  const sw = world({ unlocked: ['C01', 'C02', 'I01'] });
  sw.facilities.C[0].recipe = 'C01';
  assert.deepEqual(taskGuideChain(sw, 'firstSwitch', '田地')[0].done,
    { tip: 'doneAssign', kind: 'C', slot: 0, item: 'C02' });
});

test('closing: the plan change confirmation closes the assignment too', () => {
  const w = world({ unlocked: ['C01', 'C02', 'I01'] });
  w.facilities.C[0].recipe = 'C01';
  w.facilities.C[0].plans = ['plan-1'];
  const chain = taskGuideChain(w, 'firstSwitch', '田地');
  const done = { tip: 'doneAssign', kind: 'C', slot: 0, item: 'C02' };
  assert.deepEqual(byMark(chain, 'confirm.planChange').done, done);
  assert.deepEqual(byMark(chain, 'choice.C02').done, done);
  assert.deepEqual(doneMarks(chain), ['confirm.planChange', 'choice.C02']);
});

test('closing: buying first leaves the line open and the placement silent', () => {
  const w = world({ unlocked: ['C01', 'I01', 'L01'] });
  const lesson = lessonGuideChain(w, 'livestock', { kind: 'L', slot: null, item: 'L01' }, '畜牧');
  assert.deepEqual(byMark(lesson, 'choice.L01').done, { tip: 'doneAssign', kind: 'L', slot: null, item: 'L01' });
  assert.equal(byMark(lesson, 'map.confirmPlace').done, undefined);
  assert.deepEqual(doneMarks(lesson), ['choice.L01']);
  const task = taskGuideChain(w, 'collectLivestock', '畜牧');
  assert.equal(byMark(task, 'choice.L01').done.slot, null);
  assert.equal(byMark(task, 'map.confirmPlace').done, undefined);
});

test('closing: a purchase task closes on the placement', () => {
  for (const [id, page] of [['firstPlot', '田地'], ['addProcessor', '料坊']]) {
    const chain = taskGuideChain(world(), id, page);
    assert.deepEqual(byMark(chain, 'map.confirmPlace').done, { tip: 'doneBuy' }, id);
    assert.deepEqual(doneMarks(chain), ['map.confirmPlace'], id);
  }
});

test('closing: orders close on accept and on either delivery', () => {
  const w = world();
  const accept = lessonGuideChain(w, 'orders', { orderId: 'o1', step: 'accept' }, '订单中心');
  assert.deepEqual(byMark(accept, 'order.o1.accept').done, { tip: 'doneAccept' });
  assert.deepEqual(byMark(accept, 'order.o1.deliver').done, { tip: 'doneDeliver' });
  assert.equal(byMark(accept, 'order.o1.open').done, undefined);
  assert.deepEqual(byMark(lessonGuideChain(w, 'orders', { orderId: 'o1', step: 'deliverNow' }, '订单中心'),
    'order.o1.deliverNow').done, { tip: 'doneDeliver' });
  assert.deepEqual(byMark(lessonGuideChain(w, 'orders', { orderId: 'o1', step: 'deliver' }, '订单中心'),
    'order.o1.deliver').done, { tip: 'doneDeliver' });
});

test('closing: the other templates close on their final button', () => {
  const w = world();
  w.coins = 1_000_000_000_000_000n;
  w.researchPoints = 1_000_000n;
  w.basicResearchPoints = 100n;
  const cases = [
    [lessonGuideChain(w, 'upgrade', { kind: 'C', slot: 0 }, '田地'), 'confirm.upgrade', { tip: 'doneUpgrade' }],
    [lessonGuideChain(w, 'capsule', { kinds: ['C'] }, '田地'), 'capsule.confirm', { tip: 'doneAccelerate' }],
    [lessonGuideChain(w, 'expedition', { step: 'start', route: 'suburb' }, '行脚商'), 'expedition.startConfirm', { tip: 'doneStart' }],
    [lessonGuideChain(w, 'expedition', { step: 'claim' }, '行脚商'), 'expedition.claim', { tip: 'doneClaim' }],
    [lessonGuideChain(w, 'merchantTrade', { item: 'C01' }, '行脚商'), 'merchant.sell.confirm', { tip: 'doneSell' }],
    [taskGuideChain(w, 'firstSale', '仓库'), 'sale.confirm', { tip: 'doneSale' }],
    [lessonGuideChain(w, 'market', { items: ['C01'] }, '仓库'), 'sale.confirm', { tip: 'doneSale' }],
    [taskGuideChain(w, 'reserveStock', '仓库'), 'item.reserve', { tip: 'doneReserve', open: true }],
    [taskGuideChain(w, 'delegationTech', '研究'), 'confirm.tech', { tip: 'doneTech' }],
    [lessonGuideChain(w, 'research', {}, '研究'), 'research.drawOne', { tip: 'doneDraw', afterDialog: true }],
    [lessonGuideChain(w, 'sellFarm', {}, '经营'), 'farmSale.entry', { tip: 'doneSellFarmEntry', open: true }],
  ];
  for (const [chain, mark, done] of cases) {
    assert.deepEqual(doneMarks(chain), [mark], mark);
    assert.deepEqual(byMark(chain, mark).done, done, mark);
  }
});

test('lesson metadata', () => {
  assert.equal(lessonRole('upgrade'), 'field');
  assert.equal(lessonRole('capsule'), 'tasks');
  assert.equal(lessonRole('market'), 'warehouse');
  assert.equal(lessonRole('research'), 'research');
  assert.equal(lessonPage('research', {}), '研究');
  assert.equal(lessonTalkKey('research', {}), 'research');
  assert.deepEqual(lessonTriggerPages('research'), ['研究']);
  assert.equal(lessonMapStep('research', {}).site, 'research');
  assert.equal(lessonPage('sellFarm', {}), '经营');
  assert.equal(lessonTalkKey('orders', { step: 'accept' }), 'ordersAccept');
  assert.equal(lessonTalkKey('orders', { step: 'deliverNow' }), 'ordersDeliver');
  assert.equal(lessonTalkKey('expedition', { step: 'claim' }), 'expeditionClaim');
  assert.equal(lessonTalkKey('expedition', { step: 'start' }), 'expeditionStart');
  assert.equal(lessonTalkKey('field', {}), 'field');
  assert.deepEqual(lessonMapStep('tech', { key: 'delegation' }), { site: 'research', tip: 'building', params: { building: pageLabel('研究') } });
  assert.equal(lessonMapStep('sellFarm', {}).site, 'operations');
  assert.deepEqual(lessonTriggerPages('capsule'), ['田地', '畜牧', '鱼塘', '矿洞', '料坊', '工房']);
  assert.deepEqual(lessonTriggerPages('orders'), ['订单中心']);
  assert.equal(taskGuideRole('firstCapsule', '田地'), 'tasks');
  // firstCapsule outside a production page has no accelerable kind to light.
  assert.equal(taskGuideChain(world(), 'firstCapsule', '订单中心'), null);
  assert.equal(taskGuideRole('firstHarvest', '田地'), 'field');
  assert.equal(taskGuideRole('reserveStock', '仓库'), 'warehouse');
});
