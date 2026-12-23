import assert from 'node:assert/strict';
import test from 'node:test';
import economyScale from '../src/content/economy-scale.json' with { type: 'json' };
import {
  advanceWorld, arrangeStation, assignFacility, catalog, farmSaleOffer, newWorld, productionDurationMs, reserve, sell, sellFarm,
  batchUpgradeOffer, tradeOffer, unitPrice, upgradeStation,
} from '../src/game/world.ts';
import { techDefinitions, techTotalLevels, upgradeTech } from '../src/game/advancement.ts';
import { useCapsules } from '../src/game/capsules.ts';
import { decorationGroups, farmDecorKind, layoutOf, plots } from '../src/game/harbor.ts';
import { houseKinds } from '../src/game/house-catalog.ts';
import { parkingTurns } from '../src/game/parking.ts';
import { marketRate, marketUnitPrice } from '../src/game/market.ts';
import { drawQuality, qualityDrawOffer } from '../src/game/quality.ts';
import { objectives } from '../src/game/objectives.ts';
import { hoursLabel, renderAchievements, renderFarmSale, renderTasks, renderWarehouse } from '../src/view/management-pages.ts';
import { drawPlotChoices, drawVarietyChoices, openMappedLine, renderProduction, renderWorkshop } from '../src/view/production-pages.ts';
import { renderResearch, researchReadyTabs } from '../src/view/research-page.ts';
import { pageExplanation } from '../src/view/onboarding-text.ts';
import { compact } from '../src/view/numbers.ts';
import { itemName, itemSubject, objectiveTitle } from '../src/i18n/game-text.ts';
import { t } from '../src/i18n/index.ts';

const coinScale = BigInt(economyScale.coinScale);

function pageFixture(w, local = {}) {
  const calls = [];
  const ui = new Proxy({ w, local, width: 390 }, {
    get(target, method) {
      if (method in target) return target[method];
      return (...args) => {
        calls.push([method, args]);
        if (method === 'card') {
          args[0](ui);
          // Line card buttons sit in the card footer.
          args[1]?.footer?.(ui);
        }
        if (method === 'feature') args[1](ui);
        if (method === 'footer') args[0](ui);
        if (method === 'scrollList') {
          const [items, draw] = args;
          items.forEach((item, index) => draw(ui, item, index));
        }
      };
    },
  });
  const find = (method, match) => calls.findLast(([name, args]) => name === method && match(...args))?.[1];
  const click = (label) => {
    const button = find('button', (caption) => caption === label);
    if (button) return button[1]();
    const bar = find('titleBar', (_, caption) => caption === label);
    if (bar) return bar[2]();
    const group = find('buttons', (items) => items.some((item) => item.label === label));
    assert.ok(group, label);
    return group[0].find((item) => item.label === label).onClick();
  };
  const dialog = (title, local) => {
    const call = find('dialog', (name) => (typeof name === 'function' ? name() : name) === title);
    assert.ok(call, title);
    const body = pageFixture(w, local);
    call[1](body.ui);
    return { ...body, options: call[2] };
  };
  return { ui, calls, find, click, dialog };
}

test('build menu uses the standard manager banner above its existing tabs, with night duty and tab hints', () => {
  const world = newWorld(0);
  for (const [nightShift, gender, buildTab] of [
    [false, 'female', 'lines'], [false, 'female', 'houseTab'], [false, 'male', 'houseTab'],
    [false, 'male', 'decor'], [true, 'female', 'lines'], [true, 'female', 'houseTab'],
  ]) {
    world.managers.roles.construction.gender = gender;
    const view = pageFixture(world, { buildTab });
    view.ui.nightShift = nightShift;
    drawPlotChoices(view.ui);
    const [banner] = view.find('managerBanner', () => true);
    assert.equal(banner.role, nightShift ? 'robot' : 'construction');
    assert.equal(banner.gender, nightShift ? world.managers.roles.robot.gender : gender);
    assert.equal(banner.background, 'manager-art:backgrounds/construction');
    assert.equal(banner.message.text, t('harbor.constructionHelp.' + (nightShift ? 'robot' : gender) + '.' + buildTab));
    assert.deepEqual(banner.actions.map(action => action.icon), ['info', 'gift', 'switch'].map(id => 'manager-art:icons/' + id));
    assert.deepEqual(view.calls.slice(0, 2).map(([method]) => method), ['managerBanner', 'tabs']);
  }
});

test('farm sale preview and confirmation use plain description lists', () => {
  const world = newWorld(0);
  world.lifetimeProductionValue = 100_000_000n;
  const page = pageFixture(world);
  renderFarmSale(page.ui);
  page.click('出售庄园');
  for (const view of [page, page.dialog('确认出售庄园')]) {
    const lists = view.calls.filter(([name]) => name === 'detailRows').map(([, [rows]]) => rows);
    assert.equal(lists.length, 5);
    assert.deepEqual(lists[4].map(({ value }) => value), ['2', '0', '0', '0', '1', '1']);
    assert.ok(lists.flat().every(({ label, icon }) => label && !icon));
    assert.ok(lists[3].some(({ label }) => label.startsWith('首次经营交接另奖')));
    assert.equal(view.find('text', (label) => label.startsWith('点数在确认出售时领取')), undefined);
  }
});

test('warehouse shows permanent filters, current quality and price, and exact stock', () => {
  const world = newWorld(0);
  const amount = 10n ** 120n + 9n;
  const view = pageFixture(world);
  renderWarehouse(view.ui);
  assert.equal(view.find('image', (id) => id === 'warehouse'), undefined);
  assert.ok(view.find('image', (id, _, options) => id === 'warehouse-empty-v1' && options?.center));
  assert.ok(view.find('text', (label, options) => label === '库存 0' && options.align === 'center'));
  assert.ok(view.find('tabs', (tabs) => tabs.includes('中间产物')));

  world.inventory.C01 = amount;
  world.quality.C01 = '17';
  renderWarehouse(view.ui);
  assert.ok(view.find('row', (label, value) => label === '品质' && value === '17 级'));
  assert.ok(view.find('row', (label, value) => label === '单价' && value.endsWith(' 金币')));
  view.click('详情');
  const details = view.dialog('小麦');
  assert.ok(details.find('item', (id, label) => id === 'C01' && label === '小麦'));
  assert.ok(details.find('fullNumber', (value) => value === amount));
  assert.ok(details.find('fullNumber', (value) => value === 17n));
});

test('warehouse keeps sold-out items until the next run starts', () => {
  const world = newWorld(0);
  assert.ok(assignFacility(world, 'C', 0, 'C01'));
  advanceWorld(world, productionDurationMs(world, 'C01'));
  assert.ok(sell(world, 'C01', 100));

  const soldOut = pageFixture(world);
  renderWarehouse(soldOut.ui);
  assert.ok(soldOut.find('feature', (id) => id === 'C01'));
  assert.ok(soldOut.find('row', (label, value) => label === '库存' && value === 0n));
  assert.ok(soldOut.find('buttons', (items) => items.some((item) => item.label === '出售' && item.disabled)));

  world.legacyGuideCompleted = true;
  assert.ok(sellFarm(world, farmSaleOffer(world)));
  assert.ok(world.stats.produced.C01 > 0n);
  const nextRun = pageFixture(world);
  renderWarehouse(nextRun.ui);
  assert.equal(nextRun.find('feature', (id) => id === 'C01'), undefined);
});

test('warehouse batch management selects visible stock and quotes the same percentage per item', async () => {
  const world = newWorld(0);
  world.inventory = { C01: 5n, C02: 1n, C03: 0n, I01: 7n };
  world.reserves.C01 = 4n;
  world.productionValue = 100_000n;
  // Wheat is not on the rising list, so it takes its derived fall; locked sugarcane has no rate.
  world.market = { day: '2026-11-17', used: 0, sequence: 0, rates: {} };
  const wheatRate = marketRate(world, 'C01');
  assert.ok(wheatRate < 0);
  const view = pageFixture(world, { type: '原料' });
  renderWarehouse(view.ui);
  view.click('批量管理');
  let management = view.dialog('批量管理');
  const [cards] = management.find('selectionGrid', () => true);
  assert.deepEqual(cards.map(({ id, marketRate }) => [id, marketRate]), [['C01', wheatRate], ['C02', 0]]);
  assert.ok(!management.find('slider', () => true));
  management.click('全选');
  management = view.dialog('批量管理');
  assert.ok(management.find('selectionGrid', (items) => items.every((item) => item.selected)));
  management.click('批量出售');
  let sale = management.dialog('批量出售');
  sale.click('50%');
  sale = management.dialog('批量出售');
  const expected = ['C01', 'C02'].map((id) => tradeOffer(world, id, 50));
  assert.ok(sale.find('row', (label, value) => label === '出售数量' && value === 2n));
  assert.ok(sale.find('row', (label, value) => label === '预计得款' && value === compact(expected[0].gain) + ' 金币'));
  assert.ok(sale.find('text', (message) => message.includes('动用留存库存 1')));
  sale.ui.isActive = () => true;
  sale.ui.action = (...args) => { sale.calls.push(['action', args]); return true; };
  await sale.click('确认出售');
  assert.deepEqual(sale.find('action', () => true), ['sellBatch', expected.map((expectedQuote) => ({
    id: expectedQuote.id, percent: 50, expectedQuote,
  }))]);
});

