import { activeGuideTask, objectives } from '../game/objectives.ts';
import { catalog, facilityOffer, stationOffer, stationUpgradeOffer, stationRequirements } from '../game/world.ts';
import { techDefinitions, techOffer } from '../game/advancement.ts';
import { qualityDrawOffer } from '../game/quality.ts';
import { activeMerchantHoldQuantity } from '../game/orders.ts';
import { orderGuideTarget } from '../game/play-guides.ts';
import { expeditionStatus } from '../game/expedition.ts';
import { merchantStatus } from '../game/merchant.ts';
import { marketIsActive, marketProductionGate } from '../game/market.ts';
import { managerIds, managerStatus } from '../game/managers.ts';
import { compact } from './numbers.ts';
import { getLocale, t, tList } from '../i18n/index.ts';
import { itemName, itemSubject, objectiveCondition, objectiveTitle, sourceLabel, techName } from '../i18n/game-text.ts';
import {
  helpVoice, productionHelpCopy, taskHelpCopy, tutorialDestination, otherStationCopy, researchHelpCopy, contextHelpCopy,
  introductionKey, mixedProductContext, mixedProductNotScheduled,
} from './manager-help-text.ts';

const facilityKinds = { 田地: 'C', 畜牧: 'L', 鱼塘: 'F', 矿洞: 'M' };
const stationKinds = { 料坊: 'I', 工房: 'P' };
// Display names by kind; the text is read from the language pack when the guidance is built.
const placeName = (kind) => t('help.places.' + kind);
const purchaseName = (kind) => t('help.purchases.' + kind);
const additionKinds = new Set(['C', 'I', 'P']);
const assignmentName = (kind) => t('help.assignments.' + kind);
const replacementName = (kind) => t('help.replacements.' + kind);
const taskCache = new WeakMap();
const tutorialCache = new WeakMap();
const researchFocusCache = new WeakMap();
const upgradeCache = new WeakMap();
const researchHelpCache = new WeakMap();
// Every 「」 term is emphasized; extra terms cover unquoted keywords.
const quotedTerms = (text, extra = []) => [...new Set([...extra, ...[...text.matchAll(/「([^」]+)」/g)].map((match) => match[1])])];
const tutorial = (text, emphasis = []) => ({ text, emphasis, priority: 2, expression: 'smile' });
// Guidance that already names where to go (sell in the warehouse, the next task's page) takes no destination prefix.
const elsewhere = (text) => ({ text, here: false });
const spoken = (step) => typeof step === 'string' ? { text: step, here: true } : step ?? null;

function guideState(world) {
  let state = taskCache.get(world);
  if (!state) {
    const active = activeGuideTask(world);
    const { guide } = objectives(world);
    const branches = new Map();
    if (world.stats.sold > 0n) for (const task of guide) {
      if (task.branch && !task.done && !branches.has(task.branch)) branches.set(task.branch, task);
    }
    state = { active, branches: [...branches.values()], main: guide.filter((task) => !task.branch && !task.done) };
    taskCache.set(world, state);
  }
  return state;
}

const isMixedProduct = (item) => item?.kind.startsWith('P') && item.sources.length >= 2;

const ofKind = (kind) => (item) => item.kind === kind;
// Tasks whose item may still be locked, with the kind of item research draws may unlock for them
// (help.research.targets). The livestock, fish and mine purchase tasks also wait for research while their
// facility kind has no unlocked variety, since the facility cannot be bought before (facilityOffer.varietyLocked).
const researchGoals = {
  livestockIntro: ['L', ofKind('L')], buildLivestock: ['L', ofKind('L')], collectLivestock: ['L', ofKind('L')],
  fishIntro: ['F', ofKind('F')], buildFish: ['F', ofKind('F')], collectFish: ['F', ofKind('F')],
  miningIntro: ['M', ofKind('M')], buildMine: ['M', ofKind('M')], collectMining: ['M', ofKind('M')],
  firstLivestockProcessing: ['IL', ofKind('IL')], firstFishProcessing: ['IF', ofKind('IF')],
  firstMiningProcessing: ['IM', ofKind('IM')],
  firstMixedProduct: ['mixed', isMixedProduct],
  recipeTrio: ['product', (item) => item.kind.startsWith('P')],
};
// Purchase tasks among them: once a variety is unlocked the research page sends the player back to buy.
const purchaseGoals = { livestockIntro: 'L', buildLivestock: 'L', fishIntro: 'F', buildFish: 'F', miningIntro: 'M', buildMine: 'M' };
const itemIds = Object.keys(catalog.items);
const researchIds = Object.keys(catalog.research).filter((id) => Object.hasOwn(catalog.items, id)).sort();

