// Onboarding copy: the task manager's opening lines and short per-task explanations (female / male voices).
// The lines live in the language pack (onboarding.ts, orders.ts, commerce.ts); each function reads them when called.
import { hasText, t, tList } from '../i18n/index.ts';
import { commerceTrafficBonus, shopMarkupBreakdown } from '../game/commerce.ts';
import { entertainmentDailyBase } from '../game/entertainment-business.ts';
import { managerCapsuleBase } from '../game/house-capsules.ts';
import { facilityOffer } from '../game/world.ts';
import { compact } from './numbers.ts';

const voice = (gender) => (gender === 'male' ? 'male' : 'female');
const formatBpMultiplier = (bp: number) => (bp / 10_000).toFixed(2);

export function taskPageLines(gender) {
  return tList(`onboarding.taskPage.${voice(gender)}`);
}

export function profileWelcomeLines(gender) {
  return tList(`onboarding.profileWelcome.${voice(gender)}`);
}

export function robotProfileWelcomeLines(gender) {
  return [
    t(`onboarding.robotProfileWelcome.greeting.${voice(gender)}`),
    ...tList('onboarding.robotProfileWelcome.lines'),
  ];
}

// A new estate asks first whether the player has one to inherit (builds with cloud saving).
const inheritVoice = (role, gender) => (role === 'robot' ? 'robot' : voice(gender));

export function inheritAskLine(role, gender) {
  return t(`onboarding.inherit.ask.${inheritVoice(role, gender)}`);
}

export function inheritButtons() {
  return { newPlayer: t('onboarding.inherit.newPlayer'), inherit: t('onboarding.inherit.inherit') };
}

export function inheritDoneLine(role, gender) {
  return t(`onboarding.inherit.done.${inheritVoice(role, gender)}`);
}

const inheritFailures = {
  'SAVE-NOT-FOUND': 'notFound', 'NET-OFFLINE': 'network', 'NET-FAILED': 'network', 'NET-TIMEOUT': 'network',
  'APP-OUTDATED': 'outdated',
};

export function inheritFailureLine(role, gender, failure) {
  return t(`onboarding.inherit.failed.${inheritFailures[failure] ?? 'unavailable'}.${inheritVoice(role, gender)}`);
}

export function robotPostProfileLines() {
  return tList('onboarding.robotPostProfile');
}

export function robotIntroLines(gender) {
  return [t(`onboarding.robotIntro.greeting.${voice(gender)}`), ...tList('onboarding.robotIntro.lines')];
}

export function introLines(gender) {
  return tList(`onboarding.intro.${voice(gender)}`);
}

// Branch tasks whose facility cannot be bought before a variety of its kind is unlocked.
const varietyTasks = {
  livestockIntro: 'L', buildLivestock: 'L', collectLivestock: 'L',
  fishIntro: 'F', buildFish: 'F', collectFish: 'F',
  miningIntro: 'M', buildMine: 'M', collectMining: 'M',
};

// `world` is the world shown when the explanation is opened; without an unlocked variety the
// branch tasks explain the research step instead.
export function taskExplanation(taskId, gender, world) {
  const kind = varietyTasks[taskId];
  if (kind && world && facilityOffer(world, kind)?.varietyLocked) return t(`onboarding.varietyLocked.${kind}.${voice(gender)}`);
  const key = `onboarding.tasks.${taskId}.${voice(gender)}`;
  return hasText(key) ? t(key) : null;
}

// Order-page explanations, told by the orders manager (茜梨 female / 奥林 male).
export function orderExplanation(topic, gender) {
  const key = `orders.help.${topic}.${voice(gender)}`;
  return hasText(key) ? t(key) : null;
}

// Language-pack keys of the other page 「？」 topics (one variant per voice).
const pageExplanationKeys = {
  reserve: 'management.warehouse.reserve.help',
  priority: 'production.station.priorityHelp',
  fixedUnlock: 'research.quality.fixedUnlockHelp',
};

// 「？」 topics that also have the night robot's own wording, with the figure each one quotes.
const pageExplanationsWithRobot = {
  entertainmentIncome: { key: 'entertainmentBusiness.help.income', base: entertainmentDailyBase },
  houseCapsules: { key: 'housing.help.capsules', base: managerCapsuleBase },
};

// The line a page manager says for a 「？」 topic, in that manager's voice; null without text.
// `robot`: the night robot speaks, in the given voice unless the topic has robot wording.
// Topics without their own key here are order-page topics (orders.help.<topic>).
export function pageExplanation(topic, gender, world?, robot = false) {
  const robotTopic = pageExplanationsWithRobot[topic];
  if (robotTopic) {
    const key = `${robotTopic.key}.${robot ? 'robot' : voice(gender)}`;
    return hasText(key) ? t(key, { base: compact(robotTopic.base) }) : null;
  }
  if (topic === 'commerceMarkup') {
    const key = `commerce.help.markup.${voice(gender)}`;
    if (!hasText(key)) return null;
    const markup = world ? shopMarkupBreakdown(world) : { baseBp: 0, techBp: 0, managerBp: 0, totalExtraBp: 0 };
    return t(key, {
      base: formatBpMultiplier(markup.baseBp),
      tech: formatBpMultiplier(markup.techBp),
      manager: formatBpMultiplier(markup.managerBp),
      total: formatBpMultiplier(markup.totalExtraBp),
    });
  }
  if (topic === 'commerceSpeed') {
    const key = `commerce.help.speed.${voice(gender)}`;
    if (!hasText(key)) return null;
    const traffic = world ? commerceTrafficBonus(world) : { parking: 0, tavern: 0, tent: 0, bonusBp: 0, multiplierBp: 10_000 };
    return t(key, {
      parking: compact(traffic.parking),
      tavern: compact(traffic.tavern),
      tent: compact(traffic.tent),
      percent: compact(Math.round(traffic.bonusBp / 100)),
    });
  }
  const base = pageExplanationKeys[topic];
  if (!base) return orderExplanation(topic, gender);
  const key = `${base}.${voice(gender)}`;
  return hasText(key) ? t(key) : null;
}