test('farm decoration cards offer empty scenery and only unlocked varieties of their own kind', () => {
  const world = newWorld(0);
  for (const [kind, variety] of [['farmField', 'C01'], ['farmPond', 'F01'], ['farmRanch', 'L01']]) {
    const edit = Object.freeze({ kind });
    const picks = [];
    const draw = view => drawVarietyChoices(view.ui, edit, farmDecorKind(kind), choice => picks.push(choice));
    world.unlocked = [];
    const empty = pageFixture(world);
    draw(empty);
    const [scenery, clear] = empty.find('buildCards', () => true);
    assert.equal(scenery.length, 1);
    assert.equal(scenery[0].label, t('harbor.emptyScenery'));
    assert.equal(scenery[0].selected, true);
    clear(scenery[0]);
    assert.deepEqual(picks, [{}]);

    world.unlocked = ['L01', 'I01', 'C01', 'M01', 'F01', 'P01'];
    const view = pageFixture(world);
    draw(view);
    const [cards, select] = view.find('buildCards', () => true);
    const choice = kind === 'farmField' ? { variety, stage: 3 } : { variety };
    assert.deepEqual(cards.map(card => card.choice), [{}, choice]);
    assert.ok(cards.every(card => card.kind === kind && !card.icon));
    assert.equal(cards[1].label, itemSubject(variety) ?? itemName(variety));
    const tabs = view.find('tabs', () => true);
    if (kind === 'farmField') assert.equal(tabs[1], 3);
    else assert.equal(tabs, undefined);
    select(cards[1]);
    assert.deepEqual(picks, [{}, choice]);
  }
});

test('field decoration stages only change the gallery until a card is picked, including stage zero', () => {
  const world = newWorld(0);
  world.unlocked = ['C01', 'C02'];
  const edit = Object.freeze({ kind: 'farmField', variety: 'C02', stage: 2 });
  const picks = [];
  const draw = (view, draft) => {
    drawVarietyChoices(view.ui, draft, farmDecorKind(draft.kind), choice => picks.push(choice));
    return view.find('buildCards', () => true);
  };
  const view = pageFixture(world);
  const [cards, , options] = draw(view, edit);
  assert.equal(options.focusAt, 2);
  assert.equal(view.ui.local.indexKeyboard, 2);
  assert.deepEqual(cards.map(card => card.selected), [false, false, true]);
  const [tabs, stage, switchStage] = view.find('tabs', () => true);
  assert.equal(stage, 2);
  assert.deepEqual(tabs.map(tab => tab.key), [0, 1, 2, 3]);
  switchStage(0);
  const [sowing, select] = draw(view, edit);
  assert.equal(view.find('tabs', () => true)[1], 0);
  assert.deepEqual(sowing.map(card => card.choice), [{}, { variety: 'C01', stage: 0 }, { variety: 'C02', stage: 0 }]);
  assert.ok(sowing.every(card => !card.selected));
  assert.deepEqual(picks, []);
  select(sowing[1]);
  assert.deepEqual(picks, [{ variety: 'C01', stage: 0 }]);
  const reopened = pageFixture(world);
  const [selected, clear, restored] = draw(reopened, Object.freeze({ ...edit, ...picks[0] }));
  assert.equal(reopened.find('tabs', () => true)[1], 0);
  assert.equal(restored.focusAt, 1);
  assert.equal(selected[1].selected, true);
  clear(selected[0]);
  assert.deepEqual(picks[1], {});
  assert.deepEqual(view.calls.filter(([name]) => name === 'action'), []);
});

test('returning from placement opens the new decoration group and keeps its card available', () => {
  const world = newWorld(0);
  world.decorationShells = 1000n;
  for (const [kind, group] of [
    ['shrub', 'vegetationTab'], ['pergola', 'roadsTab'], ['bridge', 'roadsTab'],
    ['parking', 'tourismTab'], ['tavern', 'tourismTab'],
  ]) {
    const view = pageFixture(world);
    drawPlotChoices(view.ui, undefined, kind);
    const [tabs, selected] = view.find('tabs', (_, key) => key === group);
    assert.equal(selected, group);
    assert.deepEqual(tabs.map(tab => tab.key),
      ['vegetationTab', 'roadsTab', 'leisureTab', 'sceneryTab', 'tourismTab', 'farmTab']);
    const [cards, select] = view.find('buildCards', () => true);
    const card = cards.find(item => item.kind === kind);
    assert.equal(card.label, t('harbor.' + kind));
    if (group === 'tourismTab') {
      assert.deepEqual(card.price, { shells: 1000n });
      select(card);
      assert.deepEqual(view.find('placeOnMap', () => true), [kind, 1000n, undefined]);
    }
  }
});

test('build menu places houses in a top-level tab left of decor without sub-tabs', () => {
  const world = newWorld(0);
  const base = pageFixture(world);
  drawPlotChoices(base.ui);
  assert.deepEqual(base.find('tabs', () => true)[0].map(tab => tab.key), ['lines', 'houseTab', 'decor']);

  const withPending = newWorld(0);
  withPending.pendingLines = [{ kind: 'C', index: 0 }];
  const pendingView = pageFixture(withPending);
  drawPlotChoices(pendingView.ui);
  assert.deepEqual(pendingView.find('tabs', () => true)[0].map(tab => tab.key), ['pending', 'lines', 'houseTab', 'decor']);

  const returned = pageFixture(world);
  drawPlotChoices(returned.ui, undefined, 'villa');
  assert.equal(returned.ui.local.buildTab, 'houseTab');
  const tabCalls = returned.calls.filter(([method]) => method === 'tabs');
  assert.equal(tabCalls.length, 1);
  assert.equal(tabCalls[0][1][1], 'houseTab');
  const [cards] = returned.find('buildCards', () => true);
  assert.deepEqual(cards.map(card => card.kind), [...houseKinds]);
  assert.deepEqual(cards.map(card => card.label), houseKinds.map(kind => t('harbor.' + kind)));
  assert.ok(returned.find('text', label => label === t('harbor.decorHint')));

  const staleDecor = pageFixture(world, { buildTab: 'decor', decorGroup: 'houseTab' });
  drawPlotChoices(staleDecor.ui);
  const decorTabs = staleDecor.calls.filter(([method]) => method === 'tabs');
  assert.equal(decorTabs.length, 2);
  assert.deepEqual(decorTabs[1][1][0].map(tab => tab.key),
    ['vegetationTab', 'roadsTab', 'leisureTab', 'sceneryTab', 'tourismTab', 'farmTab']);
  assert.equal(decorTabs[1][1][1], 'vegetationTab');
});

test('tourism cards disable only the full kind, recheck stale picks and reopen after retrieval', () => {
  for (const [kind, limit] of [['parking', 24], ['tavern', 12], ['tent', 12]]) {
    const world = newWorld(0);
    const lines = layoutOf(world);
    const sites = plots.filter(({ x, z }) => parkingTurns(x, z).length && !lines.some(p => p.x === x && p.z === z));
    const pieces = sites.slice(0, limit).map(({ x, z }, i) =>
      ({ kind, x, z, turn: parkingTurns(x, z)[0], instanceId: i + 1 }));
    world.decorations = pieces.slice(1);
    world.decorationOwned[kind] = BigInt(limit);
    world.decorationShells = 0n;
    const menu = plot => {
      const view = pageFixture(world);
      drawPlotChoices(view.ui, plot, kind);
      const [cards, select] = view.find('buildCards', () => true);
      return { ...view, cards, card: cards.find(item => item.kind === kind), select };
    };
    const stale = menu(sites[limit]);
    assert.equal(stale.card.disabled, false);
    assert.equal(stale.card.purchaseHint, undefined);
    world.decorations = pieces;
    stale.select(stale.card);
    assert.ok(stale.find('refresh', () => true));
    assert.equal(stale.find('placeOnMap', () => true), undefined);

    for (const plot of [undefined, sites[limit], sites[0]]) {
      const { card, cards } = menu(plot);
      assert.equal(card.disabled, true);
      assert.equal(card.purchaseHint, t('harbor.decorLimit'));
      assert.equal(card.reason, card.purchaseHint);
      assert.equal(card.price, undefined);
      assert.ok(cards.filter(item => item !== card).every(item => !item.disabled && !item.purchaseHint));
    }
    world.decorationOwned[kind]++;
    const stocked = menu();
    assert.equal(stocked.card.disabled, true);
    assert.deepEqual(stocked.card.price, { text: t('harbor.decorStock', { count: compact(1n) }) });
    world.decorations = pieces.slice(1);
    const reopened = menu();
    assert.equal(reopened.card.disabled, false);
    assert.equal(reopened.card.purchaseHint, undefined);
    reopened.select(reopened.card);
    assert.deepEqual(reopened.find('placeOnMap', () => true), [kind, 0n, undefined]);
  }
});