// While the task's item is locked, the guide and the task card's 「前往」 point to research: { target } names the kind
// of item research draws may unlock. Draws are random, so no single item or prerequisite is named. Null otherwise.
export function guideResearchFocus(world, taskId) {
  const goal = researchGoals[taskId];
  if (!goal) return null;
  let cached = researchFocusCache.get(world);
  if (!cached) { cached = new Map(); researchFocusCache.set(world, cached); }
  if (cached.has(taskId)) return cached.get(taskId);
  const [target, predicate] = goal;
  const matches = (id) => catalog.items[id] && predicate(catalog.items[id]);
  const ready = taskId !== 'recipeTrio' && world.unlocked.some(matches);
  const unlocked = new Set(world.unlocked);
  const locked = !ready && researchIds.some((id) => !unlocked.has(id) && matches(id));
  const focus = locked ? { target } : null;
  cached.set(taskId, focus);
  return focus;
}

function targetPage(task) {
  // Merchant tabs share a single page and manager, unlike production tabs.
  return task.target === '行脚商' ? task.target : task.tab ?? task.target;
}

function taskPage(world, task) {
  return guideResearchFocus(world, task.id) ? '研究' : targetPage(task);
}

function matchesPage(world, task, page) {
  if (task.id === 'stationUpgrade') return page === '料坊' || page === '工房';
  if (page === '研究' && guideResearchFocus(world, task.id)) return true;
  return targetPage(task) === page;
}

function slotsFor(world, kind) {
  return world.facilities[kind] ?? world.stations[kind];
}

// The banner and the task card's guide pick the same crop and field. An existing
// assignment or no field leaves the spoken status in place without a button chain.
export function firstSwitchTarget(world) {
  const target = firstUnlocked(world, (item, id) => id !== 'C01' && item.kind === 'C');
  if (!target) return null;
  const slots = world.facilities.C ?? [];
  if (slots.some((slot) => slot.recipe === target)) return { target, index: -1 };
  const planted = slots.findIndex((slot) => slot.recipe === 'C01');
  return { target, index: planted >= 0 ? planted : slots.findIndex((slot) => !slot.recipe) };
}

// what: the kind of item research may unlock; points: basic research points are short of one research draw.
function researchDetails(world, { target }) {
  return { what: t('help.research.targets.' + target), points: !qualityDrawOffer(world, 'single').affordable };
}

// A lack of points sends the player to earn them. Suppress both the task page's
// destination and the order-waiting transition to a draw they cannot make.
function researchStep(speaker, type, details) {
  const text = taskHelpCopy(speaker, type, details);
  return details.points ? elsewhere(text) : text;
}

function fixedUnlockStep(world, speaker, type, id) {
  if (!qualityDrawOffer(world, 'single').affordable) {
    return researchStep(speaker, 'breadLack', { name: itemName(id), points: true });
  }
  const text = taskHelpCopy(speaker, type);
  return type === 'firstSwitch' ? elsewhere(text) : text;
}

function lockedStep(world, task, type, speaker) {
  const focus = guideResearchFocus(world, task.id);
  return focus ? researchStep(speaker, type, {
    branch: sourceLabel(task.branch), ...researchDetails(world, focus),
  }) : null;
}

