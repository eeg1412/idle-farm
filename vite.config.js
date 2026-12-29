import { readFileSync } from 'node:fs';
import { defineConfig, loadEnv } from 'vite';

const developmentBuildMode = 'development-tools';

const modulePath = (id) => id?.replaceAll('\\', '/').split('?')[0] ?? '';

// Dynamic entries the startup waits for. They stay in the service worker's install list together with
// their static imports; every other dynamic import is downloaded on first use.
const requiredStartupModules = ['/src/main.ts', '/src/harbor/interface.ts'];
const optionalStartupModules = [
  '/src/platform/cloud-save.ts', // builds with VITE_CLOUD_SAVE=1
  '/src/game/development-tools.ts', '/src/platform/crash-log.ts', // development-tools builds
];

function chunksWithModule(bundle, matches) {
  return Object.values(bundle).filter((chunk) => chunk.type === 'chunk' &&
    [chunk.facadeModuleId, ...Object.keys(chunk.modules)].some((id) => matches(modulePath(id))))
    .map((chunk) => chunk.fileName);
}

function staticChunks(bundle, roots) {
  const chunks = new Set();
  function visit(name) {
    const chunk = bundle[name];
    if (chunk?.type !== 'chunk' || chunks.has(name)) return;
    chunks.add(name);
    chunk.imports.forEach(visit);
  }
  roots.forEach(visit);
  return chunks;
}

// Languages that lack some zh-CN text. Only these load the zh-CN pack beside their own.
async function incompleteLocales() {
  const load = (path) => import(new URL(path, import.meta.url).href);
  const { fallbackLocale, locales } = await load('./src/i18n/index.ts');
  const textKeys = async (code) => {
    const { default: { messages } } = await load(`./src/locales/${code}/index.ts`);
    const { default: games } = await load(`./src/locales/${code}/games.ts`);
    const keys = new Set();
    const visit = (node, prefix) => {
      for (const [key, value] of Object.entries(node)) {
        if (value && typeof value === 'object' && !Array.isArray(value)) visit(value, `${prefix}${key}.`);
        else keys.add(prefix + key);
      }
    };
    visit({ ...messages, ...games }, '');
    return keys;
  };
  const required = [...await textKeys(fallbackLocale)];
  const incomplete = [];
  for (const { code } of locales) {
    if (code === fallbackLocale) continue;
    const keys = await textKeys(code);
    const missing = required.filter((key) => !keys.has(key));
    if (!missing.length) continue;
    incomplete.push(code);
    console.warn(`[i18n] ${code} 缺少 ${missing.length} 条词条，该语言同时加载 ${fallbackLocale} 语言包：` +
      missing.slice(0, 5).join('、') + (missing.length > 5 ? ' …' : ''));
  }
  return incomplete;
}

export default defineConfig(async ({ command, mode, isPreview }) => ({
  base: './',
  build: { target: 'es2022' },
  define: {
    __DEV_TEST_MODE__: JSON.stringify(
      (command === 'serve' && !isPreview && mode === 'development') ||
      (command === 'build' && mode === developmentBuildMode),
    ),
    // Off unless set in the environment or an .env file; the cloud save module then stays out of the bundle.
    __CLOUD_SAVE__: JSON.stringify(loadEnv(mode, process.cwd(), 'VITE_').VITE_CLOUD_SAVE === '1'),
    // Left undefined by the development server, which always loads the zh-CN pack as well (src/i18n/index.ts).
    ...(command === 'build' && { __INCOMPLETE_LOCALES__: JSON.stringify(await incompleteLocales()) }),
  },
  plugins: [{
    // gl-ui contains code ported from pixi.js, eventemitter3, earcut and colord, and three.js is bundled.
    // The minifier drops every comment, so the full license texts ship next to the bundle as files.
    name: 'third-party-licenses',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'gl-ui-THIRD_PARTY_LICENSES.md',
        source: readFileSync(new URL('./src/gl-ui/THIRD_PARTY_LICENSES.md', import.meta.url), 'utf8'),
      });
      this.emitFile({
        type: 'asset',
        fileName: 'three-LICENSE.txt',
        source: readFileSync(new URL('./node_modules/three/LICENSE', import.meta.url), 'utf8'),
      });
    },
  }, mode !== developmentBuildMode && {
    name: 'exclude-development-tools',
    apply: 'build',
    generateBundle(_options, bundle) {
      const devModules = ['/src/game/development-tools.ts', '/src/view/estate-development-panel.ts',
        '/src/harbor/inspection-demo.ts', '/src/view/house-development-panel.ts',
        '/src/harbor/interior/house-test.ts', '/src/platform/crash-log.ts'];
      const devEntries = ['grantDevelopmentTools', 'resetAllWishes', 'development-settings-title', 'idle-farm-development',
        'estate-development-test-button', 'setInspectionPreview', 'house-development-test-button',
        'idle-farm-crash-log'];
      for (const output of Object.values(bundle)) {
        if (output.type !== 'chunk') continue;
        const includesModule = Object.keys(output.modules).some((id) => {
          const file = id.replaceAll('\\', '/').split('?')[0];
          return devModules.some((module) => file.endsWith(module));
        });
        const includesEntry = devEntries.some((marker) => output.code.includes(marker));
        if (includesModule || includesEntry) this.error('正式构建不能包含开发测试入口或奖励模块。');
      }
    },
  }, {
    name: 'offline-chunks',
    apply: 'build',
    generateBundle(_options, bundle) {
      const startup = Object.values(bundle).filter((chunk) => chunk.type === 'chunk' && chunk.isEntry)
        .map((chunk) => chunk.fileName);
      for (const module of [...requiredStartupModules, ...optionalStartupModules]) {
        const chunks = chunksWithModule(bundle, (path) => path.endsWith(module));
        if (!chunks.length && requiredStartupModules.includes(module)) {
          this.error(`启动模块不在构建产物中：${module}`);
        }
        startup.push(...chunks);
      }
      const shell = staticChunks(bundle, startup);

      // Each language's startup pack. Its games.ts group is an on-demand chunk like any other.
      const localeRoots = new Map();
      const packFile = /\/src\/locales\/([^/]+)\/index\.ts$/;
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'chunk') continue;
        for (const id of [chunk.facadeModuleId, ...Object.keys(chunk.modules)]) {
          const code = modulePath(id).match(packFile)?.[1];
          if (!code) continue;
          if (!localeRoots.has(code)) localeRoots.set(code, new Set());
          localeRoots.get(code).add(chunk.fileName);
        }
      }
      if (!localeRoots.size) this.error('构建产物中没有语言包。');
      const localeChunks = Object.fromEntries([...localeRoots.keys()].sort().map((code) =>
        [code, [...staticChunks(bundle, localeRoots.get(code))].filter((name) => !shell.has(name)).sort()]));
      this.emitFile({
        type: 'asset',
        fileName: '.vite/offline-shell-chunks.json',
        source: JSON.stringify([...shell].sort()),
      });
      this.emitFile({
        type: 'asset',
        fileName: '.vite/offline-locale-chunks.json',
        source: JSON.stringify(localeChunks),
      });
    },
  }],
}));