test('research lists each crop only in vegetation and retains the tree price for osmanthus', () => {
  for (const [id, cost] of [['C05', 200n], ['C08', 200n], ['C53', 150n]]) {
    const world = newWorld(0, '0123456789abcdef0123456789abcdef');
    world.unlocked = Object.keys(catalog.items).filter(item => item !== id);
    world.basicResearchPoints = 30_000n;
    world.decorationShells = 350n;
    const owned = structuredClone(world.decorationOwned);
    const listings = () => Object.keys(decorationGroups).flatMap(decorGroup => {
      const view = pageFixture(world, { buildTab: 'decor', decorGroup });
      drawPlotChoices(view.ui);
      const [cards] = view.find('buildCards', () => true);
      return cards.filter(item => item.kind === 'crop' + id).map(item => [decorGroup, item.price]);
    });
    assert.deepEqual(listings(), []);
    assert.deepEqual(drawQuality(world, 'all', qualityDrawOffer(world, 'all')).unlocked, [id]);
    assert.deepEqual(listings(), [['vegetationTab', { shells: cost }]]);
    assert.deepEqual(world.decorationOwned, owned);
    assert.equal(world.decorationShells, 350n);
  }
});

test('tree and flower cards follow individual crop unlocks and recheck them on tap', () => {
  for (const [id, cost] of [['C05', 200n], ['C08', 200n], ['C53', 150n]]) {
    const world = newWorld(0);
    world.decorationShells = cost;
    const menu = () => {
      const view = pageFixture(world, { buildTab: 'decor', decorGroup: 'vegetationTab' });
      drawPlotChoices(view.ui, plots[4]);
      const [cards, select] = view.find('buildCards', () => true);
      return { ...view, cards, select };
    };
    const original = menu().cards.map(card => card.kind);
    assert.equal(original.length, 45);
    assert.ok(original.every(kind => !kind.startsWith('crop')));
    const locked = structuredClone(world);
    world.unlocked.push(id);
    const view = menu();
    const kind = 'crop' + id;
    const expected = [...original];
    expected.splice(id === 'C53' ? expected.length : 11, 0, kind);
    assert.deepEqual(view.cards.map(card => card.kind), expected);
    const card = view.cards.find(item => item.kind === kind);
    assert.equal(card.label, t('harbor.' + kind));
    assert.deepEqual(card.price, { shells: cost });
    view.ui.currentWorld = () => locked;
    view.select(card);
    assert.equal(view.find('placeOnMap', () => true), undefined);
    assert.ok(view.find('refresh', () => true));
    view.ui.currentWorld = () => world;
    view.select(card);
    assert.deepEqual(view.find('placeOnMap', () => true), [kind, cost, plots[4]]);
    assert.equal(world.decorationShells, cost);
    assert.equal(world.decorationOwned[kind], undefined);
  }
});

test('decoration cards report a shell shortage on tap and only start an affordable or stocked preview', () => {
  for (const plot of [undefined, plots[4]]) {
    for (const [balance, stock, cost] of [[299n, 0n, 300n], [300n, 0n, 300n], [0n, 1n, 0n]]) {
      const world = newWorld(0);
      world.decorationShells = balance;
      if (stock) world.decorationOwned.bench = (world.decorationOwned.bench ?? 0n) + stock;
      const before = structuredClone(world);
      const view = pageFixture(world, { buildTab: 'decor', decorGroup: 'leisureTab' });
      view.ui.currentWorld = () => world;
      drawPlotChoices(view.ui, plot);
      const [cards, select] = view.find('buildCards', () => true);
      const bench = cards.find(card => card.kind === 'bench');
      assert.ok(bench && !bench.disabled);
      assert.equal(bench.cost, cost);
      assert.equal(view.find('toast', () => true), undefined);
      assert.equal(view.find('float', () => true), undefined);
      select(bench);
      const effects = view.calls.filter(([name]) => name === 'float' || name === 'toast' || name === 'placeOnMap');
      assert.deepEqual(effects, balance < cost
        ? [['float', [t('harbor.shellShort'), { tone: 'danger' }]]]
        : [['placeOnMap', ['bench', cost, plot]]]);
      assert.deepEqual(world, before);
    }
  }
});

test('decoration card taps recheck the current balance before opening a preview', () => {
  const world = newWorld(0);
  world.decorationShells = 300n;
  const view = pageFixture(world, { buildTab: 'decor', decorGroup: 'leisureTab' });
  drawPlotChoices(view.ui);
  const [cards, select] = view.find('buildCards', () => true);
  view.ui.currentWorld = () => ({ ...world, decorationShells: 299n });
  select(cards.find(card => card.kind === 'bench'));
  assert.deepEqual(view.find('float', () => true), [t('harbor.shellShort'), { tone: 'danger' }]);
  assert.equal(view.find('toast', () => true), undefined);
  assert.equal(view.find('placeOnMap', () => true), undefined);
});

test('build menu and empty plots show the missing variety on locked production cards', () => {
  const world = newWorld(0);
  world.coins = 10n ** 12n;
  const occupied = [...layoutOf(world), ...world.decorations];
  const [empty, site] = plots.filter(({ x, z }) => !occupied.some(p => p.x === x && p.z === z));
  const cardsFor = (plot) => {
    const view = pageFixture(world, { buildTab: 'lines' });
    drawPlotChoices(view.ui, plot);
    const [cards] = view.find('buildCards', () => true);
    return Object.fromEntries(cards.map(card => [card.label, card]));
  };

  for (const plot of [undefined, empty]) {
    const cards = cardsFor(plot);
    for (const kind of ['L', 'F', 'M']) {
      const card = cards[t('production.facility.' + kind)];
      assert.ok(card.price.coins <= world.coins);
      assert.equal(card.disabled, true);
      assert.equal(card.purchaseHint, t('production.purchase.varietyLocked.' + kind));
      assert.equal(card.reason, card.purchaseHint);
    }
    for (const key of ['facility.C', 'stationName.I', 'stationName.P']) {
      const card = cards[t('production.' + key)];
      assert.equal(card.disabled, false);
      assert.equal(card.purchaseHint, undefined);
    }
  }

  world.unlocked.push('L01');
  const ranch = t('production.facility.L');
  const unlocked = cardsFor()[ranch];
  assert.equal(unlocked.disabled, false);
  assert.equal(unlocked.purchaseHint, undefined);
  world.lineGhosts = [{ kind: 'L', ...site, turn: 0 }];
  assert.equal(cardsFor()[ranch].purchaseHint, undefined);
  assert.equal(cardsFor(empty)[ranch].purchaseHint, undefined);

  world.coins = 0n;
  const short = cardsFor()[ranch];
  assert.equal(short.disabled, true);
  assert.equal(short.purchaseHint, undefined);
  assert.equal(short.reason, t('production.reason.coinsMissing', { amount: compact(short.price.coins) }));
});

test('production acceleration confirms duration while the estimated batch count changes', async () => {
  const world = newWorld(0);
  world.unlocked.push('C52');
  assert.ok(assignFacility(world, 'C', 0, 'C52'));
  world.capsules = 100n;
  const end = world.facilities.C[0].batch.end;
  advanceWorld(world, end - 60_001);
  const page = pageFixture(world);
  renderProduction(page.ui);
  page.click('加速');
  const dialog = page.dialog('加速田地');
  const [details] = dialog.find('detailRows', () => true);
  assert.equal(details[2].value, compact(0n));

  // One millisecond of normal play brings the running batch into the selected minute.
  advanceWorld(world, world.clockMs + 1);
  dialog.ui.isActive = () => true;
  dialog.ui.action = (name, ...args) => {
    assert.equal(name, 'useCapsules');
    assert.deepEqual(args, ['C', 100n, 60_000]);
    const result = useCapsules(world, ...args);
    assert.equal(result.batches, 1n);
    return true;
  };
  await dialog.click('加速');
  assert.equal(world.capsules, 0n);
  assert.equal(world.clockMs, end - 60_000);
  assert.ok(dialog.find('close', () => true));
});

