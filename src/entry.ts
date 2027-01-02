import { getLocale, hasText, initI18n, onLocaleChange, t } from './i18n/index.ts';
import { setCoverLogo, startCanvasCover } from './platform/canvas-cover.ts';
import { openingLogoPathFor } from './view/opening-logo.ts';

declare const __DEV_TEST_MODE__: boolean;

document.addEventListener('contextmenu', (event) => {
  const target = event.target;
  const el = target instanceof Element ? target : target instanceof Node ? target.parentElement : null;
  if (
    el instanceof HTMLInputElement ||
    el instanceof HTMLTextAreaElement ||
    (el instanceof HTMLElement && el.isContentEditable)
  ) {
    return;
  }
  event.preventDefault();
});

// The development crash log starts first, so that it also covers a crash while loading.
if (typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__) {
  const log = await import('./platform/crash-log.ts').catch((error) => { console.error(error); return null; });
  if (log && new URL(location.href).searchParams.has('log')) {
    log.mountCrashLogPage(document);
    // The export page never loads the game.
    await new Promise(() => {});
  }
  try { log?.startCrashLog(); } catch (error) { console.error(error); }
}

startCanvasCover(() => (hasText('boot.loading.retry') ? t('boot.loading.retry') : undefined));

// Block iOS Safari's proprietary native pinch-zoom gestures so two-finger gestures stay in the game canvas.
const preventSafariGesture = (event: Event) => {
  const target = event.target;
  const el = target instanceof Element ? target : target instanceof Node ? target.parentElement : null;
  if (el?.closest('dialog')) return;
  event.preventDefault();
};
for (const type of ['gesturestart', 'gesturechange', 'gestureend']) {
  document.addEventListener(type, preventSafariGesture, { passive: false });
}

// The language pack must be ready before any screen, including the opening overlay, is created.
await initI18n();
setCoverLogo(openingLogoPathFor());
onLocaleChange(() => setCoverLogo(openingLogoPathFor()));
const canvas = document.querySelector('#game');
function applyDocumentLocale() {
  document.documentElement.lang = getLocale();
  document.title = t('boot.document.title');
  canvas.setAttribute('aria-label', t('boot.document.canvasLabel'));
}
applyDocumentLocale();
onLocaleChange(applyDocumentLocale);

const build = document.querySelector<HTMLMetaElement>('meta[name="idle-farm-build"]')?.content;
const serviceWorker = build && navigator.serviceWorker;
if (serviceWorker) {
  const cacheCurrentLocale = () => {
    try {
      serviceWorker.controller?.postMessage({ type: 'IDLE_MANOR_CACHE_LOCALE', code: getLocale(), build });
    } catch { /* The controller can become redundant during an update. */ }
  };
  serviceWorker.addEventListener('controllerchange', cacheCurrentLocale);
  onLocaleChange(cacheCurrentLocale);
  cacheCurrentLocale();
}

await import('./main.ts');
