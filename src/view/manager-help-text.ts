import { localeTypography, t } from '../i18n/index.ts';
import { pageLabel } from '../i18n/nav-text.ts';

// Help copy is separate from the world queries: these functions only describe facts supplied by the caller.
// The text lives in the language pack under help.*; the tables here only record which entries each voice has,
// so the fallbacks stay the same in every language.
const say = (female, male) => ({ female, male });
const slot = (d) => t('help.format.slot', { index: d.index, place: d.place });

function joinSentences(first, second) {
  const separator = localeTypography().lineBreak === 'word' ? ' ' : '';
  return [first.trim(), second.trim()].filter(Boolean).join(separator);
}

// Production entries per voice; a type missing from a voice falls back as productionHelpCopy describes.
const workshopTypes = ['buy', 'funds', 'upgradeFunds', 'empty', 'locked', 'running', 'ready', 'missing', 'idle', 'upgrade', 'upgradeReady'];
const facilityTypes = ['buy', 'buyMore', 'funds', 'upgradeFunds', 'empty', 'locked', 'running', 'ready', 'upgrade', 'upgradeReady'];
const productionTypes = {
  robot: ['buy', 'buyMore', 'addMore', 'funds', 'upgradeFunds', 'empty', 'locked', 'running', 'ready', 'missing', 'idle', 'upgrade', 'upgradeReady'],
  tasks: ['buy', 'buyMore', 'addMore', 'funds', 'upgradeFunds', 'empty', 'locked', 'running', 'ready', 'missing', 'upgrade', 'upgradeReady'],
  field: ['buy', 'funds', 'upgradeFunds', 'empty', 'locked', 'running', 'ready', 'upgrade', 'upgradeReady'],
  livestock: facilityTypes, fish: facilityTypes, mine: facilityTypes,
  processing: workshopTypes, refining: workshopTypes,
};
// Entries that name the recipe when one is given and use the `…Unnamed` wording otherwise.
const unnamedTypes = { robot: ['empty', 'missing'], tasks: ['missing'], processing: ['missing'] };

function productionKey(role, gender) {
  return role === 'robot' ? 'help.production.robot.' : 'help.production.' + role + '.' + gender + '.';
}

function productionLine(role, gender, type, details) {
  const variant = !details.name && unnamedTypes[role]?.includes(type) ? type + 'Unnamed' : type;
  return t(productionKey(role, gender) + variant, { ...details, slot: details.index === undefined ? '' : slot(details) });
}

export function helpVoice(speaker: any = {}, fallbackRole = 'tasks') {
  return { role: speaker.role ?? fallbackRole, gender: speaker.gender === 'male' ? 'male' : 'female' };
}

export function productionHelpCopy(speaker, type, details) {
  const voice = helpVoice(speaker);
  const types = productionTypes[voice.role];
  // Page roles without an `addMore` line keep their own `buy` line, which already reads as adding one more.
  if (types?.includes(type)) return productionLine(voice.role, voice.gender, type, details);
  if (type === 'addMore' && types?.includes('buy')) return productionLine(voice.role, voice.gender, 'buy', details);
  return productionLine('tasks', voice.gender, type, details);
}

// Research guidance pieces. d.what: the kind of item research draws may unlock (help.research.targets);
// draws are random, so no single item is named. d.points: basic research points are short of one draw.
function researchLack(voice) {
  return t('help.research.' + voice + (voice === 'robot' ? '.points' : '.lack'));
}

// mode 'here' (research page), 'go' (after a destination prefix) or 'away' (other pages).
function researchGuide(d, voice, mode) {
  if (d.points) return researchLack(voice);
  return t('help.research.' + voice + '.' + mode, { what: d.what });
}