test('farm batch upgrades quote all chosen plots and only submit after confirmation', async () => {
  const world = newWorld(0);
  world.coins = 10n ** 12n;
  const view = pageFixture(world);
  renderProduction(view.ui);
  view.click('批量管理');
  let management = view.dialog('批量管理 · 田地');
  assert.ok(management.find('selectionGrid', (items) => items.length === 2 && items.every((item) => !item.selected)));
  // Batch management cells draw 2D icons only, never a harbor line model.
  assert.ok(management.find('selectionGrid', (items) => items.every((item) => item.icon && !('linePreview' in item))));
  management.click('全选');
  management = view.dialog('批量管理 · 田地');
  management.click('升级');
  let dialog = management.dialog('批量升级');
  dialog.click('+5');
  dialog = management.dialog('批量升级');
  const expected = batchUpgradeOffer(world, 'C', [0, 1], 5n);
  assert.ok(dialog.find('row', (label, value, options) => label === '所需金币' && options.icon === 'coin' && value === compact(expected.cost)));
  dialog.ui.action = (...args) => { dialog.calls.push(['action', args]); return true; };
  dialog.ui.isActive = () => true;
  dialog.ui.currentWorld = () => world;
  await dialog.click('确认升级');
  // The last argument is the even-split switch, off by default.
  assert.deepEqual(dialog.find('action', () => true), ['upgradeProductionBatch', 'C', [0, 1], 5n, expected.cost, false]);
});

test('warehouse hourly chart truncates rates to whole units and abbreviates from a thousand with two truncated decimals', () => {
  const view = pageFixture(newWorld(0));
  renderWarehouse(view.ui);
  view.click('查看产出／支出图表');
  const chart = view.dialog('每小时产出与支出', { sampledValue: [
    { id: 'C01', produced: 100_099n, consumed: 99n, net: 100_000n },
    { id: 'C02', produced: 150_000_099n, consumed: 200_000_099n, net: -50_000_000n },
    { id: 'C03', produced: 0n, consumed: 99n, net: -99n },
    { id: 'C04', produced: 99n, consumed: 0n, net: 99n },
    { id: 'C05', produced: 99_999n, consumed: 199n, net: 99_800n },
    { id: 'C06', produced: 399_999n, consumed: 190_000n, net: 209_999n },
  ] });
  const rates = chart.calls.filter(([name]) => name === 'stats')
    .map(([, [columns]]) => columns.map(({ value }) => value));
  assert.deepEqual(rates, [
    ['1K', '0', '+1K'],
    ['1.5M', '2M', '−500K'],
    ['0', '0', '0'],
    ['0', '0', '0'],
    ['999', '1', '+998'],
    ['3.99K', '1.9K', '+2.09K'],
  ]);
});

test('workshop shows usable stock and reserve controls without listing deducted inputs', () => {
  const world = newWorld(0);
  world.unlocked.push('I03');
  world.inventory = { C03: 4n, I02: 1n };
  assert.ok(reserve(world, 'C03', 2n));
  assert.ok(arrangeStation(world, 'I', 0, 'I03'));

  const view = pageFixture(world);
  renderWorkshop(view.ui);
  assert.equal(view.find('row', (_, amount, options) => options?.icon === 'C03' && amount === 2n), undefined);
  assert.equal(view.find('text', (label) => label === '本批已扣材料'), undefined);
  assert.ok(view.find('materialTable', (rows) => rows.some(({ id, owned, needed }) => id === 'C03' && owned === 0n && needed === 2n)));
  view.click('调整留存');
  const reserveDialog = view.dialog('留存数量');
  assert.ok(reserveDialog.find('item', (id) => id === 'C03'));
  assert.equal(view.find('go', () => true), undefined);
  assert.ok(reserveDialog.options.onPaste({ clipboardData: { getData: () => '１２３' } }));
  assert.ok(reserveDialog.options.onKeyDown({ key: '４' }));
  assert.ok(reserveDialog.options.onKeyDown({ key: 'Backspace' }));
  assert.ok(reserveDialog.options.onPaste({ clipboardData: { getData: () => '9e4' } }));
  assert.ok(view.dialog('留存数量').find('fullNumber', (value) => value === 123n));

  world.stations.I[0].batch.inputs = null;
  renderWorkshop(view.ui);
});

test('linked sources in the workshop identify the item without linking locked items to the recipe atlas', () => {
  const world = newWorld(0);
  for (const [tab, id, station] of [['料坊', 'I03', '料坊位'], ['工房', 'P01', '工房位']]) {
    const view = pageFixture(world, { tab, id });
    renderWorkshop(view.ui);
    assert.deepEqual(view.find('item', (key) => key === id), [id, itemName(id), '在' + station + '中选择对应配方']);
    assert.equal(view.find('go', () => true), undefined);
  }
  for (const id of ['I999', 'C01', 'P01']) {
    const view = pageFixture(world, { tab: '料坊', id });
    renderWorkshop(view.ui);
    assert.equal(view.find('item', () => true), undefined);
  }
  const unlocked = pageFixture(world, { tab: '料坊', id: 'I01' });
  renderWorkshop(unlocked.ui);
  assert.ok(unlocked.find('item', (id) => id === 'I01'));
});

test('workshop replacement explains immediate changes and shows the new recipe waiting for materials', () => {
  const world = newWorld(0);
  world.unlocked.push('I03');
  world.inventory = { C03: 2n, I02: 1n };
  assert.ok(arrangeStation(world, 'I', 0, 'I03'));
  world.tech.processorSpeed = 1;
  const active = pageFixture(world);
  renderWorkshop(active.ui);
  active.click('更换配方');
  const chooser = active.dialog('选择配方');
  assert.deepEqual(chooser.find('choiceGrid', () => true)[0], [
    { id: 'I01', icon: 'I01', label: '面粉', duration: '14 秒', orderTags: [], selected: false, guide: 'choice.I01', assignmentSummary: '已安排 0 条' },
    { id: 'I03', icon: 'I03', label: '草莓果酱', duration: '39 秒', orderTags: [], selected: true, guide: 'choice.I03', assignmentSummary: '已安排 1 条' },
  ]);

  assert.ok(arrangeStation(world, 'I', 0, 'I01'));
  const waiting = pageFixture(world);
  renderWorkshop(waiting.ui);
  assert.ok(waiting.find('heading', (label) => label === '面粉'));
  assert.ok(waiting.find('badges', (badges) => badges.some(({ label, tone }) => label === '等待材料' && tone === 'blocked')));
  const reference = { type: 'station', kind: 'I', index: 0 };
  const countdown = waiting.find('countdown', (label) => label === '剩余');
  assert.ok(countdown);
  assert.deepEqual(countdown[1], reference);
  assert.equal(countdown[2].inactiveText, '暂停');
  assert.equal(countdown[2].inactiveTone, 'danger');
  assert.deepEqual(waiting.find('batchProgress', () => true), [null, reference]);
  assert.equal(waiting.find('heading', (label) => label === '草莓果酱'), undefined);
  waiting.click('更换配方');
  const [choices] = waiting.dialog('选择配方').find('choiceGrid', () => true);
  assert.equal(choices.find(({ id }) => id === 'I01').assignmentSummary, '已安排 1 条');
});

test('the task page routes land expansion by available coins without duplicating guidance on the field page', () => {
  const world = newWorld(0);
  world.stats.produced = { C01: 1n, I01: 1n, P01: 1n };
  world.stats.sold = 1n;
  world.unlocked.push('P01');
  world.coins -= 1n;

  const production = pageFixture(world);
  renderProduction(production.ui);
  assert.equal(production.find('button', (label) =>
    label.startsWith('任务 · ') || label.startsWith('扩建田地 · ')), undefined);
  assert.equal(production.find('titleBar', (label) => label === '种植地块'), undefined);
  assert.equal(production.find('image', (id) => id === 'fields'), undefined);

  const tasks = pageFixture(world);
  renderTasks(tasks.ui);
  tasks.click('前往出货');
  assert.ok(tasks.find('go', (target) => target === '仓库'));
  world.coins += 1n;
  renderTasks(tasks.ui);
  tasks.click('前往田地');
  assert.ok(tasks.find('go', (target, { tab }) => target === '庄园' && tab === '田地'));
});