function purchaseStep(world, kind, speaker) {
  const quote: any = Object.hasOwn(world.facilities, kind) ? facilityOffer(world, kind) : stationOffer(world, kind);
  const purchase = purchaseName(kind);
  // No unlocked variety of this kind: the facility cannot be bought yet, so the step is research.
  if (quote?.varietyLocked) {
    return researchStep(speaker, 'purchaseLocked', { purchase, ...researchDetails(world, { target: kind }) });
  }
  if (quote && !quote.affordable) return elsewhere(productionHelpCopy(speaker, 'funds', { purchase }));
  if (!slotsFor(world, kind).length) return productionHelpCopy(speaker, 'buy', { purchase });
  const addition = additionKinds.has(kind);
  return productionHelpCopy(speaker, addition ? 'addMore' : 'buyMore', {
    purchase, what: addition ? t('help.additions.' + kind) : undefined,
  });
}

function assignStep(world, kind, id, speaker, { scheduledSlot, notScheduledCopy, preferredIndex }: any = {}) {
  const slots = slotsFor(world, kind);
  const name = itemSubject(id) ?? itemName(id);
  if (!slots.length) return purchaseStep(world, kind, speaker);
  if (!world.unlocked.includes(id)) return productionHelpCopy(speaker, 'locked', { name: itemName(id) });
  const assigned = scheduledSlot ?? slots.find((slot) => slot.recipe === id);
  if (assigned?.batch) return productionHelpCopy(speaker, 'running', { name });
  if (assigned) {
    const missing = (kind === 'I' || kind === 'P') && stationRequirements(world, id, assigned.level)
      .find(({ owned, needed }) => owned < needed);
    return missing ? productionHelpCopy(speaker, 'missing', {
      name, index: slots.indexOf(assigned) + 1, place: placeName(kind), item: itemName(missing.id),
    }) : productionHelpCopy(speaker, 'ready', { name });
  }
  const index = preferredIndex >= 0 ? preferredIndex : Math.max(0, slots.findIndex((slot) => !slot.recipe));
  const occupied = slots[index].batch?.id ?? slots[index].recipe;
  const button = occupied ? replacementName(kind) : assignmentName(kind);
  const details = { index: index + 1, place: placeName(kind), button, name };
  return notScheduledCopy ? notScheduledCopy(details) : productionHelpCopy(speaker, 'empty', details);
}

// Some slot is below the target but none below it can pay for one more level: earn coins first.
function upgradeNeedsCoins(world, kind, target) {
  const slots = slotsFor(world, kind);
  const quote = world.facilities[kind] ? facilityOffer : stationUpgradeOffer;
  return slots.some((slot) => BigInt(slot.level) < target) &&
    !slots.some((slot, index) => BigInt(slot.level) < target && quote(world, kind, index, 1n)?.affordable);
}

// Upgrade tasks: [kind, target level]. stationUpgrade uses the processing station, as on the task page.
const upgradeTasks: Record<string, any> = { firstUpgrade: ['C', 2n], fieldLevel10: ['C', 10n], livestockUpgrade: ['L', 5n],
  fishUpgrade: ['F', 5n], miningUpgrade: ['M', 5n], stationUpgrade: ['I', 2n] };

// True when the task manager tells an upgrade task to earn coins first; the task card then goes to the warehouse.
export function guideNeedsCoins(world, taskId) {
  const entry = upgradeTasks[taskId];
  return Boolean(entry) && upgradeNeedsCoins(world, ...(entry as [any, any]));
}

function upgradeStep(world, kind, target, speaker) {
  const slots = slotsFor(world, kind);
  if (!slots.length) return purchaseStep(world, kind, speaker);
  if (!slots.some((slot) => BigInt(slot.level) < target)) return otherStationCopy(speaker);
  if (upgradeNeedsCoins(world, kind, target)) {
    return elsewhere(productionHelpCopy(speaker, 'upgradeFunds', { place: placeName(kind), target }));
  }
  // The copy points to batch upgrade instead of naming a slot or a step count.
  return productionHelpCopy(speaker, 'upgrade', { place: placeName(kind), target });
}