// Task guidance. Entries per voice; specialized role tables fall back to the voice's general table.
const generalTaskTypes = ['breadRecipe', 'firstOrder', 'orderProduction', 'orderWaiting', 'orderReady', 'orderStock', 'breadLack',
  'firstSale', 'firstSeed', 'firstSwitch', 'reserveStock', 'recipeTrio', 'recipeNext', 'codex20', 'collectLocked',
  'processingLocked', 'mixedLocked', 'purchaseLocked', 'newFarmGate', 'newFarm', 'newFarmLocked', 'firstTech', 'delegationTech',
  'firstTechPoints', 'delegationTechPoints', 'orderPlan', 'firstChallenge', 'expeditionLocked', 'firstExpedition',
  'merchantLocked', 'merchantTrade', 'marketLocked', 'marketSale', 'firstGift', 'returnReady', 'returnWait',
  'capsuleLack', 'firstCapsule', 'firstSurprise'];
const robotTaskTypes = [...generalTaskTypes, 'earn', 'earnDone', 'researchDone', 'researchDonePurchase'];
const researchTaskTypes = ['breadRecipe', 'firstSeed', 'recipeTrio', 'firstTech', 'delegationTech', 'breadLack', 'recipeNext',
  'collectLocked', 'processingLocked', 'mixedLocked', 'purchaseLocked', 'firstTechPoints', 'delegationTechPoints', 'researchDone',
  'researchDonePurchase'];
const roleTaskTypes = {
  research: say(researchTaskTypes, researchTaskTypes),
  warehouse: say(['firstSale', 'reserveStock', 'earn', 'earnDone'], ['firstSale', 'reserveStock', 'earn', 'earnDone']),
  estate: say(['codex20', 'newFarmGate', 'newFarm', 'newFarmLocked'], ['codex20', 'newFarmGate', 'newFarm', 'newFarmLocked']),
  orders: say(['firstOrder', 'orderProduction', 'orderWaiting', 'orderStock', 'orderReady'], ['firstOrder']),
  field: say(['firstSwitch'], ['firstSwitch']),
  livestock: say(['collectLocked', 'purchaseLocked'], ['collectLocked', 'purchaseLocked']),
  fish: say(['collectLocked', 'purchaseLocked'], ['collectLocked', 'purchaseLocked']),
  mine: say(['collectLocked', 'purchaseLocked'], ['collectLocked', 'purchaseLocked']),
  processing: say(['processingLocked'], ['processingLocked']),
  refining: say(['mixedLocked'], ['mixedLocked']),
};
// The research step mode each table's locked-item lines continue with.
const researchModes = { research: 'here', livestock: 'away', fish: 'away', mine: 'away', processing: 'away', refining: 'away' };
const lockedTypes = new Set(['recipeNext', 'collectLocked', 'processingLocked', 'mixedLocked', 'purchaseLocked']);

function taskParams(details) {
  return { ...details, place: details.page ? pageLabel(details.page) : '' };
}

function orderWaitingKey(base, d) {
  return base + (d.next ? d.page ? 'orderWaitingGo' : 'orderWaitingNext' : 'orderWaiting');
}

export function taskHelpCopy(speaker, type, details: any = {}) {
  const voice = helpVoice(speaker);
  // The full codex line directs a draw. Keep its target via the task context
  // template when the player must earn points first.
  if (type === 'codex20' && details.points) {
    return mixedProductContext(details.task, researchLack(voice.role === 'robot' ? 'robot' : voice.gender));
  }
  if (voice.role === 'robot') {
    if (!robotTaskTypes.includes(type)) return undefined;
    const base = 'help.tasks.robot.';
    if (type === 'orderWaiting') return t(orderWaitingKey(base, details), taskParams(details));
    if (type === 'breadLack') return joinSentences(t(base + type, details), details.points ? t(base + 'breadLackPoints') : '');
    if (lockedTypes.has(type)) {
      const mode = speaker.page === '研究' ? 'here' : 'away';
      return joinSentences(t(base + type, details), researchGuide(details, 'robot', mode));
    }
    return t(base + type, taskParams(details));
  }
  const specialized = roleTaskTypes[voice.role]?.[voice.gender]?.includes(type);
  if (!specialized && !generalTaskTypes.includes(type)) return undefined;
  const base = specialized ? 'help.tasks.roles.' + voice.role + '.' + voice.gender + '.' : 'help.tasks.' + voice.gender + '.';
  if (type === 'orderWaiting') return t(orderWaitingKey(base, details), taskParams(details));
  if (type === 'breadLack') {
    return joinSentences(t(base + type, details), details.points ? researchLack(voice.gender) : '');
  }
  if (lockedTypes.has(type)) {
    const mode = specialized ? researchModes[voice.role] : 'go';
    return joinSentences(t(base + type, details), researchGuide(details, voice.gender, mode));
  }
  return t(base + type, taskParams(details));
}