test('a claimed full-technology card shows completion and receipt without a revised reward', () => {
  const world = newWorld(0);
  world.unlocked = Object.keys(catalog.items);
  world.stats.produced = { C01: 1n, I01: 1n, P01: 1n };
  world.stats.sold = 1n;
  world.stats.plots = 1n;
  world.stats.ordersCompleted = 1n;
  world.facilities.C[0].recipe = 'C02';
  world.facilities.C[0].level = '10';
  world.reserves.C01 = 1n;
  world.stations.I[0].level = '2';
  world.stations.I.push({ level: '1' });
  world.stations.P.push({ level: '1' });
  world.taskRewards = ['techLevel1200', 'qualityCollection'];

  const tasks = pageFixture(world, { tab: '已完成' });
  renderTasks(tasks.ui);
  assert.equal(tasks.find('heading', (title) => title === '科技全满'), undefined);

  const view = pageFixture(world, { tab: '已达成' });
  renderAchievements(view.ui);
  const cardFor = (title) => {
    const start = view.calls.findIndex(([kind, args]) => kind === 'heading' && args[0] === title);
    assert.ok(start >= 0, title);
    const next = view.calls.findIndex(([kind], index) => kind === 'heading' && index > start);
    return view.calls.slice(start + 1, next < 0 ? undefined : next);
  };
  const card = cardFor('科技全满');
  const target = compact(techTotalLevels);
  assert.ok(card.some(([kind, [text]]) => kind === 'text' && text.includes(target)));
  assert.equal(card.some(([kind]) => kind === 'rewards'), false);
  assert.ok(card.some(([kind, [progress, label, , options]]) => kind === 'titleBar' &&
    progress === target + ' / ' + target && label === '已达成' && options.disabled));
  // Older receipts have no timestamp. Other earned achievements still show their rewards.
  assert.equal(view.find('text', (value) => value.startsWith('达成于')), undefined);
  const quality = objectives(world).achievements.find(({ id }) => id === 'qualityCollection');
  assert.ok(cardFor(objectiveTitle(quality)).some(([kind]) => kind === 'rewards'));
});

// Production line cards and details show the line's own harbor model (linePreview) beside the item they produce.
const lineCard = (view, index = 0) =>
  view.find('feature', (_, __, options) => options.style === 'facility' && options.linePreview?.index === index);

for (const kind of ['C', 'L', 'F', 'M', 'I', 'P']) {
  const workshop = kind === 'I' || kind === 'P';
  const id = kind + '01';
  const place = t((workshop ? 'production.stationName.' : 'production.facility.') + kind);
  const chooser = t('production.choose.' + (workshop ? 'recipe' : kind));
  const guide = 'slot.' + kind + '.0.';
  const action = (view, name) => view.calls.flatMap(([method, args]) => method === 'buttons' ? args[0] : [])
    .find((button) => button.guide === guide + name);

  test(`${kind} line details pass the header kind and offer the card's assignment action only when empty`, () => {
    for (const recipe of [null, id]) {
      const world = newWorld(0);
      if (!world.unlocked.includes(id)) world.unlocked.push(id);
      (workshop ? world.stations : world.facilities)[kind] = [{ level: '1', recipe, batch: null }];
      const source = workshop ? catalog.items[id].sources[0] : undefined;
      for (const entry of ['full', 'compact', 'tile', 'map']) {
        const view = pageFixture(world, { focusSource: source });
        if (entry === 'map') openMappedLine(view.ui, kind, 0);
        else {
          world.settings.cardZoom = { [kind]: entry === 'tile' ? 2 : entry === 'compact' ? 1 : 0 };
          if (workshop) renderWorkshop(view.ui, kind);
          else renderProduction(view.ui, kind);
          if (entry === 'tile') {
            const [[tile], open] = view.find('productionTiles', () => true);
            open(tile);
          } else {
            const card = view.find(entry === 'compact' ? 'row' : 'feature', (_, __, options) => options?.guide === guide + 'open');
            card[2].onClick();
          }
        }
        const direct = entry === 'tile' || entry === 'map';
        if (!recipe && direct) {
          assert.ok(view.dialog(chooser).find('choiceGrid', (items) => items.some((item) => item.id === id)));
          continue;
        }
        const details = view.dialog(t('production.common.detailsTitle', { place }));
        assert.equal(details.options.lineDetailKind, kind, entry);
        const assign = action(details, 'assign');
        if (recipe) {
          assert.equal(assign, undefined, entry);
          if (direct) assert.ok(action(details, 'switch'), entry);
          continue;
        }
        assert.equal(assign.label, action(view, 'assign').label, entry);
        assert.equal(assign.tone, 'green', entry);
        assert.ok(!assign.disabled, entry);
        assert.ok(action(details, 'upgrade'), entry);
        assign.onClick();
        const picker = details.dialog(chooser);
        assert.ok(picker.find('choiceGrid', (items) => items.some((item) => item.id === id)));
        if (workshop) assert.ok(picker.find('tabs', (_, selected) => selected === source), entry);
      }
    }
  });
}

test('each crop, livestock and fish facility card previews its own line and names its item', () => {
  const world = newWorld(0);
  const base = structuredClone(world.facilities);
  for (const [kind, tab] of [['C', '田地'], ['L', '畜牧'], ['F', '鱼塘']]) {
    const ids = Object.keys(catalog.items).filter((id) => catalog.items[id].kind === kind);
    for (const id of [...ids, null]) {
      // Only the first line changes, so the farm keeps its two base fields.
      world.facilities[kind] = [{ level: '1', recipe: id, batch: null }, ...base[kind].slice(1)];
      const view = pageFixture(world, { tab });
      renderProduction(view.ui);
      const card = lineCard(view);
      assert.ok(card, kind + ' ' + id);
      assert.equal(card[0], id);
      assert.deepEqual(card[2].linePreview, { kind, index: 0 });
    }
  }
});

test('a linked raw item on no line shows its small item icon on every facility page', () => {
  const world = newWorld(0);
  for (const [kind, tab, id, place] of [['C', '田地', 'C02', '田地'], ['L', '畜牧', 'L01', '养殖场'],
    ['F', '鱼塘', 'F01', '鱼塘'], ['M', '矿洞', 'M01', '矿洞']]) {
    const view = pageFixture(world, { tab, id });
    renderProduction(view.ui);
    assert.deepEqual(view.find('item', (key) => key === id), [id, itemName(id), '在' + place + '中安排生产'], id);
    assert.equal(view.find('feature', (art) => art === id || String(art).startsWith('scene-')), undefined, id);
  }
});

test('active livestock main cards and details preview the same line without a separate animation', () => {
  const world = newWorld(0);
  const ids = Object.keys(catalog.items).filter((id) => catalog.items[id].kind === 'L');
  world.unlocked.push(...ids);
  for (const id of ids) {
    world.facilities.L = [{ level: '1', recipe: null, batch: null }];
    assert.ok(assignFacility(world, 'L', 0, id));
    const view = pageFixture(world, { tab: '畜牧' });
    renderProduction(view.ui);
    const [art, , options] = lineCard(view);
    assert.equal(art, id);
    assert.deepEqual(options.linePreview, { kind: 'L', index: 0 }, id);
    assert.equal(options.livestockAnimation, undefined);
    assert.equal(options.plotAnimation, undefined);
    options.onClick();
    const details = view.dialog('养殖场详情');
    const [detailArt, , detailOptions] = details.find('feature', () => true);
    assert.equal(detailArt, id);
    assert.deepEqual(detailOptions.linePreview, { kind: 'L', index: 0 });
    assert.equal(detailOptions.livestockAnimation, undefined);

    world.facilities.L[0].batch = null;
    const idle = pageFixture(world, { tab: '畜牧' });
    renderProduction(idle.ui);
    assert.deepEqual(lineCard(idle)[2].linePreview, { kind: 'L', index: 0 });
  }
});

test('livestock choices identify the animal while details and upgrades preview the line', () => {
  const world = newWorld(0);
  world.unlocked = ['L01', 'L10'];
  world.facilities.L = [{ level: '1', recipe: null, batch: null }];
  assert.ok(assignFacility(world, 'L', 0, 'L01'));
  world.facilities.L[0].recipe = 'L10';
  const view = pageFixture(world, { tab: '畜牧' });
  renderProduction(view.ui);

  const [art, , options] = lineCard(view);
  assert.equal(art, 'L01');
  options.onClick();
  const details = view.dialog('养殖场详情');
  assert.ok(details.find('feature', (id, _, settings) => id === 'L01' &&
    settings.linePreview?.kind === 'L' && settings.linePreview.index === 0));
  assert.equal(details.find('feature', (id) => String(id).startsWith('scene-')), undefined);
  assert.ok(details.find('row', (label, value) => label === '产出品项' && value === itemName('L01')));

  view.click('更换品种');
  const choices = view.dialog('选择牲畜');
  assert.deepEqual(choices.find('choiceGrid', () => true)[0].map(({ icon, label }) => [icon, label]), [
    ['livestock-L01', itemSubject('L01')], ['livestock-L10', itemSubject('L10')],
  ]);

  view.click('升级');
  const upgrade = view.dialog('升级养殖场');
  assert.ok(upgrade.find('feature', (id, _, settings) => id === 'L10' &&
    settings.linePreview?.kind === 'L' && settings.linePreview.index === 0));
  assert.equal(upgrade.find('feature', (id) => String(id).startsWith('scene-')), undefined);
  assert.ok(upgrade.find('row', (label, _, settings) => label.startsWith('本批') && settings.icon === 'L01'));
  assert.ok(upgrade.find('row', (label, _, settings) => label === '下批产出' && settings.icon === 'L10'));
});

