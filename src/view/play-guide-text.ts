// Play-guide copy (docs/tasks/2026-12-17-guided-play.md §9, §15.3): ask buttons, the "stop asking" confirm,
// lesson names, ask / lead lines per talkKey and the small-bubble line per tipKey.
// The lines live in the language pack (playGuide.ts); each function reads them when called.
// The speaker is the on-duty character of the lesson's role: a manager (female / male) by day,
// the night-shift robot (role 'robot', one shared set) by night.
import { hasText, t } from '../i18n/index.ts';

const robot = 'robot';

// Returns the ask / lead pair, or null when either line is missing.
export function playGuideTalk(talkKey, role, gender) {
  const voice = role === robot ? robot : gender;
  const base = `playGuide.talk.${talkKey}.${voice}`;
  if (!hasText(`${base}.ask`) || !hasText(`${base}.lead`)) return null;
  return { ask: t(`${base}.ask`), lead: t(`${base}.lead`) };
}

// Returns the small-bubble line with params substituted, or null when the line is missing.
export function playGuideTip(tipKey, role, gender, params = {}) {
  const key = role === robot ? `playGuide.tips.${robot}.${tipKey}` : `playGuide.tips.${role}.${gender}.${tipKey}`;
  return hasText(key) ? t(key, params) : null;
}

export function playGuideLessonName(id) {
  return t(`playGuide.lessonNames.${id}`);
}

export function playGuideAskButtons() {
  return { teach: t('playGuide.ask.teach'), skip: t('playGuide.ask.skip') };
}

export function playGuideDeclineText(lessonId) {
  return {
    title: t('playGuide.decline.title'),
    body: t('playGuide.decline.body', { lesson: playGuideLessonName(lessonId) }),
    cancel: t('common.cancel'),
    confirm: t('playGuide.decline.confirm'),
  };
}

export function houseCoursePraiseLines(role, gender) {
  return ['doneHouse1', 'doneHouse2']
    .map((key) => playGuideTip(key, role, gender))
    .filter((line): line is string => Boolean(line));
}