export function tutorialDestination(speaker, destination, text) {
  const voice = speaker.role === 'robot' ? 'robot' : helpVoice(speaker).gender;
  return t('help.destination.' + voice, { place: pageLabel(destination), text });
}

export function mixedProductContext(task, text) {
  return t('help.mixedProduct.context', { task, text });
}

export function mixedProductNotScheduled(details) {
  return t('help.mixedProduct.notScheduled', { name: details.name, slot: slot(details), button: details.button });
}

const otherStationRoles = new Set(['tasks', 'processing', 'refining']);

export function otherStationCopy(speaker) {
  const voice = helpVoice(speaker);
  if (voice.role === 'robot') return t('help.otherStation.robot');
  return t('help.otherStation.' + (otherStationRoles.has(voice.role) ? voice.role : 'tasks') + '.' + voice.gender);
}

export function researchHelpCopy(speaker, type, details: any = {}) {
  const voice = speaker.role === 'robot' ? 'robot' : helpVoice(speaker, 'research').gender;
  const base = 'help.researchHelp.' + voice + '.';
  if (type === 'quality') return joinSentences(t(base + 'quality'), details.all ? t(base + 'qualityAll') : '');
  return t(base + 'tech', { name: details.name });
}

// Estate pages with an introduction, by page key.
const introductionKeys = { 角色管理: 'managers', 成就: 'achievements', 统计: 'statistics', 出售庄园历史: 'saleHistory',
  图鉴: 'codex', 出售庄园: 'farmSale', 设置: 'settings', 商业: 'commerce', 娱乐: 'entertainment', 房屋: 'house' };
const contextRoles = new Set(['field', 'livestock', 'fish', 'mine']);

export function introductionKey(page) {
  return introductionKeys[page] ?? null;
}

const lineDetailWorkshops = new Set(['processing', 'refining']);

// A line detail's banner speaks of the line it shows, so these entries name no slot number
// (help.lineDetail.*): facility roles have the empty-line hint, workshop roles the missing and idle hints.
function lineDetailCopy(role, gender, type, details) {
  if (role === 'robot') {
    return ['empty', 'missing', 'idle'].includes(type) ? t('help.lineDetail.robot.' + type, details) : null;
  }
  if (type === 'empty') return contextRoles.has(role) ? t('help.lineDetail.context.' + role + '.' + gender, details) : null;
  if (type !== 'missing' && type !== 'idle') return null;
  return lineDetailWorkshops.has(role) ? t('help.lineDetail.' + role + '.' + gender + '.' + type, details) : null;
}

export function contextHelpCopy(role, gender, type, details) {
  const speaker = helpVoice({ role, gender });
  if (type === 'introduction') {
    const key = introductionKey(details.page);
    return key ? t('help.introductions.' + (role === 'robot' ? 'robot' : speaker.gender) + '.' + key) : null;
  }
  if (details.lineDetail) return lineDetailCopy(role, speaker.gender, type, details);
  if (role === 'robot') return productionTypes.robot.includes(type) ? productionLine('robot', speaker.gender, type, details) : null;
  if (type === 'missing' || type === 'idle') return productionHelpCopy(speaker, type, details);
  // The remaining page hint for these roles is the empty-slot line.
  if (!contextRoles.has(role)) return null;
  return t('help.context.' + role + '.' + speaker.gender, { slot: slot(details), button: details.button });
}

