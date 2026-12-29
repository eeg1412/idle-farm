import { catalog, facilityOffer, stationRequirements } from '../game/world.ts';
import { marketRate } from '../game/market.ts';
import { merchantStatus } from '../game/merchant.ts';
import { expeditionStatus } from '../game/expedition.ts';
import { hasDeliverableOrder } from '../game/orders.ts';
import {
  giftAllProtectedItems, managerDailyAffinityCap, managerGiftLimit, managerGiftRemaining, managerIds,
  managerPassiveSummary, managerRewardLevelCap, managerStatus, planGiftAll, quoteGiftAll,
  quoteManagerGift,
} from '../game/managers.ts';
import { decorationQuote } from '../game/decoration-economy.ts';
import { entertainmentKinds, isEntertainmentKind } from '../game/entertainment-catalog.ts';
import { managerCapsuleLimit } from '../game/house-capsules.ts';
import { houseKinds } from '../game/house-catalog.ts';
import type { CloudSaveView } from '../platform/cloud-save-types.ts';
import { saveManagerHint } from './cloud-save-page.ts';
import { managerCharacters } from './manager-dialogue.ts';
import { hasCommerceRestockAlert, hasPlacedShop, shopManagerHint } from './commerce-page.ts';
import type { ShopKind } from '../game/shop-catalog.ts';
import { managerTutorial, managerUpgradeMessages, managerResearchHelp, managerContextHelp } from './manager-help.ts';
import { robotCharacterHelpCopy } from './manager-help-text.ts';
import { compact } from './numbers.ts';
import { getLocale, t, tList } from '../i18n/index.ts';
import { itemName } from '../i18n/game-text.ts';
import { pageLabel } from '../i18n/nav-text.ts';

export const managerPages = {
  任务: 'tasks', 经营: 'estate', 畜牧: 'livestock', 田地: 'field', 矿洞: 'mine', 鱼塘: 'fish',
  料坊: 'processing', 工房: 'refining', 仓库: 'warehouse', 研究: 'research', 行脚商: 'merchant', 订单中心: 'orders',
  商业: 'commerce', 娱乐: 'entertainment', 房屋: 'house',
  角色管理: 'estate', 成就: 'estate', 统计: 'estate', 出售庄园历史: 'estate', 图鉴: 'estate', 出售庄园: 'estate', 设置: 'estate',
};

const estateIntroductionPages = new Set(['角色管理', '成就', '统计', '出售庄园历史', '图鉴', '出售庄园', '设置', '商业', '娱乐', '房屋']);

const facilities = { field: 'C', livestock: 'L', fish: 'F', mine: 'M' };
const workshops = { processing: 'I', refining: 'P' };
// Text is read from the language pack when a page or dialog is drawn.
const facilityHelpEmphasis = (id) => tList('help.facilityEmphasis.' + id);
const contextPlaceName = (id) => t('help.places.' + (facilities[id] ?? workshops[id]));
const assignmentName = (id) => t('help.assignments.' + (facilities[id] ?? workshops[id]));
const silent = { muted: true, fontSize: 14 };
const produceForAffinity = () => t('managers.info.produceForAffinity');
const giftTypes = ['all', 'raw', 'processed', 'product'];
const giftType = (item) => item.kind[0] === 'I' ? 'processed' : item.kind[0] === 'P' ? 'product' : 'raw';
const amount = (value) => t('managers.units.coins', { value: compact(value) });
const pieces = (value) => t('managers.units.pieces', { value: compact(value) });
const points = (value) => t('managers.units.points', { value });
const levelText = (level) => t('managers.units.level', { level });
export const managerBackground = (id) => 'manager-art:backgrounds/' + id;
const portrait = (id, gender, expression) => 'manager-art:portraits/' + id + '/' + gender + '-' + expression;
const actionIcon = (name) => 'manager-art:icons/' + name;
const nameOrder = (a, b) => a.localeCompare(b, getLocale());
const wishText = () => t('managers.gift.wish');
const availableStatus = (count, wanted) => t('managers.gift.available', { pieces: pieces(count) })
  + (wanted ? t('managers.gift.wishSuffix') : '');
const dailyRatio = (gain, cap) => subunits(gain, 100n) + ' / ' + subunits(cap, 100n);

// Filter buttons in the same form as tabs(); the selection is kept by key, never by the shown label.
function filterButtons(panel, keys, selected, label, onSelect, options) {
  panel.buttons(keys.map((key) => ({
    label: label(key), onClick: () => onSelect(key), tone: key === selected ? 'green' : 'plain',
  })), options);
}

function subunits(value, base) {
  const whole = value / base;
  const remainder = value % base;
  if (!remainder || whole >= 10000n) return compact(whole);
  const width = String(base).length - 1;
  return compact(whole) + '.' + String(remainder).padStart(width, '0').replace(/0+$/, '');
}

function affinityNeedsProduction(status) {
  return status.valueToDailyCap > 0n && status.affinityFundingRemaining === 0n;
}

// Daily affinity bar: full and complete-styled once the day's cap is reached.
function dailyAffinityProgress(target, gain, cap) {
  if (gain >= cap) target.goalProgress(1, { complete: true });
  else target.goalProgress(Number(gain) / Number(cap));
}

// Affinity levels have no cap; every level shows progress toward the next one.
function levelProgress(status) {
  return { progress: status.affinity - status.threshold, target: status.nextThreshold - status.threshold };
}

function giftAffinitySummary(panel, status) {
  panel.row(t('managers.info.level'), levelText(status.level), { compact: true, noWrap: true });
  const { progress, target } = levelProgress(status);
  panel.goalProgress(Number(progress) / Number(target));
  panel.text(t('managers.gift.levelProgress', { progress: subunits(progress, 100n), target: subunits(target, 100n) }), silent);
  panel.row(t('managers.info.dailyAffinity'), points(dailyRatio(status.dailyGain, status.dailyCap)), {
    compact: true, noWrap: true,
  });
}

