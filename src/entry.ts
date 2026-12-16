import { getLocale, initI18n, onLocaleChange, t } from './i18n/index.js';

const estateEditorHash = '#/estate-layout';
const isEstateEditorRoute = () => window.location.hash.split('?', 1)[0] === estateEditorHash;
const estateEditorMode = isEstateEditorRoute();
let reloading = false;

function reloadOnModeChange(event) {
  if (isEstateEditorRoute() === estateEditorMode) return;

  // The running game's route handler can normalize the editor URL back to its map.
  event.stopImmediatePropagation();
  if (reloading) return;
  reloading = true;
  window.location.reload();
}

window.addEventListener('popstate', reloadOnModeChange);
window.addEventListener('hashchange', reloadOnModeChange);
window.addEventListener('pageshow', reloadOnModeChange);

// The language pack must be ready before any screen, including the opening overlay, is created.
await initI18n();
const canvas = document.querySelector('#game');
function applyDocumentLocale() {
  const title = t(estateEditorMode ? 'boot.document.editorTitle' : 'boot.document.title');
  document.documentElement.lang = getLocale();
  document.title = title;
  canvas.setAttribute('aria-label', estateEditorMode ? title : t('boot.document.canvasLabel'));
}
applyDocumentLocale();
onLocaleChange(applyDocumentLocale);

const build = document.querySelector('meta[name="idle-farm-build"]')?.content;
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

if (estateEditorMode) {
  const { startEstateEditor } = await import('./view/estate-editor.js');
  await startEstateEditor(canvas);
} else {
  await import('./main.js');
}