// Use catalog order for both the spoken assignment and its choice button.
export function firstUnlocked(world, predicate) {
  const unlocked = new Set(world.unlocked);
  return itemIds.find((id) => unlocked.has(id) && predicate(catalog.items[id], id));
}

function mixedProductStep(world, task, speaker) {
  const slots = slotsFor(world, 'P');
  const qualifies = (slot) => isMixedProduct(catalog.items[slot.recipe]);
  const scheduledSlot = slots.find((slot) => slot.batch && qualifies(slot)) ?? slots.find(qualifies);
  const id = scheduledSlot?.recipe ?? firstUnlocked(world, isMixedProduct);
  return id ? assignStep(world, 'P', id, speaker, { scheduledSlot, notScheduledCopy: mixedProductNotScheduled })
    : lockedStep(world, task, 'mixedLocked', speaker);
}

// Locked order still short of stock: the one with the fewest pieces left, after the merchant's hold.
function orderStock(world, speaker) {
  const left = (order) => {
    const have: bigint = (world.inventory[order.item] ?? 0n) - (activeMerchantHoldQuantity(world, order.item) as bigint);
    return order.count - (have > 0n ? have : 0n);
  };
  const order = world.orders.active.filter((entry) => entry.status === 'locked')
    .reduce((best, entry) => !best || left(entry) < left(best) ? entry : best, null);
  return taskHelpCopy(speaker, 'orderStock', { left: compact(left(order)), item: itemName(order.item) });
}

// No order yet: minutes until the next check, plus the next unfinished main task to do meanwhile.
function orderWaiting(world, speaker) {
  const minutes = Math.max(1, Math.ceil((world.orders.nextAttemptMs - world.clockMs) / 60000));
  const next = guideState(world).main.find((task) => task.id !== 'firstOrder');
  const page = next && taskPage(world, next);
  const step = next && taskInstruction(world, next, page, speaker);
  return elsewhere(taskHelpCopy(speaker, 'orderWaiting', {
    minutes, next: step?.text ?? '', page: step?.here ? page : '',
  }));
}

function taskContext(task, text) {
  return text && task.id === 'firstMixedProduct' ? mixedProductContext(objectiveTitle(task), text) : text;
}

function taskInstruction(world, task, page, speaker, showDestination = false) {
  const step = spoken(taskStep(world, task, page, speaker));
  if (!step) return null;
  const text = showDestination && step.here ? tutorialDestination(speaker, page, step.text) : step.text;
  return { text: taskContext(task, text), here: step.here };
}

