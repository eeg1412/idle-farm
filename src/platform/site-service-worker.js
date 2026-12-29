const scope = new URL(self.registration.scope);
const home = new URL('./', scope);
const indexPath = new URL('./index.html', scope).pathname;
const staticAssets = assets.map((asset) => new URL(asset, scope).href);
const staticURLs = new Set(staticAssets);
const assetCacheName = `idle-manor-assets-v1:${scope.pathname}`;
const assetIndexURL = new URL('./__idle-manor-asset-index__', scope).href;
// The language last used on this device. A new version installs that language's pack with its shell.
const localeMarkURL = new URL('./__idle-manor-locale__', scope).href;
const hashedName = /-[0-9a-f]{8}(?:\.[^/.]+)?$/;
// The install cache owns the shell and its precached dependencies. Other content-hashed
// files can keep their original response across releases while their exact URL is valid.
const hashedPaths = new Set(hashedAssets.map((asset) => new URL(asset, scope).pathname));
const assetPaths = new Set([...hashedPaths].filter((path) => !staticURLs.has(new URL(path, scope).href)));

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const page = await fetch(home.href, { cache: 'reload' });
    if (!page.ok || (page.url && new URL(page.url).origin !== home.origin) ||
        !page.headers.get('content-type')?.includes('text/html')) {
      throw new Error('Cannot cache the game page');
    }
    // A navigation uses manual redirects. Store a fresh response without the fetch redirect history.
    const headers = new Headers(page.headers);
    headers.delete('content-encoding');
    headers.delete('content-length');
    headers.delete('vary');
    const body = await page.arrayBuffer();
    const buildTag = `<meta name="idle-farm-build" content="${cacheName}">`;
    if (!new TextDecoder().decode(body).includes(buildTag)) {
      throw new Error('Cannot cache the game page for a different build');
    }
    const shell = new Response(body, { headers });
    const cache = await caches.open(cacheName);
    await cache.addAll(staticAssets);
    await cache.put(home.href, shell);
    // Without the pack the page still starts online, so a failure here does not reject the version.
    await installLocale().catch(() => {});
  })());
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (data?.type === 'IDLE_MANOR_ACTIVATE_UPDATE') event.waitUntil(self.skipWaiting());
  // A selected pack may already be in use when this worker first claims the page.
  if (data?.type === 'IDLE_MANOR_CACHE_LOCALE' && data.build === cacheName &&
      typeof data.code === 'string' && Object.hasOwn(localeAssets, data.code)) {
    event.waitUntil(Promise.allSettled([cacheLocale(data.code), markLocale(data.code)]));
  }
});

function cacheLocale(code) {
  return Promise.allSettled(localeAssets[code].map((path) => new URL(path, scope))
    .filter((url) => assetPaths.has(url.pathname))
    .map((url) => loadAsset(new Request(url), assetCacheName, true)));
}

async function markLocale(code) {
  const shared = await caches.open(assetCacheName);
  await shared.put(localeMarkURL, new Response(code));
}

async function installLocale() {
  const shared = await caches.open(assetCacheName);
  const mark = await shared.match(localeMarkURL);
  // Versions before the mark kept zh-CN in every install. On a first install the page names its language.
  const code = mark ? await mark.text() : self.registration.active ? 'zh-CN' : undefined;
  if (code && Object.hasOwn(localeAssets, code)) await cacheLocale(code);
}

async function migrateGlbs(shared, oldBuilds) {
  // Before this cache existed, downloaded GLBs were stored beside the old shell. Carry only
  // still-published GLBs forward on upgrade, without copying the old shell or image library.
  for (const name of oldBuilds) {
    const cache = await caches.open(name);
    for (const request of await cache.keys()) {
      const url = new URL(request.url);
      if (url.origin !== scope.origin || url.search || !url.pathname.endsWith('.glb') ||
          !assetPaths.has(url.pathname) || await shared.match(request)) continue;
      const response = await cache.match(request);
      if (isCacheableAsset(response)) await shared.put(request, response);
    }
  }
}

async function updateAssetCache() {
  const names = await caches.keys();
  const current = names.indexOf(cacheName);
  if (current < 0) return;
  // CacheStorage lists names in creation order. A later worker may already be installing.
  const oldBuilds = names.slice(0, current).filter((key) =>
    key.startsWith('idle-farm-') || key.startsWith('tianjian-workshop-'));
  const shared = await caches.open(assetCacheName);
  const index = await shared.match(assetIndexURL);
  const previous = await index?.json().catch(() => undefined);
  if (previous?.build !== cacheName) {
    if (!previous) await migrateGlbs(shared, oldBuilds);
    // An already-open tab can still use cached URLs from the preceding release. Older
    // entries are removed even if no tab ever requests them again.
    const keep = new Set([...assetPaths, ...(previous?.paths ?? [])]);
    for (const request of await shared.keys()) {
      if (request.url !== assetIndexURL && request.url !== localeMarkURL &&
          !keep.has(new URL(request.url).pathname)) {
        await shared.delete(request);
      }
    }
    await shared.put(assetIndexURL, new Response(JSON.stringify({ build: cacheName, paths: [...assetPaths] })));
  }
  await Promise.allSettled(oldBuilds.map((key) => caches.delete(key)));
}

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // Asset storage failures must not prevent the installed shell from taking control.
    // Any old build caches left here can be cleaned up at the next activation.
    await updateAssetCache().catch(() => {});
    await self.clients.claim();
  })());
});

async function navigate(request) {
  try {
    return await fetch(request);
  } catch {
    const shell = await caches.open(cacheName).then((cache) => cache.match(home.href)).catch(() => undefined);
    return shell ?? new Response('暂时无法打开放置庄园，请联网后重试。', {
      status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  }
}

function isCacheableAsset(response) {
  return response?.status === 200 && !response.redirected &&
    !response.headers.get('content-type')?.toLowerCase().includes('text/html');
}

async function loadAsset(request, name, retain) {
  const cache = await caches.open(name).catch(() => undefined);
  const cached = await cache?.match(request).catch(() => undefined);
  if (cached) return cached;
  const response = await fetch(request);
  if (retain && cache && isCacheableAsset(response)) {
    await cache.put(request, response.clone()).catch(() => {});
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin) return;
  if (request.mode === 'navigate') {
    if (url.pathname === home.pathname || url.pathname === indexPath) event.respondWith(navigate(request));
    return;
  }
  if (request.headers.has('range')) return;
  if (staticURLs.has(url.href)) {
    event.respondWith(loadAsset(request, cacheName, hashedPaths.has(url.pathname)));
    return;
  }
  const current = assetPaths.has(url.pathname);
  const wasHashed = url.pathname.startsWith(scope.pathname) && hashedName.test(url.pathname);
  if (!url.search && !url.hash && (current || wasHashed)) {
    event.respondWith(loadAsset(request, assetCacheName, current));
  }
});