function giftGainEntry(status, quote) {
  const capRises = quote && status.id === 'estate' && status.level < managerRewardLevelCap && quote.level > status.level;
  const atDailyCap = status.dailyGain >= status.dailyCap || Boolean(quote && !capRises && status.dailyGain + quote.gain >= status.dailyCap);
  return {
    label: t('managers.gift.gain'),
    value: (quote ? t('managers.gift.gainValue', { value: subunits(quote.gain, 100n) }) : '—')
      + (atDailyCap ? t('managers.gift.atDailyCap') : ''),
    tone: atDailyCap ? 'danger' : 'plain', noWrap: !atDailyCap,
  };
}

function managerResearchTab(ui) {
  const item = ui.local.id && Object.hasOwn(catalog.items, ui.local.id);
  const linked = item && ui.w.unlocked.includes(ui.local.id);
  // Same choice as renderResearch: the research tab, or the recipe atlas for a link to an unlocked recipe.
  const requested = ['品种配方', '品质', '经营改良'].includes(ui.local.tab) ? ui.local.tab : linked ? '品种配方' : '品质';
  if (linked && requested === '经营改良') return '品种配方';
  return item && !linked && requested === '品种配方' ? '品质' : requested;
}

function managerHelp(ui, id, help, researchReady, page, speaker) {
  // The build dialog has no task destination. Its active tab supplies the banner hint.
  if (id === 'construction') {
    const voice = speaker.role === 'robot' ? 'robot' : speaker.gender;
    return [characterHelpMessage(t('harbor.constructionHelp.' + voice + '.' + (ui.local.buildTab ?? 'lines')))];
  }
  const world = ui.w;
  const tutorial = managerTutorial(world, page, speaker);
  const tab = managerResearchTab(ui);
  const techTutorial = tutorial && ['firstTech', 'delegationTech'].includes(tutorial.taskId);
  // Recipe tasks are done by research draws, so their guide speaks on the research tab.
  const showTutorial = id !== 'research' || (tab === '经营改良' ? techTutorial : tab === '品质' && !techTutorial);
  return [
    showTutorial ? tutorial : null,
    ...managerContextMessages(ui, id, help, researchReady, speaker),
    ...managerUpgradeMessages(world, page, speaker),
    ...(id === 'research' ? managerResearchHelp(world, tab, speaker) : []),
  ].filter(Boolean);
}

function characterHelpMessage(text, emphasis = []) {
  return { text, emphasis: [...new Set([...emphasis, ...Array.from(text.matchAll(/「([^」]+)」/g), (match) => match[1])])] };
}

const anyStored = (world, kinds: readonly string[]) => kinds.some((kind) => decorationQuote(world, kind).stock > 0n);

// `lineIndex` (a line detail) keeps only the lines about that production line, which name no slot number.
function managerContextMessages(ui, id, help, researchReady, { role, gender }, lineIndex?: number) {
  const world = ui.w;
  const onLine = (index) => lineIndex === undefined || index === lineIndex;
  const where = (index) => lineIndex === undefined ? { index: index + 1, place: contextPlaceName(id) } : { lineDetail: true };
  if (id === 'tasks' || id === 'estate') return [];
  if (Object.hasOwn(facilities, id)) {
    const slots = world.facilities[facilities[id]];
    if (lineIndex !== undefined && !slots[lineIndex]) return [];
    if (!slots.length) {
      // No unlocked variety of this kind: the facility cannot be bought yet, so the line points to research.
      const entry = facilityOffer(world, facilities[id])?.varietyLocked ? 'locked' : 'none';
      return [characterHelpMessage(help(entry), facilityHelpEmphasis(id))];
    }
    return slots.flatMap((slot, index) => slot.recipe || !onLine(index) ? [] : [managerContextHelp(role, gender, 'empty', {
      ...where(index), button: assignmentName(id),
    })]);
  }
  if (Object.hasOwn(workshops, id)) {
    const stations = world.stations[workshops[id]];
    const messages = [];
    for (const [index, station] of stations.entries()) {
      if (!station.recipe || station.batch || !onLine(index)) continue;
      for (const missing of stationRequirements(world, station.recipe, station.level)) {
        if (missing.owned >= missing.needed) continue;
        const name = itemName(missing.id);
        messages.push(managerContextHelp(role, gender, 'missing', {
          ...where(index), item: name, button: t('help.buttons.viewSource'),
        }));
      }
    }
    for (const [index, station] of stations.entries()) if (!station.recipe && onLine(index)) messages.push(managerContextHelp(role, gender, 'idle', {
      ...where(index), button: t('help.buttons.chooseRecipe'),
    }));
    return messages;
  }
  if (id === 'warehouse') {
    // Only price rises are reported; falls never queue a line. Candidates are today's market rates
    // plus new item boosts, which marketRate also applies before the market gate.
    const candidates = new Set([...Object.keys(world.market?.rates ?? {}), ...Object.keys(world.newItemBoosts ?? {})]);
    return [...candidates].flatMap((key) => {
      const name = catalog.items[key] ? itemName(key) : undefined;
      const rate = marketRate(world, key);
      return name && world.inventory[key] > 0n && rate > 0 ? [characterHelpMessage(help(name, rate), [name])] : [];
    });
  }
  if (id === 'research') {
    const tab = managerResearchTab(ui);
    // On the recipe atlas, a research draw that can be afforded is pointed out on the research tab.
    return tab === '品种配方' && researchReady ? [characterHelpMessage(help(), [pageLabel('品质')])] : [];
  }
  if (id === 'merchant') {
    // Same tab choice as renderMerchant. The expedition tab has its own gate (production only), so the
    // stall's opening line belongs to the buy and sell tabs.
    if (!['买入', '卖出'].includes(ui.local.tab)) {
      return expeditionStatus(world).unlocked ? []
        : [characterHelpMessage(help('expedition'), [t('merchant.gate.expeditionTitle')])];
    }
    if (!merchantStatus(world).unlocked) return [characterHelpMessage(help('closed'), [t('help.emphasis.merchantConditions')])];
  }
  if (id === 'orders') {
    const { active } = world.orders;
    if (!active.length) return [characterHelpMessage(help('none'))];
    return [
      hasDeliverableOrder(world) ? characterHelpMessage(help('ready')) : null,
      active.some(({ status }) => status !== 'locked') ? characterHelpMessage(help('pending')) : null,
    ].filter(Boolean);
  }
  if (id === 'commerce' && typeof help === 'function') {
    if (!hasPlacedShop(world)) return [characterHelpMessage(help('noShop'))];
    if (hasCommerceRestockAlert(world)) return [characterHelpMessage(help('restock'))];
  }
  if (id === 'entertainment') {
    if (world.decorations?.some((item) => isEntertainmentKind(item.kind))) return [characterHelpMessage(help('running'))];
    // A stored building only has to be placed, so the page introduction speaks instead of the build line.
    return anyStored(world, entertainmentKinds) ? [] : [characterHelpMessage(help('noBuilding'))];
  }
  if (id === 'house') {
    const { houses } = managerCapsuleLimit(world);
    if (!houses.length) return anyStored(world, houseKinds) ? [] : [characterHelpMessage(help('noHouse'))];
    return [characterHelpMessage(help(houses.some((house) => !house.qualification.qualified) ? 'unqualified'
      : houses.some((house) => house.furnishedRooms < house.rooms.length) ? 'unfurnished' : 'ready'))];
  }
  return [];
}