test('all livestock choices use separate animal icons while warehouse art keeps the output items', () => {
  const world = newWorld(0);
  const ids = Object.keys(catalog.items).filter((id) => catalog.items[id].kind === 'L');
  world.unlocked.push(...ids);
  world.facilities.L = [{ level: '1', recipe: 'L01', batch: null }];
  const farm = pageFixture(world, { tab: '畜牧' });
  renderProduction(farm.ui);
  farm.click('更换品种');
  const choices = farm.dialog('选择牲畜').find('choiceGrid', () => true)[0];
  assert.deepEqual(choices.map(({ id, icon, label }) => [id, icon, label]),
    ids.map((id) => [id, 'livestock-' + id, itemSubject(id)]));

  world.inventory = Object.fromEntries(ids.map((id) => [id, 3n]));
  const warehouse = pageFixture(world);
  renderWarehouse(warehouse.ui);
  const art = warehouse.calls.filter(([name]) => name === 'feature').map(([, args]) => args[0]);
  assert.deepEqual(art.sort(), [...ids].sort());
  assert.ok(art.every((id) => !id.startsWith('livestock-') && !id.startsWith('scene-')));
});

test('crop selection uses individual icons for all unlocked choices in one grid', () => {
  const world = newWorld(0);
  const ids = ['C01', 'C02', 'C03', 'C04', 'C05', 'C06', 'C07', 'C51'];
  world.unlocked.push(...ids.slice(1));
  const view = pageFixture(world, { tab: '田地' });
  renderProduction(view.ui);
  view.click('播种');
  const chooser = view.dialog('选择作物');
  assert.deepEqual(chooser.find('choiceGrid', () => true)[0].map(({ id, icon }) => [id, icon]), ids.map((id) => [id, id]));
});

test('research keeps the recipe and tech camera state and separates both point balances', () => {
  const world = newWorld(0);
  world.coins = 100_000n * coinScale;
  world.researchPoints = 10n ** 120n + 9n;
  world.basicResearchPoints = 101n;
  const local = { scroll: 0 };
  const view = pageFixture(world, local);
  const redraw = (tab) => {
    local.tab = tab;
    view.calls.length = 0;
    renderResearch(view.ui);
    return view.find('tree', () => true)?.[0];
  };
  const points = () => view.find('balance', (label) => label === '高级研发点');
  const recipes = redraw('品种配方');
  const [tabs, , , options] = view.find('tabs', () => true);
  assert.deepEqual(tabs.map(({ key }) => key), ['品质', '品种配方', '经营改良']);
  assert.deepEqual(tabs.map(({ label }) => label), ['研究', '配方图谱', '经营改良']);
  // The recipe atlas is a preview and never carries the indicator.
  assert.deepEqual(options.indicatorTabs, new Set(['品质', '经营改良']));
  // The recipe atlas holds unlocked recipes only.
  assert.deepEqual(recipes.nodes.map(({ id }) => id).sort(),
    world.unlocked.filter((id) => Object.hasOwn(catalog.items, id)).sort());
  assert.equal(recipes.onToggleStatus, undefined);
  assert.equal(points(), undefined);
  recipes.view.zoom = 0.72;
  assert.equal(redraw('品质'), undefined);
  // The quality list is a choice grid of every unlocked item with its quality level.
  const [qualityCells] = view.find('choiceGrid', () => true);
  assert.deepEqual(qualityCells.map(({ icon }) => icon).sort(), [...world.unlocked].sort());
  assert.ok(qualityCells.every(({ id, label, duration }) => label === itemName(id) && duration === '品质 1 级'));
  assert.deepEqual(view.find('balance', (label) => label === '普通研发点'),
    ['普通研发点', 101n, { variant: 'efficiency', icon: 'research-point-basic' }]);
  assert.equal(points(), undefined);
  const improvement = redraw('经营改良');
  assert.notEqual(improvement.view, recipes.view);
  assert.deepEqual(improvement.nodes.find(({ id }) => id === 'fishCycle').requires, ['fishYield']);
  assert.deepEqual(improvement.groups, ['通用', '农业', '畜牧', '水产', '矿业', '料坊', '工房', '市场', '行脚商', '订单']);
  assert.equal(improvement.nodes.length, techDefinitions.length);
  assert.ok(improvement.nodes.every(({ group }) => improvement.groups.includes(group)));
  assert.deepEqual(points(), ['高级研发点', world.researchPoints, { variant: 'efficiency', icon: 'research-point' }]);
  assert.equal(redraw('品种配方').view.zoom, 0.72);
});

test('research opens on the research tab and the recipe atlas previews unlocked recipes only', () => {
  const world = newWorld(0);
  world.coins = 100_000n * coinScale;
  world.unlocked.push('P01');
  const opened = pageFixture(world, {});
  renderResearch(opened.ui);
  assert.equal(opened.ui.local.tab, '品质');
  const view = pageFixture(world, { tab: '品种配方' });
  renderResearch(view.ui);
  const [tree] = view.find('tree', () => true);
  for (const id of ['C01', 'I01', 'P01']) {
    tree.onSelect(id);
    const details = view.dialog(itemSubject(id) ?? itemName(id));
    const [rows] = details.find('detailRows', (group) => group.some(({ label }) => label === '解锁'));
    // The quality row follows the unlock row and shows the current quality level.
    assert.deepEqual(rows.map(({ label }) => label), ['解锁', '品质', catalog.items[id].kind.startsWith('C') ? '基础周期' : '基础耗时']);
    assert.equal(details.find('materialTable', () => true), undefined);
    assert.equal(details.find('badges', () => true), undefined);
    assert.equal(details.find('buttons', (buttons) => buttons.some(({ label }) => label === '研发')), undefined);
  }
  const ids = tree.nodes.map(({ id }) => id);
  assert.ok(ids.includes('P01'));
  assert.ok(!ids.includes('C02'));
  assert.ok(tree.nodes.every(({ status, tone }) => status === '已解锁' && tone === 'done'));
  // A link to a locked item opens the research tab without a recipe detail.
  const locked = pageFixture(world, { tab: '品种配方', id: 'C02', openResearchItem: true });
  renderResearch(locked.ui);
  assert.equal(locked.ui.local.tab, '品质');
  assert.equal(locked.find('dialog', () => true), undefined);
});

test('research keeps workshop and market groups in tree order in the finder', () => {
  const view = pageFixture(newWorld(0), { tab: '经营改良' });
  renderResearch(view.ui);
  const [tree] = view.find('tree', () => true);
  assert.ok(!tree.nodes.some(({ id }) => id === 'workshopSpeed'));
  for (const [group, prefix] of [['农业', 'crop'], ['畜牧', 'livestock'], ['水产', 'fish'], ['矿业', 'mining']]) {
    for (const suffix of ['Processing', 'Refining']) {
      assert.equal(tree.nodes.find(({ id }) => id === prefix + suffix).group, group);
    }
  }
  const market = tree.nodes.filter(({ group }) => group === '市场');
  assert.deepEqual(market.map(({ id }) => id).sort(),
    ['marketForecast', 'marketManipulation', 'marketPromotion', 'premiumSales']);
  const idsInGroup = (name) => tree.nodes.filter(({ group }) => group === name).map(({ id }) => id).sort();
  assert.deepEqual(idsInGroup('行脚商'), ['merchantBargaining', 'merchantRestock']);
  assert.deepEqual(idsInGroup('订单'), ['orderExpansion', 'orderNegotiation', 'orderPremium']);
  tree.onFind();
  const [, draw] = view.find('dialog', (title) => title === '查找节点');
  const finder = pageFixture(view.ui.w);
  draw(finder.ui);
  const marketTabs = finder.find('tabs', (tabs) => tabs.some(({ label }) => label === '市场'));
  assert.deepEqual(marketTabs[0].map(({ key }) => key), ['全部', ...tree.groups]);
  const withoutGuide = ({ guide, ...node }) => node;
  assert.deepEqual(finder.find('indexRows', () => true)[0], tree.nodes.map(withoutGuide));
  for (const [label, prefix] of [['料坊', 'processor'], ['工房', 'refinery']]) {
    const nodes = tree.nodes.filter(({ group }) => group === label);
    assert.deepEqual(nodes.map(({ id }) => id), [prefix + 'Speed', prefix + 'Lines']);
    marketTabs[2](marketTabs[0].find((tab) => tab.label === label).key);
    draw(finder.ui);
    assert.deepEqual(finder.find('indexRows', () => true)[0], nodes.map(withoutGuide));
  }
  marketTabs[2](marketTabs[0].find(({ label }) => label === '市场').key);
  draw(finder.ui);
  const [matches, select] = finder.find('indexRows', () => true);
  assert.deepEqual(matches, market.map(withoutGuide));
  select(matches.find(({ id }) => id === 'premiumSales'));
  assert.equal(tree.view.focus, 'premiumSales');
});