function taskStep(world, task, page, speaker) {
  if (speaker.role === 'robot') speaker = { ...speaker, page };
  switch (task.id) {
    case 'firstHarvest': return assignStep(world, 'C', 'C01', speaker);
    case 'firstFlour': return assignStep(world, 'I', 'I01', speaker);
    case 'firstOrder': {
      if (!world.orders.active.length) {
        return world.orders.nextAttemptMs === null ? taskHelpCopy(speaker, 'orderProduction') : orderWaiting(world, speaker);
      }
      const step = orderGuideTarget(world)?.step;
      if (step === 'deliverNow') return taskHelpCopy(speaker, 'firstOrder');
      if (step === 'deliver') return taskHelpCopy(speaker, 'orderReady');
      if (world.orders.active.some((order) => order.status === 'locked')) return orderStock(world, speaker);
      return taskHelpCopy(speaker, 'firstOrder');
    }
    case 'breadRecipe': return fixedUnlockStep(world, speaker, task.id, 'P01');
    case 'firstSeed': return fixedUnlockStep(world, speaker, task.id, 'C02');
    case 'recipeTrio': {
      const focus = guideResearchFocus(world, task.id);
      return focus ? researchStep(speaker, 'recipeNext', researchDetails(world, focus)) : taskHelpCopy(speaker, task.id);
    }
    case 'firstTech': {
      const ready = techDefinitions.some((definition) => {
        const offer = techOffer(world, definition.key);
        return offer?.eligible && offer.affordable;
      });
      return ready ? taskHelpCopy(speaker, 'firstTech') : elsewhere(taskHelpCopy(speaker, 'firstTechPoints'));
    }
    case 'delegationTech':
      return techOffer(world, 'delegation')?.affordable ? taskHelpCopy(speaker, 'delegationTech')
        : elsewhere(taskHelpCopy(speaker, 'delegationTechPoints'));
    case 'codex20': {
      const affordable = qualityDrawOffer(world, 'single').affordable;
      return elsewhere(taskHelpCopy(speaker, task.id, affordable ? {} : { points: true, task: objectiveCondition(task) }));
    }
    case 'firstSale': case 'reserveStock': return taskHelpCopy(speaker, task.id);
    case 'firstBread': return assignStep(world, 'P', 'P01', speaker);
    case 'firstPlot': return purchaseStep(world, 'C', speaker);
    case 'firstUpgrade': return upgradeStep(world, ...(upgradeTasks.firstUpgrade as [any, any]), speaker);
    case 'firstSwitch': {
      const choice = firstSwitchTarget(world);
      return choice ? assignStep(world, 'C', choice.target, speaker, { preferredIndex: choice.index })
        : fixedUnlockStep(world, speaker, 'firstSwitch', 'C02');
    }
    case 'addProcessor': return purchaseStep(world, 'I', speaker);
    case 'addRefinery': return purchaseStep(world, 'P', speaker);
    case 'stationUpgrade': return upgradeStep(world, page === '工房' ? 'P' : 'I', 2n, speaker);
    case 'fieldLevel10': return upgradeStep(world, 'C', 10n, speaker);
    case 'livestockIntro': case 'buildLivestock': return purchaseStep(world, 'L', speaker);
    case 'fishIntro': case 'buildFish': return purchaseStep(world, 'F', speaker);
    case 'miningIntro': case 'buildMine': return purchaseStep(world, 'M', speaker);
    case 'collectLivestock': case 'collectFish': case 'collectMining': {
      const kind = { collectLivestock: 'L', collectFish: 'F', collectMining: 'M' }[task.id];
      const id = firstUnlocked(world, (item) => item.kind === kind);
      return id ? assignStep(world, kind, id, speaker) : lockedStep(world, task, 'collectLocked', speaker);
    }
    case 'livestockUpgrade': case 'fishUpgrade': case 'miningUpgrade':
      return upgradeStep(world, { livestockUpgrade: 'L', fishUpgrade: 'F', miningUpgrade: 'M' }[task.id], 5n, speaker);
    case 'firstLivestockProcessing': case 'firstFishProcessing': case 'firstMiningProcessing': {
      const kind = { firstLivestockProcessing: 'IL', firstFishProcessing: 'IF', firstMiningProcessing: 'IM' }[task.id];
      const id = firstUnlocked(world, (item) => item.kind === kind);
      return id ? assignStep(world, 'I', id, speaker) : lockedStep(world, task, 'processingLocked', speaker);
    }
    case 'firstMixedProduct': return mixedProductStep(world, task, speaker);
    case 'orderPlan': case 'firstChallenge': case 'firstGift': return taskHelpCopy(speaker, task.id);
    case 'firstExpedition': {
      const { unlocked, producedCount } = expeditionStatus(world);
      return unlocked ? taskHelpCopy(speaker, task.id) : taskHelpCopy(speaker, 'expeditionLocked', { count: compact(producedCount) });
    }
    case 'merchantTrade': return taskHelpCopy(speaker, merchantStatus(world).unlocked ? task.id : 'merchantLocked');
    case 'marketSale': return marketIsActive(world) ? taskHelpCopy(speaker, task.id)
      : taskHelpCopy(speaker, 'marketLocked', { value: compact(marketProductionGate) });
    case 'firstReturnGift': return taskHelpCopy(speaker,
      managerIds.some((id) => managerStatus(world, id)?.claim) ? 'returnReady' : 'returnWait');
    case 'firstCapsule': return taskHelpCopy(speaker, world.capsules < 100n ? 'capsuleLack' : task.id);
    case 'firstSurprise': return elsewhere(taskHelpCopy(speaker, task.id));
    // The sale stays closed until the main line is done (farmSaleOffer.guideLocked); that copy names 「任务」 itself.
    case 'newFarm':
      if (activeGuideTask(world)) return elsewhere(taskHelpCopy(speaker, 'newFarmLocked'));
      return task.gateMet ? taskHelpCopy(speaker, 'newFarm') : elsewhere(taskHelpCopy(speaker, 'newFarmGate'));
    default: return null;
  }
}

