import { getLocale, initI18n, onLocaleChange, t } from './i18n/index.ts';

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

// The language pack must be ready before any screen, including the opening overlay, is created.
await initI18n();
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
