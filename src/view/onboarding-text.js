// Onboarding copy: the task manager's opening lines and short per-task explanations (female / male voices).
// The lines live in the language pack (onboarding.js, orders.js); each function reads them when called.
import { hasText, t, tList } from '../i18n/index.js';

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

export function taskExplanation(taskId, gender) {
  const key = `onboarding.tasks.${taskId}.${voice(gender)}`;
  return hasText(key) ? t(key) : null;
}

// Order-page explanations, told by the orders manager (茜梨 female / 奥林 male).
export function orderExplanation(topic, gender) {
  const key = `orders.help.${topic}.${voice(gender)}`;
  return hasText(key) ? t(key) : null;
}