const randomLine = (lines) => lines[Math.floor(Math.random() * lines.length)];
const nextGreetingFor = (character) => (currentText) => {
  const lines = character.hello;
  const start = lines.indexOf(currentText);
  for (let step = 1; step <= lines.length; step += 1) {
    const line = lines[(start + step) % lines.length];
    if (line !== currentText) return line;
  }
  return undefined;
};

function showManagerFeedback(ui, id, text, wanted = false, inCard = false) {
  ui.queueManagerSpeech(id, managerStatus(ui.currentWorld(), id).gender, { text, expression: wanted ? 'happy' : 'smile' }, { inCard });
}

async function receiveGift(page, panel, status, inCard = false) {
  if (!status.claim) return;
  const result = await panel.action('claimManagerGift', status.claim);
  if (!result || result === true) return;
  // Capsules beyond the holding cap stay ready; main.ts shows the holding-limit notice.
  const received = result.items.map(({ itemId, count }) => ({ icon: itemId, label: itemName(itemId), count }));
  if (result.capsules?.added > 0n) received.push({ icon: 'time-capsule', label: t('managers.returns.capsule'), count: result.capsules.added });
  if (!received.length) return;
  const appearance = managerCharacters[status.id][status.gender];
  if (!inCard) showManagerFeedback(page, status.id, appearance.received, false, inCard);
  panel.dialog(t('managers.returns.title'), (resultPanel) => {
    resultPanel.scrollList(received, (cell, { icon, label, count }) => {
      cell.row(label, '+' + compact(count), { icon });
    });
  }, { flow: 'manager-return-result' });
}

// Each specialty row: [locale key under managers.passive.roles.<id>, summary field, display divisor].
// Basis points show as percent (÷100); stepMs shows as seconds (÷1000).
const passiveRows = {
  field: [['chance', 'chanceBp', 100]],
  livestock: [['rate', 'rateBp', 100]],
  fish: [['chance', 'chanceBp', 100]],
  mine: [['rate', 'rateBp', 100]],
  processing: [['chance', 'chanceBp', 100]],
  refining: [['chance', 'chanceBp', 100]],
  warehouse: [['slots', 'slots']],
  merchant: [['budget', 'budgetPercent'], ['slots', 'slots'], ['wanted', 'wantedHighTickets'],
    ['expedition', 'expeditionBonusPercent']],
  orders: [['research', 'researchBonusPercent'], ['decayFloor', 'decayFloorPercent']],
  research: [['unlock', 'unlockChanceBp', 100], ['double', 'doubleChanceBp', 100]],
  estate: [['dailyCap', 'dailyCapBonus'], ['startingCoins', 'startingCoinsBonusPercent']],
  tasks: [['step', 'stepMs', 1000]],
  construction: [['line', 'lineDiscountPercent'], ['decor', 'decorDiscountPercent']],
  commerce: [['markup', 'markupBp', 10000, 2]],
  entertainment: [['income', 'incomeBp', 100]],
  house: [['capsules', 'capsuleLimitPercent']],
  robot: [['rate', 'rateBp', 100]],
};

