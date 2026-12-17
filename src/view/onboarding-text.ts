// Onboarding copy: the task manager's opening lines and short per-task explanations (female / male voices).
// The lines live in the language pack (onboarding.ts, orders.ts); each function reads them when called.
import { hasText, t, tList } from '../i18n/index.ts';
import { facilityOffer } from '../game/world.ts';

const voice = (gender) => (gender === 'male' ? 'male' : 'female');

export function taskPageLines(gender) {
  return tList(`onboarding.taskPage.${voice(gender)}`);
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

// The line a page manager says for a 「？」 topic, in that manager's voice; null without text.
// Topics without their own key here are order-page topics (orders.help.<topic>).
export function pageExplanation(topic, gender) {
  const base = pageExplanationKeys[topic];
  if (!base) return orderExplanation(topic, gender);
  const key = `${base}.${voice(gender)}`;
  return hasText(key) ? t(key) : null;
}