const pageRoles = { 任务: 'tasks', 田地: 'field', 畜牧: 'livestock', 鱼塘: 'fish', 矿洞: 'mine',
  料坊: 'processing', 工房: 'refining', 仓库: 'warehouse', 研究: 'research', 图鉴: 'estate', 出售庄园: 'estate', 订单中心: 'orders',
  行脚商: 'merchant', 商业: 'commerce', 娱乐: 'entertainment', 房屋: 'house', 角色管理: 'estate' };
// The language is part of the key: cached guidance holds text in the language it was built in.
const speakerKey = (speaker) => speaker.role + ':' + speaker.gender + ':' + getLocale();

// The task page speaks for the active main task, or the first shown unfinished branch task once the main line is
// done; other pages speak for the active main task or the first branch task whose place matches.
export function managerTutorial(world, page, speaker) {
  speaker = helpVoice(speaker, pageRoles[page]);
  const key = page + ':' + speakerKey(speaker);
  let cached = tutorialCache.get(world);
  if (!cached) { cached = new Map(); tutorialCache.set(world, cached); }
  if (cached.has(key)) return cached.get(key);
  const state = guideState(world);
  const task = page === '任务' ? state.active ?? state.branches[0] ?? null
    : state.active && matchesPage(world, state.active, page) ? state.active
      : state.branches.find((task) => matchesPage(world, task, page));
  let result = null;
  if (task) {
    const destination = taskPage(world, task);
    const step = taskInstruction(world, task, page === '任务' ? destination : page, speaker, page === '任务');
    if (step) result = { ...tutorial(step.text, quotedTerms(step.text)), taskId: task.id };
  }
  cached.set(key, result);
  return result;
}

const guideCache = new WeakMap();
const kindPages = { C: '田地', L: '畜牧', F: '鱼塘', M: '矿洞', I: '料坊', P: '工房' };

// Coins a task card sends to the warehouse for: where they are spent next, and whether they are still short.
function earnTarget(world, taskId) {
  if (taskId === 'firstPlot') return { page: '田地', button: purchaseName('C'), short: !facilityOffer(world, 'C')?.affordable };
  const entry = upgradeTasks[taskId];
  return entry ? { page: kindPages[entry[0]], button: t('help.buttons.batchManage'), short: guideNeedsCoins(world, taskId) } : null;
}

