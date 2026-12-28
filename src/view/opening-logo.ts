import { getLocale } from '../i18n/index.ts';

// The opening logo of each language. Kept apart from loading-screen.ts, so entry.ts can use it without gl-ui.
const defaultOpeningLogoPath = 'art/loading/logo-en-US.webp';
const openingLogoPathsByLocale: Record<string, string> = {
  'zh-CN': 'art/loading/logo.webp',
  'zh-TW': 'art/loading/logo-zh-TW.webp',
  'en-US': 'art/loading/logo-en-US.webp',
  'ja-JP': 'art/loading/logo-ja-JP.webp',
  'ko-KR': 'art/loading/logo-ko-KR.webp',
};
export const openingLogoPathFor = (locale = getLocale()) =>
  Object.hasOwn(openingLogoPathsByLocale, locale)
    ? openingLogoPathsByLocale[locale]
    : defaultOpeningLogoPath;
export const allOpeningLogoPaths = [...new Set([defaultOpeningLogoPath, ...Object.values(openingLogoPathsByLocale)])];