function managerSpecialty(panel, id) {
  const summary = managerPassiveSummary(panel.w, id);
  // A post without an effect of its own shows no specialty.
  if (!summary || !passiveRows[id]) return;
  const { current, next } = summary;
  const formatter = new Intl.NumberFormat(getLocale());
  const base = 'managers.passive.roles.' + id;
  const name = t(base + '.name');
  panel.detailRows([
    { label: t('managers.passive.label'), value: next ? name : t('managers.passive.maxed', { name }), noWrap: true },
    ...passiveRows[id].map(([key, field, divisor = 1, decimals]: any) => {
      const numFormatter = decimals != null
        ? new Intl.NumberFormat(getLocale(), { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
        : formatter;
      const format = (effect) => t(base + '.' + key + '.value', { value: numFormatter.format(effect[field] / divisor) });
      return {
        label: t(base + '.' + key + '.label'),
        value: next ? t('managers.passive.change', { current: format(current), next: format(next) }) : format(current),
        noWrap: true,
      };
    }),
  ]);
}

export function managerInfo(page, id, { inCard = false } = {}) {
  const role = managerCharacters[id];
  page.dialog(() => t('managers.info.title'), (panel) => {
    const status = managerStatus(panel.w, id);
    const character = role[status.gender];
    panel.local.managerRole = id;
    panel.card((card) => card.feature(portrait(id, status.gender, panel.managerExpression(id, status.gender, { inCard })), (copy) => {
      copy.heading(character.name, { size: 19 });
      copy.text(role.title, silent);
      copy.text(character.bio, silent);
    }, {
      align: 'center', ratio: 0.34, artAspect: 1.13, surface: 'none', cover: true,
      onClick: inCard ? undefined : () => {
        if (managerStatus(panel.currentWorld(), id).claim) return;
        panel.advanceManagerSpeech(id, status.gender, { nextGreeting: nextGreetingFor(character) });
      },
    }), { padding: 9, gap: 7, managerContent: true });
    panel.row(t('managers.info.level'), levelText(status.level), { compact: true, noWrap: true });
    const { progress, target } = levelProgress(status);
    panel.goalProgress(Number(progress) / Number(target));
    panel.text(t('managers.info.nextLevel', { value: subunits(target - progress, 100n) }), silent);
    panel.detailRows([
      { label: t('managers.info.dailyAffinity'), value: dailyRatio(status.dailyGain, status.dailyCap) },
      ...(status.valueToDailyCap > 0n ? [{
        label: t('managers.info.toDailyCap'),
        value: t('managers.info.toDailyCapValue', { amount: amount(status.valueToDailyCap) }), noWrap: true,
      }] : []),
      { label: t('managers.info.returnRate'), value: status.returnRate + '%' },
    ]);
    managerSpecialty(panel, id);
    if (status.dailyGain >= status.dailyCap) panel.text(t('managers.info.dailyFull'), silent);
    if (affinityNeedsProduction(status)) panel.text(produceForAffinity(), silent);
    if (status.wants.length) {
      panel.heading(t('managers.info.wants'), { size: 17 });
      for (const itemId of status.wants) panel.row(itemName(itemId), t('managers.info.wantBonus'), {
        icon: itemId, compact: true, noWrap: true,
      });
    }
    if (status.readyReturn > 0n && !status.claim) panel.text(t('managers.info.returnWaiting'), silent);
    panel.buttons([
      ...(status.claim ? [{
        label: t('managers.info.receive'), tone: 'plain', icon: actionIcon('receive'),
        onClick: () => receiveGift(page, panel, status, inCard),
      }] : []),
      { label: t('managers.banner.switch'), tone: 'plain', icon: actionIcon('switch'), onClick: () => panel.action('switchManagerAppearance', id) },
    ]);
  }, { managerFocus: '管理员资料', managerRole: id, managerInCard: inCard });
}

function giftChoices(world, status) {
  const wanted = new Set(status.wants);
  return Object.entries(world.inventory).flatMap(([id, inventory]: [string, any]) => {
    const item = catalog.items[id];
    if (!item || inventory <= 0n) return [];
    const limit = managerGiftLimit(world, id);
    if (limit.available <= 0n) return [];
    return [{ id, label: itemName(id), icon: id, type: giftType(item), wanted: wanted.has(id), ...limit }];
  }).sort((a, b) => Number(b.wanted) - Number(a.wanted) || nameOrder(a.label, b.label));
}

function giftPicker(page, opener, id, inCard = false) {
  const state = { type: 'all' };
  opener.dialog(t('managers.gift.title'), (panel) => {
    const status = managerStatus(panel.w, id);
    const remaining = managerGiftRemaining(panel.w);
    panel.row(t('managers.gift.remaining'), compact(remaining), { compact: true, noWrap: true });
    giftAffinitySummary(panel, status);
    if (remaining === 0n) {
      panel.text(t('managers.gift.noAllowance'), silent);
      panel.button(t(id === 'warehouse' ? 'managers.gift.backToWarehouse' : 'managers.gift.goWarehouse'), () => panel.go('仓库'), { tone: 'gold' });
      return;
    }
    const items = giftChoices(panel.w, status);
    if (!items.length) {
      panel.empty(t('managers.gift.noStock'));
      return;
    }
    const reset = () => { panel.local.scroll = 0; delete panel.local.indexKeyboard; panel.refresh(); };
    if (items.length > 8) {
      filterButtons(panel, giftTypes, state.type, (type) => t('managers.gift.types.' + type),
        (type) => { state.type = type; reset(); }, { style: 'filter', compact: true });
    }
    const available = items.filter(({ type }) => state.type === 'all' || type === state.type);
    if (!available.length) {
      panel.empty(t('managers.gift.noMatch'));
      return;
    }
    const eligible = available.filter(({ maximum }) => maximum > 0n);
    if (eligible.length && affinityNeedsProduction(status)) panel.text(produceForAffinity(), silent);
    panel.indexRows(eligible.map((item) => ({
      ...item, status: availableStatus(item.available, item.wanted),
      statusEmphasis: item.wanted ? [wishText()] : [],
    })), (item) => giftQuantity(page, panel, id, item, inCard));
    if (eligible.length < available.length) {
      panel.text(t(eligible.length ? 'managers.gift.overLimitSome' : 'managers.gift.overLimitAll'), silent);
    }
  }, { flow: 'manager-gifts', managerFocus: '送礼' });
}

// The gift dialogs opened from outside a manager page (the estate map's wish talk). `opener`
// provides `w`, `currentWorld` and `dialog`. When `itemId` can be given now, only its quantity dialog opens,
// without 「重新选择」, and closing it returns to where it was opened; otherwise the picker opens.
// After a completed gift, `onThanks` receives the usual thank-you line ({ text, expression })
// instead of a banner reply.
export function openManagerGift(opener, id, { itemId, onThanks }: any = {}) {
  const page = { currentWorld: opener.currentWorld, queueManagerSpeech: (role, gender, line) => onThanks?.(line) };
  const status = itemId && managerGiftRemaining(opener.w) > 0n ? managerStatus(opener.w, id) : null;
  const item = status && giftChoices(opener.w, status).find((choice) => choice.id === itemId && choice.maximum > 0n);
  if (item) giftQuantity(page, opener, id, item, false, true);
  else giftPicker(page, opener, id);
}

function sameGiftQuote(a, b) {
  return Boolean(a && b && Object.keys(a).every((key) => a[key] === b[key]));
}

// `fixed`: opened for one chosen item without the picker underneath, so 「重新选择」 is not shown.
function giftQuantity(page, picker, id, item, inCard, fixed = false) {
  const quote = (world, count) => quoteManagerGift(world, id, item.id, count);
  const state: any = { count: 1n, checked: quote(picker.w, 1n), revised: false };
  const percentOf = (count, maximum) => maximum > 0n ? Number((count * 100n + maximum - 1n) / maximum) : 100;
  const countAt = (percent, maximum) => {
    const proportional = maximum * BigInt(percent) / 100n;
    return proportional > 0n ? proportional : 1n;
  };
  const choose = (panel, count, percent?) => {
    state.count = count;
    state.percent = percent;
    state.checked = quote(panel.currentWorld(), count);
    state.revised = false;
    panel.refresh();
  };
  picker.dialog(t('managers.gift.quantityTitle', { item: item.label }), (panel) => {
    const status = managerStatus(panel.w, id);
    const { maximum, unitPrice, available, remaining } = managerGiftLimit(panel.w, item.id);
    const limitReason = t(remaining <= 0n ? 'managers.gift.reasonDone'
      : available <= 0n ? 'managers.gift.reasonNoStock' : 'managers.gift.reasonNoBudget');
    const actual = quote(panel.w, state.count);
    const changed = Boolean(actual) && !sameGiftQuote(state.checked, actual);
    giftAffinitySummary(panel, status);
    panel.itemQuantity(item.id, item.label, pieces(state.count));
    if (status.wants.includes(item.id)) {
      panel.preloadWishedPortrait(id, status.gender);
      panel.text(t('managers.gift.wantLine'), silent);
    }
    panel.slider(state.percent ?? Math.min(100, percentOf(state.count, maximum)),
      (percent) => choose(panel, countAt(percent, maximum), percent), { min: 1, bubble: true });
    const choosePreset = (percent) => {
      const count = countAt(percent, maximum);
      if (count > maximum) choose(panel, maximum);
      else choose(panel, count, percent);
    };
    panel.buttons([
      { label: t('managers.gift.preset25'), disabled: maximum === 0n, reason: limitReason, onClick: () => choosePreset(25) },
      { label: t('managers.gift.preset50'), disabled: maximum === 0n, reason: limitReason, onClick: () => choosePreset(50) },
      { label: t('managers.gift.preset100'), disabled: maximum === 0n, reason: limitReason, onClick: () => {
        choose(panel, maximum, 100);
      } },
    ], { style: 'filter', compact: true });
    panel.detailRows([
      { label: t('managers.gift.value'), value: amount(state.count * unitPrice), noWrap: true },
      giftGainEntry(status, actual),
      {
        label: t('managers.gift.tomorrowReturn'),
        value: actual ? t('managers.units.coins', { value: subunits(actual.returnValue, 10n) }) : '—', noWrap: true,
      },
    ]);
    if (!actual) panel.text(t('managers.gift.maximum', { pieces: pieces(maximum) }), silent);
    else if (changed || state.revised) panel.text(t('managers.gift.revised'), silent);
    panel.buttons([
      ...(fixed ? [] : [{ label: t('managers.gift.reselect'), onClick: () => panel.close() }]),
      {
        label: t(changed ? 'managers.gift.check' : 'managers.gift.confirm'), tone: 'gold', disabled: !actual,
        reason: maximum === 0n ? limitReason : t('managers.gift.reasonTooMany'),
        onClick: async () => {
          if (changed) {
            state.checked = actual;
            state.revised = true;
            panel.refresh();
            return;
          }
          const sent = await panel.action('giftManager', actual);
          if (!sent) {
            state.checked = quote(panel.currentWorld(), state.count);
            state.revised = true;
            panel.refresh();
            return;
          }
          const character = managerCharacters[id][managerStatus(panel.currentWorld(), id).gender];
          const reply = randomLine(sent.wanted ? character.wantedThanks : character.thanks);
          panel.closeManagerGift(() => {
            showManagerFeedback(page, id, reply, sent.wanted, inCard);
          });
        },
      },
    ]);
  }, { flow: 'manager-quantity', minHeight: 465 });
}

// `lineIndex`: the banner of one production line's detail. It speaks only of that line (its
// empty, idle or missing-material line) and otherwise the daily greeting; a ready return keeps its prompt.
export function renderManager(ui, id, researchReady = false, page = Object.keys(managerPages).find((page) => managerPages[page] === id),
  lineIndex?: number, customHint?: { text: string; emphasis?: string[] } | null) {
  const role = ui.nightShift ? 'robot' : id;
  const status = managerStatus(ui.w, role);
  const character = managerCharacters[role][status.gender];
  const help = role === 'robot' ? robotCharacterHelpCopy[id] : character.help;
  const speaker = { role, gender: status.gender };
  const seen = new Set();
  const candidates: any[] = status.claim ? character.returnPrompts.map((text) => ({
    text, expression: 'smile', priority: 4,
  })) : customHint !== undefined ? (customHint ? [{ priority: 1, ...customHint }] : [])
    : lineIndex !== undefined ? managerContextMessages(ui, id, help, false, speaker, lineIndex)
    .filter(Boolean).map((help) => ({ priority: 1, ...help })) : [
    ...managerHelp(ui, id, help, researchReady, page, speaker).map((help) => ({ priority: 1, ...help })),
    ...(estateIntroductionPages.has(page) ? [{ ...managerContextHelp(role, status.gender, 'introduction', { page }), priority: 0 }] : []),
  ];
  const messages = candidates.sort((a, b) => b.priority - a.priority).filter(({ text }) => {
    if (!text || seen.has(text)) return false;
    seen.add(text);
    return true;
  });
  const message = messages[0] ?? null;
  ui.managerBanner({
    role, gender: status.gender, message, messages,
    greeting: () => randomLine(character.hello), nextGreeting: nextGreetingFor(character),
    background: managerBackground(id),
    receive: status.claim ? () => receiveGift(ui, ui, status) : undefined,
    receiveIcon: actionIcon('receive'),
    actions: [
      { label: t('managers.banner.info'), icon: actionIcon('info'), onClick: () => managerInfo(ui, role) },
      { label: t('managers.banner.gift'), icon: actionIcon('gift'), onClick: () => giftPicker(ui, ui, role) },
      { label: t('managers.banner.switch'), icon: actionIcon('switch'), onClick: () => ui.action('switchManagerAppearance', role) },
    ],
  });
}

export function renderShopManager(ui, shopKind: ShopKind) {
  const role = ui.nightShift ? 'robot' : 'commerce';
  const status = managerStatus(ui.w, role);
  const hint = shopManagerHint(ui.w, shopKind, role, status.gender);
  renderManager(ui, 'commerce', false, '商业', undefined, hint);
}

// The banner of 「全部产线」 and its two dialogs. `hint`: a line of help.lineOverview ('none', 'idle' with the
// idle line count, 'plan' or 'upgrade'); without one the manager greets.
export function renderLineOverviewManager(ui, hint?: string, idle = 0) {
  const role = ui.nightShift ? 'robot' : 'estate';
  const voice = role === 'robot' ? 'robot' : managerStatus(ui.w, role).gender;
  const message = hint ? characterHelpMessage(t('help.lineOverview.' + voice + '.' + hint,
    hint === 'idle' ? { count: compact(idle) } : undefined)) : null;
  renderManager(ui, 'estate', false, '经营', undefined, message);
}

// The banner of the 「存档管理」 dialog: what to do next with the save, by the state of cloud saving.
export function renderSaveManager(ui, cloud: CloudSaveView | undefined) {
  const voice = ui.nightShift ? 'robot' : managerStatus(ui.w, 'estate').gender;
  const { key, button } = saveManagerHint(cloud);
  renderManager(ui, 'estate', false, '设置', undefined,
    characterHelpMessage(t('help.saveManager.' + voice + '.' + key, button ? { button } : undefined)));
}


export const managerDirectoryOrder = ['tasks', 'estate', 'field', 'livestock', 'fish', 'mine',
  'processing', 'refining', 'warehouse', 'research', 'merchant', 'orders', 'construction', 'commerce',
  'entertainment', 'house', 'robot'];

export function renderManagerDirectory(ui) {
  ui.scrollList(managerDirectoryOrder, (cell, id) => {
    const status = managerStatus(cell.w, id);
    const role = managerCharacters[id];
    const character = role[status.gender];
    cell.card((card) => {
      card.feature(portrait(id, status.gender, card.managerExpression(id, status.gender, { inCard: true })), (copy) => {
        copy.heading(character.name, { size: 19 });
        copy.text(role.title, silent);
        copy.text(t('managers.directory.level', { level: status.level }), { fontSize: 15 });
        copy.row(t('managers.info.dailyAffinity'), points(dailyRatio(status.dailyGain, status.dailyCap)), { compact: true, noWrap: true });
        dailyAffinityProgress(copy, status.dailyGain, status.dailyCap);
      }, {
        ratio: 0.32, artAspect: 1.12, cover: true, surface: 'none',
        managerReply: { role: id, gender: status.gender },
      });
      card.buttons([
        { label: t('managers.directory.info'), icon: actionIcon('info'), indicator: Boolean(status.claim), onClick: () => managerInfo(ui, id, { inCard: true }) },
        { label: t('managers.banner.gift'), icon: actionIcon('gift'), onClick: () => giftPicker(ui, ui, id, true) },
        { label: t('managers.banner.switch'), icon: actionIcon('switch'), onClick: async () => {
          const changed = await ui.action('switchManagerAppearance', id);
          if (changed) {
            delete ui.local.managerSpeechKeys?.[id];
            delete ui.local.managerSpeechKeys?.[id + ':card'];
            const replying = ui.local.managerReplyRoles?.filter((role) => role !== id);
            if (replying?.length) ui.local.managerReplyRoles = replying;
            else delete ui.local.managerReplyRoles;
            ui.refresh();
          }
        } },
      ]);
    }, { padding: 8, gap: 5, managerContent: true });
  });
  const claims = managerIds.map((id) => managerStatus(ui.w, id).claim).filter(Boolean);
  ui.footer((footer) => footer.buttons([
    { label: t('managers.directory.receiveAll'), tone: 'plain', icon: actionIcon('receive'), disabled: !claims.length,
      reason: t('managers.directory.noReturns'), onClick: () => receiveAll(ui) },
    { label: t('managers.directory.giftAll'), tone: 'gold', icon: actionIcon('gift'), disabled: !giftAllReady(ui.w),
      reason: t(managerGiftRemaining(ui.w) <= 0n ? 'managers.gift.reasonDone' : 'managers.directory.nothingToGive'),
      onClick: () => giftAll(ui) },
  ]));
}

// Claims every ready return at once and lists what arrived, like a single claim.
async function receiveAll(ui) {
  const claims = managerIds.map((id) => managerStatus(ui.currentWorld(), id).claim).filter(Boolean);
  if (!claims.length) return;
  const result = await ui.action('claimAllManagerGifts', claims);
  if (!result || result === true) return;
  const received = result.items.map(({ itemId, count }) => ({ icon: itemId, label: itemName(itemId), count }));
  if (result.capsules?.added > 0n) received.push({ icon: 'time-capsule', label: t('managers.returns.capsule'), count: result.capsules.added });
  if (!received.length) return;
  ui.dialog(t('managers.returns.title'), (panel) => {
    panel.scrollList(received, (cell, { icon, label, count }) => {
      cell.row(label, '+' + compact(count), { icon });
    });
  }, { flow: 'manager-return-result' });
}

// The directory rebuilds on every production completion, so the button uses this cheap
// precondition instead of building the plan: shared allowance left and an unprotected item that
// can be given. It stays enabled after everyone is full today, so the dialog can still send the
// rest of the allowance.
function giftAllReady(world) {
  if (managerGiftRemaining(world) <= 0n) return false;
  const protectedItems = giftAllProtectedItems(world);
  return Object.keys(world.inventory).some((itemId) =>
    !protectedItems.has(itemId) && managerGiftLimit(world, itemId).maximum > 0n);
}

const giftAllModes = ['cap', 'all'];
const savedGiftAllMode = (world) => world.settings.giftAllMode === 'all' ? 'all' : 'cap';
// Someone can still gain affinity today; otherwise only sending the rest of the allowance applies.
const giftAllCapOpen = (world) => managerIds.some((id) => {
  const status = managerStatus(world, id);
  return status.valueToDailyCap > 0n && status.affinityFundingRemaining > 0n;
});
// Once everyone is full today the dialog sends the remaining allowance without changing the saved preference.
const giftAllMode = (world) => giftAllCapOpen(world) ? savedGiftAllMode(world) : 'all';
const giftAllEven = (world) => world.settings.giftAllEven === true;
const giftAllPlan = (world) => planGiftAll(world, giftAllMode(world), { even: giftAllEven(world) })
  .map(({ id, itemId, count }) => ({ id, itemId, count }));
// Entries set to zero stay in the local plan so their sliders remain; they are never quoted or sent.
const plannedGifts = (gifts) => gifts.filter(({ count }) => count > 0n).map(({ id, itemId, count }) => ({ id, itemId, count }));
const quotePlan = (world, gifts) => {
  const planned = plannedGifts(gifts);
  return planned.length ? quoteGiftAll(world, planned) : null;
};
const affinityChange = (before, after, cap) => t('managers.units.affinityChange', {
  before: subunits(before, 100n), after: subunits(after, 100n), cap: subunits(cap, 100n),
});

// Each displayed world is a fresh object, so per-item limits are reused while sliders refresh the same view.
const giftLimits = new WeakMap();
function cachedGiftLimit(world, itemId) {
  if (!giftLimits.has(world)) giftLimits.set(world, new Map());
  const limits = giftLimits.get(world);
  if (!limits.has(itemId)) limits.set(itemId, managerGiftLimit(world, itemId));
  return limits.get(itemId);
}

// Planned pieces per item and planned total value.
function giftAllUsage(world, gifts) {
  const pieces = new Map();
  let value = 0n;
  for (const { itemId, count } of gifts) {
    if (count <= 0n) continue;
    value += (count as bigint) * cachedGiftLimit(world, itemId).unitPrice;
    pieces.set(itemId, (pieces.get(itemId) ?? 0n) + count);
  }
  return { pieces, value };
}

// Pieces of an item left for one role after other planned gifts of the same item (stock only).
function giftAllStock(world, usage, own, itemId) {
  const stock: bigint = cachedGiftLimit(world, itemId).available - (((usage.pieces.get(itemId) ?? 0n) as bigint) - own);
  return stock > 0n ? stock : 0n;
}

// Pieces one role can take of an item after every other planned gift has used stock and the shared allowance.
function giftAllLimit(world, usage, own, itemId) {
  const { available, unitPrice, remaining } = cachedGiftLimit(world, itemId);
  if (unitPrice <= 0n) return 0n;
  const stock = available - ((usage.pieces.get(itemId) ?? 0n) - own);
  const budget = remaining - (usage.value - own * unitPrice);
  const byBudget = budget > 0n ? budget / unitPrice : 0n;
  const maximum = stock < byBudget ? stock : byBudget;
  return maximum > 0n ? maximum : 0n;
}

// Lowers planned counts, in plan order, to what the current stock and shared allowance still cover.
function fitGiftAllPlan(world, gifts) {
  const used = new Map();
  let value = 0n;
  for (const gift of gifts) {
    if (gift.count <= 0n) continue;
    const { available, unitPrice, remaining } = cachedGiftLimit(world, gift.itemId);
    const stock = available - (used.get(gift.itemId) ?? 0n);
    const byBudget = unitPrice > 0n && remaining > value ? (remaining - value) / unitPrice : 0n;
    const limit = stock < byBudget ? stock : byBudget;
    if (gift.count > limit) gift.count = limit > 0n ? limit : 0n;
    used.set(gift.itemId, (used.get(gift.itemId) ?? 0n) + gift.count);
    value += (gift.count as bigint) * unitPrice;
  }
}

function giftAll(page) {
  const initialWorld = page.currentWorld();
  const state = { gifts: giftAllPlan(initialWorld), changed: false, checkedCap: managerDailyAffinityCap(initialWorld) };
  const regenerate = (world, changed) => {
    state.gifts = giftAllPlan(world);
    state.changed = changed;
  };
  page.dialog(t('managers.directory.giftAll'), (panel) => {
    const world = panel.w;
    const dailyCap = managerDailyAffinityCap(world);
    const revisedCap = state.checkedCap !== dailyCap;
    let quote = quotePlan(world, state.gifts);
    if (!quote && plannedGifts(state.gifts).length) {
      // Production keeps consuming stock while the dialog is open; keep the player's plan and only
      // trim the entries that now exceed stock or the allowance. Rebuild only if that still fails.
      fitGiftAllPlan(world, state.gifts);
      quote = quotePlan(world, state.gifts);
    }
    if (!quote && plannedGifts(state.gifts).length) {
      regenerate(world, true);
      quote = quotePlan(world, state.gifts);
    }
    const planned = plannedGifts(state.gifts);
    for (const { id, itemId } of planned) {
      const { wants, gender } = managerStatus(world, id);
      if (wants.includes(itemId)) panel.preloadWishedPortrait(id, gender);
    }
    panel.row(t('managers.giftAll.total'), compact(quote?.value ?? 0n) + ' / ' + compact(managerGiftRemaining(world)), {
      compact: true, noWrap: true,
    });
    panel.toggle(t('managers.giftAll.even'), giftAllEven(world), async (on) => {
      if (!await panel.quietAction('updateSettings', { giftAllEven: on })) return;
      regenerate(panel.currentWorld(), false);
      panel.refresh();
    });
    // No choice is offered once everyone is full today: the plan simply sends the rest of the allowance.
    if (giftAllCapOpen(world)) {
      const mode = savedGiftAllMode(world);
      filterButtons(panel, giftAllModes, mode, (key) => t('managers.giftAll.modes.' + key), async (next) => {
        if (next === savedGiftAllMode(panel.currentWorld())) return;
        if (!await panel.quietAction('updateSettings', { giftAllMode: next })) return;
        regenerate(panel.currentWorld(), false);
        panel.refresh();
      }, { style: 'filter' });
    }
    if (state.changed || revisedCap) panel.text(t('managers.giftAll.changed'), silent);
    panel.scrollList(managerDirectoryOrder, (cell, id) => {
      const status = managerStatus(world, id);
      const character = managerCharacters[id][status.gender];
      const before = quote?.roles[id]?.before ?? status.dailyGain;
      const after = quote?.roles[id]?.after ?? status.dailyGain;
      const projectedCap = quote?.dailyCap ?? status.dailyCap;
      const gifts = planned.filter((gift) => gift.id === id);
      cell.card((card) => {
        card.item(portrait(id, status.gender, 'smile'), character.name,
          t('managers.giftAll.dailyAffinity', { change: affinityChange(before, after, projectedCap) }),
          { iconSize: 40, titleSize: 16, crop: true, smooth: true });
        dailyAffinityProgress(card, after, projectedCap);
        if (!gifts.length) card.text(t('managers.giftAll.skip'), silent);
        else card.rewards(gifts.flatMap(({ itemId, count }) => [
          { icon: itemId, value: count },
          ...(status.wants.includes(itemId) ? [{ text: wishText(), tone: 'danger' }] : []),
        ]), { fontSize: 14 });
      }, { padding: 8, gap: 5, onClick: () => giftAllRole(panel, state, id) });
    });
    panel.footer((footer) => footer.buttons([
      { label: t('common.cancel'), onClick: () => panel.close() },
      {
        label: t(revisedCap ? 'managers.gift.check' : 'managers.gift.confirm'), tone: 'gold',
        disabled: !quote, reason: t('managers.giftAll.pickFirst'),
        onClick: async () => {
          if (!quote) return;
          if (revisedCap) {
            state.checkedCap = dailyCap;
            panel.refresh();
            return;
          }
          const result = await panel.action('giftAllManagers', quote.gifts);
          if (!result) {
            // The action already toasts 「条件有变化，请重新确认」; avoid repeating it here. Keep the
            // player's edits and trim to the current stock; the render rebuilds only if that fails.
            fitGiftAllPlan(panel.currentWorld(), state.gifts);
            panel.refresh();
            return;
          }
          const current = panel.currentWorld();
          const replies = (result.roles ?? []).map(({ id, wanted }) => {
            const { gender } = managerStatus(current, id);
            const character = managerCharacters[id][gender];
            return {
              role: id, gender,
              line: { text: randomLine(wanted ? character.wantedThanks : character.thanks), expression: wanted ? 'happy' : 'smile' },
            };
          });
          // Queue before closing: closing snapshots and later restores the page state, so replies
          // queued afterwards would be overwritten by the restore.
          page.queueManagerReplies(replies);
          panel.close();
        },
      },
    ]));
  }, { flow: 'manager-gift-all' });
}

function giftAllRole(opener, state, id) {
  const percents = new Map();
  const roleOrder = (gift) => managerIds.indexOf(gift.id);
  opener.dialog(managerCharacters[id][managerStatus(opener.w, id).gender].name, (panel) => {
    const world = panel.w;
    const status = managerStatus(world, id);
    // Sliders refresh on every move, so this dialog reads the plan without a full quote.
    panel.row(t('managers.info.dailyAffinity'), points(dailyRatio(status.dailyGain, status.dailyCap)), {
      compact: true, noWrap: true,
    });
    dailyAffinityProgress(panel, status.dailyGain, status.dailyCap);
    panel.divider();
    const usage = giftAllUsage(world, state.gifts);
    const mine = state.gifts.filter((gift) => gift.id === id);
    if (!mine.some(({ count }) => count > 0n)) panel.text(t('managers.giftAll.skip'), silent);
    for (const gift of mine) {
      // 100% is this item's own stock left after other roles' plans, so moving one slider never
      // moves another; the shared allowance only caps the count when a slider is raised.
      const stock = giftAllStock(world, usage, gift.count, gift.itemId);
      const allowed = giftAllLimit(world, usage, gift.count, gift.itemId);
      panel.itemQuantity(gift.itemId, itemName(gift.itemId), pieces(gift.count));
      if (status.wants.includes(gift.itemId)) panel.rewards([{ text: wishText(), tone: 'danger' }], { fontSize: 13 });
      const shownPercent = stock > 0n ? Math.min(100, Number((gift.count * 100n + stock - 1n) / stock)) : 0;
      panel.slider(percents.get(gift.itemId) ?? shownPercent, (percent) => {
        const wanted = stock * BigInt(percent) / 100n;
        gift.count = wanted < allowed ? wanted : allowed;
        // A count held back by the allowance shows its real share of the stock instead of the drag.
        if (gift.count === wanted) percents.set(gift.itemId, percent);
        else percents.delete(gift.itemId);
        state.changed = false;
        panel.refresh();
      }, { min: 0, bubble: true });
    }
    const protectedItems = giftAllProtectedItems(world);
    const wanted = new Set(status.wants);
    const choices = Object.entries(world.inventory).flatMap(([itemId, inventory]: [string, any]) => {
      const item = catalog.items[itemId];
      if (!item || inventory <= 0n || protectedItems.has(itemId) || mine.some((gift) => gift.itemId === itemId)) return [];
      // Listed by stock so the list keeps its rows (and height) when the shared allowance runs out;
      // rows the allowance can no longer cover are shown disabled.
      const stock = giftAllStock(world, usage, 0n, itemId);
      return stock > 0n ? [{ id: itemId, label: itemName(itemId), icon: itemId, wanted: wanted.has(itemId), stock,
        disabled: giftAllLimit(world, usage, 0n, itemId) <= 0n }] : [];
    }).sort((a, b) => Number(b.wanted) - Number(a.wanted) || nameOrder(a.label, b.label));
    if (choices.length) {
      panel.heading(t('managers.giftAll.add'), { size: 17 });
      panel.indexRows(choices.map((item) => ({
        ...item, status: availableStatus(item.stock, item.wanted),
        statusEmphasis: item.wanted ? [wishText()] : [],
      })), (item) => {
        state.gifts.push({ id, itemId: item.id, count: 1n });
        state.gifts.sort((a, b) => roleOrder(a) - roleOrder(b));
        state.changed = false;
        panel.refresh();
      });
    }
    panel.footer((footer) => footer.buttons([
      { label: t('managers.giftAll.skip'), onClick: () => {
        state.gifts = state.gifts.filter((gift) => gift.id !== id);
        state.changed = false;
        panel.close();
      } },
      { label: t('managers.giftAll.done'), tone: 'gold', onClick: () => panel.close() },
    ]));
  }, { flow: 'manager-gift-all-role' });
}
