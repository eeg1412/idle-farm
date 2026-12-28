import { readFileSync } from 'node:fs';
import { defineConfig, loadEnv } from 'vite';

const developmentBuildMode = 'development-tools';

function localeForModule(id) {
  return id?.replaceAll('\\', '/').split('?')[0].match(/\/src\/locales\/([^/]+)\//)?.[1];
}

function isBgmModule(id) {
  return Boolean(id?.replaceAll('\\', '/').split('?')[0].match(/\/src\/content\/bgm\/[^/]+\.ts$/));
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

export default defineConfig(({ command, mode, isPreview }) => ({
  base: './',
  build: { target: 'es2022' },
  define: {
    __DEV_TEST_MODE__: JSON.stringify(
      (command === 'serve' && !isPreview && mode === 'development') ||
      (command === 'build' && mode === developmentBuildMode),
    ),
    // Off unless set in the environment or an .env file; the cloud save module then stays out of the bundle.
    __CLOUD_SAVE__: JSON.stringify(loadEnv(mode, process.cwd(), 'VITE_').VITE_CLOUD_SAVE === '1'),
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
    name: 'offline-locale-chunks',
    apply: 'build',
    generateBundle(_options, bundle) {
      // Keep the application entry, non-language/non-BGM entry points, the zh-CN fallback,
      // and their static dependencies in the existing precache classification.
      const requiredRoots = [];
      const localeRoots = new Map();
      const bgmRoots = [];
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'chunk') continue;
        const facadeLocale = localeForModule(chunk.facadeModuleId);
        const facadeBgm = isBgmModule(chunk.facadeModuleId);
        const locales = new Set([...Object.keys(chunk.modules).map(localeForModule), facadeLocale]);
        const hasBgm = facadeBgm || Object.keys(chunk.modules).some(isBgmModule);
        if (chunk.isEntry || (chunk.isDynamicEntry && !facadeLocale && !facadeBgm) || locales.has('zh-CN')) {
          requiredRoots.push(chunk.fileName);
        }
        for (const code of locales) {
          if (!code || code === 'zh-CN') continue;
          if (!localeRoots.has(code)) localeRoots.set(code, []);
          localeRoots.get(code).push(chunk.fileName);
        }
        if (hasBgm) bgmRoots.push(chunk.fileName);
      }

      const required = staticChunks(bundle, requiredRoots);
      const localeChunks = Object.fromEntries([...localeRoots.keys()].sort().map((code) => {
        const chunks = staticChunks(bundle, localeRoots.get(code));
        return [code, [...chunks].filter((name) => !required.has(name)).sort()];
      }));
      const bgmChunks = [...staticChunks(bundle, bgmRoots)].filter((name) => !required.has(name)).sort();
      this.emitFile({
        type: 'asset',
        fileName: '.vite/offline-locale-chunks.json',
        source: JSON.stringify(localeChunks),
      });
      this.emitFile({
        type: 'asset',
        fileName: '.vite/offline-bgm-chunks.json',
        source: JSON.stringify(bgmChunks),
      });
    },
  }],
}));
