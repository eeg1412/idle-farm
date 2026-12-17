import assert from 'node:assert/strict';
import test from 'node:test';
import { newWorld } from '../src/game/world.ts';
import {
  lessonGuideChain, lessonMapStep, lessonPage, lessonRole, lessonTalkKey, lessonTriggerPages, taskGuideChain, taskGuideRole,
} from '../src/view/task-guide.ts';
import { itemName } from '../src/i18n/game-text.ts';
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

test('production: open, assign and choice with the button caption and item name', () => {
  const w = world();
  const chain = taskGuideChain(w, 'firstHarvest', '田地');
  assert.deepEqual(marks(chain), ['choice.C01', 'slot.C.0.assign', 'slot.C.0.open']);
  assert.deepEqual(tips(chain), ['choice', 'assign', 'open']);
  assert.deepEqual(chain[0].params, { item: itemName('C01') });
  assert.deepEqual(chain[1].params, { action: t('production.assign.cropSow') });
});

test('production: an occupied slot is switched and the caption follows', () => {
  const w = world({ unlocked: ['C01', 'C02', 'I01'] });
  w.facilities.C[0].recipe = 'C01';
  const chain = taskGuideChain(w, 'firstSwitch', '田地');
  assert.deepEqual(marks(chain), ['choice.C02', 'slot.C.0.switch', 'slot.C.0.open']);
  assert.deepEqual(chain[1].params, { action: t('production.assign.cropReplace') });
});

test('production: a target already arranged on a line has no chain', () => {
  const w = world();
  w.facilities.C[0].recipe = 'C01';
  assert.equal(taskGuideChain(w, 'firstHarvest', '田地'), null);
});

test('production without a line of the kind buys and places one before the choice', () => {
  const w = world({ unlocked: ['C01', 'I01', 'L01'] });
  const chain = taskGuideChain(w, 'collectLivestock', '畜牧');
  assert.deepEqual(marks(chain), ['choice.L01', 'map.confirmPlace', 'confirm.purchase', 'purchase.L']);
  assert.deepEqual(tips(chain), ['choice', 'place', 'pick', 'buy']);
  assert.deepEqual(chain[3].params, { buy: t('production.purchase.L') });
});

test('purchase task ends on the map placement panel', () => {
  const chain = taskGuideChain(world(), 'addProcessor', '料坊');
  assert.deepEqual(marks(chain), ['map.confirmPlace', 'confirm.purchase', 'purchase.I']);
  assert.deepEqual(chain[2].params, { buy: t('production.purchase.station', { place: t('production.stationName.I') }) });
});

test('upgrade: open, upgrade, confirm', () => {
  const chain = taskGuideChain(world({ fields: 2 }), 'firstUpgrade', '田地', { tab: '田地', slot: 1 });
  assert.deepEqual(marks(chain), ['confirm.upgrade', 'slot.C.1.upgrade', 'slot.C.1.open']);
  assert.deepEqual(tips(chain), ['confirmUpgrade', 'upgrade', 'open']);
  assert.deepEqual(marks(lessonGuideChain(world(), 'upgrade', { kind: 'C', slot: 0 }, '田地')),
    ['confirm.upgrade', 'slot.C.0.upgrade', 'slot.C.0.open']);
});

test('lesson production with a null slot buys first', () => {
  const w = world({ unlocked: ['C01', 'I01', 'F01'] });
  const chain = lessonGuideChain(w, 'fish', { kind: 'F', slot: null, item: 'F01' }, '鱼塘');
  assert.deepEqual(marks(chain), ['choice.F01', 'map.confirmPlace', 'confirm.purchase', 'purchase.F']);
  const field = lessonGuideChain(world(), 'field', { kind: 'C', slot: 0, item: 'C01' }, '田地');
  assert.deepEqual(marks(field), ['choice.C01', 'slot.C.0.assign', 'slot.C.0.open']);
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
  assert.deepEqual(marks(sale), ['sale.confirm', 'sale.amount', 'warehouse.sell']);
  assert.equal(byMark(sale, 'sale.amount').slider, true);
  // Any other task that reached the warehouse by 「前往出货」 uses the same chain.
  assert.deepEqual(marks(taskGuideChain(w, 'firstUpgrade', '仓库')), marks(sale));
  const reserve = taskGuideChain(w, 'reserveStock', '仓库');
  assert.deepEqual(marks(reserve), ['item.reserve', 'warehouse.detail']);
  assert.deepEqual(tips(reserve), ['reserve', 'detail']);
  const market = lessonGuideChain(w, 'market', { items: ['C01', 'I01'] }, '仓库');
  assert.deepEqual(marks(market), ['sale.confirm', 'sale.amount', 'warehouse.sell.C01', 'warehouse.filter.all',
    'market.close', 'warehouse.market']);
  assert.deepEqual(tips(market), ['confirmSale', 'amount', 'sell', 'filterAll', 'closeMarket', 'market']);
  assert.equal(byMark(market, 'warehouse.market').gate, true);
  assert.equal(byMark(market, 'sale.amount').slider, true);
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

test('sell farm: entry only, and not while the starter line is open', () => {
  const w = world();
  assert.equal(taskGuideChain(w, 'newFarm', '经营'), null);
  w.legacyGuideCompleted = true;
  const chain = taskGuideChain(w, 'newFarm', '经营');
  assert.deepEqual(chain, [{ mark: 'farmSale.open', tip: 'sellFarmEntry' }]);
  assert.deepEqual(marks(lessonGuideChain(w, 'sellFarm', {}, '经营')), ['farmSale.open']);
});

test('§5.14 tasks have no chain', () => {
  const w = world();
  for (const id of ['orderPlan', 'firstGift', 'firstReturnGift', 'firstSurprise', 'breadRecipe', 'firstSeed',
    'recipeTrio', 'codex20']) {
    assert.equal(taskGuideChain(w, id, '研究'), null, id);
  }
  // A locked item sends a production task to research.
  assert.equal(taskGuideChain(w, 'firstBread', '研究'), null);
});

test('lesson metadata', () => {
  assert.equal(lessonRole('upgrade'), 'field');
  assert.equal(lessonRole('capsule'), 'tasks');
  assert.equal(lessonRole('market'), 'warehouse');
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