test('technology details use dedicated art, short effects and only unmet requirements', () => {
  const view = pageFixture(newWorld(0), { tab: '经营改良' });
  renderResearch(view.ui);
  const [tree] = view.find('tree', () => true);
  const open = (id) => {
    tree.onSelect(id);
    return view.dialog(tree.nodes.find((node) => node.id === id).label);
  };
  for (const [id, icon, label, from, to] of [
    ['marketForecast', 'tech-market-forecast', '明日首次行情', '未解锁', '可查看'],
    ['marketManipulation', 'tech-market-manipulation', '每日行情重置次数', '0 次', '1 次'],
    ['marketPromotion', 'tech-market-promotion', '涨价名额比例', '10%', '11%'],
    ['premiumSales', 'tech-premium-sales', '新行情最高售价倍率', '1.90 倍', '2.01 倍'],
    ['merchantRestock', 'tech-merchant-restock', '行脚商每日手动换货次数', '0 次', '1 次'],
    ['merchantBargaining', 'tech-merchant-bargaining', '行脚商售价相对仓库价', '2.00 倍', '1.95 倍'],
    ['basicResearchRate', 'tech-basic-research-rate', '交付订单获得普通研发点的倍率', '100%', '104%'],
  ]) {
    const details = open(id);
    assert.equal(tree.nodes.find((node) => node.id === id).icon, icon);
    assert.ok(details.find('feature', (art) => art === icon));
    assert.deepEqual(details.find('detailRows', () => true)[0], [{ label, value: { from, to } }]);
    assert.equal(details.find('text', () => true), undefined);
  }
  for (const [id, icon] of [
    ['cropLines', 'tech-crop-lines'], ['livestockLines', 'tech-livestock-lines'],
    ['fishLines', 'tech-fish-lines'], ['miningLines', 'tech-mining-lines'],
    ['processorLines', 'tech-processor-lines'], ['refineryLines', 'tech-refinery-lines'],
  ]) {
    const details = open(id);
    assert.equal(tree.nodes.find((node) => node.id === id).icon, icon);
    assert.ok(details.find('feature', (art) => art === icon));
    const [rows] = details.find('levelTable', () => true);
    assert.equal(rows.length, 100);
    assert.equal(rows[0].state, 'next');
    assert.equal(rows[99].cost, compact(245_525n));
  }
  const delegation = open('delegation');
  assert.deepEqual(delegation.find('detailRows', () => true)[0], [
    { label: '离线结算上限', value: { from: '6 小时', to: '6 小时 36 分' } },
  ]);
  assert.equal(delegation.find('text', () => true), undefined);

  const landPurchase = open('cropBuy');
  assert.deepEqual(landPurchase.find('detailRows', () => true)[0], [
    { label: '购地费用降幅', value: { from: '0%', to: '1%' } },
  ]);
  assert.deepEqual(landPurchase.find('badges', () => true)[0], [{ from: '0 级', to: '1 级' }]);
  assert.deepEqual(open('cropUpgrade').find('detailRows', () => true)[0], [
    { label: '地块升级费用降幅', value: { from: '0%', to: '1%' } },
  ]);
  for (const [id, icon, label] of [
    ['processorSpeed', 'tech-processor-speed', '料坊生产速率加成'],
    ['refinerySpeed', 'tech-refinery-speed', '工房生产速率加成'],
  ]) {
    const details = open(id);
    assert.equal(tree.nodes.find((node) => node.id === id).icon, icon);
    assert.ok(details.find('feature', (art) => art === icon));
    assert.deepEqual(details.find('detailRows', () => true)[0], [{ label, value: { from: '0%', to: '2%' } }]);
    const [rows] = details.find('levelTable', () => true);
    assert.equal(rows.length, 50);
    assert.equal(rows[0].state, 'next');
    assert.equal(rows[49].cost, compact(1_115_533n));
    view.ui.w.tech[id] = 50;
    const full = open(id);
    assert.deepEqual(full.find('detailRows', () => true)[0], [{ label, value: '100%' }]);
    assert.ok(full.find('levelTable', () => true)[0].every(({ state }) => state === 'owned'));
    assert.equal(full.find('buttons', () => true), undefined);
  }
  view.ui.w.tech.cropUpgrade = 50;
  assert.deepEqual(open('cropUpgrade').find('detailRows', () => true)[0], [
    { label: '地块升级费用降幅', value: '50%' },
  ]);
  view.ui.w.tech.marketForecast = 1;
  assert.deepEqual(open('marketForecast').find('detailRows', () => true)[0], [
    { label: '明日首次行情', value: '可查看' },
  ]);

  view.ui.w.tech.fishYield = 20;
  const fishCycle = open('fishCycle');
  assert.deepEqual(fishCycle.find('detailRows', () => true)[0].map(({ label, value }) => [label, value]), [
    ['已解锁' + itemSubject('F05'), '未达成'],
  ]);
});

test('research puts manager help after the percentage only for a guaranteed recipe', () => {
  const world = newWorld(0);
  const chanceRow = () => {
    const view = pageFixture(world);
    view.ui.pageHelp = (topic, role) => () => view.calls.push(['explain', [topic, role]]);
    renderResearch(view.ui);
    const row = view.find('row', (label) => label === t('research.quality.unlockChance'));
    assert.equal(view.find('explain', () => true), undefined);
    return { view, row };
  };
  const checkGuaranteed = () => {
    const { view, row } = chanceRow();
    const [, value, options] = row;
    assert.equal(value, '100%');
    assert.equal(options.helpAfterValue, true);
    options.help();
    assert.deepEqual(view.find('explain', () => true), ['fixedUnlock', 'research']);
    assert.equal(view.find('action', () => true), undefined);
  };

  checkGuaranteed();
  // A late save still has one introductory recipe missing and one regular candidate.
  world.qualityDraws = 500n;
  world.unlocked = Object.keys(catalog.items).filter((id) => id !== 'PM05' && id !== 'C03');
  checkGuaranteed();
  world.unlocked.push('PM05');
  const { row } = chanceRow();
  assert.equal(row[1], `${qualityDrawOffer(world).unlockChanceBasisPoints / 100}%`);
  assert.equal(row[2]?.help, undefined);
  world.unlocked.push('C03');
  assert.equal(chanceRow().row, undefined);
});

test('the research manager has a distinct guaranteed recipe explanation for each voice', () => {
  const lines = ['female', 'male'].map((gender) => {
    const line = pageExplanation('fixedUnlock', gender);
    assert.ok(line?.trim());
    assert.equal(line, t(`research.quality.fixedUnlockHelp.${gender}`));
    return line;
  });
  assert.notEqual(lines[0], lines[1]);
});