// Guidance for a task-card arrival: what task `taskId` needs on `page` right now, in the page manager's voice and
// without a destination prefix. Main and branch guide tasks only; null when the task is done or the page has nothing
// to do for it. Landing pages: the task's own page (the 料坊 or 工房 page for stationUpgrade), the warehouse when the
// card sent the player to earn coins, the research page while the task's item is locked.
export function managerTaskGuide(world, taskId, page, speaker) {
  speaker = helpVoice(speaker, pageRoles[page]);
  const key = taskId + ':' + page + ':' + speakerKey(speaker);
  let cached = guideCache.get(world);
  if (!cached) { cached = new Map(); guideCache.set(world, cached); }
  if (cached.has(key)) return cached.get(key);
  const task = objectives(world).guide.find((entry) => entry.id === taskId);
  let text = null;
  if (task && !task.done) {
    const own = targetPage(task);
    if (taskId === 'stationUpgrade' ? page === '料坊' || page === '工房' : page === own) {
      text = taskInstruction(world, task, page, speaker)?.text ?? null;
    } else if (page === '仓库') {
      const earn = earnTarget(world, taskId);
      if (earn) text = taskHelpCopy(speaker, earn.short ? 'earn' : 'earnDone', earn);
    } else if (page === '研究') {
      text = guideResearchFocus(world, taskId) ? taskInstruction(world, task, page, speaker)?.text ?? null
        : purchaseGoals[taskId] ? taskHelpCopy(speaker, 'researchDonePurchase', { page: own, purchase: purchaseName(purchaseGoals[taskId]) })
          : researchGoals[taskId] ? taskContext(task, taskHelpCopy(speaker, 'researchDone', { page: own })) : null;
    }
  }
  const result = text ? { text, emphasis: quotedTerms(text), expression: 'smile' } : null;
  cached.set(key, result);
  return result;
}

export function managerUpgradeMessages(world, page, speaker) {
  speaker = helpVoice(speaker, pageRoles[page]);
  const key = page + ':' + speakerKey(speaker);
  let cached = upgradeCache.get(world);
  if (!cached) { cached = new Map(); upgradeCache.set(world, cached); }
  if (cached.has(key)) return cached.get(key);
  const kind = facilityKinds[page] ?? stationKinds[page];
  const messages = [];
  if (kind) {
    const facilities = Boolean(facilityKinds[page]);
    const slots = slotsFor(world, kind);
    const quote = facilities ? facilityOffer : stationUpgradeOffer;
    // One hint per page when anything can be upgraded; batch upgrade covers every slot at once.
    if (slots.some((slot, index) => quote(world, kind, index, 1n)?.affordable)) {
      const text = productionHelpCopy(speaker, 'upgradeReady', { place: placeName(kind) });
      messages.push({ text, priority: 1, emphasis: quotedTerms(text), expression: 'smile' });
    }
  }
  cached.set(key, messages);
  return messages;
}

export function managerUpgradeHelp(world, page, speaker) {
  return managerUpgradeMessages(world, page, speaker)[0] ?? null;
}

export function managerResearchHelp(world, tab, speaker) {
  speaker = helpVoice(speaker, 'research');
  const key = tab + ':' + speakerKey(speaker);
  let cached = researchHelpCache.get(world);
  if (!cached) { cached = new Map(); researchHelpCache.set(world, cached); }
  if (cached.has(key)) return cached.get(key);
  const messages = [];
  if (tab === '品质') {
    const single = qualityDrawOffer(world, 'single');
    if (single?.affordable) {
      const all = qualityDrawOffer(world, 'all');
      const text = researchHelpCopy(speaker, 'quality', { all: all.affordable && all.count > 1n });
      messages.push({ text, emphasis: quotedTerms(text), expression: 'smile', priority: 1 });
    }
  } else if (tab === '经营改良') {
    for (const definition of techDefinitions) {
      const offer = techOffer(world, definition.key);
      if (!offer?.eligible || !offer.affordable) continue;
      const text = researchHelpCopy(speaker, 'tech', { name: techName(definition.key) });
      messages.push({ text, emphasis: quotedTerms(text), expression: 'smile', priority: 1 });
    }
  }
  cached.set(key, messages);
  return messages;
}

export function managerContextHelp(role, gender, type, details: any = {}) {
  const text = contextHelpCopy(role, gender, type, details);
  if (!text) return null;
  const introduction = type === 'introduction' ? introductionKey(details.page) : null;
  const emphasis = quotedTerms(text, introduction ? tList('help.introductionEmphasis.' + introduction) : []);
  return { text, emphasis, expression: type === 'missing' ? 'sad' : 'smile' };
}