// Page states of the entertainment and house pages.
const entertainmentHelpTypes = ['noBuilding', 'running'];
const houseHelpTypes = ['noHouse', 'unqualified', 'unfurnished', 'ready'];

const robotPurchase = (kind) => t('help.robotCharacter.purchase', { purchase: t('help.purchases.' + kind) });
// 'locked': no facility yet and no unlocked variety of its kind, so research comes before the purchase.
const robotFacilityHelp = (kind) => (entry) => entry === 'locked'
  ? t('help.robotCharacter.purchaseLocked', { what: t('help.research.targets.' + kind) }) : robotPurchase(kind);

export const robotCharacterHelpCopy = {
  field: () => robotPurchase('C'),
  livestock: robotFacilityHelp('L'),
  fish: robotFacilityHelp('F'),
  mine: robotFacilityHelp('M'),
  warehouse: (name, rate) => t(rate < 0 ? 'help.robotCharacter.warehouseDown' : 'help.robotCharacter.warehouseUp', { name }),
  research: () => t('help.robotCharacter.research'),
  merchant: (entry) => t(entry === 'expedition' ? 'help.robotCharacter.merchantExpedition' : 'help.robotCharacter.merchant'),
  orders: (kind) => ['ready', 'pending', 'none'].includes(kind) ? t('help.robotCharacter.orders.' + kind) : undefined,
  commerce: (kind) => ['noShop', 'restock'].includes(kind) ? t('help.robotCharacter.commerce.' + kind) : undefined,
  entertainment: (kind) => entertainmentHelpTypes.includes(kind) ? t('help.robotCharacter.entertainment.' + kind) : undefined,
  house: (kind) => houseHelpTypes.includes(kind) ? t('help.robotCharacter.house.' + kind) : undefined,
};

const characterLine = (role, gender, entry, params?) => t('help.character.' + role + '.' + gender + '.' + entry, params);
const byGender = (line) => say((...args) => line('female', ...args), (...args) => line('male', ...args));
// Entries: 'empty' (a slot is free), 'locked' (no facility and no unlocked variety of its kind; livestock, fish and
// mine only), otherwise 'none' (no facility yet).
const facilityHelp = (role) => byGender((gender, kind) => characterLine(role, gender,
  kind === 'empty' ? 'empty' : kind === 'locked' && role !== 'field' ? 'locked' : 'none'));
const workshopHelp = (role) => byGender((gender, name) => name
  ? characterLine(role, gender, 'missing', { name }) : characterLine(role, gender, 'idle'));

export const characterHelpCopy = {
  tasks: byGender((gender, name) => characterLine('tasks', gender, 'next', { name })),
  estate: byGender((gender) => characterLine('estate', gender, 'farmSale')),
  livestock: facilityHelp('livestock'),
  field: facilityHelp('field'),
  mine: facilityHelp('mine'),
  fish: facilityHelp('fish'),
  processing: workshopHelp('processing'),
  refining: workshopHelp('refining'),
  warehouse: byGender((gender, name, rate) => characterLine('warehouse', gender, rate < 0 ? 'down' : 'up', { name })),
  research: byGender((gender) => characterLine('research', gender, 'ready')),
  merchant: byGender((gender, entry) => characterLine('merchant', gender, entry === 'expedition' ? 'expedition' : 'closed')),
  orders: byGender((gender, kind) => ['ready', 'pending', 'none'].includes(kind) ? characterLine('orders', gender, kind) : undefined),
  commerce: byGender((gender, kind) => ['noShop', 'restock'].includes(kind) ? characterLine('commerce', gender, kind) : undefined),
  entertainment: byGender((gender, kind) => entertainmentHelpTypes.includes(kind) ? characterLine('entertainment', gender, kind) : undefined),
  house: byGender((gender, kind) => houseHelpTypes.includes(kind) ? characterLine('house', gender, kind) : undefined),
};