test('quality offers single and all draws without a target, and only ordinary points activate it', async () => {
  const world = newWorld(0);
  world.coins = 0n;
  world.researchPoints = 0n;
  world.basicResearchPoints = 650n;
  assert.ok(researchReadyTabs(world).has('品质'));
  const view = pageFixture(world, { tab: '品质' });
  let unlocked = [];
  view.ui.action = (...args) => {
    view.calls.push(['action', args]);
    return { count: 6n, gains: { C01: 4n, I01: 2n }, unlocked };
  };
  renderResearch(view.ui);
  // Quality cells open the recipe detail; they never pick a draw target.
  const [cells, openCell] = view.find('choiceGrid', () => true);
  openCell(cells[0]);
  assert.ok(view.dialog(itemSubject(cells[0].id) ?? itemName(cells[0].id)));
  assert.equal(view.find('action', () => true), undefined);
  await view.click('全部研究（6 次）');
  assert.deepEqual(view.find('action', () => true), ['drawQuality', 'all', qualityDrawOffer(world, 'all')]);
  const results = view.dialog('研究结果');
  assert.ok(results.find('row', (label, value) => label === '小麦' && value === '+4 级'));
  assert.ok(results.find('row', (label, value) => label === '面粉' && value === '+2 级'));
  // Without new recipes there is no new recipe section and no reveal.
  assert.equal(results.find('heading', (label) => label === '获得新配方！'), undefined);
  assert.equal(results.find('unlockReveal', () => true), undefined);
  unlocked = ['P01'];
  await view.click('全部研究（6 次）');
  const withRecipe = view.dialog('研究结果');
  const headings = withRecipe.calls.filter(([name]) => name === 'heading').map(([, [label]]) => label);
  assert.deepEqual(headings, ['获得新配方！', '品质提升']);
  const [entries, options] = withRecipe.find('unlockReveal', () => true);
  const recipeName = itemSubject('P01') ?? itemName('P01');
  assert.deepEqual(entries.map(({ onClick, ...entry }) => entry), [{ icon: 'P01', label: recipeName, value: '已解锁' }]);
  // Each new recipe card opens that recipe's detail above the results.
  entries[0].onClick();
  assert.ok(withRecipe.find('dialog', (title) => (typeof title === 'function' ? title() : title) === recipeName));
  assert.equal(typeof options.startedAt, 'number');
  world.basicResearchPoints = 99n;
  renderResearch(view.ui);
  assert.ok(!researchReadyTabs(world).has('品质'));
  assert.ok(view.find('buttons', (buttons) => buttons.every(({ disabled }) => disabled)));
});

test('market entry, pricing and item marks follow the run gate and all three selection surfaces', () => {
  const world = newWorld(0);
  world.productionValue = 99_999n;
  // Wheat rises 200%; flour is not on the rising list, so it takes its derived fall.
  world.market = { day: '2026-11-17', sequence: 0, used: 0, rates: { C01: 200 } };
  world.inventory = { C01: 10n, I01: 10n };
  const warehouse = pageFixture(world);
  renderWarehouse(warehouse.ui);
  assert.equal(warehouse.find('buttons', (buttons) => buttons.some(({ label }) => label === '市场行情')), undefined);
  world.productionValue += 1n;
  const flourRate = marketRate(world, 'I01');
  assert.ok(flourRate < 0);
  renderWarehouse(warehouse.ui);
  warehouse.click('市场行情');
  const marketLocal = {};
  const market = warehouse.dialog('市场行情', marketLocal);
  const [marketTabs, selectedTab, selectTab] = market.find('tabs', () => true);
  assert.deepEqual(marketTabs.map(({ key, label }) => [key, label]), [['rising', '涨价'], ['falling', '跌价']]);
  assert.equal(selectedTab, 'rising');
  const [rising] = market.find('choiceGrid', () => true);
  assert.deepEqual(rising.map(({ id, duration, marketRate: rate }) => [id, duration, rate]), [['C01', '450 金币', 200]]);
  selectTab('falling');
  const falling = warehouse.dialog('市场行情', marketLocal);
  const [fallingCells] = falling.find('choiceGrid', () => true);
  const flour = fallingCells.find(({ id }) => id === 'I01');
  assert.equal(flour.marketRate, flourRate);
  assert.equal(flour.duration, compact(marketUnitPrice(world, 'I01')) + ' 金币');
  assert.ok(fallingCells.every(({ id, marketRate: rate }) => id !== 'C01' && rate < 0));
  assert.ok(warehouse.find('heading', (label, options) => label === '小麦' && options.marketRate === 200));
  const farm = pageFixture(world, { tab: '田地' });
  renderProduction(farm.ui);
  farm.click('播种');
  const fields = farm.dialog('选择作物');
  assert.ok(fields.find('choiceGrid', (items) => items.some(({ id, marketRate }) => id === 'C01' && marketRate === 200)));
  const workshop = pageFixture(world, { tab: '料坊' });
  renderWorkshop(workshop.ui);
  workshop.click('选择配方');
  const recipes = workshop.dialog('选择配方');
  assert.ok(recipes.find('choiceGrid', (items) => items.some(({ id, marketRate }) => id === 'I01' && marketRate === flourRate)));
});

test('production details show facility yield technology and station upgrades starting with the next batch', () => {
  const world = newWorld(0);
  world.coins = 10_000n * coinScale;
  world.researchPoints = 150n;
  world.inventory.C01 = 2n;
  world.facilities.C[0].level = '20';
  assert.ok(assignFacility(world, 'C', 0, 'C01'));
  assert.ok(arrangeStation(world, 'I', 0, 'I01'));
  assert.ok(upgradeTech(world, 'cropYield'));
  assert.ok(upgradeStation(world, 'I', 0, 1n));
  world.quality.C01 = '4';
  world.productionValue = 100_000n;
  world.market = { day: '2026-11-17', sequence: 0, used: 0, rates: { C01: 200 } };
  const farm = pageFixture(world, { tab: '田地' });
  renderProduction(farm.ui);
  // The total uses today's market price.
  assert.ok(farm.find('row', (label, value) => label === '总价' && value === compact(50n * marketUnitPrice(world, 'C01'))));
  farm.find('feature', (id, _, options) => id === 'C01' && options.linePreview?.kind === 'C' && options.linePreview.index === 0)[2].onClick();
  const field = farm.dialog('田地详情');
  assert.ok(field.find('row', (label, value) => label === '本批产出' && value === '50 份'));
  assert.ok(field.find('row', (label, value) => label === '下批产出' && value === '51 份'));
  const workshop = pageFixture(world);
  renderWorkshop(workshop.ui);
  workshop.find('feature', (id, __, options) => id === 'I01' &&
    options?.linePreview?.kind === 'I' && options.linePreview.index === 0)[2].onClick();
  const mill = workshop.dialog('料坊位详情');
  assert.ok(mill.find('row', (label, value) => label === '本批产出' && value === '12 件'));
  assert.ok(mill.find('row', (label, value) => label === '下批产出' && value === '24 件'));
  assert.ok(mill.find('materialTable', (rows) => rows.some(({ id, needed }) => id === 'C01' && needed === 4n)));
});

test('research finder opens the new brewing gift box details without panning the tree', () => {
  // The recipe atlas and its finder list unlocked recipes only, so every recipe is unlocked here.
  const world = newWorld(0);
  world.unlocked = Object.keys(catalog.items);
  const view = pageFixture(world, { tab: '品种配方' });
  renderResearch(view.ui);
  const [tree] = view.find('tree', () => true);
  tree.onFind();
  const [, draw] = view.find('dialog', (title) => title === '查找节点');
  const finder = pageFixture(view.ui.w);
  // Tabs are { key, label }: pick the tab by its displayed label and select its internal key.
  const filter = (label) => {
    const [tabs, , onSelect] = finder.find('tabs', (items) => items.some((item) => item.label === label));
    onSelect(tabs.find((item) => item.label === label).key);
    finder.calls.length = 0;
    draw(finder.ui);
  };
  draw(finder.ui);
  // The recipe finder filters by source (全部／农业／畜牧／水产／矿业) and kind.
  const [sourceTabs] = finder.find('tabs', (items) => items.some((item) => item.label === '农业'));
  assert.deepEqual(sourceTabs.map(({ label }) => label), ['全部', '农业', '畜牧', '水产', '矿业']);
  filter('农业');
  filter('商品');
  const [nodes, select] = finder.find('indexRows', () => true);
  assert.deepEqual(nodes.map(({ id }) => id), tree.nodes.map(({ id }) => id)
    .filter((id) => catalog.items[id].kind.startsWith('P') && catalog.items[id].sources.includes('农业')));
  select(nodes.find(({ id }) => id === 'P180'));
  assert.ok(finder.find('close', () => true));
  assert.equal(finder.find('dialog', () => true), undefined);
  // Back on the page, the recipe's detail opens once and the tree keeps its viewport.
  view.calls.length = 0;
  renderResearch(view.ui);
  assert.equal(tree.view.focus, undefined);
  assert.ok(view.find('dialog', (title) => title === itemName('P180')));
  view.calls.length = 0;
  renderResearch(view.ui);
  assert.equal(view.find('dialog', (title) => title === itemName('P180')), undefined);
});

test('durations of an hour or more read as hours and whole minutes rounded up', () => {
  assert.equal(hoursLabel(3600), '1 小时');
  assert.equal(hoursLabel(3601), '1 小时 1 分');
  assert.equal(hoursLabel(5400), '1 小时 30 分');
  assert.equal(hoursLabel(14_400), '4 小时');
  assert.equal(hoursLabel(86_399), '24 小时');
});
